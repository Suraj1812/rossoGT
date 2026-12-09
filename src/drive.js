import {createDriveSky,setSkyWeather} from './drive-sky.js';
import {createTyreTrail} from './tyre-trail.js';
import {createSuspension,stepSuspension} from './drive-suspension.js';
import * as T from './vendor/three.module.js';
import {createPark} from './park.js';
import {loadStreetAssets} from './street-assets.js';
import {createDriveAudio} from './drive-audio.js';
import {startActivity,advanceActivity} from './drive-activities.js';
import {stepVehicle,resolveSceneryContact,resolveVehicleImpact} from './drive-physics.js';
import {driveSpecs,readPowertrain} from './drive-specs.js';
import {createDriver} from './driver.js';
import {createDriveSession,interactSession,stepDriveSession} from './drive-session.js';
import {createCabinLighting} from './cabin-lighting.js';
import {createDriveQuality} from './drive-quality.js';
import {createDriveMap} from './drive-map.js';
import {initDriveIcons,setDriveIcon} from './drive-icons.js';
import {defaultDriveTheme,driveRoutes,makeDriveRoute} from './drive-routes.js';

export function createDrive(renderer,scene,onExit) {
  const ui=document.querySelector('.drive-hud');
  initDriveIcons(ui);
  const speedText=ui.querySelector('[data-speed]');
  const gearText=ui.querySelector('[data-gear]');
  const revBar=ui.querySelector('[data-revs]');
  const modelText=ui.querySelector('[data-drive-model]');
  const pauseButton=ui.querySelector('[data-resume]');
  const audio=createDriveAudio();
  const camera=new T.PerspectiveCamera(49,1,.06,1550);
  const keys=new Set();
  const touchControls=new Set();
  const forward=new T.Vector3();
  const lookTarget=new T.Vector3();
  let chaseHeading=0;
  let spec=driveSpecs.ferrari;
  let park;
  let streetAssets;
  let model;
  let driver;
  let session=createDriveSession();
  const interactionButton=ui.querySelector('[data-interaction]');
  const fuelGauge=ui.querySelector('[data-fuel]');
  let cabinLighting;
  let readingLight=false;
  let instrumentTime=-Infinity;
  let running=false;
  let paused=false;
  let cabin=false;
  let night=false;
  let raining=false;
  let state;
  let elapsed=0;
  let previous;
  let saved;
  const environments=new Map();
  let quality;
  let minimap;
  const themes=[defaultDriveTheme,...Object.keys(driveRoutes).filter(id=>id!==defaultDriveTheme&&!driveRoutes[id].legacy)];
  let renderWidth=0,renderHeight=0,pausedFrameDrawn=false;
  let analogSteering=0;
  const previousPosition={x:0,z:0};
  const headlights=[];
  const brakeMaterials=new Map();
  const lampNames=new Set(['Taillight_Glass','Meshesredlight1Mtl','Red_Lights','Material.002']);
  let brakeLights=false;
  let suspension=createSuspension();
  let impactCooldown=0;
  const tyreTrail=createTyreTrail();
  let cabinSway=0;
  const contactCanvas=document.createElement('canvas');contactCanvas.width=contactCanvas.height=128;
  const contactCtx=contactCanvas.getContext('2d');
  const contactFade=contactCtx.createRadialGradient(64,64,14,64,64,62);
  contactFade.addColorStop(0,'#0b1118aa');contactFade.addColorStop(1,'#0b111800');
  contactCtx.fillStyle=contactFade;contactCtx.fillRect(0,0,128,128);
  const contact=new T.Mesh(new T.PlaneGeometry(3.4,6.1),new T.MeshBasicMaterial({map:new T.CanvasTexture(contactCanvas),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
  contact.rotation.x=-Math.PI/2;contact.position.y=.003;

  const activitySelect=ui.querySelector('[data-activity]'),objective=ui.querySelector('[data-objective]');
  const waypoint=new T.Group();
  const beacon=new T.MeshBasicMaterial({color:0xffc45c,transparent:true,opacity:.72,depthWrite:false,side:T.DoubleSide});
  const ring=new T.Mesh(new T.RingGeometry(.91,1,48),beacon);
  ring.rotation.x=-Math.PI/2;waypoint.add(ring);
  for(const side of [-1,1]){
    const post=new T.Mesh(new T.CylinderGeometry(.10,.10,2.5,8),beacon);
    post.position.set(side,1.25,0);waypoint.add(post);
  }
  let activity=null;
  function showWaypoint() {
    waypoint.visible=!!activity&&!activity.complete;
    if(!waypoint.visible)return;
    const point=activity.points[activity.index];
    waypoint.position.set(point.x,.12,point.z);
    ring.scale.setScalar(activity.radius);
    waypoint.children[1].position.x=-activity.radius;
    waypoint.children[2].position.x=activity.radius;
  }
  activitySelect.addEventListener('change',()=>{
    clearControls();
    activity=startActivity(activitySelect.value,park,state,driveRoutes[park.theme]?.leftHand);
    objective.textContent='';
    showWaypoint();
    document.querySelector('#car').focus({preventScroll:true});
  });
  function clearControls() {
    analogSteering=0;
    const thumb=ui.querySelector('[data-steering-pad] span');
    if(thumb)thumb.style.transform='';
    keys.clear();
    touchControls.clear();
    audio.setHorn(false);
  }
  function input() {
    const held=(code,name)=>keys.has(code)||touchControls.has(name);
    return {
      forward:Number(held('KeyW','forward')||keys.has('ArrowUp')),
      reverse:Number(held('KeyS','reverse')||keys.has('ArrowDown')),
      left:Number(held('KeyA','left')||keys.has('ArrowLeft')),
      right:Number(held('KeyD','right')||keys.has('ArrowRight')),
      brake:held('Space','brake'),
      steer:analogSteering||Number(held('KeyA','left')||keys.has('ArrowLeft'))-Number(held('KeyD','right')||keys.has('ArrowRight'))
    };
  }

  function updateCabinLighting() {
    cabinLighting?.update({night,cabin,reading:readingLight});
    model?.updateInstruments?.setLighting?.(night);
    model?.setInstrumentLighting?.(night);
    ui.querySelector('[data-cabin-light]').setAttribute('aria-pressed',String(readingLight));
  }

  function redrawPausedFrame(){pausedFrameDrawn=false;}

  function updateWeather() {
    if(!park || !running) return;
    redrawPausedFrame();
    scene.fog=park.weather(night,raining);
    park.update(elapsed,0,state,camera);
    scene.background=null;
    const weatherKey=night?'night':raining?'rain':'day';
    if(!environments.has(weatherKey)) {
      const capture=new T.Scene();
      const sky=createDriveSky(park.daylight);
      setSkyWeather(sky,night,raining);
      capture.add(sky);
      const generator=new T.PMREMGenerator(renderer);
      environments.set(weatherKey,generator.fromScene(capture,.018,.1,2000));
      generator.dispose();
      sky.geometry.dispose();
      sky.material.dispose();
    }
    scene.environment=environments.get(weatherKey).texture;
    ui.querySelector('[data-day]').setAttribute('aria-pressed',String(night));
    setDriveIcon(ui.querySelector('[data-day]'),night?'moon':'sun',night?'Switch to daylight':'Switch to night');
    ui.querySelector('[data-rain]').setAttribute('aria-pressed',String(raining));
    for(const light of headlights) light.visible=night||raining;
    renderer.toneMappingExposure=night?1.05:raining?.9:.84;
    scene.environmentIntensity=night?.24:raining?.74:.69;
    setBrakeLights(brakeLights,true);
    updateCabinLighting();
  }

  function reset() {
    redrawPausedFrame();
    activity=null;activitySelect.value="";objective.textContent="";tyreTrail.reset();park.root.add(waypoint,contact,tyreTrail.mesh);showWaypoint();
    park.resetTraffic?.();
    session=createDriveSession();
    interactionButton.hidden=true;fuelGauge.value=1;
    state={...park.spawn(),speed:0,steering:0,wheelRotation:0,spec};
    previousPosition.x=state.x;
    previousPosition.z=state.z;
    model.rig.position.set(state.x,.025,state.z);
    model.rig.rotation.set(0,state.heading,0);
    model.rig.updateMatrixWorld(true);
    contact.position.set(state.x,.052,state.z);
    contact.rotation.set(-Math.PI/2,state.heading,0,"YXZ");
    chaseHeading=state.heading;
    suspension=createSuspension();impactCooldown=0;
    for(const part of model.parts)if(part.name.includes("wheel_"))part.group.position.copy(part.center);
    setBrakeLights(false);
    positionCamera(0);
    park.update(elapsed,0,state,camera);
    minimap.update(performance.now(),state,true);
    updateCabin(0,{speed:0,gear:'N',revs:.12,brake:false},true);
    speedText.textContent='000';
    gearText.textContent='N';
    revBar.style.transform='scaleX(.12)';
    clearControls();
  }

  function begin(vehicle,{id,name},theme=defaultDriveTheme) {
    audio.start().catch(error=>console.warn('Audio unavailable',error));
    loadWorld(Object.hasOwn(driveRoutes,theme)?theme:defaultDriveTheme);
    saved={
      background:scene.background,fog:scene.fog,environment:scene.environment,
      intensity:scene.environmentIntensity,exposure:renderer.toneMappingExposure,
      shadow:renderer.shadowMap.enabled,ratio:renderer.getPixelRatio(),size:renderer.getSize(new T.Vector2()),
      lights:scene.children.filter(child=>child.isLight).map(light=>[light,light.visible])
    };
    quality.setPark(park);
    for(const [light] of saved.lights) light.visible=false;
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=T.PCFSoftShadowMap;
    model=vehicle;
    spec=driveSpecs[id];
    modelText.textContent=name;
    model.rig.visible=true;
    model.setMirrors?.(false);
    for(const part of model.parts) {
      part.group.position.copy(part.center);
      part.group.rotation.set(0,0,0);
      part.group.scale.setScalar(1);
    }
    model.rig.traverse(mesh=>{
      if(!mesh.isMesh) return;
      mesh.castShadow=!mesh.material.transparent&&!mesh.isReflector;
      mesh.receiveShadow=true;
      const material=mesh.material;
      if(material.emissive&&lampNames.has(material.name)&&!brakeMaterials.has(material)) {
        brakeMaterials.set(material,{color:material.emissive.clone(),intensity:material.emissiveIntensity});
      }
    });
    park.root.visible=true;
    running=true;paused=false;elapsed=0;previous=undefined;cabin=false;
    setDriveIcon(ui.querySelector('[data-camera]'),'cabin','Driver seat view');
    ui.hidden=false;
    pauseButton.hidden=true;
    document.body.setAttribute('data-driving','');
    driver=model.driver??=createDriver(model.seats,model.steering);
    if(driver)model.rig.add(driver.rig);
    cabinLighting=model.cabinLighting??=createCabinLighting(id);
    model.rig.add(cabinLighting.root);
    reset();
    if(headlights.length===0) {
      for(const x of [-.65,.65]) {
        const light=new T.SpotLight(0xd5e9ff,46,50,.36,.5,1.1);
        light.position.set(x,.64,1.8);
        light.target.position.set(x,.25,25);
        headlights.push(light);
      }
    }
    for(const light of headlights) model.rig.add(light,light.target);
    park.root.add(contact);
    quality.reset();renderWidth=0;renderHeight=0;
    updateWeather();
  }

  function end() {
    if(!running) return;
    running=false;
    audio.stop();
    clearControls();
    ui.hidden=true;
    closePanels();
    document.body.removeAttribute('data-driving');
    model.setMirrors?.(false);
    driver?.rig.removeFromParent();
    cabinLighting?.root.removeFromParent();
    model.updateInstruments?.setLighting?.(false);
    model.setInstrumentLighting?.(false);
    updateCabin(0,{speed:0,gear:'N',revs:.12,brake:false},true);
    model.rig.visible=false;
    model.rig.position.set(0,0,0);
    model.rig.rotation.set(0,0,0);
    for(const part of model.parts){part.group.quaternion.identity();part.group.position.copy(part.center);}
    for(const light of headlights) {
      light.removeFromParent();
      light.target.removeFromParent();
    }
    contact.removeFromParent();
    setBrakeLights(false,true);
    brakeMaterials.clear();
    park.root.visible=false;
    scene.background=saved.background;
    scene.fog=saved.fog;
    scene.environment=saved.environment;
    scene.environmentIntensity=saved.intensity;
    renderer.toneMappingExposure=saved.exposure;
    renderer.shadowMap.enabled=saved.shadow;
    renderer.setPixelRatio(saved.ratio);
    renderer.setSize(renderWidth||saved.size.x,renderHeight||saved.size.y,false);
    for(const [light,visible] of saved.lights) light.visible=visible;
    onExit();
  }
  function toggleView() {
    cabin=!cabin;
    setDriveIcon(ui.querySelector('[data-camera]'),cabin?'chase':'cabin',cabin?'Chase camera':'Driver seat view');
    model.setMirrors?.(cabin,{driving:true});
    driver?.update(steeringTurn(),cabin);
    updateCabinLighting();
    instrumentTime=-Infinity;
    chaseHeading=state.heading;
    positionCamera(0);
  }
  function pause() {
    if(!running||paused) return;
    paused=true;pausedFrameDrawn=false;clearControls();audio.stop();
    closePanels();pauseButton.hidden=false;
  }
  function resume() {
    if(!running) return;
    paused=false;previous=undefined;pauseButton.hidden=true;clearControls();document.querySelector('#car').focus({preventScroll:true});
    audio.start().catch(error=>console.warn('Audio unavailable',error));
  }
  const routeButton=ui.querySelector('[data-theme]'),settingsButton=ui.querySelector('[data-settings]');
  const routePanel=ui.querySelector('#drive-routes'),settingsPanel=ui.querySelector('#drive-settings');
  const routeOptions=ui.querySelector('[data-route-options]');
  function closePanels() {
    for(const [button,panel] of [[routeButton,routePanel],[settingsButton,settingsPanel]]) {
      panel.hidden=true;button.setAttribute('aria-expanded','false');
    }
  }
  function togglePanel(button,panel) {
    const open=panel.hidden;closePanels();
    if(open){panel.hidden=false;button.setAttribute('aria-expanded','true');clearControls();}
  }
  routeButton.addEventListener('click',()=>togglePanel(routeButton,routePanel));
  settingsButton.addEventListener('click',()=>togglePanel(settingsButton,settingsPanel));
  for(const name of themes) {
    const profile=driveRoutes[name];
    const option=document.createElement('button');option.type='button';option.dataset.routeOption=name;
    const glyph=document.createElement('span');
    const label=document.createElement('span');label.textContent=profile.name;
    const length=document.createElement('small');length.textContent=(makeDriveRoute(name).curve.getLength()/1000).toFixed(1)+' km';
    setDriveIcon(glyph,profile.icon,profile.name);glyph.setAttribute('aria-hidden','true');
    option.append(glyph,label,length);routeOptions.append(option);
    option.setAttribute('aria-pressed',String(name===defaultDriveTheme));
    option.addEventListener('click',()=>{
      setTheme(name);closePanels();routeButton.focus();
      const url=new URL(location.href);url.searchParams.set('theme',name);history.replaceState(null,'',url);
    });
  }
  function refreshStreetDetails() {
    if(running)park.update(elapsed,0,state,camera);
    redrawPausedFrame();
  }
  function loadWorld(name) {
    if(park?.theme!==name) {
      if(park) {
        tyreTrail.mesh.removeFromParent();contact.removeFromParent();waypoint.removeFromParent();
        park.dispose();
      }
      park=createPark(name,redrawPausedFrame);
      park.root.visible=false;
      scene.add(park.root);
      const world=park;
      if(name===defaultDriveTheme||name==='japan') {
        streetAssets??=loadStreetAssets();
        world.setPedestrianLoader(streetAssets.person,refreshStreetDetails);
        streetAssets.props.then(props=>{
          if(park!==world)return;
          world.installProps(props);refreshStreetDetails();
        }).catch(error=>console.warn('Street models unavailable',error));
      }
      minimap=createDriveMap(ui.querySelector('[data-drive-map]'),park.route,park.mapRoads);
    }
    if(!quality)quality=createDriveQuality(renderer,park,ui.querySelector('[data-quality]'));
    routeButton.title=driveRoutes[name].name+' · choose route';
    ui.querySelector('[data-drive-location]').textContent=driveRoutes[name].name;
    for(const button of routeOptions.children)button.setAttribute('aria-pressed',String(button.dataset.routeOption===name));
  }
  function setTheme(name) {
    if(!running||!Object.hasOwn(driveRoutes,name)||name===park.theme)return;
    loadWorld(name);
    park.root.visible=true;
    quality.setPark(park);
    elapsed=0;previous=undefined;reset();updateWeather();
  }
  function interact(){interactSession(session,park.interaction?.(state),state.speed);}
  interactionButton.addEventListener('click',interact);
  ui.querySelector('[data-exit-drive]').addEventListener('click',end);
  ui.querySelector('[data-camera]').addEventListener('click',toggleView);
  ui.querySelector('[data-reset]').addEventListener('click',()=>{reset();audio.start().catch(error=>console.warn('Audio unavailable',error));});
  ui.querySelector('[data-cabin-light]').addEventListener('click',()=>{readingLight=!readingLight;updateCabinLighting();});
  ui.querySelector('[data-day]').addEventListener('click',()=>{night=!night;updateWeather();});
  ui.querySelector('[data-rain]').addEventListener('click',()=>{raining=!raining;updateWeather();});
  ui.querySelector('[data-sound]').addEventListener('click',event=>{
    const muted=audio.toggleMute();
    setDriveIcon(event.currentTarget,muted?'mute':'sound',muted?'Unmute sound':'Mute sound');
    event.currentTarget.setAttribute('aria-pressed',String(muted));
  });
  pauseButton.addEventListener('click',resume);
  ui.querySelector('[data-pause]').addEventListener('click',pause);

  const steeringPad=ui.querySelector('[data-steering-pad]');
  const steeringThumb=steeringPad.querySelector('span');
  function steerAt(event) {
    const box=steeringPad.getBoundingClientRect();
    const x=Math.max(-1,Math.min(1,(event.clientX-box.left-box.width/2)/(box.width*.36)));
    analogSteering=-x;steeringThumb.style.transform='translateX('+(x*30)+'px)';
  }
  steeringPad.addEventListener('pointerdown',event=>{event.preventDefault();steeringPad.setPointerCapture(event.pointerId);steerAt(event);});
  steeringPad.addEventListener('pointermove',event=>{if(steeringPad.hasPointerCapture(event.pointerId))steerAt(event);});
  for(const name of ['pointerup','pointercancel','lostpointercapture'])steeringPad.addEventListener(name,()=>{analogSteering=0;steeringThumb.style.transform='';});
  for(const button of ui.querySelectorAll('[data-control]')) {
    const control=button.dataset.control;
    const release=()=>{
      touchControls.delete(control);
      if(control==='horn') audio.setHorn(false);
    };
    button.addEventListener('pointerdown',event=>{
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      touchControls.add(control);
      if(control==='horn') audio.setHorn(true);
    });
    for(const name of ['pointerup','pointercancel','lostpointercapture']) button.addEventListener(name,release);
  }
  window.addEventListener('keydown',event=>{
    if(!running||event.target===activitySelect) return;
    if(!routePanel.hidden||!settingsPanel.hidden){if(event.code==='Escape'){event.preventDefault();closePanels();}return;}
    if(paused&&event.code!=='Escape')return;
    if(event.code==='Space'&&event.target instanceof HTMLButtonElement)return;
    const action={Escape:end,KeyC:toggleView,KeyR:reset,KeyE:interact};
    if(action[event.code]) {
      event.preventDefault();
      if(!event.repeat) action[event.code]();
      return;
    }
    if(!['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','KeyH'].includes(event.code)) return;
    event.preventDefault();
    keys.add(event.code);
    if(event.code==='KeyH') audio.setHorn(true);
  });
  window.addEventListener('keyup',event=>{
    keys.delete(event.code);
    if(event.code==='KeyH') audio.setHorn(false);
  });
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden) pause();});

  function setBrakeLights(braking,force=false) {
    if(brakeLights===braking&&!force)return;
    brakeLights=braking;
    for(const [material,original] of brakeMaterials) {
      material.emissive.copy(original.color);
      const lit=running&&(night||raining);
      if(braking||lit)material.emissive.setHex(0xd42615);
      material.emissiveIntensity=braking?2.5:lit?.65:original.intensity;
    }
  }

  function steeringTurn() {
    return -state.steering*4;
  }

  function updateCabin(turn,reading,force=false) {
    const steering=model.steering;
    steering?.wheel.quaternion.setFromAxisAngle(steering.axis,turn);
    driver?.update(turn,cabin);
    if(force||cabin&&elapsed-instrumentTime>=1/24) {
      instrumentTime=elapsed;
      model.updateInstruments?.(reading);
    }
  }

  function positionCamera(delta) {
    if(cabin) {
      const {driverX,eyeHeight,eyeDepth}=model.seats;
      camera.position.set(driverX,eyeHeight,eyeDepth).applyMatrix4(model.rig.matrixWorld);
      forward.set(Math.sin(state.heading),0,Math.cos(state.heading));
      lookTarget.copy(camera.position).addScaledVector(forward,15);
      const lateral=(state.yawRate??0)*state.speed;
      cabinSway=T.MathUtils.lerp(cabinSway,T.MathUtils.clamp(lateral*.003,-.035,.035),1-Math.exp(-delta*5));
      camera.position.addScaledVector(new T.Vector3(forward.z,0,-forward.x),cabinSway);
      lookTarget.y-=.7;
    } else {
      const difference=state.heading-chaseHeading;
      const shortestTurn=Math.atan2(Math.sin(difference),Math.cos(difference));
      chaseHeading+=shortestTurn*(1-Math.exp(-delta*8));
      forward.set(Math.sin(chaseHeading),0,Math.cos(chaseHeading));
      const pace=Math.min(1,Math.abs(state.speed)/(spec.topKmh/3.6));
      const portrait=camera.aspect<1;
      const distance=(portrait?7.4:5.9)+pace*.45;
      camera.position.copy(model.rig.position).addScaledVector(forward,-distance);
      camera.position.y+=2.35;
      // Shorten the chase boom at the first building face along the sightline.
      if(park.cameraBlocked)for(let t=.12;t<=1.01;t+=.08){
        const x=state.x+(camera.position.x-state.x)*t,z=state.z+(camera.position.z-state.z)*t;
        const y=.85+(camera.position.y-.85)*t;
        if(!park.cameraBlocked(x,z,.24,y))continue;
        const clear=Math.max(.06,t-.09);
        camera.position.set(state.x+(camera.position.x-state.x)*clear,.85+(camera.position.y-.85)*clear,state.z+(camera.position.z-state.z)*clear);
        break;
      }
      // Track position directly so acceleration cannot leave the camera behind.
      lookTarget.copy(model.rig.position).addScaledVector(forward,4.2);
      lookTarget.y+=.88;
    }
    camera.lookAt(lookTarget);
  }

  function frame(now,width,height) {
    if(!running) return false;
    const delta=previous===undefined?0:Math.min((now-previous)/1000,.05);
    previous=now;
    if(width!==renderWidth||height!==renderHeight){renderWidth=width;renderHeight=height;quality.resize(width,height);pausedFrameDrawn=false;}
    if(paused&&pausedFrameDrawn)return true;
    if(!paused)quality.sample(now);
    camera.aspect=width/height;
    camera.fov=T.MathUtils.lerp(camera.fov,cabin?61:49+Math.min(5,Math.abs(state.speed)*.045),1-Math.exp(-delta*3));
    camera.updateProjectionMatrix();
    if(!paused&&routePanel.hidden&&settingsPanel.hidden) {
      elapsed+=delta;
      const controls=input();
      const place=park.interaction?.(state);
      stepDriveSession(session,state.speed,controls.forward,delta,place);
      if(session.fuel<=0||session.parked||session.refueling){controls.forward=0;controls.reverse=0;controls.brake=session.parked||session.refueling;}
      interactionButton.hidden=!session.parked&&(!place||Math.abs(state.speed)>.6);
      if(!interactionButton.hidden) {
        const name=session.parked?'play':place.type==='fuel'?'fuel':'parking';
        const label=session.parked?'Leave parking · E':session.refueling?'Stop refueling · E':place.type==='fuel'?'Refuel · E':'Park car · E';
        if(interactionButton.title!==label)setDriveIcon(interactionButton,name,label);
        interactionButton.setAttribute('aria-pressed',String(session.parked||session.refueling));
      }
      fuelGauge.value=session.fuel;fuelGauge.setAttribute('aria-valuetext',Math.round(session.fuel*100)+' percent');
      const speedBefore=state.speed;
      let impact=0;
      impactCooldown=Math.max(0,impactCooldown-delta);
      const blocked=(x,z)=>{
        const noseX=Math.sin(state.heading)*1.21,noseZ=Math.cos(state.heading)*1.21;
        return park.collision(x,z)||park.collision(x+noseX,z+noseZ)||park.collision(x-noseX,z-noseZ);
      };
      // Check guardrails in substeps, including at 420 km/h on a slow frame.
      const steps=Math.max(1,Math.ceil((Math.abs(state.speed)+Math.hypot(state.slideX??0,state.slideZ??0))*delta/.55));
      for(let step=0;step<steps;step++) {
        previousPosition.x=state.x;
        previousPosition.z=state.z;
        stepVehicle(state,controls,delta/steps,park.onRoad(state.x,state.z),raining?.8:1);
        if(blocked(state.x,state.z)) {
          const beforeContact=state.speed;
          resolveSceneryContact(state,previousPosition,blocked);
          impact=Math.max(impact,Math.abs(beforeContact-state.speed));
          break;
        }
        park.hitTraffic?.(state,contact=>{
          const impulse=resolveVehicleImpact(state,contact);
          impact=Math.max(impact,impulse);
          return impulse;
        });
      }
      const acceleration=delta>0?(state.speed-speedBefore)/delta:0;
      const paved=park.onRoad(state.x,state.z);
      stepSuspension(suspension,state,acceleration,paved,delta);
      const pitch=suspension.pitch.value,roll=suspension.roll.value,heave=suspension.heave.value;
      model.rig.position.set(state.x,.025+heave,state.z);
      model.rig.rotation.set(pitch,state.heading,roll,'YXZ');
      contact.position.set(state.x,.052,state.z);
      contact.rotation.set(-Math.PI/2,state.heading,0,'YXZ');
      setBrakeLights(controls.brake||controls.reverse>0&&state.speed>0);
      for(const part of model.parts) {
        if(!part.name.startsWith('wheel_')&&!part.name.startsWith('brake_wheel_'))continue;
        const front=part.name.includes('wheel_f'),left=part.name.endsWith('l');
        const corner=(front?0:2)+(left?0:1);
        const {x,y,z}=part.center;
        part.group.position.y=y+suspension.heights[corner]-heave-x*roll+z*pitch;
        const steer=front?Math.atan2(Math.tan(state.steering),1-x*Math.tan(state.steering)/spec.wheelbase):0;
        part.group.rotation.set(part.name.startsWith('brake_')?0:state.wheelRotation,steer,0,'YXZ');
      }
      model.rig.updateMatrixWorld(true);
      positionCamera(delta);
      tyreTrail.update(delta,state,raining,paved,camera);
      park.update(elapsed,delta,state,camera);
      if(activity&&!activity.complete){
        advanceActivity(activity,state,delta,acceleration,impact>1);
        if(objective.textContent!==activity.message)objective.textContent=activity.message;
        showWaypoint();
        if(activity.complete)activitySelect.value='';
      }
      minimap.update(now,state,false,waypoint.visible?waypoint.position:null);
      const {gear,revs}=readPowertrain(state.speed,controls.forward,spec);
      const speed=Math.round(Math.abs(state.speed)*3.6);
      updateCabin(steeringTurn(),{speed,gear,revs,brake:controls.brake});
      audio.update(revs,controls.forward,state.speed,raining,paved,cabin);
      if(impact>1&&impactCooldown===0){audio.impact(impact,cabin);impactCooldown=.27;}
      speedText.textContent=String(speed).padStart(3,'0');
      gearText.textContent=gear;
      revBar.style.transform='scaleX('+revs+')';
    }
    renderer.render(scene,camera);
    pausedFrameDrawn=paused;
    return true;
  }
  return {begin,end,frame,pause,setTheme,unlockAudio:()=>audio.unlock().catch(error=>console.warn('Audio unavailable',error)),get running(){return running;}};
}
