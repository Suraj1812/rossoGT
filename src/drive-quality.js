const presets={
  high:{ratio:1.5,shadow:1536,foliageShadows:true,rain:4600},
  balanced:{ratio:1.15,shadow:1024,foliageShadows:false,rain:3200},
  performance:{ratio:.85,shadow:512,foliageShadows:false,rain:2000}
};
export function createDriveQuality(renderer,park,button,{mode:initialMode='auto'}={}) {
  const compact=matchMedia('(pointer: coarse)').matches;
  const order=['high','balanced','performance'];
  let mode=initialMode,tier=mode==='auto'?(compact?1:0):order.indexOf(mode),width=1,height=1;
  let samples=0,total=0,warmup=1500;
  let previous=0;
  function apply() {
    const preset=presets[order[tier]];
    renderer.setPixelRatio(Math.min(devicePixelRatio,preset.ratio));
    renderer.setSize(width,height,false);
    park.quality(preset);
    button.textContent=mode==='auto'?'Auto':order[tier][0].toUpperCase()+order[tier].slice(1);
    button.setAttribute('aria-label','Graphics quality: '+button.textContent+'. Click to change.');
  }
  function resize(w,h) {width=w;height=h;apply();}
  function cycle() {
    mode=({auto:'high',high:'balanced',balanced:'performance',performance:'auto'})[mode];
    tier=mode==='auto'?(compact?1:0):order.indexOf(mode);
    warmup=1500;samples=0;total=0;apply();
  }
  function sample(now) {
    const milliseconds=previous?now-previous:0;previous=now;
    if(mode!=='auto'||milliseconds<=0||milliseconds>1000)return;
    if(warmup>0){warmup-=milliseconds;return;}
    total+=milliseconds;samples++;
    if(total<2400||samples<12)return;
    const average=total/samples;
    if(average>(compact?29:23)&&tier<2){tier++;apply();warmup=1800;}
    samples=0;total=0;
  }
  button.addEventListener('click',cycle);
  return {resize,sample,prepare:()=>park.quality(presets[order[tier]]),setPark(next){park=next;apply();},reset(){previous=0;warmup=1500;},get label(){return order[tier];}};
}
