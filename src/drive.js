import {createImportedTraffic,loadTrafficAssets} from './traffic-assets.js';
import {createDriveSky,setSkyWeather} from './drive-sky.js';
import {createTyreTrail} from './tyre-trail.js';
import {createSuspension,stepSuspension} from './drive-suspension.js';
import * as T from './vendor/three.module.js';
import {createSimulatorWorld} from './simulator-world.js';
import {createPedestrianDetail,loadDriverHead,loadLandmarkAssets,loadStreetAssets,pedestrianVariants} from './street-assets.js';
import {createDriveAudio} from './drive-audio.js';
import {prepareMedia,trackModelLoads} from './simulator-assets.js';
import {loadDriverGrip} from './driver-hands.js';
import {createWorldVehicles,trafficVehicle} from './world-vehicles.js';
import {stepVehicle,resolveSceneryContact,resolveVehicleImpact} from './drive-physics.js';
import {driveSpecs,readPowertrain,trafficSpecs} from './drive-specs.js';
import {createDriver} from './driver.js';
import {createDriveSession,interactSession,stepDriveSession} from './drive-session.js';
import {createCabinLighting} from './cabin-lighting.js';
import {createDriveQuality} from './drive-quality.js';
import {createDriveMap} from './drive-map.js';
import {initDriveIcons,setDriveIcon} from './drive-icons.js';
import {loadPropertyWallet,savePropertyWallet,transactProperty} from './world-properties.js';

export function createDrive(renderer,scene,onExit) {
  const ui=document.querySelector('.drive-hud');
  initDriveIcons(ui);
  const speedText=ui.querySelector('[data-speed]');
  const gearText=ui.querySelector('[data-gear]');
  const revBar=ui.querySelector('[data-revs]');
  const modelText=ui.querySelector('[data-drive-model]');
  const pauseButton=ui.querySelector('[data-resume]');
  const pauseMessage=ui.querySelector('#drive-pause-message');
  const walkButton=ui.querySelector('[data-walk]');
  const audio=createDriveAudio();
  const camera=new T.PerspectiveCamera(49,1,.06,1550);
  const keys=new Set();
  const touchControls=new Set();
  const forward=new T.Vector3();
  const lookTarget=new T.Vector3();
  let chaseHeading=0,vehicleId;
  let spec=driveSpecs.ferrari;
  let park;
  let streetAssets,fleet,members=[],heroAsset,peopleReady=[],preparation,preparedFleet,entry,exitActor;
  let model;
  let driver;
  let session=createDriveSession();
  const interactionButton=ui.querySelector('[data-interaction]');
  const propertyDialog=ui.querySelector('[data-property-dialog]');
  const propertyName=ui.querySelector('[data-property-name]');
  const propertyFunds=ui.querySelector('[data-property-funds]');
  const buyProperty=ui.querySelector('[data-property-buy]');
  const buyService=ui.querySelector('[data-property-service]');
  const propertyStatus=ui.querySelector('[data-property-status]');
  const walkSite=ui.querySelector('[data-walk-site]');
  const propertyWallet=loadPropertyWallet(localStorage);
  const currency=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  let currentProperty;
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
  let walker=null,avatar=null;
  let renderWidth=0,renderHeight=0,pausedFrameDrawn=false;
  let analogSteering=0;
  const previousPosition={x:0,z:0};
  const headlights=[];
  const brakeMaterials=new Map();
  const lampNames=new Set(['Taillight_Glass','Meshesredlight1Mtl','Red_Lights','Material.002','Traffic brake']);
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

  function weatherEnvironment(weatherKey) {
    if(!environments.has(weatherKey)) {
      const capture=new T.Scene();
      const sky=createDriveSky(park.daylight);
      setSkyWeather(sky,weatherKey==='night',weatherKey==='rain');
      capture.add(sky);
      const generator=new T.PMREMGenerator(renderer);
      environments.set(weatherKey,generator.fromScene(capture,.018,.1,2000));
      generator.dispose();
      sky.geometry.dispose();
      sky.material.dispose();
    }
    return environments.get(weatherKey).texture;
  }

  function updateWeather() {
    if(!park || !running) return;
    redrawPausedFrame();
    scene.fog=park.weather(night,raining);
    park.update(elapsed,0,walker??state,camera);
    scene.background=null;
    scene.environment=weatherEnvironment(night?'night':raining?'rain':'day');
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
    cancelEntry();
    leaveFootMode();
    redrawPausedFrame();
    tyreTrail.reset();park.root.add(contact,tyreTrail.mesh);
    park.resetTraffic?.();
    session=createDriveSession();
    interactionButton.hidden=true;fuelGauge.value=1;
    state={...park.spawn(),speed:0,steering:0,wheelRotation:0,spec,halfWidth:model.halfWidth,halfLength:model.halfLength};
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
    park.update(elapsed,0,walker??state,camera);
    minimap.update(performance.now(),state,true);
    updateCabin(0,{speed:0,gear:'N',revs:.12,brake:false},true);
    speedText.textContent='000';
    gearText.textContent='N';
    revBar.style.transform='scaleX(.12)';
    clearControls();
  }

  function installVehicle(vehicle,id,name) {
    model=vehicle;
    vehicleId=id;spec=driveSpecs[id]??trafficSpecs[id];
    if(model.wheelbase)spec={...spec,wheelbase:model.wheelbase};
    modelText.textContent=name;
    model.rig.visible=true;
    model.setMirrors?.(false);
    model.setCabinView?.(false);
    for(const part of model.parts) {
      part.group.position.copy(part.center);
      part.group.rotation.set(0,0,0);
      part.group.scale.setScalar(1);
    }
    model.rig.traverse(mesh=>{
      if(!mesh.isMesh||Array.isArray(mesh.material))return;
      mesh.castShadow=!mesh.material.transparent&&!mesh.isReflector&&mesh.name!=='traffic-glass';
      mesh.receiveShadow=true;
      const material=mesh.material;
      if(material.emissive&&lampNames.has(material.name)&&!brakeMaterials.has(material)) {
        brakeMaterials.set(material,{color:material.emissive.clone(),intensity:material.emissiveIntensity});
      }
    });
    driver=model.driver??=createDriver(model.seats,model.steering,redrawPausedFrame);
    if(driver)model.rig.add(driver.rig);
    cabinLighting=model.cabinLighting??=(id.startsWith('traffic-')?null:createCabinLighting(id));
    if(cabinLighting)model.rig.add(cabinLighting.root);
    if(headlights.length===0) {
      for(const x of [-.65,.65]) {
        const light=new T.SpotLight(0xd5e9ff,46,50,.36,.5,1.1);
        light.position.set(x,.64,1.8);
        light.target.position.set(x,.25,25);
        headlights.push(light);
      }
    }
    for(const light of headlights) model.rig.add(light,light.target);
  }
  function begin(vehicle,{id,name},{deferred=false}={}) {
    if(!deferred)audio.start().catch(error=>console.warn('Audio unavailable',error));
    loadWorld();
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
    park.root.add(vehicle.rig);
    installVehicle(vehicle,id,name);
    park.root.visible=true;
    running=true;paused=false;elapsed=0;previous=undefined;cabin=false;
    camera.userData.useWorldMirrors=false;
    setDriveIcon(ui.querySelector('[data-camera]'),'cabin','Driver seat view');
    ui.hidden=false;
    pauseButton.hidden=true;
    pauseButton.disabled=false;pauseMessage.hidden=true;
    document.body.setAttribute('data-driving','');
    fleet?.root.removeFromParent();
    fleet=preparedFleet??createWorldVehicles(park,members,vehicle);
    preparedFleet=null;
    cancelEntry();
    reset();
    park.root.add(contact);
    quality.reset();renderWidth=0;renderHeight=0;
    updateWeather();
  }

  function end() {
    if(!running) return;
    if(propertyDialog.open)propertyDialog.close();
    park.stopMedia();
    cancelEntry();
    leaveFootMode();
    running=false;
    audio.stop();
    clearControls();
    ui.hidden=true;
    closePanels();
    document.body.removeAttribute('data-driving');
    model.setMirrors?.(false);
    model.setCabinView?.(false);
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
    fleet?.root.removeFromParent();fleet=null;
    for(const {model:garageModel} of members)if(garageModel.rig.parent===park.root){
      garageModel.rig.position.set(0,0,0);garageModel.rig.rotation.set(0,0,0);
      garageModel.rig.visible=false;scene.add(garageModel.rig);
    }
    for(const child of [...park.root.children])if(child.userData.claimedVehicle)child.removeFromParent();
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
    if(walker)return;
    cabin=!cabin;
    camera.userData.useWorldMirrors=cabin&&typeof model.setMirrors==='function';
    setDriveIcon(ui.querySelector('[data-camera]'),cabin?'chase':'cabin',cabin?'Chase camera':'Driver seat view');
    model.setMirrors?.(cabin,{driving:true});
    model.setCabinView?.(cabin);
    driver?.update(steeringTurn(),cabin);
    updateCabinLighting();
    instrumentTime=-Infinity;
    chaseHeading=state.heading;
    positionCamera(0);
  }
  function showPauseMessage(message) {
    pauseMessage.textContent=message;
    pauseMessage.hidden=!message;
  }
  function pause(message='Drive paused. Select Resume to continue.') {
    if(!running||paused) return;
    paused=true;pausedFrameDrawn=false;clearControls();audio.stop();
    closePanels();pauseButton.hidden=false;
    showPauseMessage(message);
  }
  function resume() {
    if(!running||pauseButton.disabled) return;
    paused=false;previous=undefined;pauseButton.hidden=true;clearControls();document.querySelector('#car').focus({preventScroll:true});
    showPauseMessage('');
    if(!walker)audio.start().catch(error=>console.warn('Audio unavailable',error));
  }
  function graphicsInterrupted() {
    if(!running)return;
    pause();
    pauseButton.disabled=true;
    showPauseMessage('Graphics interrupted. Reconnecting…');
  }
  function graphicsRestored() {
    for(const environment of environments.values())environment.dispose();
    environments.clear();
    if(!running)return;
    pauseButton.disabled=false;
    updateWeather();
    showPauseMessage('Graphics restored. Select Resume to continue.');
  }
  function renderInterrupted() {
    if(!running)return;
    pause();
    showPauseMessage('Rendering paused. Select Resume to retry.');
  }
  const settingsButton=ui.querySelector('[data-settings]');
  const settingsPanel=ui.querySelector('#drive-settings');
  function closePanels() {
    settingsPanel.hidden=true;settingsButton.setAttribute('aria-expanded','false');
  }
  settingsButton.addEventListener('click',()=>{
    redrawPausedFrame();
    const open=settingsPanel.hidden;
    closePanels();
    if(open){settingsPanel.hidden=false;settingsButton.setAttribute('aria-expanded','true');clearControls();}
  });
  ui.querySelector('[data-quality]').addEventListener('click',redrawPausedFrame);
  function refreshStreetDetails() {
    if(running&&paused)park.update(elapsed,0,walker??state,camera);
    redrawPausedFrame();
  }
  function loadWorld() {
    if(park)return;
    streetAssets=loadStreetAssets();
    park=createSimulatorWorld({onAssetsReady:refreshStreetDetails,streetAssets,landmarkAssets:loadLandmarkAssets()});
    park.root.visible=false;scene.add(park.root);
    updateHostelAccess();
    minimap=createDriveMap(ui.querySelector('[data-drive-map]'),park.route,park.mapRoads,park.landmarks);
    quality=createDriveQuality(renderer,park,ui.querySelector('[data-quality]'),{mode:'high'});
  }
  async function prepare(fleetMembers,starter,progress) {
    members=fleetMembers.some(member=>member.model===starter)?fleetMembers:[...fleetMembers,{id:'bugatti',name:'Bugatti Chiron',model:starter}];
    if(!preparation) {
      const finishTracking=trackModelLoads();
      preparation=(async()=>{
        progress('Downloading traffic models');
        await loadTrafficAssets();
        loadWorld();
        await Promise.all([
          park.prepare(progress),
          prepareMedia(()=>progress('Downloading sound and billboard videos')).then(()=>{
            progress('Preparing engine audio');
            return audio.prepare().catch(error=>console.warn('Engine audio unavailable',error));
          }),
          Promise.all(Array.from({length:pedestrianVariants},(_,i)=>streetAssets.person(i).then(asset=>{
            peopleReady[i]=asset;progress('Downloading pedestrian models');
          }))),
          streetAssets.hero().then(asset=>{heroAsset=asset;progress('Downloading player model');}),
          loadDriverHead().then(()=>progress('Downloading driver model')),
          ...[-1,1].map(side=>loadDriverGrip(side,new T.MeshStandardMaterial()).then(()=>progress('Downloading cabin assets')))
        ]);
        finishTracking();
        progress('Preparing graphics');
        await park.prepareCrowds(peopleReady);
        const initial=park.spawn();
        const viewport=renderer.getViewport(new T.Vector4()),scissor=renderer.getScissor(new T.Vector4());
        const scissorTest=renderer.getScissorTest();
        const {environment,background,fog}=scene;
        const {enabled:shadows,type:shadowType}=renderer.shadowMap;
        const lights=scene.children.filter(object=>object.isLight).map(light=>[light,light.visible]);
        park.root.visible=true;
        const previewFleet=createWorldVehicles(park,members,starter);
        try {
          progress('Preparing vehicle graphics');
          await previewFleet.prepareDetail(progress);
          progress('Preparing lighting and reflections');
          for(const weather of ['day','night','rain']){
            await new Promise(resolve=>requestAnimationFrame(resolve));
            weatherEnvironment(weather);
          }
          scene.environment=weatherEnvironment('day');
          scene.background=null;scene.fog=park.weather(false,false);
          for(const [light] of lights)light.visible=false;
          quality.prepare();
          renderer.shadowMap.enabled=true;
          renderer.shadowMap.type=T.PCFSoftShadowMap;
          // The default framebuffer uses the same tone mapping and color space as gameplay.
          renderer.setViewport(0,0,160,90);
          renderer.setScissor(0,0,160,90);
          renderer.setScissorTest(true);
          for(const zone of park.zones) {
            progress('Preparing '+zone.name);
            for(const t of [.08,.49,.90]){
              await new Promise(resolve=>requestAnimationFrame(resolve));
              const point=zone.curve.getPointAt(t),heading=zone.curve.getTangentAt(t);
              const {x,z}=point;
              camera.aspect=renderer.domElement.width/Math.max(1,renderer.domElement.height);
              camera.updateProjectionMatrix();
              camera.position.set(x-heading.x*9,2.5,z-heading.z*9);
              camera.lookAt(x+heading.x*25,1.6,z+heading.z*25);
              previewFleet.update(0,{x,z},camera,renderer.domElement.height);
              park.update(0,0,{x,z,speed:0,heading:Math.atan2(heading.x,heading.z)},camera);
              if(t===.08)await renderer.compileAsync(scene,camera);
              renderer.render(scene,camera);
            }
          }
          park.update(0,0,initial,camera);
          const previews=new T.Group();
          for(const kind of ['car','truck','bus']){
            const preview=trafficVehicle(createImportedTraffic(kind,0x708397,false,0));
            preview.setCabinView(true);previews.add(preview.rig);
          }
          // Compile cabin surfaces while cars are still preloading. No runtime asset requests.
          await renderer.compileAsync(previews,camera,scene);
        } finally {
          renderer.setViewport(viewport);renderer.setScissor(scissor);renderer.setScissorTest(scissorTest);
          park.root.visible=false;
          scene.environment=environment;scene.background=background;scene.fog=fog;
          renderer.shadowMap.enabled=shadows;renderer.shadowMap.type=shadowType;
          for(const [light,visible] of lights)light.visible=visible;
        }
        preparedFleet=previewFleet;
      })().catch(error=>{
        try {finishTracking();} catch {}
        park?.dispose();park=null;preparation=null;
        throw error;
      });
    }
    await preparation;
    if(!preparedFleet){
      preparedFleet=createWorldVehicles(park,members,starter);
      await preparedFleet.prepareDetail(progress);
    }
  }

  function closestVehicle() {
    if(!walker)return;
    const available=[...fleet.nearby(walker,model),...park.trafficAt(walker)
      .filter(({car})=>Math.abs(car.velocity)<3.1)];
    let candidate,best=4.45;
    for(const item of available){
      const distance=Math.hypot(item.x-walker.x,item.z-walker.z);
      if(distance<best){candidate=item;best=distance;}
    }
    return candidate;
  }
  function removeExitActor() {
    if(!exitActor)return;
    exitActor.group.traverse(object=>{if(object.isSkinnedMesh)object.skeleton.dispose();});
    exitActor.group.removeFromParent();exitActor=null;
  }
  function cancelEntry() {removeExitActor();entry=null;}
  function enterVehicle({slot,car,x,z}) {
    if(car?.claimed||entry)return;
    if(car){car.claimed=true;car.group.visible=false;}
    const heading=slot?.model.rig.rotation.y??car.group.rotation.y;
    const old=[...fleet.parked,...fleet.moving].find(item=>item.model===model);
    if(old)old.driving=false;
    else fleet.parked.push({model,id:vehicleId,name:modelText.textContent});
    const type=car?.type??(car?.halfLength>3.2?'truck':'car');
    const vehicle=slot?.model??trafficVehicle(car);
    if(car){park.root.add(vehicle.rig);vehicle.rig.userData.claimedVehicle=true;}
    const occupied=car?car.occupied!==false:slot.driving;
    if(slot)slot.driving=false;
    const next={vehicle,id:slot?.id??'traffic-'+type,name:slot?.name??({car:'City car',truck:'Delivery truck',bus:'City bus'})[type],x,z,heading};
    if(occupied&&peopleReady[11]){
      removeExitActor();
      const group=new T.Group();park.root.add(group);
      const side=Math.cos(heading)*(walker.x-x)-Math.sin(heading)*(walker.z-z)>0?-1:1;
      group.position.set(x+Math.cos(heading)*side*1.31,0,z-Math.sin(heading)*side*1.31);
      group.rotation.y=heading+side*Math.PI/2;
      const detail=createPedestrianDetail(peopleReady[11],group,.5);detail.figure.visible=true;
      exitActor={group,detail,age:0,x:group.position.x,z:group.position.z,heading:group.rotation.y};
      entry={next,remaining:.72};
      vehicle.rig.position.set(x,.025,z);vehicle.rig.rotation.y=heading;vehicle.rig.visible=true;
    } else finishEntry(next);
  }
  function finishEntry({vehicle,id,name,x,z,heading}) {
    setBrakeLights(false,true);brakeMaterials.clear();
    driver?.rig.removeFromParent();cabinLighting?.root.removeFromParent();
    for(const light of headlights){light.removeFromParent();light.target.removeFromParent();}
    leaveFootMode();
    installVehicle(vehicle,id,name);
    for(const light of headlights)light.visible=night||raining;
    state={x,z,heading,speed:0,steering:0,wheelRotation:0,spec,halfWidth:model.halfWidth,halfLength:model.halfLength};
    model.rig.position.set(x,.025,z);model.rig.rotation.set(0,heading,0);model.rig.updateMatrixWorld(true);
    chaseHeading=heading;suspension=createSuspension();positionCamera(0);clearControls();
    audio.start().catch(error=>console.warn('Audio unavailable',error));
  }
  function animateEntry(dt) {
    if(exitActor){
      const actor=exitActor;
      actor.age+=dt;
      const distance=Math.max(0,actor.age-.13)*2.15;
      actor.group.position.set(actor.x+Math.sin(actor.heading)*distance,0,actor.z+Math.cos(actor.heading)*distance);
      actor.group.rotation.z=Math.sin(Math.min(Math.PI,actor.age*5.8))*.23;
      actor.detail.update(dt,1,2.15);
      if(actor.age>3.1)removeExitActor();
    }
    if(entry){
      entry.remaining-=dt;
      if(entry.remaining<=0){
        const {next}=entry;entry=null;finishEntry(next);
      }
    }
  }

  function leaveFootMode() {
    walker?.figure.traverse(object=>{if(object.isSkinnedMesh)object.skeleton.dispose();});
    walker?.figure.removeFromParent();
    walker=null;
    avatar=null;
    walkButton.disabled=false;
    walkSite.textContent='';
    if(driver)driver.rig.visible=true;
    ui.removeAttribute('data-walking');
    walkButton.setAttribute('aria-pressed','false');
    ui.querySelector('[data-camera]').disabled=false;
    setDriveIcon(walkButton,'walk','Get out of the car · F');
  }
  function toggleWalk() {
    if(!running||paused||entry)return;
    if(walker) {
      if(Math.hypot(walker.x-state.x,walker.z-state.z)<=3.15){
        leaveFootMode();positionCamera(0);
        audio.start().catch(error=>console.warn('Audio unavailable',error));
      } else {
        const target=closestVehicle();
        if(target)enterVehicle(target);
      }
    } else {
      if(Math.abs(state.speed)>.65)return;
      const offset=new T.Vector3(Math.cos(state.heading),0,-Math.sin(state.heading));
      const candidate=[-1.9,1.9,-2.5,2.5].map(side=>({x:state.x+offset.x*side,z:state.z+offset.z*side}))
        .find(point=>!park.collision(point.x,point.z));
      if(!candidate)return;
      if(cabin)toggleView();
      walker={...candidate,heading:state.heading,speed:0,pace:0,turn:state.heading};
      state.speed=state.slideX=state.slideZ=state.yawRate=state.impactYaw=0;
      if(driver)driver.rig.visible=false;
      audio.stop();setBrakeLights(false);interactionButton.hidden=true;
      ui.setAttribute('data-walking','');
      walkButton.setAttribute('aria-pressed','true');
      ui.querySelector('[data-camera]').disabled=true;
      setDriveIcon(walkButton,'chase','Get back in the car · F');
      const figure=new T.Group();figure.position.set(walker.x,0,walker.z);park.root.add(figure);
      walker.figure=figure;
      if(heroAsset){
        avatar=createPedestrianDetail(heroAsset,figure,.45);
        avatar.figure.visible=true;avatar.update(0,0,0);
      }

    }
    clearControls();
    minimap.update(performance.now(),walker??state,true);
  }
  function stepOnFoot(now,delta,controls) {
    const movement=controls.forward-controls.reverse;
    walker.heading+=controls.steer*delta*1.92;
    const targetSpeed=movement*(keys.has('ShiftLeft')||keys.has('ShiftRight')?2.18:1.52);
    walker.pace=T.MathUtils.lerp(walker.pace,targetSpeed,1-Math.exp(-delta*9.5));
    const distance=walker.pace*delta;
    const nextX=walker.x+Math.sin(walker.heading)*distance,nextZ=walker.z+Math.cos(walker.heading)*distance;
    walker.speed=0;
    if(!park.walkingBlocked(nextX,nextZ)){
      walker.x=nextX;walker.z=nextZ;walker.speed=walker.pace;
    } else {
      walker.pace=0;
    }
    const rotation=walker.heading+(walker.pace<-.08?Math.PI:0);
    const turn=rotation-walker.turn;
    walker.turn+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-delta*13));
    const site=park.footSite(walker);
    const floor=site&&Math.abs(walker.x-site.center.x)<9.2?.13:0;
    walker.figure.position.set(walker.x,floor,walker.z);
    walker.figure.rotation.y=walker.turn;
    avatar?.update(delta,Math.abs(walker.speed)/1.52,1.52);
    const sin=Math.sin(walker.heading),cos=Math.cos(walker.heading);
    const chase=avatar?3.35:.16;
    let clear=chase;
    for(let distance=.25;distance<=chase;distance+=.24){
      const height=floor+1.62+distance*.19;
      if(!park.cameraBlocked(walker.x-sin*distance,walker.z-cos*distance,.17,height))continue;
      clear=Math.max(.18,distance-.17);break;
    }
    if(avatar)avatar.figure.visible=clear>.49;
    camera.position.set(walker.x-sin*clear,floor+1.62+clear*.19,walker.z-cos*clear);
    camera.lookAt(walker.x+sin*3.9,1.46,walker.z+cos*3.9);
    const ownCar=Math.hypot(walker.x-state.x,walker.z-state.z)<=3.15;
    const target=ownCar?null:closestVehicle();
    walkButton.disabled=!!entry||(!ownCar&&!target);
    interactionButton.hidden=!site;
    const occupied=target&&(target.slot?.driving||target.car&&target.car.occupied!==false);
    const siteLabel=site?site.name+' · E':target?(occupied?'Take vehicle · F':'Enter vehicle · F'):'';
    if(walkSite.textContent!==siteLabel)walkSite.textContent=siteLabel;
    if(site&&interactionButton.title!==siteLabel)setDriveIcon(interactionButton,site.kind==='hostel'?'bed':'shop',siteLabel);
    park.update(elapsed,delta,walker,camera);
    minimap.update(now,walker);
  }
  function paintProperty(message='') {
    const owned=propertyWallet.owned.includes(currentProperty.id);
    propertyName.textContent=currentProperty.name;
    propertyFunds.textContent='In-game balance '+currency.format(propertyWallet.cash);
    buyProperty.textContent=owned?'Owned':'Buy property · '+currency.format(currentProperty.price);
    buyProperty.disabled=owned||propertyWallet.cash<currentProperty.price;
    buyService.textContent=owned?currentProperty.ownedService:currentProperty.service;
    buyService.disabled=!owned&&propertyWallet.cash<currentProperty.servicePrice;
    propertyStatus.textContent=message;
  }
  function interact() {
    if(!walker){interactSession(session,park.interaction?.(state),state.speed);return;}
    const site=park.footSite(walker);
    if(!site||propertyDialog.open)return;
    currentProperty=site;clearControls();paintProperty();propertyDialog.showModal();
  }
  function updateHostelAccess() {
    park.setPropertyAccess(propertyWallet.stays>0||propertyWallet.owned.includes('crossing-hostel'));
  }
  function propertyAction(action) {
    if(!walker||!currentProperty)return;
    const result=transactProperty(propertyWallet,currentProperty,action);
    if(result.changed){
      savePropertyWallet(localStorage,propertyWallet);
      updateHostelAccess();
    }
    paintProperty(result.message);
  }
  buyProperty.addEventListener('click',()=>propertyAction('buy'));
  buyService.addEventListener('click',()=>propertyAction('service'));
  ui.querySelector('[data-property-close]').addEventListener('click',()=>propertyDialog.close());
  propertyDialog.addEventListener('close',()=>{
    currentProperty=undefined;clearControls();document.querySelector('#car').focus({preventScroll:true});
  });
  walkButton.addEventListener('click',toggleWalk);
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
  ui.querySelector('[data-pause]').addEventListener('click',()=>pause());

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
    if(!running||propertyDialog.open) return;
    if(!settingsPanel.hidden){if(event.code==='Escape'){event.preventDefault();closePanels();}return;}
    if(paused&&event.code!=='Escape')return;
    if(event.code==='Space'&&event.target instanceof HTMLButtonElement)return;
    const action={Escape:end,KeyC:toggleView,KeyR:reset,KeyE:interact,KeyF:toggleWalk};
    if(action[event.code]) {
      event.preventDefault();
      if(!event.repeat) action[event.code]();
      return;
    }
    if(!['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','KeyH','ShiftLeft','ShiftRight'].includes(event.code)) return;
    event.preventDefault();
    keys.add(event.code);
    if(event.code==='KeyH'&&!walker) audio.setHorn(true);
  });
  window.addEventListener('keyup',event=>{
    keys.delete(event.code);
    if(event.code==='KeyH') audio.setHorn(false);
  });
  window.addEventListener('blur',()=>pause('Drive paused while the window was out of focus.'));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause('Drive paused while the tab was hidden.');});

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
      const trafficCabin=!!model.setCabinView;
      const wideCabin=trafficCabin&&model.halfLength>4;
      camera.position.set(driverX*(wideCabin?.72:trafficCabin?.91:1),eyeHeight,eyeDepth-(wideCabin?.23:trafficCabin?.16:0)).applyMatrix4(model.rig.matrixWorld);
      forward.set(Math.sin(state.heading),0,Math.cos(state.heading));
      lookTarget.copy(camera.position).addScaledVector(forward,15);
      const lateral=(state.yawRate??0)*state.speed;
      cabinSway=T.MathUtils.lerp(cabinSway,T.MathUtils.clamp(lateral*.003,-.035,.035),1-Math.exp(-delta*5));
      camera.position.addScaledVector(new T.Vector3(forward.z,0,-forward.x),cabinSway);
      lookTarget.y-=trafficCabin?2.65:.7;
    } else {
      const difference=state.heading-chaseHeading;
      const shortestTurn=Math.atan2(Math.sin(difference),Math.cos(difference));
      chaseHeading+=shortestTurn*(1-Math.exp(-delta*8));
      forward.set(Math.sin(chaseHeading),0,Math.cos(chaseHeading));
      const pace=Math.min(1,Math.abs(state.speed)/(spec.topKmh/3.6));
      const portrait=camera.aspect<1;
      const distance=(portrait?7.4:5.9)+pace*.45+Math.max(0,(model.halfLength??2.3)-2.3)*1.31;
      camera.position.copy(model.rig.position).addScaledVector(forward,-distance);
      camera.position.y+=Math.max(2.35,(model.height??1.4)+.99);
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
    const delta=previous===undefined?0:Math.min((now-previous)/1000,.10);
    previous=now;
    if(width!==renderWidth||height!==renderHeight){renderWidth=width;renderHeight=height;quality.resize(width,height);pausedFrameDrawn=false;}
    const frozen=paused||!settingsPanel.hidden||propertyDialog.open;
    if(frozen&&pausedFrameDrawn)return true;
    if(!frozen)quality.sample(now);
    if(cabin)model.beginMirrorFrame?.();
    camera.aspect=width/height;
    camera.fov=T.MathUtils.lerp(camera.fov,walker?61:cabin?(model.setCabinView?66:61):49+Math.min(5,Math.abs(state.speed)*.045),1-Math.exp(-delta*3));
    camera.updateProjectionMatrix();
    if(!frozen) {
      elapsed+=delta;
      fleet.update(delta,walker??state,camera,renderer.domElement.height,model);
      animateEntry(delta);
      const controls=input();
      if(walker) {
        stepOnFoot(now,delta,controls);
        renderer.render(scene,camera);
        return true;
      }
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
        const probe=model.halfLength>3?model.halfLength-.65:1.21;
        const noseX=Math.sin(state.heading)*probe,noseZ=Math.cos(state.heading)*probe;
        return fleet.blocked(x,z,model)||park.collision(x,z)||park.collision(x+noseX,z+noseZ)||park.collision(x-noseX,z-noseZ);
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
      model.spin?.(state.wheelRotation,state.steering);
      model.rig.updateMatrixWorld(true);
      positionCamera(delta);
      tyreTrail.update(delta,state,raining,paved,camera);
      park.update(elapsed,delta,state,camera);
      walkButton.disabled=Math.abs(state.speed)>.65;
      minimap.update(now,state);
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
    pausedFrameDrawn=frozen;
    return true;
  }
  return {prepare,begin,end,frame,pause,unlockAudio:()=>audio.unlock().catch(error=>console.warn('Audio unavailable',error)),
    graphicsInterrupted,graphicsRestored,renderInterrupted,get running(){return running;}};
}
