import * as T from './vendor/three.module.js';
import {preparedAsset,billboardFiles} from './simulator-assets.js';

const campaigns=[
 ['NORTH LINE','RAIL','Take the scenic route','Weekend service','The city, connected','One stop closer','Ride after dark'],
 ['ORBIT','SCIENCE','Earth from above','Our changing planet','Beyond the horizon','The light show','A different orbit'],
 ['RIVET','RUNNING','Own the morning','Built for the long run','Meet at first light','Find your stride','Keep moving'],
 ['HARBOUR','TRAVEL','Stay a little longer','Rooms by the river','The weekend is yours','Take the ferry','Check in, tune out'],
 ['SUNDAY','COFFEE','Fresh every morning','The first pour','A cup on the corner','Take a moment','Roasted this week'],
 ['INTERVAL','MUSIC','Doors at eight','Live tonight','Turn it up','The midnight set','Hear the city'],
 ['WILLOW','OUTDOORS','Find your trail','Get out there','The miles in between','Toward the mountains','A weekend outside'],
 ['JUNCTION','MOTOR','Go your own way','A better road ahead','Made for the miles','Leave the city lights','Ready when you are'],
 ['FIELDWORK','DESIGN','Make something good','Tools for ideas','Details make it','A new angle','Start with a sketch'],
 ['ORCHARD','FOOD','Good things in season','From our local farms','Fresh on the corner','A better lunch','Picked this morning'],
 ['MERCURY','CINEMA','An evening in motion','The premiere','Showtime tonight','Next on screen','On the big screen'],
 ['COMMONS','ARTS','A city of ideas','Meet the artists','Free gallery hours','Open late tonight','Made around here'],
 ['EVERGREEN','STYLE','A coat for the city','Made to be worn','The new collection','A fresh layer','Take the long way'],
 ['ECHO','AUDIO','Hear more clearly','Your world, in stereo','Carry the sound','Made for the commute','Find a new favorite'],
 ['BRICKYARD','GAMES','Play after work','A whole new world','Bring your friends','Friday tournament','One more round'],
 ['SEVENTH','THEATRE','The curtain rises','Broadway tonight','The show goes on','Last seats tonight','Opening this Friday'],
 ['CURRENT','WEATHER','Above the clouds','Conditions this hour','Clear skies ahead','A look at the Sun','Look up tonight'],
 ['KITE','MARKET','Local goods daily','Open until late','Fresh in this week','A corner worth knowing','Come on in'],
 ['MERIDIAN','BOOKS','Take a story home','The next chapter','Something to read','Fresh from the press','An evening with authors'],
 ['CITYLIGHT','EVENTS','Tonight in the square','Free outdoor shows','Meet me downtown','The city is open','Out after sunset']
];
const palettes=[['#111b47','#3855b9','#f7ad52'],['#0a3937','#216e60','#a1f8bc'],['#481820','#9d3038','#ffda95'],
 ['#28234f','#7649aa','#ffd9ff'],['#163141','#2f5e77','#82eafa'],['#2e202d','#af4d60','#fff0d5']];
const films=billboardFiles.map((file,i)=>[file,[
 'EARTH FROM ABOVE','AURORA WATCH','THE ACTIVE SUN','PLANET IN MOTION','EARTH AT DAYBREAK','SPACE WEATHER'
][i]]);
export const creativeCount=campaigns.reduce((count,entry)=>count+entry.length-2,0);

function createFilm([file,title]) {
 const video=document.createElement('video');
 video.src=preparedAsset('/assets/drive/billboards/'+file+'.mp4');
 video.muted=true;video.playsInline=true;video.loop=true;video.preload='none';
 return {video,title,requested:false};
}

export function createBillboardNetwork() {
 const channels=[],media=[];
 const bounds=new T.Sphere();
 let timeAtDraw=-1;
 function make(width,height) {
  const canvas=document.createElement('canvas');
  const ratio=width/height;
  canvas.width=384;canvas.height=Math.round(T.MathUtils.clamp(384/ratio,128,512));
  const context=canvas.getContext('2d');
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
  const material=new T.MeshBasicMaterial({map:texture,toneMapped:false});
  const channel={index:channels.length,canvas,context,texture,mesh:null};
  channels.push(channel);
  return {material,attach(mesh){channel.mesh=mesh;}};
 }
 function paint(channel,time) {
  const {canvas,context:ctx,texture,index}=channel;
  const interval=8.7+(index%4)*.55,local=time+index*1.23,phase=local%interval,cycle=Math.floor(local/interval);
  const id=(index+cycle*31)%creativeCount,campaign=campaigns[Math.floor(id/5)];
  const [name,category]=campaign,pitch=campaign[2+id%5];
  const colors=palettes[(id+Math.floor(id/7))%palettes.length];
  const [dark,bright,ink]=colors,w=canvas.width,h=canvas.height;
  const fade=Math.min(1,.72+Math.min(phase,interval-phase)*.82),t=phase*.21;
  const useFilm=(index+cycle)%4===2;
  const filmIndex=(index*5+cycle)%films.length;
  let clip;
  if(useFilm&&typeof HTMLVideoElement!=='undefined') {
   clip=media[filmIndex]??=createFilm(films[filmIndex]);
   if(!clip.requested){clip.requested=true;clip.video.play().catch(()=>{clip.requested=false;});}
  }
  ctx.globalAlpha=1;
  const gradient=ctx.createLinearGradient(0,0,w,h);
  gradient.addColorStop(0,dark);gradient.addColorStop(1,bright);
  ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);

  if(clip?.video.readyState>=2) {
   const video=clip.video,sourceRatio=video.videoWidth/video.videoHeight;
   const imageWidth=Math.max(w,h*sourceRatio),imageHeight=imageWidth/sourceRatio;
   ctx.drawImage(video,(w-imageWidth)/2,(h-imageHeight)/2,imageWidth,imageHeight);
   const shade=ctx.createLinearGradient(0,h*.37,0,h);
   shade.addColorStop(0,'#0c152200');shade.addColorStop(1,'#101626e8');
   ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
   ctx.fillStyle='#ffffff';ctx.font='900 '+Math.max(22,h*.13)+'px system-ui';
   ctx.textAlign='left';ctx.fillText(clip.title,17,h*.82,w-34);
   ctx.fillStyle=ink;ctx.font='800 13px system-ui';ctx.fillText('NIGHT SKY · FILM SERIES',18,h*.92,w-36);
  } else {
   const style=id%5;
   ctx.save();
   ctx.globalAlpha=.30;
   ctx.strokeStyle=ink;ctx.fillStyle=ink;
   if(style===0) {
    for(let i=0;i<8;i++){
     ctx.lineWidth=1+i*.64;ctx.beginPath();
     ctx.arc(w*.79,h*.38,22+i*12+t*5,(t+i*.19)%.8,t+Math.PI*1.23);ctx.stroke();
    }
   } else if(style===1) {
    for(let i=0;i<13;i++)ctx.fillRect(i*34-w*.24+t*38,h*.33+Math.sin(i*1.52+t)*h*.16,8,h*.70);
   } else if(style===2) {
    for(let i=0;i<6;i++){
     const x=w*(.25+i*.133)+Math.cos(t+i*.57)*18;
     ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,h*1.07);ctx.lineTo(x+w*.35,-h*.08);ctx.stroke();
    }
   } else if(style===3) {
    for(let i=0;i<6;i++){
     const s=13+i*11+t*7;
     ctx.lineWidth=2;ctx.strokeRect(w*.7-s*.5,h*.3-s*.5,s,s);
    }
   } else {
    ctx.translate(w*.76,h*.44);ctx.rotate(t*.48);
    for(let i=0;i<10;i++){ctx.rotate(Math.PI/5);ctx.fillRect(21,0,54+Math.sin(t+i)*10,2.8);}
   }
   ctx.restore();
   ctx.fillStyle=ink;ctx.textAlign='left';
   ctx.globalAlpha=fade;
   ctx.fillRect(17,h*.13,w*.105,3);
   ctx.font='750 '+Math.max(12,h*.09)+'px system-ui';
   ctx.fillText(category,17,h*.30,w-34);
   ctx.font=(style===4?'italic 900 ':'900 ')+Math.min(66,h*.31)+'px system-ui';
   ctx.fillText(name,17,h*.61,w-34);
   ctx.fillStyle='#ffffff';
   ctx.font='700 '+Math.max(14,h*.108)+'px system-ui';
   ctx.fillText(pitch,18,h*.83,w-36);
  }
  ctx.globalAlpha=1;texture.needsUpdate=true;
 }
 function update(time,frustum) {
  if(timeAtDraw>=0&&time>=timeAtDraw&&time-timeAtDraw<.09)return;
  timeAtDraw=time;
  for(const channel of channels){
   const mesh=channel.mesh;
   mesh.updateWorldMatrix(true,false);
   if(!mesh.geometry.boundingSphere)mesh.geometry.computeBoundingSphere();
   bounds.copy(mesh.geometry.boundingSphere).applyMatrix4(mesh.matrixWorld);
   // Nonvisible screens advance on the same playback clock without uploading a canvas.
   if(channel.last===undefined||!frustum||frustum.intersectsSphere(bounds)){
    paint(channel,time);channel.last=time;
   }
  }
 }
 function stop() {
  for(const item of media)if(item){item.video.pause();item.requested=false;}
 }
 return {make,update,stop};
}
