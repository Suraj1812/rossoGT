import {preparedAsset} from './simulator-assets.js';
export function createDriveAudio() {
  let context;
  let master;
  let engine;
  let engineGain;
  let engineBuffer,road,roadGain,roadFilter,roadBuffer,impactBuffer;
  let lastImpact=-Infinity;
  let horn;
  let muted = false;
  let active = false;
  let generation = 0;

  function ensureContext() {
    if(!context) {
      context=new AudioContext();master=context.createGain();
      master.gain.value=muted?0:.7;master.connect(context.destination);
    }
  }

  function unlock() {
    ensureContext();
    return context.resume();
  }

  function prepare() {
    ensureContext();
    if(!engineBuffer)engineBuffer=fetch(preparedAsset('/assets/drive/engine.wav')).then(async response=>{
      if(!response.ok)throw new Error('Engine recording unavailable');
      return context.decodeAudioData(await response.arrayBuffer());
    }).catch(error=>{engineBuffer=undefined;throw error;});
    return engineBuffer;
  }

  async function start() {
    active = true;
    const token = ++generation;
    await unlock();
    if(engine) return;
    try {
      const buffer=await prepare();
      if(!active || token!==generation) return;
      engine = context.createBufferSource();
      engine.buffer = buffer;
      engine.loop = true;
      engineGain = context.createGain();
      engineGain.gain.value = .14;
      engine.connect(engineGain).connect(master);
      engine.start();
      if(!roadBuffer){
        roadBuffer=context.createBuffer(1,context.sampleRate,context.sampleRate);
        const samples=roadBuffer.getChannelData(0);
        for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
      }
      road=context.createBufferSource();road.buffer=roadBuffer;road.loop=true;
      roadGain=context.createGain();roadGain.gain.value=0;
      roadFilter=context.createBiquadFilter();roadFilter.type='lowpass';
      road.connect(roadFilter).connect(roadGain).connect(master);road.start();
    } catch(error) {
      console.warn('Engine audio could not start',error);
    }
  }

  function stopHorn() {
    if(!horn) return;
    const old = horn;
    horn = undefined;
    old.gain.gain.setTargetAtTime(0,context.currentTime,.025);
    for(const oscillator of old.oscillators) oscillator.stop(context.currentTime+.15);
  }

  function setHorn(pressed) {
    if(!pressed || !active || !context) {
      stopHorn();
      return;
    }
    if(horn) return;
    const gain = context.createGain();
    gain.gain.value = .075;
    gain.connect(master);
    const oscillators = [392,494].map(frequency=>{
      const oscillator = context.createOscillator();
      oscillator.type = 'sawtooth';
      oscillator.frequency.value = frequency;
      oscillator.connect(gain);
      oscillator.start();
      return oscillator;
    });
    horn = {gain,oscillators};
  }

  function impact(speed,cabin) {
    if(!context||!active||speed<1.4||context.currentTime-lastImpact<.16)return;
    lastImpact=context.currentTime;
    if(!impactBuffer){
      const rate=context.sampleRate;
      impactBuffer=context.createBuffer(1,Math.ceil(rate*.52),rate);
      const samples=impactBuffer.getChannelData(0);
      let low=0;
      for(let i=0;i<samples.length;i++){
        const t=i/rate,noise=Math.random()*2-1;
        low+=.08*(noise-low);
        samples[i]=.7*Math.sin(2*Math.PI*(69*t-24*t*t))*Math.exp(-t*17)
          +low*Math.exp(-t*12)+noise*.31*Math.exp(-t*23);
      }
    }
    const source=context.createBufferSource(),gain=context.createGain();
    source.buffer=impactBuffer;source.playbackRate.value=.9+Math.random()*.22;
    gain.gain.value=Math.min(.77,.10+speed*.018)*(cabin?.63:1);
    source.connect(gain).connect(master);
    source.onended=()=>{source.disconnect();gain.disconnect();};
    source.start();
  }

  function update(revs,throttle,speed=0,wet=false,paved=true,cabin=false) {
    if(!engine || !active) return;
    const pace=Math.min(1,Math.abs(speed)/45);
    roadGain.gain.setTargetAtTime(pace*(paved?(wet?.15:.063):.19)*(cabin?.54:1),context.currentTime,.13);
    roadFilter.frequency.setTargetAtTime((paved?(wet?3600:1400):760)*(cabin?.58:1),context.currentTime,.13);
    engine.playbackRate.setTargetAtTime(.65+revs*1.25,context.currentTime,.13);
    engineGain.gain.setTargetAtTime(.11+revs*.23+throttle*.06,context.currentTime,.12);
  }

  function stop() {
    active = false;
    generation++;
    stopHorn();
    road?.stop();road?.disconnect();roadFilter?.disconnect();roadGain?.disconnect();road=undefined;
    engine?.stop();engine?.disconnect();engineGain?.disconnect();
    engine = undefined;
    context?.suspend();
  }

  function toggleMute() {
    muted = !muted;
    if(master) master.gain.setTargetAtTime(muted?0:.7,context.currentTime,.04);
    return muted;
  }
  return {prepare,start,stop,update,impact,setHorn,toggleMute,unlock};
}
