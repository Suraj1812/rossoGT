var cf=0,Rh=1,lf=2;var Ch=1,mc=2,yi=3,ni=0,dn=1,Ht=2,zi=0,xs=1,Fs=2,Ih=3,Ph=4,hf=5,$i=100,uf=101,df=102,ff=103,pf=104,mf=200,gf=201,bf=202,xf=203,qo=204,jo=205,yf=206,_f=207,vf=208,Mf=209,Sf=210,wf=211,Tf=212,Af=213,Ef=214,gc=0,bc=1,xc=2,ys=3,yc=4,_c=5,vc=6,Mc=7,Sc=0,Rf=1,Cf=2,Gi=0,If=1,Pf=2,Lf=3,wc=4,Df=5,Uf=6,Ff=7,fh="attached",Nf="detached",Lh=300,Ns=301,Os=302,Bs=303,Tc=304,Qa=306,hn=1e3,qn=1001,Mr=1002,un=1003,Ac=1004;var ks=1005;var Kt=1006,Or=1007;var In=1008;var ii=1009,Dh=1010,Uh=1011,Br=1012,Ec=1013,ss=1014,yn=1015,zn=1016,Rc=1017,Cc=1018,kr=1020,Fh=35902,Nh=35899,Oh=1021,Bh=1022,Gn=1023,Sr=1026,zr=1027,Ic=1028,Pc=1029,kh=1030,Lc=1031;var Dc=1033,eo=33776,to=33777,no=33778,io=33779,Uc=35840,Fc=35841,Nc=35842,Oc=35843,Bc=36196,kc=37492,zc=37496,Gc=37808,Hc=37809,Vc=37810,Wc=37811,Xc=37812,qc=37813,jc=37814,Yc=37815,Kc=37816,Jc=37817,Zc=37818,$c=37819,Qc=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,al=36285,ol=36286;var _s=2300,vs=2301,Xo=2302,ph=2400,mh=2401,gh=2402,Of=2500;var zh=0,so=1,Gr=2,Bf=3200,kf=3201;var cl=0,zf=1,si="",bt="srgb",nn="srgb-linear",ba="linear",Nt="srgb";var gs=7680;var bh=519,Gf=512,Hf=513,Vf=514,Gh=515,Wf=516,Xf=517,qf=518,jf=519,Yo=35044,Hi=35048;var Hh="300 es",ti=2e3,xa=2001;var Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=1234567,fa=Math.PI/180,Ms=180/Math.PI;function jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Vh(i,e){return(i%e+e)%e}function jm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ym(i,e,t){return i!==e?(t-i)/(e-i):0}function pa(i,e,t){return(1-t)*i+t*e}function Km(i,e,t,n){return pa(i,e,1-Math.exp(-t*n))}function Jm(i,e=1){return e-Math.abs(Vh(i,e*2)-e)}function Zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function eg(i,e){return i+Math.random()*(e-i)}function tg(i){return i*(.5-Math.random())}function ng(i){i!==void 0&&(bd=i);let e=bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ig(i){return i*fa}function sg(i){return i*Ms}function rg(i){return(i&i-1)===0&&i!==0}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function og(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mt={DEG2RAD:fa,RAD2DEG:Ms,generateUUID:jn,clamp:ut,euclideanModulo:Vh,mapLinear:jm,inverseLerp:Ym,lerp:pa,damp:Km,pingpong:Jm,smoothstep:Zm,smootherstep:$m,randInt:Qm,randFloat:eg,randFloatSpread:tg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:rg,ceilPowerOfTwo:ag,floorPowerOfTwo:og,setQuaternionFromProperEuler:cg,normalize:Ft,denormalize:ei},ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=y;return}if(u!==y||c!==d||l!==f||h!==m){let g=1-o,p=c*d+l*f+h*m+u*y,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),T=Math.atan2(S,p*x);g=Math.sin(g*T)/S,o=Math.sin(o*T)/S}let b=o*x;if(c=c*g+d*b,l=l*g+f*b,h=h*g+m*b,u=u*g+y*b,g===1-o){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new P,xd=new en,pt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],y=s[0],g=s[3],p=s[6],x=s[1],_=s[4],b=s[7],S=s[2],T=s[5],R=s[8];return r[0]=a*y+o*x+c*S,r[3]=a*g+o*_+c*T,r[6]=a*p+o*b+c*R,r[1]=l*y+h*x+u*S,r[4]=l*g+h*_+u*T,r[7]=l*p+h*b+u*R,r[2]=d*y+f*x+m*S,r[5]=d*g+f*_+m*T,r[8]=d*p+f*b+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new pt;function Wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){let i=wr("canvas");return i.style.display="block",i}var yd={};function Tr(i){i in yd||(yd[i]=!0,console.warn(i))}function Kf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _d=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){let i={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nn]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:_d,fromXYZ:vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:_d,fromXYZ:vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var yt=lg();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=wr("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hg=0,Ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bl(s[a].image)):r.push(Bl(s[a]))}else r=Bl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ug=0,kl=new P,rn=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qn,s=qn,r=Kt,a=In,o=Gn,c=ii,l=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=jn(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Lh;rn.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,b=(f+1)/2,S=(p+1)/2,T=(h+d)/4,R=(u+y)/4,E=(m+g)/4;return _>b&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=R/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=R/r,s=E/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new rn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),go.subVectors(this.max,ta),sr.subVectors(e.a,ta),rr.subVectors(e.b,ta),ar.subVectors(e.c,ta),qi.subVectors(rr,sr),ji.subVectors(ar,rr),ds.subVectors(sr,ar);let t=[0,-qi.z,qi.y,0,-ji.z,ji.y,0,-ds.z,ds.y,qi.z,0,-qi.x,ji.z,0,-ji.x,ds.z,0,-ds.x,-qi.y,qi.x,0,-ji.y,ji.x,0,-ds.y,ds.x,0];return!zl(t,sr,rr,ar,go)||(t=[1,0,0,0,1,0,0,0,1],!zl(t,sr,rr,ar,go))?!1:(bo.crossVectors(qi,ji),t=[bo.x,bo.y,bo.z],zl(t,sr,rr,ar,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new P,new P,new P,new P,new P,new P,new P,new P],Zn=new P,mo=new kt,sr=new P,rr=new P,ar=new P,qi=new P,ji=new P,ds=new P,ta=new P,go=new P,bo=new P,fs=new P;function zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=e.dot(fs),l=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var dg=new kt,na=new P,Gl=new P,Rn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(na,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(Gl)),this.expandByPoint(na.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=new P,Hl=new P,xo=new P,Yi=new P,Vl=new P,yo=new P,Wl=new P,Qi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xo),o=Yi.dot(this.direction),c=-Yi.dot(xo),l=Yi.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hl).addScaledVector(xo,d),f}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){Vl.subVectors(t,e),yo.subVectors(n,e),Wl.crossVectors(Vl,yo);let a=this.direction.dot(Wl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yi.subVectors(this.origin,e);let c=o*this.direction.dot(yo.crossVectors(Yi,yo));if(c<0)return null;let l=o*this.direction.dot(Vl.cross(Yi));if(l<0||c+l>a)return null;let h=-o*Yi.dot(Wl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,m,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,y,g)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,y=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-y*l,t[9]=-o*c,t[2]=y-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,y=l*u;t[0]=d+y*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=y+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,y=l*u;t[0]=d-y*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,y=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=y-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,pg)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ki.crossVectors(n,Nn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ki.crossVectors(n,Nn)),Ki.normalize(),_o.crossVectors(Nn,Ki),s[0]=Ki.x,s[4]=_o.x,s[8]=Nn.x,s[1]=Ki.y,s[5]=_o.y,s[9]=Nn.y,s[2]=Ki.z,s[6]=_o.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],y=n[6],g=n[10],p=n[14],x=n[3],_=n[7],b=n[11],S=n[15],T=s[0],R=s[4],E=s[8],M=s[12],v=s[1],w=s[5],C=s[9],U=s[13],N=s[2],F=s[6],D=s[10],G=s[14],V=s[3],le=s[7],oe=s[11],xe=s[15];return r[0]=a*T+o*v+c*N+l*V,r[4]=a*R+o*w+c*F+l*le,r[8]=a*E+o*C+c*D+l*oe,r[12]=a*M+o*U+c*G+l*xe,r[1]=h*T+u*v+d*N+f*V,r[5]=h*R+u*w+d*F+f*le,r[9]=h*E+u*C+d*D+f*oe,r[13]=h*M+u*U+d*G+f*xe,r[2]=m*T+y*v+g*N+p*V,r[6]=m*R+y*w+g*F+p*le,r[10]=m*E+y*C+g*D+p*oe,r[14]=m*M+y*U+g*G+p*xe,r[3]=x*T+_*v+b*N+S*V,r[7]=x*R+_*w+b*F+S*le,r[11]=x*E+_*C+b*D+S*oe,r[15]=x*M+_*U+b*G+S*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],y=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+y*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+g*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],y=e[13],g=e[14],p=e[15],x=u*g*l-y*d*l+y*c*f-o*g*f-u*c*p+o*d*p,_=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,b=h*y*l-m*u*l+m*o*f-a*y*f-h*o*p+a*u*p,S=m*u*c-h*y*c-m*o*d+a*y*d+h*o*g-a*u*g,T=t*x+n*_+s*b+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=x*R,e[1]=(y*d*r-u*g*r-y*s*f+n*g*f+u*s*p-n*d*p)*R,e[2]=(o*g*r-y*c*r+y*s*l-n*g*l-o*s*p+n*c*p)*R,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*R,e[4]=_*R,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*R,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*R,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*R,e[8]=b*R,e[9]=(m*u*r-h*y*r-m*n*f+t*y*f+h*n*p-t*u*p)*R,e[10]=(a*y*r-m*o*r+m*n*l-t*y*l-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*R,e[12]=S*R,e[13]=(h*y*s-m*u*s+m*n*d-t*y*d-h*n*g+t*u*g)*R,e[14]=(m*o*s-a*y*s-m*n*c+t*y*c+a*n*g-t*o*g)*R,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,y=a*h,g=a*u,p=o*u,x=c*l,_=c*h,b=c*u,S=n.x,T=n.y,R=n.z;return s[0]=(1-(y+p))*S,s[1]=(f+b)*S,s[2]=(m-_)*S,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(d+p))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(m+_)*R,s[9]=(g-x)*R,s[10]=(1-(d+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),a=or.set(s[4],s[5],s[6]).length(),o=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);let l=1/r,h=1/a,u=1/o;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,y;if(c)m=r/(a-r),y=a*r/(a-r);else if(o===ti)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===xa)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,y;if(c)m=1/(a-r),y=a/(a-r);else if(o===ti)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===xa)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new P,$n=new st,fg=new P(0,0,0),pg=new P(1,1,1),Ki=new P,_o=new P,Nn=new P,Md=new st,Sd=new en,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mg=0,wd=new P,cr=new en,Ti=new st,vo=new P,ia=new P,gg=new P,bg=new en,Td=new P(1,0,0),Ad=new P(0,1,0),Ed=new P(0,0,1),Rd={type:"added"},xg={type:"removed"},lr={type:"childadded",child:null},Xl={type:"childremoved",child:null},Lt=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new bn,n=new en,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new pt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(Ad,e)}rotateZ(e){return this.rotateOnAxis(Ed,e)}translateOnAxis(e,t){return wd.copy(e).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(Ad,e)}translateZ(e){return this.translateOnAxis(Ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vo.copy(e):vo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(ia,vo,this.up):Ti.lookAt(vo,ia,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Ti),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),lr.child=e,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xg),Xl.child=e,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new P(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new P,Ai=new P,ql=new P,Ei=new P,hr=new P,ur=new P,Cd=new P,jl=new P,Yl=new P,Kl=new P,Jl=new wt,Zl=new wt,$l=new wt,Ci=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Ai.subVectors(n,t),ql.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(Ai),c=Qn.dot(ql),l=Ai.dot(Ai),h=Ai.dot(ql),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(a,Ei.y),c.addScaledVector(o,Ei.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Jl.setScalar(0),Zl.setScalar(0),$l.setScalar(0),Jl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jl,r.x),a.addScaledVector(Zl,r.y),a.addScaledVector($l,r.z),a}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Ai.subVectors(e,t),Qn.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Qn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,n),ur.subVectors(r,n),jl.subVectors(e,n);let c=hr.dot(jl),l=ur.dot(jl);if(c<=0&&l<=0)return t.copy(n);Yl.subVectors(e,s);let h=hr.dot(Yl),u=ur.dot(Yl);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(hr,a);Kl.subVectors(e,r);let f=hr.dot(Kl),m=ur.dot(Kl);if(m>=0&&f<=m)return t.copy(r);let y=f*l-c*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(ur,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Cd.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Cd,o);let p=1/(g+y+d);return a=y*p,o=d*p,t.copy(n).addScaledVector(hr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=Vh(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ql(a,r,e+1/3),this.g=Ql(a,r,e),this.b=Ql(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Jf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return yt.workingToColorSpace(gn.copy(this),e),Math.round(ut(gn.r*255,0,255))*65536+Math.round(ut(gn.g*255,0,255))*256+Math.round(ut(gn.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=bt){yt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Mo);let n=pa(Ji.h,Mo.h,t),s=pa(Ji.s,Mo.s,t),r=pa(Ji.l,Mo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Ye;Ye.NAMES=Jf;var yg=0,xn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=xs,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=jo,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ii=_g();function _g(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function vg(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ut(i,-65504,65504),Ii.floatView[0]=i;let e=Ii.uint32View[0],t=e>>23&511;return Ii.baseTable[t]+((e&8388607)>>Ii.shiftTable[t])}function Mg(i){let e=i>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[e]+(i&1023)]+Ii.exponentTable[e],Ii.floatView[0]}var es=class{static toHalfFloat(e){return vg(e)}static fromHalfFloat(e){return Mg(e)}},sn=new P,So=new ge,Sg=0,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yo,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yo&&(e.usage=this.usage),e}};var _a=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var va=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wg=0,Wn=new st,eh=new Lt,dr=new P,On=new kt,sa=new kt,ln=new P,dt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wh(e)?va:_a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(On.min,sa.min),On.expandByPoint(ln),ln.addVectors(On.max,sa.max),On.expandByPoint(ln)):(On.expandByPoint(sa.min),On.expandByPoint(sa.max))}On.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ln.fromBufferAttribute(o,l),c&&(dr.fromBufferAttribute(e,l),ln.add(dr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new P,c[E]=new P;let l=new P,h=new P,u=new P,d=new ge,f=new ge,m=new ge,y=new P,g=new P;function p(E,M,v){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let w=1/(f.x*m.y-m.x*f.y);isFinite(w)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(w),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(w),o[E].add(y),o[M].add(y),o[v].add(y),c[E].add(g),c[M].add(g),c[v].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let E=0,M=x.length;E<M;++E){let v=x[E],w=v.start,C=v.count;for(let U=w,N=w+C;U<N;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new P,b=new P,S=new P,T=new P;function R(E){S.fromBufferAttribute(s,E),T.copy(S);let M=o[E];_.copy(M),_.sub(S.multiplyScalar(S.dot(M))).normalize(),b.crossVectors(T,M);let w=b.dot(c[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,w)}for(let E=0,M=x.length;E<M;++E){let v=x[E],w=v.start,C=v.count;for(let U=w,N=w+C;U<N;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let y=0,g=c.length;y<g;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Mt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Id=new st,ps=new Qi,wo=new Rn,Pd=new P,To=new P,Ao=new P,Eo=new P,th=new P,Ro=new P,Ld=new P,Co=new P,Ze=class extends Lt{constructor(e=new dt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(th.fromBufferAttribute(u,e),a?Ro.addScaledVector(th,h):Ro.addScaledVector(th.sub(t),h))}t.add(Ro)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(wo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(wo,Pd)===null||ps.origin.distanceToSquared(Pd)>(e.far-e.near)**2))&&(Id.copy(r).invert(),ps.copy(e.ray).applyMatrix4(Id),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=x,S=_;b<S;b+=3){let T=o.getX(b),R=o.getX(b+1),E=o.getX(b+2);s=Io(this,p,e,n,l,h,u,T,R,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let x=o.getX(g),_=o.getX(g+1),b=o.getX(g+2);s=Io(this,a,e,n,l,h,u,x,_,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=x,S=_;b<S;b+=3){let T=b,R=b+1,E=b+2;s=Io(this,p,e,n,l,h,u,T,R,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let x=g,_=g+1,b=g+2;s=Io(this,a,e,n,l,h,u,x,_,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Tg(i,e,t,n,s,r,a,o){let c;if(e.side===dn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ni,o),c===null)return null;Co.copy(o),Co.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Co);return l<t.near||l>t.far?null:{distance:l,point:Co.clone(),object:i}}function Io(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,To),i.getVertexPosition(c,Ao),i.getVertexPosition(l,Eo);let h=Tg(i,e,t,n,To,Ao,Eo,Ld);if(h){let u=new P;Ci.getBarycoord(Ld,To,Ao,Eo,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,o,c,l,u,new ge)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,o,c,l,u,new ge)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new P,materialIndex:0};Ci.getNormal(To,Ao,Eo,d.normal),h.face=d,h.barycoord=u}return h}var At=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function m(y,g,p,x,_,b,S,T,R,E,M){let v=b/R,w=S/E,C=b/2,U=S/2,N=T/2,F=R+1,D=E+1,G=0,V=0,le=new P;for(let oe=0;oe<D;oe++){let xe=oe*w-U;for(let Ue=0;Ue<F;Ue++){let Ce=Ue*v-C;le[y]=Ce*x,le[g]=xe*_,le[p]=N,l.push(le.x,le.y,le.z),le[y]=0,le[g]=0,le[p]=T>0?1:-1,h.push(le.x,le.y,le.z),u.push(Ue/R),u.push(1-oe/E),G+=1}}for(let oe=0;oe<E;oe++)for(let xe=0;xe<R;xe++){let Ue=d+xe+F*oe,Ce=d+xe+F*(oe+1),Ve=d+(xe+1)+F*(oe+1),Ne=d+(xe+1)+F*oe;c.push(Ue,Ce,Ne),c.push(Ce,Ve,Ne),V+=6}o.addGroup(f,V,M),f+=V,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=zs(i[t]);for(let s in n)e[s]=n[s]}return e}function Ag(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var ll={clone:zs,merge:_n},Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ma=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new P,Dd=new ge,Ud=new ge,Gt=class extends Ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Ud),t.subVectors(Ud,Dd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,pr=1,$o=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(fr,pr,e,t);s.layers=this.layers,this.add(s);let r=new Gt(fr,pr,e,t);r.layers=this.layers,this.add(r);let a=new Gt(fr,pr,e,t);a.layers=this.layers,this.add(a);let o=new Gt(fr,pr,e,t);o.layers=this.layers,this.add(o);let c=new Gt(fr,pr,e,t);c.layers=this.layers,this.add(c);let l=new Gt(fr,pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Sa=class extends rn{constructor(e=[],t=Ns,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qo=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new At(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:zi});r.uniforms.tEquirect.value=t;let a=new Ze(s,r),o=t.minFilter;return t.minFilter===In&&(t.minFilter=Kt),new $o(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$e=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cg={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ss=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ws=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yo,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new P,ts=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Cr=class extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mr,ra=new P,gr=new P,br=new P,xr=new ge,aa=new ge,Zf=new st,Po=new P,oa=new P,Lo=new P,Fd=new ge,nh=new ge,Nd=new ge,Ta=class extends Lt{constructor(e=new Cr){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ws(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new ts(n,3,0,!1)),mr.setAttribute("uv",new ts(n,2,3,!1))}this.geometry=mr,this.material=e,this.center=new ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Zf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Do(Po.set(-.5,-.5,0),br,a,gr,s,r),Do(oa.set(.5,-.5,0),br,a,gr,s,r),Do(Lo.set(.5,.5,0),br,a,gr,s,r),Fd.set(0,0),nh.set(1,0),Nd.set(1,1);let o=e.ray.intersectTriangle(Po,oa,Lo,!1,ra);if(o===null&&(Do(oa.set(-.5,.5,0),br,a,gr,s,r),nh.set(0,1),o=e.ray.intersectTriangle(Po,Lo,oa,!1,ra),o===null))return;let c=e.ray.origin.distanceTo(ra);c<e.near||c>e.far||t.push({distance:c,point:ra.clone(),uv:Ci.getInterpolation(ra,Po,oa,Lo,Fd,nh,Nd,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Do(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(aa.x=r*xr.x-s*xr.y,aa.y=s*xr.x+r*xr.y):aa.copy(xr),i.copy(e),i.x+=aa.x,i.y+=aa.y,i.applyMatrix4(Zf)}var Od=new P,Bd=new wt,kd=new wt,Ig=new P,zd=new st,Uo=new P,ih=new Rn,Gd=new st,sh=new Qi,Aa=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fh,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uo),this.boundingBox.expandByPoint(Uo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uo),this.boundingSphere.expandByPoint(Uo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ih.copy(this.boundingSphere),ih.applyMatrix4(s),e.ray.intersectsSphere(ih)!==!1&&(Gd.copy(s).invert(),sh.copy(e.ray).applyMatrix4(Gd),!(this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Bd.fromBufferAttribute(s.attributes.skinIndex,e),kd.fromBufferAttribute(s.attributes.skinWeight,e),Od.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=kd.getComponent(r);if(a!==0){let o=Bd.getComponent(r);zd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Ig.copy(Od).applyMatrix4(zd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ir=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ui=class extends rn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=un,h=un,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hd=new st,Pg=new st,Ea=class i{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Pg;Hd.multiplyMatrices(o,t[r]),Hd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ui(t,e,e,Gn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ir),this.bones.push(a),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ns=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new st,Vd=new st,Fo=[],Wd=new kt,Lg=new st,ca=new Ze,la=new Rn,tn=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),Wd.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(Wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),la.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),e.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),Vd.multiplyMatrices(n,yr),ca.matrixWorld=Vd,ca.raycast(e,Fo);for(let a=0,o=Fo.length;a<o;a++){let c=Fo[a];c.instanceId=r,c.object=this,t.push(c)}Fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(s*this.count),s,this.count,Ic,yn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rh=new P,Dg=new P,Ug=new pt,Xn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rh.subVectors(n,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ug.getNormalMatrix(e),s=this.coplanarPoint(rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Rn,Fg=new ge(.5,.5),No=new P,Pr=class{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],g=r[10],p=r[11],x=r[12],_=r[13],b=r[14],S=r[15];if(s[0].setComponents(l-a,f-h,p-m,S-x).normalize(),s[1].setComponents(l+a,f+h,p+m,S+x).normalize(),s[2].setComponents(l+o,f+u,p+y,S+_).normalize(),s[3].setComponents(l-o,f-u,p-y,S-_).normalize(),n)s[4].setComponents(c,d,g,b).normalize(),s[5].setComponents(l-c,f-d,p-g,S-b).normalize();else if(s[4].setComponents(l-c,f-d,p-g,S-b).normalize(),t===ti)s[5].setComponents(l+c,f+d,p+g,S+b).normalize();else if(t===xa)s[5].setComponents(c,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=Fg.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(No.x=s.normal.x>0?e.max.x:e.min.x,No.y=s.normal.y>0?e.max.y:e.min.y,No.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var di=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ec=new P,tc=new P,Xd=new st,ha=new Qi,Oo=new Rn,ah=new P,qd=new P,Ts=class extends Lt{constructor(e=new dt,t=new di){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ec.fromBufferAttribute(t,s-1),tc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;Xd.copy(s).invert(),ha.copy(e.ray).applyMatrix4(Xd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=f,g=m-1;y<g;y+=l){let p=h.getX(y),x=h.getX(y+1),_=Bo(this,e,ha,c,p,x,y);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(f),p=Bo(this,e,ha,c,y,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let y=f,g=m-1;y<g;y+=l){let p=Bo(this,e,ha,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Bo(this,e,ha,c,m-1,f,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ec.fromBufferAttribute(o,s),tc.fromBufferAttribute(o,r),t.distanceSqToSegment(ec,tc,ah,qd)>n)return;ah.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ah);if(!(l<e.near||l>e.far))return{distance:l,point:qd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var jd=new P,Yd=new P,Di=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)jd.fromBufferAttribute(t,s),Yd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jd.distanceTo(Yd);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ra=class extends Ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},is=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kd=new st,xh=new Qi,ko=new Rn,zo=new P,As=class extends Lt{constructor(e=new dt,t=new is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,e.ray.intersectsSphere(ko)===!1)return;Kd.copy(s).invert(),xh.copy(e.ray).applyMatrix4(Kd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,y=f;m<y;m++){let g=l.getX(m);zo.fromBufferAttribute(u,g),Jd(zo,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,y=f;m<y;m++)zo.fromBufferAttribute(u,m),Jd(zo,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jd(i,e,t,n,s,r,a){let o=xh.distanceSqToPoint(i);if(o<t){let c=new P;xh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jt=class extends rn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ca=class extends rn{constructor(e,t,n=ss,s,r,a,o=un,c=un,l,h=Sr,u=1){if(h!==Sr&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ia=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kn=class i extends dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,y=s+1,g=new P,p=new P;for(let x=0;x<=m;x++){let _=0,b=0,S=0,T=0;if(x<=n){let M=x/n,v=M*Math.PI/2;b=-h-e*Math.cos(v),S=e*Math.sin(v),T=-e*Math.cos(v),_=M*u}else if(x<=n+r){let M=(x-n)/r;b=-h+M*t,S=e,T=0,_=u+M*d}else{let M=(x-n-r)/n,v=M*Math.PI/2;b=h+e*Math.sin(v),S=e*Math.cos(v),T=e*Math.sin(v),_=u+d+M*u}let R=Math.max(0,Math.min(1,_/f)),E=0;x===0?E=.5/s:x===m&&(E=-.5/s);for(let M=0;M<=s;M++){let v=M/s,w=v*Math.PI*2,C=Math.sin(w),U=Math.cos(w);p.x=-S*U,p.y=b,p.z=S*C,o.push(p.x,p.y,p.z),g.set(-S*U,T,S*C),g.normalize(),c.push(g.x,g.y,g.z),l.push(v+E,R)}if(x>0){let M=(x-1)*y;for(let v=0;v<s;v++){let w=M+v,C=M+v+1,U=x*y+v,N=x*y+v+1;a.push(w,C,U),a.push(C,N,U)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Es=class i extends dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new P,h=new ge;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},It=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],g=n/2,p=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function x(){let b=new P,S=new P,T=0,R=(t-e)/n;for(let E=0;E<=r;E++){let M=[],v=E/r,w=v*(t-e)+e;for(let C=0;C<=s;C++){let U=C/s,N=U*c+o,F=Math.sin(N),D=Math.cos(N);S.x=w*F,S.y=-v*n+g,S.z=w*D,u.push(S.x,S.y,S.z),b.set(F,R,D).normalize(),d.push(b.x,b.y,b.z),f.push(U,1-v),M.push(m++)}y.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let v=y[M][E],w=y[M+1][E],C=y[M+1][E+1],U=y[M][E+1];(e>0||M!==0)&&(h.push(v,w,U),T+=3),(t>0||M!==r-1)&&(h.push(w,C,U),T+=3)}l.addGroup(p,T,0),p+=T}function _(b){let S=m,T=new ge,R=new P,E=0,M=b===!0?e:t,v=b===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let w=m;for(let C=0;C<=s;C++){let N=C/s*c+o,F=Math.cos(N),D=Math.sin(N);R.x=M*D,R.y=g*v,R.z=M*F,u.push(R.x,R.y,R.z),d.push(0,v,0),T.x=F*.5+.5,T.y=D*.5*v+.5,f.push(T.x,T.y),m++}for(let C=0;C<s;C++){let U=S+C,N=w+C;b===!0?h.push(N,N+1,U):h.push(N+1,N,U),E+=3}l.addGroup(p,E,b===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ui=class i extends It{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pa=class i extends dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new P,b=new P,S=new P;for(let T=0;T<t.length;T+=3)f(t[T+0],_),f(t[T+1],b),f(t[T+2],S),c(_,b,S,x)}function c(x,_,b,S){let T=S+1,R=[];for(let E=0;E<=T;E++){R[E]=[];let M=x.clone().lerp(b,E/T),v=_.clone().lerp(b,E/T),w=T-E;for(let C=0;C<=w;C++)C===0&&E===T?R[E][C]=M:R[E][C]=M.clone().lerp(v,C/w)}for(let E=0;E<T;E++)for(let M=0;M<2*(T-E)-1;M++){let v=Math.floor(M/2);M%2===0?(d(R[E][v+1]),d(R[E+1][v]),d(R[E][v])):(d(R[E][v+1]),d(R[E+1][v+1]),d(R[E+1][v]))}}function l(x){let _=new P;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(x),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let x=new P;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let b=g(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;a.push(b,1-S)}m(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],b=a[x+2],S=a[x+4],T=Math.max(_,b,S),R=Math.min(_,b,S);T>.9&&R<.1&&(_<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,_){let b=x*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function m(){let x=new P,_=new P,b=new P,S=new P,T=new ge,R=new ge,E=new ge;for(let M=0,v=0;M<r.length;M+=9,v+=6){x.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),T.set(a[v+0],a[v+1]),R.set(a[v+2],a[v+3]),E.set(a[v+4],a[v+5]),S.copy(x).add(_).add(b).divideScalar(3);let w=g(S);y(T,v+0,x,w),y(R,v+2,_,w),y(E,v+4,b,w)}}function y(x,_,b,S){S<0&&x.x===1&&(a[_]=x.x-1),b.x===0&&b.z===0&&(a[_]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},La=class i extends Pa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ge:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,c=new st;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Lr=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nc=class extends Lr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Go=new P,oh=new qh,ch=new qh,lh=new qh,fi=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Go.subVectors(s[0],s[1]).add(s[0]),l=Go);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Go.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),oh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,y,g),ch.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,y,g),lh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ch.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),lh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(oh.calc(c),ch.calc(c),lh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Ng(i,e){let t=1-i;return t*t*e}function Og(i,e){return 2*(1-i)*i*e}function Bg(i,e){return i*i*e}function ma(i,e,t,n){return Ng(i,e)+Og(i,t)+Bg(i,n)}function kg(i,e){let t=1-i;return t*t*t*e}function zg(i,e){let t=1-i;return 3*t*t*i*e}function Gg(i,e){return 3*(1-i)*i*i*e}function Hg(i,e){return i*i*i*e}function ga(i,e,t,n,s){return kg(i,e)+zg(i,t)+Gg(i,n)+Hg(i,s)}var Da=class extends Bn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,s.x,r.x,a.x,o.x),ga(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Bn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,s.x,r.x,a.x,o.x),ga(e,s.y,r.y,a.y,o.y),ga(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends Bn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Bn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Bn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ma(e,s.x,r.x,a.x),ma(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends Bn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ma(e,s.x,r.x,a.x),ma(e,s.y,r.y,a.y),ma(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Zd(o,c.x,l.x,h.x,u.x),Zd(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:fi,CubicBezierCurve:Da,CubicBezierCurve3:ic,EllipseCurve:Lr,LineCurve:Ua,LineCurve3:sc,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Na,SplineCurve:Oa}),ac=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new rc[s.type]().fromJSON(s))}return this}},Ba=class extends ac{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ua(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fa(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Da(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Oa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Lr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Dr=class extends Ba{constructor(e){super(e),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ba().fromJSON(s))}return this}};function Vg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$f(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Yg(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ka(r,a,t,o,c,l,0),a}function $f(i,e,t,n,s){let r;if(s===r0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=$d(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=$d(a/n|0,i[a],i[a+1],r);return r&&Ur(r,r.next)&&(Ga(r),r=r.next),r}function Rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ur(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ka(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Qg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Xg(i,n,s,r):Wg(i)){e.push(c.i,i.i,l.i),Ga(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=qg(Rs(i),e),ka(i,e,t,n,s,r,2)):a===2&&jg(i,e,t,n,s,r):ka(Rs(i),e,t,n,s,r,1);break}}}function Wg(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&da(s,o,r,c,a,l,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Yt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),m=Math.min(h,u,d),y=Math.max(o,c,l),g=Math.max(h,u,d),p=yh(f,m,e,t,n),x=yh(y,g,e,t,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=p&&b&&b.z<=x;){if(_.x>=f&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&da(o,h,c,u,l,d,_.x,_.y)&&Yt(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&da(o,h,c,u,l,d,b.x,b.y)&&Yt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&da(o,h,c,u,l,d,_.x,_.y)&&Yt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=x;){if(b.x>=f&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&da(o,h,c,u,l,d,b.x,b.y)&&Yt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ur(n,s)&&ep(n,t,t.next,s)&&za(n,s)&&za(s,n)&&(e.push(n.i,t.i,s.i),Ga(t),Ga(t.next),t=i=s),t=t.next}while(t!==i);return Rs(t)}function jg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&n0(a,o)){let c=tp(a,o);a=Rs(a,a.next),c=Rs(c,c.next),ka(a,e,t,n,s,r,0),ka(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=$f(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(t0(l))}s.sort(Kg);for(let r=0;r<s.length;r++)t=Jg(s[r],t);return t}function Kg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Jg(i,e){let t=Zg(i,e);if(!t)return e;let n=tp(t,i);return Rs(n,n.next),Rs(t,t.next)}function Zg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ur(i,t))return t;do{if(Ur(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Qf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);za(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&$g(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function $g(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function Qg(i,e,t,n){let s=i;do s.z===0&&(s.z=yh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,e0(s)}function e0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function yh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function t0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function da(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Qf(i,e,t,n,s,r,a,o)}function n0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!i0(i,e)&&(za(i,e)&&za(e,i)&&s0(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||Ur(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ur(i,e){return i.x===e.x&&i.y===e.y}function ep(i,e,t,n){let s=Vo(Yt(i,e,t)),r=Vo(Yt(i,e,n)),a=Vo(Yt(t,n,i)),o=Vo(Yt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ho(i,t,e)||r===0&&Ho(i,n,e)||a===0&&Ho(t,i,n)||o===0&&Ho(t,e,n))}function Ho(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vo(i){return i>0?1:i<0?-1:0}function i0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ep(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function za(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function s0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tp(i,e){let t=_h(i.i,i.x,i.y),n=_h(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $d(i,e,t,n){let s=_h(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _h(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var vh=class{static triangulate(e,t,n=2){return Vg(e,t,n)}},bs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qd(e),ef(n,e);let a=e.length;t.forEach(Qd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,ef(n,t[c]);let o=vh.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Qd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ef(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ha=class i extends dt{constructor(e=new Dr([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:a0,_,b=!1,S,T,R,E;p&&(_=p.getSpacedPoints(h),b=!0,d=!1,S=p.computeFrenetFrames(h,!1),T=new P,R=new P,E=new P),d||(g=0,f=0,m=0,y=0);let M=o.extractPoints(l),v=M.shape,w=M.holes;if(!bs.isClockWise(v)){v=v.reverse();for(let de=0,he=w.length;de<he;de++){let O=w[de];bs.isClockWise(O)&&(w[de]=O.reverse())}}function U(de){let O=10000000000000001e-36,B=de[0];for(let W=1;W<=de.length;W++){let X=W%de.length,z=de[X],re=z.x-B.x,ie=z.y-B.y,I=re*re+ie*ie,A=Math.max(Math.abs(z.x),Math.abs(z.y),Math.abs(B.x),Math.abs(B.y)),q=O*A*A;if(I<=q){de.splice(X,1),W--;continue}B=z}}U(v),w.forEach(U);let N=w.length,F=v;for(let de=0;de<N;de++){let he=w[de];v=v.concat(he)}function D(de,he,O){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(he,O)}let G=v.length;function V(de,he,O){let B,W,X,z=de.x-he.x,re=de.y-he.y,ie=O.x-de.x,I=O.y-de.y,A=z*z+re*re,q=z*I-re*ie;if(Math.abs(q)>Number.EPSILON){let J=Math.sqrt(A),fe=Math.sqrt(ie*ie+I*I),Q=he.x-re/J,be=he.y+z/J,ae=O.x-I/fe,_e=O.y+ie/fe,Re=((ae-Q)*I-(_e-be)*ie)/(z*I-re*ie);B=Q+z*Re-de.x,W=be+re*Re-de.y;let me=B*B+W*W;if(me<=2)return new ge(B,W);X=Math.sqrt(me/2)}else{let J=!1;z>Number.EPSILON?ie>Number.EPSILON&&(J=!0):z<-Number.EPSILON?ie<-Number.EPSILON&&(J=!0):Math.sign(re)===Math.sign(I)&&(J=!0),J?(B=-re,W=z,X=Math.sqrt(A)):(B=z,W=re,X=Math.sqrt(A/2))}return new ge(B/X,W/X)}let le=[];for(let de=0,he=F.length,O=he-1,B=de+1;de<he;de++,O++,B++)O===he&&(O=0),B===he&&(B=0),le[de]=V(F[de],F[O],F[B]);let oe=[],xe,Ue=le.concat();for(let de=0,he=N;de<he;de++){let O=w[de];xe=[];for(let B=0,W=O.length,X=W-1,z=B+1;B<W;B++,X++,z++)X===W&&(X=0),z===W&&(z=0),xe[B]=V(O[B],O[X],O[z]);oe.push(xe),Ue=Ue.concat(xe)}let Ce;if(g===0)Ce=bs.triangulateShape(F,w);else{let de=[],he=[];for(let O=0;O<g;O++){let B=O/g,W=f*Math.cos(B*Math.PI/2),X=m*Math.sin(B*Math.PI/2)+y;for(let z=0,re=F.length;z<re;z++){let ie=D(F[z],le[z],X);We(ie.x,ie.y,-W),B===0&&de.push(ie)}for(let z=0,re=N;z<re;z++){let ie=w[z];xe=oe[z];let I=[];for(let A=0,q=ie.length;A<q;A++){let J=D(ie[A],xe[A],X);We(J.x,J.y,-W),B===0&&I.push(J)}B===0&&he.push(I)}}Ce=bs.triangulateShape(de,he)}let Ve=Ce.length,Ne=m+y;for(let de=0;de<G;de++){let he=d?D(v[de],Ue[de],Ne):v[de];b?(R.copy(S.normals[0]).multiplyScalar(he.x),T.copy(S.binormals[0]).multiplyScalar(he.y),E.copy(_[0]).add(R).add(T),We(E.x,E.y,E.z)):We(he.x,he.y,0)}for(let de=1;de<=h;de++)for(let he=0;he<G;he++){let O=d?D(v[he],Ue[he],Ne):v[he];b?(R.copy(S.normals[de]).multiplyScalar(O.x),T.copy(S.binormals[de]).multiplyScalar(O.y),E.copy(_[de]).add(R).add(T),We(E.x,E.y,E.z)):We(O.x,O.y,u/h*de)}for(let de=g-1;de>=0;de--){let he=de/g,O=f*Math.cos(he*Math.PI/2),B=m*Math.sin(he*Math.PI/2)+y;for(let W=0,X=F.length;W<X;W++){let z=D(F[W],le[W],B);We(z.x,z.y,u+O)}for(let W=0,X=w.length;W<X;W++){let z=w[W];xe=oe[W];for(let re=0,ie=z.length;re<ie;re++){let I=D(z[re],xe[re],B);b?We(I.x,I.y+_[h-1].y,_[h-1].x+O):We(I.x,I.y,u+O)}}}ne(),ce();function ne(){let de=s.length/3;if(d){let he=0,O=G*he;for(let B=0;B<Ve;B++){let W=Ce[B];Oe(W[2]+O,W[1]+O,W[0]+O)}he=h+g*2,O=G*he;for(let B=0;B<Ve;B++){let W=Ce[B];Oe(W[0]+O,W[1]+O,W[2]+O)}}else{for(let he=0;he<Ve;he++){let O=Ce[he];Oe(O[2],O[1],O[0])}for(let he=0;he<Ve;he++){let O=Ce[he];Oe(O[0]+G*h,O[1]+G*h,O[2]+G*h)}}n.addGroup(de,s.length/3-de,0)}function ce(){let de=s.length/3,he=0;Pe(F,he),he+=F.length;for(let O=0,B=w.length;O<B;O++){let W=w[O];Pe(W,he),he+=W.length}n.addGroup(de,s.length/3-de,1)}function Pe(de,he){let O=de.length;for(;--O>=0;){let B=O,W=O-1;W<0&&(W=de.length-1);for(let X=0,z=h+g*2;X<z;X++){let re=G*X,ie=G*(X+1),I=he+B+re,A=he+W+re,q=he+W+ie,J=he+B+ie;rt(I,A,q,J)}}}function We(de,he,O){c.push(de),c.push(he),c.push(O)}function Oe(de,he,O){Rt(de),Rt(he),Rt(O);let B=s.length/3,W=x.generateTopUV(n,s,B-3,B-2,B-1);k(W[0]),k(W[1]),k(W[2])}function rt(de,he,O,B){Rt(de),Rt(he),Rt(B),Rt(he),Rt(O),Rt(B);let W=s.length/3,X=x.generateSideWallUV(n,s,W-6,W-3,W-2,W-1);k(X[0]),k(X[1]),k(X[3]),k(X[1]),k(X[2]),k(X[3])}function Rt(de){s.push(c[de*3+0]),s.push(c[de*3+1]),s.push(c[de*3+2])}function k(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return o0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rc[s.type]().fromJSON(s)),new i(n,e.options)}},a0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ge(r,a),new ge(o,c),new ge(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ge(a,1-c),new ge(l,1-u),new ge(d,1-m),new ge(y,1-p)]:[new ge(o,1-c),new ge(h,1-u),new ge(f,1-m),new ge(g,1-p)]}};function o0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fr=class i extends Pa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Va=class i extends dt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new P,d=new ge,f=new P,m=new P,y=new P,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(m)}for(let x=0;x<=t;x++){let _=n+x*h*s,b=Math.sin(_),S=Math.cos(_);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*b,u.y=e[T].y,u.z=e[T].x*S,a.push(u.x,u.y,u.z),d.x=x/t,d.y=T/(e.length-1),o.push(d.x,d.y);let R=c[3*T+0]*b,E=c[3*T+1],M=c[3*T+0]*S;l.push(R,E,M)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let b=_+x*e.length,S=b,T=b+e.length,R=b+e.length+1,E=b+1;r.push(S,T,E),r.push(R,E,T)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var an=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let x=p*d-a;for(let _=0;_<l;_++){let b=_*u-r;m.push(b,-x,0),y.push(0,0,1),g.push(_/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let _=x+l*p,b=x+l*(p+1),S=x+1+l*(p+1),T=x+1+l*p;f.push(_,b,T),f.push(b,S,T)}this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wa=class i extends dt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new P,m=new ge;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let p=0;p<n;p++){let x=p+g,_=x,b=x+n+1,S=x+n+2,T=x+1;o.push(_,b,T),o.push(b,S,T)}}this.setIndex(o),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wt=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,d=new P,f=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let x=[],_=p/n,b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let T=S/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(T+b,1-_),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let _=h[p][x+1],b=h[p][x],S=h[p+1][x],T=h[p+1][x+1];(p!==0||a>0)&&f.push(_,b,T),(p!==n-1||c<Math.PI)&&f.push(b,S,T)}this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class i extends dt{constructor(e=new Na(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new ge,h=new P,u=[],d=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function y(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),x(),p()}function g(_){h=e.getPointAt(_/t,h);let b=a.normals[_],S=a.binormals[_];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,E=Math.sin(R),M=-Math.cos(R);c.x=M*b.x+E*S.x,c.y=M*b.y+E*S.y,c.z=M*b.z+E*S.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let b=1;b<=s;b++){let S=(s+1)*(_-1)+(b-1),T=(s+1)*_+(b-1),R=(s+1)*_+b,E=(s+1)*(_-1)+b;m.push(S,T,E),m.push(T,R,E)}}function x(){for(let _=0;_<=t;_++)for(let b=0;b<=s;b++)l.x=_/t,l.y=b/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var tt=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Et=class extends tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xa=class extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oc=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function c0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function l0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function tf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function np(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=e,o=2*t-n;break;case gh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mh:a=e,c=2*n-t;break;case gh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,p=-d*g+2*d*y-d*m,x=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*y+.5*m,b=f*g-f*y;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+x*a[l+S]+_*a[c+S]+b*a[u+S];return r}},hc=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},uc=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wo(t,this.TimeBufferType),this.values=Wo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wo(e.times,Array),values:Wo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _s:t=this.InterpolantFactoryMethodDiscrete;break;case vs:t=this.InterpolantFactoryMethodLinear;break;case Xo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return vs;case this.InterpolantFactoryMethodSmooth:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&c0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=vs;var Ni=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=_s;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="color";var pi=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};pi.prototype.ValueTypeName="number";var dc=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)en.slerpFlat(r,0,a,l-o,a,l,c);return r}},mi=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};mi.prototype.ValueTypeName="quaternion";mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=_s;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};gi.prototype.ValueTypeName="vector";var ja=class{constructor(e="",t=-1,n=[],s=Of){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(u0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=l0(c);c=tf(c,1,h),l=tf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new pi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,y){if(f.length!==0){let g=[],p=[];np(f,g,p,m),g.length!==0&&y.push(new u(d,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let y=0;y<d[m].morphTargets.length;y++)f[d[m].morphTargets[y]]=-1;for(let y in f){let g=[],p=[];for(let x=0;x!==d[m].morphTargets.length;++x){let _=d[m];g.push(_.time),p.push(_.morphTarget===y?1:0)}s.push(new pi(".morphTargetInfluence["+y+"]",g,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";n(gi,f+".position",d,"pos",s),n(mi,f+".quaternion",d,"rot",s),n(gi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function h0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return pi;case"vector":case"vector2":case"vector3":case"vector4":return gi;case"color":return qa;case"quaternion":return mi;case"bool":case"boolean":return Ni;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function u0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=h0(i.type);if(i.times===void 0){let t=[],n=[];np(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var hi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ip=new Nr,kn=class{constructor(e){this.manager=e!==void 0?e:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};kn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},Mh=class extends Error{constructor(e,t){super(e),this.response=t}},bi=class extends kn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=hi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:s});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ri[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,y=0,g=new ReadableStream({start(p){x();function x(){u.read().then(({done:_,value:b})=>{if(_)p.close();else{y+=b.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:f});for(let T=0,R=h.length;T<R;T++){let E=h[T];E.onProgress&&E.onProgress(S)}p.enqueue(b),x()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Mh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{hi.add(`file:${e}`,l);let h=Ri[e];delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ri[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _r=new WeakMap,fc=class extends kn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=hi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=_r.get(a);u===void 0&&(u=[],_r.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=wr("img");function c(){h(),t&&t(this);let u=_r.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}_r.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),hi.remove(`image:${e}`);let d=_r.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}_r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ya=class extends kn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ui,o=new bi(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:qn,a.wrapT=l.wrapT!==void 0?l.wrapT:qn,a.magFilter=l.magFilter!==void 0?l.magFilter:Kt,a.minFilter=l.minFilter!==void 0?l.minFilter:Kt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=In),l.mipmapCount===1&&(a.minFilter=Kt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,s),a}},Is=class extends kn{constructor(e){super(e)}load(e,t,n,s){let r=new rn,a=new fc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ps=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ls=class extends Ps{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hh=new st,nf=new P,sf=new P,Ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(nf),sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sf),t.updateMatrixWorld(),hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=class extends Ka{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ms*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xi=class extends Ps{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},rf=new st,ua=new P,uh=new P,wh=class extends Ka{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ua.setFromMatrixPosition(e.matrixWorld),n.position.copy(ua),uh.copy(n.position),uh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(uh),n.updateMatrixWorld(),s.makeTranslation(-ua.x,-ua.y,-ua.z),rf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rf,n.coordinateSystem,n.reversedDepth)}},Ds=class extends Ps{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Us=class extends Ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Th=class extends Ka{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var dh=new WeakMap,Ja=class extends kn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=hi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(dh.has(a)===!0)s&&s(dh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return hi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),dh.set(c,l),hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});hi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pc=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var jh="\\[\\]\\.:\\/",d0=new RegExp("["+jh+"]","g"),Yh="[^"+jh+"]",f0="[^"+jh.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",Yh),m0=/(WCOD+)?/.source.replace("WCOD",f0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),x0=new RegExp("^"+p0+m0+g0+b0+"$"),y0=["material","materials","bones","map"],Ah=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){let t=x0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Ah;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sM=new Float32Array(1);var af=new st,Za=class{constructor(e,t,n=0,s=1/0){this.ray=new Qi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return af.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(af),this}intersectObject(e,t=!0,n=[]){return Eh(e,this,n,t),n.sort(of),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Eh(e[s],this,n,t);return n.sort(of),n}};function of(i,e){return i.distance-e.distance}function Eh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Eh(r[a],e,t,!0)}}var $a=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ut(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function Kh(i,e,t,n){let s=_0(n);switch(t){case Oh:return i*e;case Ic:return i*e/s.components*s.byteLength;case Pc:return i*e/s.components*s.byteLength;case kh:return i*e*2/s.components*s.byteLength;case Lc:return i*e*2/s.components*s.byteLength;case Bh:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case Dc:return i*e*4/s.components*s.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:case Oc:return Math.max(i,16)*Math.max(e,8)/4;case Uc:case Nc:return Math.max(i,8)*Math.max(e,8)/2;case Bc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case al:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _0(i){switch(i){case ii:case Dh:return{byteLength:1,components:1};case Br:case Uh:case zn:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case ss:case Ec:case yn:return{byteLength:4,components:1};case Fh:case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ep(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function M0(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let y=u[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,N0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,O0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,q0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,j0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Y0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",eb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ib=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,sb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ab=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ob=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ub=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,db=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,mb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_b=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,vb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ib=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Lb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Db=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ub=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$b=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ox=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ix=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Px=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ox=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$x=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ey=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ty=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gt={alphahash_fragment:S0,alphahash_pars_fragment:w0,alphamap_fragment:T0,alphamap_pars_fragment:A0,alphatest_fragment:E0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:I0,batching_pars_vertex:P0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:U0,bsdfs:F0,iridescence_fragment:N0,bumpmap_pars_fragment:O0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:G0,color_fragment:H0,color_pars_fragment:V0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:j0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:K0,displacementmap_vertex:J0,emissivemap_fragment:Z0,emissivemap_pars_fragment:$0,colorspace_fragment:Q0,colorspace_pars_fragment:eb,envmap_fragment:tb,envmap_common_pars_fragment:nb,envmap_pars_fragment:ib,envmap_pars_vertex:sb,envmap_physical_pars_fragment:mb,envmap_vertex:rb,fog_vertex:ab,fog_pars_vertex:ob,fog_fragment:cb,fog_pars_fragment:lb,gradientmap_pars_fragment:hb,lightmap_pars_fragment:ub,lights_lambert_fragment:db,lights_lambert_pars_fragment:fb,lights_pars_begin:pb,lights_toon_fragment:gb,lights_toon_pars_fragment:bb,lights_phong_fragment:xb,lights_phong_pars_fragment:yb,lights_physical_fragment:_b,lights_physical_pars_fragment:vb,lights_fragment_begin:Mb,lights_fragment_maps:Sb,lights_fragment_end:wb,logdepthbuf_fragment:Tb,logdepthbuf_pars_fragment:Ab,logdepthbuf_pars_vertex:Eb,logdepthbuf_vertex:Rb,map_fragment:Cb,map_pars_fragment:Ib,map_particle_fragment:Pb,map_particle_pars_fragment:Lb,metalnessmap_fragment:Db,metalnessmap_pars_fragment:Ub,morphinstance_vertex:Fb,morphcolor_vertex:Nb,morphnormal_vertex:Ob,morphtarget_pars_vertex:Bb,morphtarget_vertex:kb,normal_fragment_begin:zb,normal_fragment_maps:Gb,normal_pars_fragment:Hb,normal_pars_vertex:Vb,normal_vertex:Wb,normalmap_pars_fragment:Xb,clearcoat_normal_fragment_begin:qb,clearcoat_normal_fragment_maps:jb,clearcoat_pars_fragment:Yb,iridescence_pars_fragment:Kb,opaque_fragment:Jb,packing:Zb,premultiplied_alpha_fragment:$b,project_vertex:Qb,dithering_fragment:ex,dithering_pars_fragment:tx,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:rx,shadowmap_vertex:ax,shadowmask_pars_fragment:ox,skinbase_vertex:cx,skinning_pars_vertex:lx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:dx,specularmap_pars_fragment:fx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:bx,uv_pars_fragment:xx,uv_pars_vertex:yx,uv_vertex:_x,worldpos_vertex:vx,background_vert:Mx,background_frag:Sx,backgroundCube_vert:wx,backgroundCube_frag:Tx,cube_vert:Ax,cube_frag:Ex,depth_vert:Rx,depth_frag:Cx,distanceRGBA_vert:Ix,distanceRGBA_frag:Px,equirect_vert:Lx,equirect_frag:Dx,linedashed_vert:Ux,linedashed_frag:Fx,meshbasic_vert:Nx,meshbasic_frag:Ox,meshlambert_vert:Bx,meshlambert_frag:kx,meshmatcap_vert:zx,meshmatcap_frag:Gx,meshnormal_vert:Hx,meshnormal_frag:Vx,meshphong_vert:Wx,meshphong_frag:Xx,meshphysical_vert:qx,meshphysical_frag:jx,meshtoon_vert:Yx,meshtoon_frag:Kx,points_vert:Jx,points_frag:Zx,shadow_vert:$x,shadow_frag:Qx,sprite_vert:ey,sprite_frag:ty},Fe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},_i={basic:{uniforms:_n([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:_n([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:_n([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:_n([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:_n([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:_n([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:_n([Fe.points,Fe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:_n([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:_n([Fe.common,Fe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:_n([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:_n([Fe.sprite,Fe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:_n([Fe.common,Fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:_n([Fe.lights,Fe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};_i.physical={uniforms:_n([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var hl={r:0,b:0,g:0},Gs=new bn,ny=new st;function iy(i,e,t,n,s,r,a){let o=new Ye(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function y(_){let b=!1,S=m(_);S===null?p(o,c):S&&S.isColor&&(p(S,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,b){let S=m(b);S&&(S.isCubeTexture||S.mapping===Qa)?(h===void 0&&(h=new Ze(new At(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:zs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gs.copy(b.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(Gs)),h.material.toneMapped=yt.getTransfer(S.colorSpace)!==Nt,(u!==S||d!==S.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ze(new an(2,2),new Sn({name:"BackgroundMaterial",uniforms:zs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=yt.getTransfer(S.colorSpace)!==Nt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,b){_.getRGB(hl,Xh(i)),n.buffers.color.setClear(hl.r,hl.g,hl.b,b,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:y,addToRenderList:g,dispose:x}}function sy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(v,w,C,U,N){let F=!1,D=u(U,C,w);r!==D&&(r=D,l(r.object)),F=f(v,U,C,N),F&&m(v,U,C,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,b(v,w,C,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,w,C){let U=C.wireframe===!0,N=n[v.id];N===void 0&&(N={},n[v.id]=N);let F=N[w.id];F===void 0&&(F={},N[w.id]=F);let D=F[U];return D===void 0&&(D=d(c()),F[U]=D),D}function d(v){let w=[],C=[],U=[];for(let N=0;N<t;N++)w[N]=0,C[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:C,attributeDivisors:U,object:v,attributes:{},index:null}}function f(v,w,C,U){let N=r.attributes,F=w.attributes,D=0,G=C.getAttributes();for(let V in G)if(G[V].location>=0){let oe=N[V],xe=F[V];if(xe===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(xe=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(xe=v.instanceColor)),oe===void 0||oe.attribute!==xe||xe&&oe.data!==xe.data)return!0;D++}return r.attributesNum!==D||r.index!==U}function m(v,w,C,U){let N={},F=w.attributes,D=0,G=C.getAttributes();for(let V in G)if(G[V].location>=0){let oe=F[V];oe===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor));let xe={};xe.attribute=oe,oe&&oe.data&&(xe.data=oe.data),N[V]=xe,D++}r.attributes=N,r.attributesNum=D,r.index=U}function y(){let v=r.newAttributes;for(let w=0,C=v.length;w<C;w++)v[w]=0}function g(v){p(v,0)}function p(v,w){let C=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;C[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),N[v]!==w&&(i.vertexAttribDivisor(v,w),N[v]=w)}function x(){let v=r.newAttributes,w=r.enabledAttributes;for(let C=0,U=w.length;C<U;C++)w[C]!==v[C]&&(i.disableVertexAttribArray(C),w[C]=0)}function _(v,w,C,U,N,F,D){D===!0?i.vertexAttribIPointer(v,w,C,N,F):i.vertexAttribPointer(v,w,C,U,N,F)}function b(v,w,C,U){y();let N=U.attributes,F=C.getAttributes(),D=w.defaultAttributeValues;for(let G in F){let V=F[G];if(V.location>=0){let le=N[G];if(le===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(le=v.instanceColor)),le!==void 0){let oe=le.normalized,xe=le.itemSize,Ue=e.get(le);if(Ue===void 0)continue;let Ce=Ue.buffer,Ve=Ue.type,Ne=Ue.bytesPerElement,ne=Ve===i.INT||Ve===i.UNSIGNED_INT||le.gpuType===Ec;if(le.isInterleavedBufferAttribute){let ce=le.data,Pe=ce.stride,We=le.offset;if(ce.isInstancedInterleavedBuffer){for(let Oe=0;Oe<V.locationSize;Oe++)p(V.location+Oe,ce.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Oe=0;Oe<V.locationSize;Oe++)g(V.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let Oe=0;Oe<V.locationSize;Oe++)_(V.location+Oe,xe/V.locationSize,Ve,oe,Pe*Ne,(We+xe/V.locationSize*Oe)*Ne,ne)}else{if(le.isInstancedBufferAttribute){for(let ce=0;ce<V.locationSize;ce++)p(V.location+ce,le.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ce=0;ce<V.locationSize;ce++)g(V.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let ce=0;ce<V.locationSize;ce++)_(V.location+ce,xe/V.locationSize,Ve,oe,xe*Ne,xe/V.locationSize*ce*Ne,ne)}}else if(D!==void 0){let oe=D[G];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(V.location,oe);break;case 3:i.vertexAttrib3fv(V.location,oe);break;case 4:i.vertexAttrib4fv(V.location,oe);break;default:i.vertexAttrib1fv(V.location,oe)}}}}x()}function S(){E();for(let v in n){let w=n[v];for(let C in w){let U=w[C];for(let N in U)h(U[N].object),delete U[N];delete w[C]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let w=n[v.id];for(let C in w){let U=w[C];for(let N in U)h(U[N].object),delete U[N];delete w[C]}delete n[v.id]}function R(v){for(let w in n){let C=n[w];if(C[v.id]===void 0)continue;let U=C[v.id];for(let N in U)h(U[N].object),delete U[N];delete C[v.id]}}function E(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function ry(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*d[y];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ay(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Gn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let E=R===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ii&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==yn&&!E)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:S,maxSamples:T}}function oy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Xn,o=new pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,_=x*4,b=p.clippingState||null;c.value=b,b=h(m,d,_,f);for(let S=0;S!==_;++S)b[S]=t[S];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let p=f+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,b=f;_!==y;++_,b+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function cy(i){let e=new WeakMap;function t(a,o){return o===Bs?a.mapping=Ns:o===Tc&&(a.mapping=Os),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bs||o===Tc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Qo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vr=4,sp=[.125,.215,.35,.446,.526,.582],Ws=20,Jh=new Us,rp=new Ye,Zh=null,$h=0,Qh=0,eu=!1,Vs=(1+Math.sqrt(5))/2,Hr=1/Vs,ap=[new P(-Vs,Hr,0),new P(Vs,Hr,0),new P(-Hr,0,Vs),new P(Hr,0,Vs),new P(0,Vs,-Hr),new P(0,Vs,Hr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ly=new P,rs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ly}=r;Zh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zh,$h,Qh),this._renderer.xr.enabled=eu,e.scissorTest=!1,ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:zn,format:Gn,colorSpace:nn,depthBuffer:!1},s=op(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=op(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hy(r)),this._blurMaterial=uy(r,e,t)}return s}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Jh)}_sceneToCubeUV(e,t,n,s,r){let c=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(rp),u.toneMapping=Gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new Ut({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new Ze(new At,y),p=!1,x=e.background;x?x.isColor&&(y.color.copy(x),e.background=null,p=!0):(y.color.copy(rp),p=!0);for(let _=0;_<6;_++){let b=_%3;b===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):b===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let S=this._cubeSize;ul(s,b*S,_>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ns||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ul(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Jh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ap[(s-r-1)%ap.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ws-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):Ws;g>Ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ws}`);let p=[],x=0;for(let R=0;R<Ws;++R){let E=R/y,M=Math.exp(-E*E/2);p.push(M),R===0?x+=M:R<g&&(x+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let b=this._sizeLods[s],S=3*b*(s>_-Vr?s-_+Vr:0),T=4*(this._cubeSize-b);ul(t,S,T,3*b,2*b),c.setRenderTarget(t),c.render(u,Jh)}};function hy(i){let e=[],t=[],n=[],s=i,r=i-Vr+1+sp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Vr?c=sp[a-i+Vr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,y=3,g=2,p=1,x=new Float32Array(y*m*f),_=new Float32Array(g*m*f),b=new Float32Array(p*m*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,E=T>2?0:-1,M=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];x.set(M,y*m*T),_.set(d,g*m*T);let v=[T,T,T,T,T,T];b.set(v,p*m*T)}let S=new dt;S.setAttribute("position",new Mt(x,y)),S.setAttribute("uv",new Mt(_,g)),S.setAttribute("faceIndex",new Mt(b,p)),e.push(S),s>Vr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function op(i,e,t){let n=new Yn(i,e,t);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ul(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function uy(i,e,t){let n=new Float32Array(Ws),s=new P(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function cp(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function lp(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function hu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dy(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Bs||c===Tc,h=c===Ns||c===Os;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new rs(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new rs(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function py(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,y=0;if(f!==null){let x=f.array;y=f.version;for(let _=0,b=x.length;_<b;_+=3){let S=x[_+0],T=x[_+1],R=x[_+2];d.push(S,T,T,R,R,S)}}else if(m!==void 0){let x=m.array;y=m.version;for(let _=0,b=x.length/3-1;_<b;_+=3){let S=_+0,T=_+1,R=_+2;d.push(S,T,T,R,R,S)}}else return;let g=new(Wh(d)?va:_a)(d,1);g.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function my(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,y){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*y[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function by(i,e,t){let n=new WeakMap,s=new wt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),y===!0&&(_=3);let b=o.attributes.position.count*_,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*S*4*u),R=new ya(T,b,S,u);R.type=yn,R.needsUpdate=!0;let E=_*4;for(let v=0;v<u;v++){let w=g[v],C=p[v],U=x[v],N=b*S*4*v;for(let F=0;F<w.count;F++){let D=F*E;f===!0&&(s.fromBufferAttribute(w,F),T[N+D+0]=s.x,T[N+D+1]=s.y,T[N+D+2]=s.z,T[N+D+3]=0),m===!0&&(s.fromBufferAttribute(C,F),T[N+D+4]=s.x,T[N+D+5]=s.y,T[N+D+6]=s.z,T[N+D+7]=0),y===!0&&(s.fromBufferAttribute(U,F),T[N+D+8]=s.x,T[N+D+9]=s.y,T[N+D+10]=s.z,T[N+D+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ge(b,S)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function xy(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Rp=new rn,hp=new Ca(1,1),Cp=new ya,Ip=new Zo,Pp=new Sa,up=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function Xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=up[s];if(r===void 0&&(r=new Float32Array(s),up[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pl(i,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;mp.set(n),i.uniformMatrix2fv(this.addr,!1,mp),cn(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;pp.set(n),i.uniformMatrix3fv(this.addr,!1,pp),cn(t,n)}}function Ty(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;fp.set(n),i.uniformMatrix4fv(this.addr,!1,fp),cn(t,n)}}function Ay(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hp.compareFunction=Gh,r=hp):r=Rp,t.setTexture2D(e||r,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ip,s)}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Pp,s)}function Oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cp,s)}function By(i){switch(i){case 5126:return yy;case 35664:return _y;case 35665:return vy;case 35666:return My;case 35674:return Sy;case 35675:return wy;case 35676:return Ty;case 5124:case 35670:return Ay;case 35667:case 35671:return Ey;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Iy;case 36294:return Py;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Oy}}function ky(i,e){i.uniform1fv(this.addr,e)}function zy(i,e){let t=Xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Gy(i,e){let t=Xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Hy(i,e){let t=Xr(e,this.size,4);i.uniform4fv(this.addr,t)}function Vy(i,e){let t=Xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wy(i,e){let t=Xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xy(i,e){let t=Xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qy(i,e){i.uniform1iv(this.addr,e)}function jy(i,e){i.uniform2iv(this.addr,e)}function Yy(i,e){i.uniform3iv(this.addr,e)}function Ky(i,e){i.uniform4iv(this.addr,e)}function Jy(i,e){i.uniform1uiv(this.addr,e)}function Zy(i,e){i.uniform2uiv(this.addr,e)}function $y(i,e){i.uniform3uiv(this.addr,e)}function Qy(i,e){i.uniform4uiv(this.addr,e)}function e_(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Rp,r[a])}function t_(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ip,r[a])}function n_(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Pp,r[a])}function i_(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Cp,r[a])}function s_(i){switch(i){case 5126:return ky;case 35664:return zy;case 35665:return Gy;case 35666:return Hy;case 35674:return Vy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return jy;case 35668:case 35672:return Yy;case 35669:case 35673:return Ky;case 5125:return Jy;case 36294:return Zy;case 36295:return $y;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}var nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=By(t.type)}},iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s_(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function gp(i,e){i.seq.push(e),i.map[e.id]=e}function r_(i,e,t){let n=i.name,s=n.length;for(tu.lastIndex=0;;){let r=tu.exec(n),a=tu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gp(t,l===void 0?new nu(o,i,e):new iu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new su(o),gp(t,u)),t=u}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);r_(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var a_=37297,o_=0;function c_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var xp=new pt;function l_(i){yt._getMatrix(xp,yt.workingColorSpace,i);let e=`mat3( ${xp.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+c_(i.getShaderSource(e),o)}else return r}function h_(i,e){let t=l_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u_(i,e){let t;switch(e){case If:t="Linear";break;case Pf:t="Reinhard";break;case Lf:t="Cineon";break;case wc:t="ACESFilmic";break;case Uf:t="AgX";break;case Ff:t="Neutral";break;case Df:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new P;function d_(){yt.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function p_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function _p(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(i){return i.replace(g_,x_)}var b_=new Map;function x_(i,e){let t=gt[e];if(t===void 0){let n=b_.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ru(t)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(i){return i.replace(y_,__)}function __(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function v_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function M_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Os:e="ENVMAP_TYPE_CUBE";break;case Qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function w_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sc:e="ENVMAP_BLENDING_MULTIPLY";break;case Rf:e="ENVMAP_BLENDING_MIX";break;case Cf:e="ENVMAP_BLENDING_ADD";break}return e}function T_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function A_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=v_(t),l=M_(t),h=S_(t),u=w_(t),d=T_(t),f=f_(t),m=p_(r),y=s.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ro).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ro).join(`
`),p.length>0&&(p+=`
`)):(g=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),p=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?gt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?u_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,h_("linearToOutputTexel",t.outputColorSpace),d_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=ru(a),a=_p(a,t),a=vp(a,t),o=ru(o),o=_p(o,t),o=vp(o,t),a=Mp(a),o=Mp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+g+a,b=x+p+o,S=bp(s,s.VERTEX_SHADER,_),T=bp(s,s.FRAGMENT_SHADER,b);s.attachShader(y,S),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(w){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(y)||"",U=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(T)||"",F=C.trim(),D=U.trim(),G=N.trim(),V=!0,le=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,T);else{let oe=yp(s,S,"vertex"),xe=yp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+oe+`
`+xe)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||G==="")&&(le=!1);le&&(w.diagnostics={runnable:V,programLog:F,vertexShader:{log:D,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(S),s.deleteShader(T),E=new Wr(s,y),M=m_(s,y)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,a_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=T,this}var E_=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ou(e),t.set(e,n)),n}},ou=class{constructor(e){this.id=E_++,this.code=e,this.usedTimes=0}};function R_(i,e,t,n,s,r,a){let o=new Er,c=new au,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,v,w,C,U){let N=C.fog,F=U.geometry,D=M.isMeshStandardMaterial?C.environment:null,G=(M.isMeshStandardMaterial?t:e).get(M.envMap||D),V=G&&G.mapping===Qa?G.image.height:null,le=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let oe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,xe=oe!==void 0?oe.length:0,Ue=0;F.morphAttributes.position!==void 0&&(Ue=1),F.morphAttributes.normal!==void 0&&(Ue=2),F.morphAttributes.color!==void 0&&(Ue=3);let Ce,Ve,Ne,ne;if(le){let Z=_i[le];Ce=Z.vertexShader,Ve=Z.fragmentShader}else Ce=M.vertexShader,Ve=M.fragmentShader,c.update(M),Ne=c.getVertexShaderID(M),ne=c.getFragmentShaderID(M);let ce=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),We=U.isInstancedMesh===!0,Oe=U.isBatchedMesh===!0,rt=!!M.map,Rt=!!M.matcap,k=!!G,de=!!M.aoMap,he=!!M.lightMap,O=!!M.bumpMap,B=!!M.normalMap,W=!!M.displacementMap,X=!!M.emissiveMap,z=!!M.metalnessMap,re=!!M.roughnessMap,ie=M.anisotropy>0,I=M.clearcoat>0,A=M.dispersion>0,q=M.iridescence>0,J=M.sheen>0,fe=M.transmission>0,Q=ie&&!!M.anisotropyMap,be=I&&!!M.clearcoatMap,ae=I&&!!M.clearcoatNormalMap,_e=I&&!!M.clearcoatRoughnessMap,Re=q&&!!M.iridescenceMap,me=q&&!!M.iridescenceThicknessMap,we=J&&!!M.sheenColorMap,je=J&&!!M.sheenRoughnessMap,ke=!!M.specularMap,Le=!!M.specularColorMap,ct=!!M.specularIntensityMap,j=fe&&!!M.transmissionMap,Me=fe&&!!M.thicknessMap,Ae=!!M.gradientMap,Ge=!!M.alphaMap,ye=M.alphaTest>0,ue=!!M.alphaHash,Ke=!!M.extensions,ot=Gi;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ot=i.toneMapping);let H={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:Ce,fragmentShader:Ve,defines:M.defines,customVertexShaderID:Ne,customFragmentShaderID:ne,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&U._colorsTexture!==null,instancing:We,instancingColor:We&&U.instanceColor!==null,instancingMorph:We&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:nn,alphaToCoverage:!!M.alphaToCoverage,map:rt,matcap:Rt,envMap:k,envMapMode:k&&G.mapping,envMapCubeUVHeight:V,aoMap:de,lightMap:he,bumpMap:O,normalMap:B,displacementMap:d&&W,emissiveMap:X,normalMapObjectSpace:B&&M.normalMapType===zf,normalMapTangentSpace:B&&M.normalMapType===cl,metalnessMap:z,roughnessMap:re,anisotropy:ie,anisotropyMap:Q,clearcoat:I,clearcoatMap:be,clearcoatNormalMap:ae,clearcoatRoughnessMap:_e,dispersion:A,iridescence:q,iridescenceMap:Re,iridescenceThicknessMap:me,sheen:J,sheenColorMap:we,sheenRoughnessMap:je,specularMap:ke,specularColorMap:Le,specularIntensityMap:ct,transmission:fe,transmissionMap:j,thicknessMap:Me,gradientMap:Ae,opaque:M.transparent===!1&&M.blending===xs&&M.alphaToCoverage===!1,alphaMap:Ge,alphaTest:ye,alphaHash:ue,combine:M.combine,mapUv:rt&&y(M.map.channel),aoMapUv:de&&y(M.aoMap.channel),lightMapUv:he&&y(M.lightMap.channel),bumpMapUv:O&&y(M.bumpMap.channel),normalMapUv:B&&y(M.normalMap.channel),displacementMapUv:W&&y(M.displacementMap.channel),emissiveMapUv:X&&y(M.emissiveMap.channel),metalnessMapUv:z&&y(M.metalnessMap.channel),roughnessMapUv:re&&y(M.roughnessMap.channel),anisotropyMapUv:Q&&y(M.anisotropyMap.channel),clearcoatMapUv:be&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:ae&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:me&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:we&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:je&&y(M.sheenRoughnessMap.channel),specularMapUv:ke&&y(M.specularMap.channel),specularColorMapUv:Le&&y(M.specularColorMap.channel),specularIntensityMapUv:ct&&y(M.specularIntensityMap.channel),transmissionMapUv:j&&y(M.transmissionMap.channel),thicknessMapUv:Me&&y(M.thicknessMap.channel),alphaMapUv:Ge&&y(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(B||ie),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(rt||Ge),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pe,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ue,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:rt&&M.map.isVideoTexture===!0&&yt.getTransfer(M.map.colorSpace)===Nt,decodeVideoTextureEmissive:X&&M.emissiveMap.isVideoTexture===!0&&yt.getTransfer(M.emissiveMap.colorSpace)===Nt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ht,flipSided:M.side===dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&M.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return H.vertexUv1s=l.has(1),H.vertexUv2s=l.has(2),H.vertexUv3s=l.has(3),l.clear(),H}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)v.push(w),v.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(x(v,M),_(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function x(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function _(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){let v=m[M.type],w;if(v){let C=_i[v];w=ll.clone(C.uniforms)}else w=M.uniforms;return w}function S(M,v){let w;for(let C=0,U=h.length;C<U;C++){let N=h[C];if(N.cacheKey===v){w=N,++w.usedTimes;break}}return w===void 0&&(w=new A_(i,v,M,r),h.push(w)),w}function T(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:S,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:E}}function C_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function I_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,m,y,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=y,p.group=g),e++,p}function o(u,d,f,m,y,g){let p=a(u,d,f,m,y,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,y,g){let p=a(u,d,f,m,y,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||I_),n.length>1&&n.sort(d||wp),s.length>1&&s.sort(d||wp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function P_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Tp,i.set(n,[a])):s>=r.length?(a=new Tp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function L_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ye};break;case"SpotLight":t={position:new P,direction:new P,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function D_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U_=0;function F_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N_(i){let e=new L_,t=D_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new st,a=new st;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,y=0,g=0,p=0,x=0,_=0,b=0,S=0,T=0,R=0;l.sort(F_);for(let M=0,v=l.length;M<v;M++){let w=l[M],C=w.color,U=w.intensity,N=w.distance,F=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=C.r*U,u+=C.g*U,d+=C.b*U;else if(w.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(w.sh.coefficients[D],U);R++}else if(w.isDirectionalLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,V=t.get(w);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=w.shadow.matrix,x++}n.directional[f]=D,f++}else if(w.isSpotLight){let D=e.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(C).multiplyScalar(U),D.distance=N,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,n.spot[y]=D;let G=w.shadow;if(w.map&&(n.spotLightMap[S]=w.map,S++,G.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[y]=G.matrix,w.castShadow){let V=t.get(w);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=F,b++}y++}else if(w.isRectAreaLight){let D=e.get(w);D.color.copy(C).multiplyScalar(U),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=D,g++}else if(w.isPointLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){let G=w.shadow,V=t.get(w);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=w.shadow.matrix,_++}n.point[m]=D,m++}else if(w.isHemisphereLight){let D=e.get(w);D.skyColor.copy(w.color).multiplyScalar(U),D.groundColor.copy(w.groundColor).multiplyScalar(U),n.hemi[p]=D,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==m||E.spotLength!==y||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==x||E.numPointShadows!==_||E.numSpotShadows!==b||E.numSpotMaps!==S||E.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=b+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,E.directionalLength=f,E.pointLength=m,E.spotLength=y,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=x,E.numPointShadows=_,E.numSpotShadows=b,E.numSpotMaps=S,E.numLightProbes=R,n.version=U_++)}function c(l,h){let u=0,d=0,f=0,m=0,y=0,g=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let _=l[p];if(_.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(_.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),y++}}}return{setup:o,setupView:c,state:n}}function Ap(i){let e=new N_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function O_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ap(i),e.set(s,[o])):r>=a.length?(o=new Ap(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function z_(i,e,t){let n=new Pr,s=new ge,r=new ge,a=new wt,o=new oc({depthPacking:kf}),c=new cc,l={},h=t.maxTextureSize,u={[ni]:dn,[dn]:ni,[Ht]:Ht},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:B_,fragmentShader:k_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ze(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(T,R,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),C=i.state;C.setBlending(zi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let U=p!==yi&&this.type===yi,N=p===yi&&this.type!==yi;for(let F=0,D=T.length;F<D;F++){let G=T[F],V=G.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let le=V.getFrameExtents();if(s.multiply(le),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,V.mapSize.y=r.y)),V.map===null||U===!0||N===!0){let xe=this.type!==yi?{minFilter:un,magFilter:un}:{};V.map!==null&&V.map.dispose(),V.map=new Yn(s.x,s.y,xe),V.map.texture.name=G.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let oe=V.getViewportCount();for(let xe=0;xe<oe;xe++){let Ue=V.getViewport(xe);a.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),C.viewport(a),V.updateMatrices(G,xe),n=V.getFrustum(),b(R,E,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===yi&&x(V,E),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,v,w)};function x(T,R){let E=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Yn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,E,d,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,E,f,y,null)}function _(T,R,E,M){let v=null,w=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)v=w;else if(v=E.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let C=v.uuid,U=R.uuid,N=l[C];N===void 0&&(N={},l[C]=N);let F=N[U];F===void 0&&(F=v.clone(),N[U]=F,R.addEventListener("dispose",S)),v=F}if(v.visible=R.visible,v.wireframe=R.wireframe,M===yi?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let C=i.properties.get(v);C.light=E}return v}function b(T,R,E,M,v){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===yi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let U=e.update(T),N=T.material;if(Array.isArray(N)){let F=U.groups;for(let D=0,G=F.length;D<G;D++){let V=F[D],le=N[V.materialIndex];if(le&&le.visible){let oe=_(T,le,M,v);T.onBeforeShadow(i,T,R,E,U,oe,V),i.renderBufferDirect(E,null,U,oe,T,V),T.onAfterShadow(i,T,R,E,U,oe,V)}}}else if(N.visible){let F=_(T,N,M,v);T.onBeforeShadow(i,T,R,E,U,F,null),i.renderBufferDirect(E,null,U,F,T,null),T.onAfterShadow(i,T,R,E,U,F,null)}}let C=T.children;for(let U=0,N=C.length;U<N;U++)b(C[U],R,E,M,v)}function S(T){T.target.removeEventListener("dispose",S);for(let E in l){let M=l[E],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var G_={[gc]:bc,[xc]:vc,[yc]:Mc,[ys]:_c,[bc]:gc,[vc]:xc,[Mc]:yc,[_c]:ys};function H_(i,e){function t(){let j=!1,Me=new wt,Ae=null,Ge=new wt(0,0,0,0);return{setMask:function(ye){Ae!==ye&&!j&&(i.colorMask(ye,ye,ye,ye),Ae=ye)},setLocked:function(ye){j=ye},setClear:function(ye,ue,Ke,ot,H){H===!0&&(ye*=ot,ue*=ot,Ke*=ot),Me.set(ye,ue,Ke,ot),Ge.equals(Me)===!1&&(i.clearColor(ye,ue,Ke,ot),Ge.copy(Me))},reset:function(){j=!1,Ae=null,Ge.set(-1,0,0,0)}}}function n(){let j=!1,Me=!1,Ae=null,Ge=null,ye=null;return{setReversed:function(ue){if(Me!==ue){let Ke=e.get("EXT_clip_control");ue?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),Me=ue;let ot=ye;ye=null,this.setClear(ot)}},getReversed:function(){return Me},setTest:function(ue){ue?ce(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(ue){Ae!==ue&&!j&&(i.depthMask(ue),Ae=ue)},setFunc:function(ue){if(Me&&(ue=G_[ue]),Ge!==ue){switch(ue){case gc:i.depthFunc(i.NEVER);break;case bc:i.depthFunc(i.ALWAYS);break;case xc:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case vc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ge=ue}},setLocked:function(ue){j=ue},setClear:function(ue){ye!==ue&&(Me&&(ue=1-ue),i.clearDepth(ue),ye=ue)},reset:function(){j=!1,Ae=null,Ge=null,ye=null,Me=!1}}}function s(){let j=!1,Me=null,Ae=null,Ge=null,ye=null,ue=null,Ke=null,ot=null,H=null;return{setTest:function(Z){j||(Z?ce(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Z){Me!==Z&&!j&&(i.stencilMask(Z),Me=Z)},setFunc:function(Z,se,pe){(Ae!==Z||Ge!==se||ye!==pe)&&(i.stencilFunc(Z,se,pe),Ae=Z,Ge=se,ye=pe)},setOp:function(Z,se,pe){(ue!==Z||Ke!==se||ot!==pe)&&(i.stencilOp(Z,se,pe),ue=Z,Ke=se,ot=pe)},setLocked:function(Z){j=Z},setClear:function(Z){H!==Z&&(i.clearStencil(Z),H=Z)},reset:function(){j=!1,Me=null,Ae=null,Ge=null,ye=null,ue=null,Ke=null,ot=null,H=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,y=!1,g=null,p=null,x=null,_=null,b=null,S=null,T=null,R=new Ye(0,0,0),E=0,M=!1,v=null,w=null,C=null,U=null,N=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,G=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),D=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),D=G>=2);let le=null,oe={},xe=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),Ce=new wt().fromArray(xe),Ve=new wt().fromArray(Ue);function Ne(j,Me,Ae,Ge){let ye=new Uint8Array(4),ue=i.createTexture();i.bindTexture(j,ue),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<Ae;Ke++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,Ge,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(Me+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return ue}let ne={};ne[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(ys),O(!1),B(Rh),ce(i.CULL_FACE),de(zi);function ce(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function Pe(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function We(j,Me){return u[j]!==Me?(i.bindFramebuffer(j,Me),u[j]=Me,j===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Me),j===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function Oe(j,Me){let Ae=f,Ge=!1;if(j){Ae=d.get(Me),Ae===void 0&&(Ae=[],d.set(Me,Ae));let ye=j.textures;if(Ae.length!==ye.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Ke=ye.length;ue<Ke;ue++)Ae[ue]=i.COLOR_ATTACHMENT0+ue;Ae.length=ye.length,Ge=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Ge=!0);Ge&&i.drawBuffers(Ae)}function rt(j){return m!==j?(i.useProgram(j),m=j,!0):!1}let Rt={[$i]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[df]:i.FUNC_REVERSE_SUBTRACT};Rt[ff]=i.MIN,Rt[pf]=i.MAX;let k={[mf]:i.ZERO,[gf]:i.ONE,[bf]:i.SRC_COLOR,[qo]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[yf]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[wf]:i.CONSTANT_COLOR,[Tf]:i.ONE_MINUS_CONSTANT_COLOR,[Af]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function de(j,Me,Ae,Ge,ye,ue,Ke,ot,H,Z){if(j===zi){y===!0&&(Pe(i.BLEND),y=!1);return}if(y===!1&&(ce(i.BLEND),y=!0),j!==hf){if(j!==g||Z!==M){if((p!==$i||b!==$i)&&(i.blendEquation(i.FUNC_ADD),p=$i,b=$i),Z)switch(j){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ih:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}x=null,_=null,S=null,T=null,R.set(0,0,0),E=0,g=j,M=Z}return}ye=ye||Me,ue=ue||Ae,Ke=Ke||Ge,(Me!==p||ye!==b)&&(i.blendEquationSeparate(Rt[Me],Rt[ye]),p=Me,b=ye),(Ae!==x||Ge!==_||ue!==S||Ke!==T)&&(i.blendFuncSeparate(k[Ae],k[Ge],k[ue],k[Ke]),x=Ae,_=Ge,S=ue,T=Ke),(ot.equals(R)===!1||H!==E)&&(i.blendColor(ot.r,ot.g,ot.b,H),R.copy(ot),E=H),g=j,M=!1}function he(j,Me){j.side===Ht?Pe(i.CULL_FACE):ce(i.CULL_FACE);let Ae=j.side===dn;Me&&(Ae=!Ae),O(Ae),j.blending===xs&&j.transparent===!1?de(zi):de(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),r.setMask(j.colorWrite);let Ge=j.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),X(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function O(j){v!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),v=j)}function B(j){j!==cf?(ce(i.CULL_FACE),j!==w&&(j===Rh?i.cullFace(i.BACK):j===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),w=j}function W(j){j!==C&&(D&&i.lineWidth(j),C=j)}function X(j,Me,Ae){j?(ce(i.POLYGON_OFFSET_FILL),(U!==Me||N!==Ae)&&(i.polygonOffset(Me,Ae),U=Me,N=Ae)):Pe(i.POLYGON_OFFSET_FILL)}function z(j){j?ce(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function re(j){j===void 0&&(j=i.TEXTURE0+F-1),le!==j&&(i.activeTexture(j),le=j)}function ie(j,Me,Ae){Ae===void 0&&(le===null?Ae=i.TEXTURE0+F-1:Ae=le);let Ge=oe[Ae];Ge===void 0&&(Ge={type:void 0,texture:void 0},oe[Ae]=Ge),(Ge.type!==j||Ge.texture!==Me)&&(le!==Ae&&(i.activeTexture(Ae),le=Ae),i.bindTexture(j,Me||ne[j]),Ge.type=j,Ge.texture=Me)}function I(){let j=oe[le];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function J(){try{i.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function fe(){try{i.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ae(){try{i.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _e(){try{i.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Re(){try{i.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function me(){try{i.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function we(j){Ce.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),Ce.copy(j))}function je(j){Ve.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),Ve.copy(j))}function ke(j,Me){let Ae=l.get(Me);Ae===void 0&&(Ae=new WeakMap,l.set(Me,Ae));let Ge=Ae.get(j);Ge===void 0&&(Ge=i.getUniformBlockIndex(Me,j.name),Ae.set(j,Ge))}function Le(j,Me){let Ge=l.get(Me).get(j);c.get(Me)!==Ge&&(i.uniformBlockBinding(Me,Ge,j.__bindingPointIndex),c.set(Me,Ge))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,oe={},u={},d=new WeakMap,f=[],m=null,y=!1,g=null,p=null,x=null,_=null,b=null,S=null,T=null,R=new Ye(0,0,0),E=0,M=!1,v=null,w=null,C=null,U=null,N=null,Ce.set(0,0,i.canvas.width,i.canvas.height),Ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Pe,bindFramebuffer:We,drawBuffers:Oe,useProgram:rt,setBlending:de,setMaterial:he,setFlipSided:O,setCullFace:B,setLineWidth:W,setPolygonOffset:X,setScissorTest:z,activeTexture:re,bindTexture:ie,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:q,texImage2D:Re,texImage3D:me,updateUBOMapping:ke,uniformBlockBinding:Le,texStorage2D:ae,texStorage3D:_e,texSubImage2D:J,texSubImage3D:fe,compressedTexSubImage2D:Q,compressedTexSubImage3D:be,scissor:we,viewport:je,reset:ct}}function V_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return f?new OffscreenCanvas(I,A):wr("canvas")}function y(I,A,q){let J=1,fe=ie(I);if((fe.width>q||fe.height>q)&&(J=q/Math.max(fe.width,fe.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(J*fe.width),be=Math.floor(J*fe.height);u===void 0&&(u=m(Q,be));let ae=A?m(Q,be):u;return ae.width=Q,ae.height=be,ae.getContext("2d").drawImage(I,0,0,Q,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Q+"x"+be+")."),ae}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,A,q,J,fe=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=A;if(A===i.RED&&(q===i.FLOAT&&(Q=i.R32F),q===i.HALF_FLOAT&&(Q=i.R16F),q===i.UNSIGNED_BYTE&&(Q=i.R8)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.R8UI),q===i.UNSIGNED_SHORT&&(Q=i.R16UI),q===i.UNSIGNED_INT&&(Q=i.R32UI),q===i.BYTE&&(Q=i.R8I),q===i.SHORT&&(Q=i.R16I),q===i.INT&&(Q=i.R32I)),A===i.RG&&(q===i.FLOAT&&(Q=i.RG32F),q===i.HALF_FLOAT&&(Q=i.RG16F),q===i.UNSIGNED_BYTE&&(Q=i.RG8)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RG8UI),q===i.UNSIGNED_SHORT&&(Q=i.RG16UI),q===i.UNSIGNED_INT&&(Q=i.RG32UI),q===i.BYTE&&(Q=i.RG8I),q===i.SHORT&&(Q=i.RG16I),q===i.INT&&(Q=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),q===i.UNSIGNED_INT&&(Q=i.RGB32UI),q===i.BYTE&&(Q=i.RGB8I),q===i.SHORT&&(Q=i.RGB16I),q===i.INT&&(Q=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),q===i.UNSIGNED_INT&&(Q=i.RGBA32UI),q===i.BYTE&&(Q=i.RGBA8I),q===i.SHORT&&(Q=i.RGBA16I),q===i.INT&&(Q=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),A===i.RGBA){let be=fe?ba:yt.getTransfer(J);q===i.FLOAT&&(Q=i.RGBA32F),q===i.HALF_FLOAT&&(Q=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Q=be===Nt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(I,A){let q;return I?A===null||A===ss||A===kr?q=i.DEPTH24_STENCIL8:A===yn?q=i.DEPTH32F_STENCIL8:A===Br&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ss||A===kr?q=i.DEPTH_COMPONENT24:A===yn?q=i.DEPTH_COMPONENT32F:A===Br&&(q=i.DEPTH_COMPONENT16),q}function S(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==un&&I.minFilter!==Kt?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function T(I){let A=I.target;A.removeEventListener("dispose",T),E(A),A.isVideoTexture&&h.delete(A)}function R(I){let A=I.target;A.removeEventListener("dispose",R),v(A)}function E(I){let A=n.get(I);if(A.__webglInit===void 0)return;let q=I.source,J=d.get(q);if(J){let fe=J[A.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&M(I),Object.keys(J).length===0&&d.delete(q)}n.remove(I)}function M(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let q=I.source,J=d.get(q);delete J[A.__cacheKey],a.memory.textures--}function v(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let fe=0;fe<A.__webglFramebuffer[J].length;fe++)i.deleteFramebuffer(A.__webglFramebuffer[J][fe]);else i.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)i.deleteFramebuffer(A.__webglFramebuffer[J]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=I.textures;for(let J=0,fe=q.length;J<fe;J++){let Q=n.get(q[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(q[J])}n.remove(I)}let w=0;function C(){w=0}function U(){let I=w;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),w+=1,I}function N(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function F(I,A){let q=n.get(I);if(I.isVideoTexture&&z(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(q,I,A);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function D(I,A){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ne(q,I,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function G(I,A){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ne(q,I,A);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function V(I,A){let q=n.get(I);if(I.version>0&&q.__version!==I.version){ce(q,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let le={[hn]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Mr]:i.MIRRORED_REPEAT},oe={[un]:i.NEAREST,[Ac]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Or]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},xe={[Gf]:i.NEVER,[jf]:i.ALWAYS,[Hf]:i.LESS,[Gh]:i.LEQUAL,[Vf]:i.EQUAL,[qf]:i.GEQUAL,[Wf]:i.GREATER,[Xf]:i.NOTEQUAL};function Ue(I,A){if(A.type===yn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Kt||A.magFilter===Or||A.magFilter===ks||A.magFilter===In||A.minFilter===Kt||A.minFilter===Or||A.minFilter===ks||A.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,le[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,le[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,le[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,oe[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,oe[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,xe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==ks&&A.minFilter!==In||A.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ce(I,A){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",T));let J=A.source,fe=d.get(J);fe===void 0&&(fe={},d.set(J,fe));let Q=N(A);if(Q!==I.__cacheKey){fe[Q]===void 0&&(fe[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),fe[Q].usedTimes++;let be=fe[I.__cacheKey];be!==void 0&&(fe[I.__cacheKey].usedTimes--,be.usedTimes===0&&M(A)),I.__cacheKey=Q,I.__webglTexture=fe[Q].texture}return q}function Ve(I,A,q){return Math.floor(Math.floor(I/q)/A)}function Ne(I,A,q,J){let Q=I.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,J,A.data);else{Q.sort((me,we)=>me.start-we.start);let be=0;for(let me=1;me<Q.length;me++){let we=Q[be],je=Q[me],ke=we.start+we.count,Le=Ve(je.start,A.width,4),ct=Ve(we.start,A.width,4);je.start<=ke+1&&Le===ct&&Ve(je.start+je.count-1,A.width,4)===Le?we.count=Math.max(we.count,je.start+je.count-we.start):(++be,Q[be]=je)}Q.length=be+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),_e=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let me=0,we=Q.length;me<we;me++){let je=Q[me],ke=Math.floor(je.start/4),Le=Math.ceil(je.count/4),ct=ke%A.width,j=Math.floor(ke/A.width),Me=Le,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,j),t.texSubImage2D(i.TEXTURE_2D,0,ct,j,Me,Ae,q,J,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function ne(I,A,q){let J=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=i.TEXTURE_3D);let fe=Ce(I,A),Q=A.source;t.bindTexture(J,I.__webglTexture,i.TEXTURE0+q);let be=n.get(Q);if(Q.version!==be.__version||fe===!0){t.activeTexture(i.TEXTURE0+q);let ae=yt.getPrimaries(yt.workingColorSpace),_e=A.colorSpace===si?null:yt.getPrimaries(A.colorSpace),Re=A.colorSpace===si||ae===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let me=y(A.image,!1,s.maxTextureSize);me=re(A,me);let we=r.convert(A.format,A.colorSpace),je=r.convert(A.type),ke=_(A.internalFormat,we,je,A.colorSpace,A.isVideoTexture);Ue(J,A);let Le,ct=A.mipmaps,j=A.isVideoTexture!==!0,Me=be.__version===void 0||fe===!0,Ae=Q.dataReady,Ge=S(A,me);if(A.isDepthTexture)ke=b(A.format===zr,A.type),Me&&(j?t.texStorage2D(i.TEXTURE_2D,1,ke,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,ke,me.width,me.height,0,we,je,null));else if(A.isDataTexture)if(ct.length>0){j&&Me&&t.texStorage2D(i.TEXTURE_2D,Ge,ke,ct[0].width,ct[0].height);for(let ye=0,ue=ct.length;ye<ue;ye++)Le=ct[ye],j?Ae&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Le.width,Le.height,we,je,Le.data):t.texImage2D(i.TEXTURE_2D,ye,ke,Le.width,Le.height,0,we,je,Le.data);A.generateMipmaps=!1}else j?(Me&&t.texStorage2D(i.TEXTURE_2D,Ge,ke,me.width,me.height),Ae&&Ne(A,me,we,je)):t.texImage2D(i.TEXTURE_2D,0,ke,me.width,me.height,0,we,je,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){j&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,ke,ct[0].width,ct[0].height,me.depth);for(let ye=0,ue=ct.length;ye<ue;ye++)if(Le=ct[ye],A.format!==Gn)if(we!==null)if(j){if(Ae)if(A.layerUpdates.size>0){let Ke=Kh(Le.width,Le.height,A.format,A.type);for(let ot of A.layerUpdates){let H=Le.data.subarray(ot*Ke/Le.data.BYTES_PER_ELEMENT,(ot+1)*Ke/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,ot,Le.width,Le.height,1,we,H)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Le.width,Le.height,me.depth,we,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,ke,Le.width,Le.height,me.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Le.width,Le.height,me.depth,we,je,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,ke,Le.width,Le.height,me.depth,0,we,je,Le.data)}else{j&&Me&&t.texStorage2D(i.TEXTURE_2D,Ge,ke,ct[0].width,ct[0].height);for(let ye=0,ue=ct.length;ye<ue;ye++)Le=ct[ye],A.format!==Gn?we!==null?j?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Le.width,Le.height,we,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,ke,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ae&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Le.width,Le.height,we,je,Le.data):t.texImage2D(i.TEXTURE_2D,ye,ke,Le.width,Le.height,0,we,je,Le.data)}else if(A.isDataArrayTexture)if(j){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,ke,me.width,me.height,me.depth),Ae)if(A.layerUpdates.size>0){let ye=Kh(me.width,me.height,A.format,A.type);for(let ue of A.layerUpdates){let Ke=me.data.subarray(ue*ye/me.data.BYTES_PER_ELEMENT,(ue+1)*ye/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,me.width,me.height,1,we,je,Ke)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,we,je,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,me.width,me.height,me.depth,0,we,je,me.data);else if(A.isData3DTexture)j?(Me&&t.texStorage3D(i.TEXTURE_3D,Ge,ke,me.width,me.height,me.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,we,je,me.data)):t.texImage3D(i.TEXTURE_3D,0,ke,me.width,me.height,me.depth,0,we,je,me.data);else if(A.isFramebufferTexture){if(Me)if(j)t.texStorage2D(i.TEXTURE_2D,Ge,ke,me.width,me.height);else{let ye=me.width,ue=me.height;for(let Ke=0;Ke<Ge;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,ke,ye,ue,0,we,je,null),ye>>=1,ue>>=1}}else if(ct.length>0){if(j&&Me){let ye=ie(ct[0]);t.texStorage2D(i.TEXTURE_2D,Ge,ke,ye.width,ye.height)}for(let ye=0,ue=ct.length;ye<ue;ye++)Le=ct[ye],j?Ae&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,we,je,Le):t.texImage2D(i.TEXTURE_2D,ye,ke,we,je,Le);A.generateMipmaps=!1}else if(j){if(Me){let ye=ie(me);t.texStorage2D(i.TEXTURE_2D,Ge,ke,ye.width,ye.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,je,me)}else t.texImage2D(i.TEXTURE_2D,0,ke,we,je,me);g(A)&&p(J),be.__version=Q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ce(I,A,q){if(A.image.length!==6)return;let J=Ce(I,A),fe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let Q=n.get(fe);if(fe.version!==Q.__version||J===!0){t.activeTexture(i.TEXTURE0+q);let be=yt.getPrimaries(yt.workingColorSpace),ae=A.colorSpace===si?null:yt.getPrimaries(A.colorSpace),_e=A.colorSpace===si||be===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Re=A.isCompressedTexture||A.image[0].isCompressedTexture,me=A.image[0]&&A.image[0].isDataTexture,we=[];for(let ue=0;ue<6;ue++)!Re&&!me?we[ue]=y(A.image[ue],!0,s.maxCubemapSize):we[ue]=me?A.image[ue].image:A.image[ue],we[ue]=re(A,we[ue]);let je=we[0],ke=r.convert(A.format,A.colorSpace),Le=r.convert(A.type),ct=_(A.internalFormat,ke,Le,A.colorSpace),j=A.isVideoTexture!==!0,Me=Q.__version===void 0||J===!0,Ae=fe.dataReady,Ge=S(A,je);Ue(i.TEXTURE_CUBE_MAP,A);let ye;if(Re){j&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ct,je.width,je.height);for(let ue=0;ue<6;ue++){ye=we[ue].mipmaps;for(let Ke=0;Ke<ye.length;Ke++){let ot=ye[Ke];A.format!==Gn?ke!==null?j?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke,0,0,ot.width,ot.height,ke,ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke,ct,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke,0,0,ot.width,ot.height,ke,Le,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke,ct,ot.width,ot.height,0,ke,Le,ot.data)}}}else{if(ye=A.mipmaps,j&&Me){ye.length>0&&Ge++;let ue=ie(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ct,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(me){j?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,we[ue].width,we[ue].height,ke,Le,we[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ct,we[ue].width,we[ue].height,0,ke,Le,we[ue].data);for(let Ke=0;Ke<ye.length;Ke++){let H=ye[Ke].image[ue].image;j?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke+1,0,0,H.width,H.height,ke,Le,H.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke+1,ct,H.width,H.height,0,ke,Le,H.data)}}else{j?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ke,Le,we[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ct,ke,Le,we[ue]);for(let Ke=0;Ke<ye.length;Ke++){let ot=ye[Ke];j?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke+1,0,0,ke,Le,ot.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke+1,ct,ke,Le,ot.image[ue])}}}g(A)&&p(i.TEXTURE_CUBE_MAP),Q.__version=fe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Pe(I,A,q,J,fe,Q){let be=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),_e=_(q.internalFormat,be,ae,q.colorSpace),Re=n.get(A),me=n.get(q);if(me.__renderTarget=A,!Re.__hasExternalTextures){let we=Math.max(1,A.width>>Q),je=Math.max(1,A.height>>Q);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Q,_e,we,je,A.depth,0,be,ae,null):t.texImage2D(fe,Q,_e,we,je,0,be,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),X(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,fe,me.__webglTexture,0,W(A)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,fe,me.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(I,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let J=A.depthTexture,fe=J&&J.isDepthTexture?J.type:null,Q=b(A.stencilBuffer,fe),be=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=W(A);X(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,Q,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,I)}else{let J=A.textures;for(let fe=0;fe<J.length;fe++){let Q=J[fe],be=r.convert(Q.format,Q.colorSpace),ae=r.convert(Q.type),_e=_(Q.internalFormat,be,ae,Q.colorSpace),Re=W(A);q&&X(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,_e,A.width,A.height):X(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,_e,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_e,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);let fe=J.__webglTexture,Q=W(A);if(A.depthTexture.format===Sr)X(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(A.depthTexture.format===zr)X(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function rt(I){let A=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let fe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",fe)};J.addEventListener("dispose",fe),A.__depthDisposeCallback=fe}A.__boundDepthTexture=J}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?Oe(A.__webglFramebuffer[0],I):Oe(A.__webglFramebuffer,I)}else if(q){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=i.createRenderbuffer(),We(A.__webglDepthbuffer[J],I,!1);else{let fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Q)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),We(A.__webglDepthbuffer,I,!1);else{let fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(I,A,q){let J=n.get(I);A!==void 0&&Pe(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&rt(I)}function k(I){let A=I.texture,q=n.get(I),J=n.get(A);I.addEventListener("dispose",R);let fe=I.textures,Q=I.isWebGLCubeRenderTarget===!0,be=fe.length>1;if(be||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=A.version,a.memory.textures++),Q){q.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[ae]=[];for(let _e=0;_e<A.mipmaps.length;_e++)q.__webglFramebuffer[ae][_e]=i.createFramebuffer()}else q.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ae=0;ae<A.mipmaps.length;ae++)q.__webglFramebuffer[ae]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(be)for(let ae=0,_e=fe.length;ae<_e;ae++){let Re=n.get(fe[ae]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&X(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ae=0;ae<fe.length;ae++){let _e=fe[ae];q.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ae]);let Re=r.convert(_e.format,_e.colorSpace),me=r.convert(_e.type),we=_(_e.internalFormat,Re,me,_e.colorSpace,I.isXRRenderTarget===!0),je=W(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,we,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,q.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),We(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,A);for(let ae=0;ae<6;ae++)if(A.mipmaps&&A.mipmaps.length>0)for(let _e=0;_e<A.mipmaps.length;_e++)Pe(q.__webglFramebuffer[ae][_e],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e);else Pe(q.__webglFramebuffer[ae],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ae=0,_e=fe.length;ae<_e;ae++){let Re=fe[ae],me=n.get(Re),we=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,me.__webglTexture),Ue(we,Re),Pe(q.__webglFramebuffer,I,Re,i.COLOR_ATTACHMENT0+ae,we,0),g(Re)&&p(we)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,J.__webglTexture),Ue(ae,A),A.mipmaps&&A.mipmaps.length>0)for(let _e=0;_e<A.mipmaps.length;_e++)Pe(q.__webglFramebuffer[_e],I,A,i.COLOR_ATTACHMENT0,ae,_e);else Pe(q.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ae,0);g(A)&&p(ae),t.unbindTexture()}I.depthBuffer&&rt(I)}function de(I){let A=I.textures;for(let q=0,J=A.length;q<J;q++){let fe=A[q];if(g(fe)){let Q=x(I),be=n.get(fe).__webglTexture;t.bindTexture(Q,be),p(Q),t.unbindTexture()}}}let he=[],O=[];function B(I){if(I.samples>0){if(X(I)===!1){let A=I.textures,q=I.width,J=I.height,fe=i.COLOR_BUFFER_BIT,Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(I),ae=A.length>1;if(ae)for(let Re=0;Re<A.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let _e=I.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Re=0;Re<A.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Re]);let me=n.get(A[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,q,J,0,0,q,J,fe,i.NEAREST),c===!0&&(he.length=0,O.length=0,he.push(i.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.resolveDepthBuffer===!1&&(he.push(Q),O.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Re=0;Re<A.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,be.__webglColorRenderbuffer[Re]);let me=n.get(A[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function W(I){return Math.min(s.maxSamples,I.samples)}function X(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function z(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function re(I,A){let q=I.colorSpace,J=I.format,fe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==nn&&q!==si&&(yt.getTransfer(q)===Nt?(J!==Gn||fe!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=C,this.setTexture2D=F,this.setTexture2DArray=D,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=Rt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=X}function W_(i,e){function t(n,s=si){let r,a=yt.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===ss)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===Gn)return i.RGBA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===zr)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===kh)return i.RG;if(n===Lc)return i.RG_INTEGER;if(n===Dc)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Fc||n===Nc||n===Oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===kc||n===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===kc)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gc||n===Hc||n===Vc||n===Wc||n===Xc||n===qc||n===jc||n===Yc||n===Kc||n===Jc||n===Zc||n===$c||n===Qc||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sn({vertexShader:X_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new cu,p={},x=t.getContextAttributes(),_=null,b=null,S=[],T=[],R=new ge,E=null,M=new Gt;M.viewport=new wt;let v=new Gt;v.viewport=new wt;let w=[M,v],C=new pc,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ce=S[ne];return ce===void 0&&(ce=new Rr,S[ne]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ne){let ce=S[ne];return ce===void 0&&(ce=new Rr,S[ne]=ce),ce.getGripSpace()},this.getHand=function(ne){let ce=S[ne];return ce===void 0&&(ce=new Rr,S[ne]=ce),ce.getHandSpace()};function F(ne){let ce=T.indexOf(ne.inputSource);if(ce===-1)return;let Pe=S[ce];Pe!==void 0&&(Pe.update(ne.inputSource,ne.frame,l||a),Pe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",G);for(let ne=0;ne<S.length;ne++){let ce=T[ne];ce!==null&&(T[ne]=null,S[ne].disconnect(ce))}U=null,N=null,g.reset();for(let ne in p)delete p[ne];e.setRenderTarget(_),f=null,d=null,u=null,s=null,b=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,We=null,Oe=null;x.depth&&(Oe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=x.stencil?zr:Sr,We=x.stencil?kr:ss);let rt={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(rt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Yn(d.textureWidth,d.textureHeight,{format:Gn,type:ii,depthTexture:new Ca(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Pe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Yn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(ne){for(let ce=0;ce<ne.removed.length;ce++){let Pe=ne.removed[ce],We=T.indexOf(Pe);We>=0&&(T[We]=null,S[We].disconnect(Pe))}for(let ce=0;ce<ne.added.length;ce++){let Pe=ne.added[ce],We=T.indexOf(Pe);if(We===-1){for(let rt=0;rt<S.length;rt++)if(rt>=T.length){T.push(Pe),We=rt;break}else if(T[rt]===null){T[rt]=Pe,We=rt;break}if(We===-1)break}let Oe=S[We];Oe&&Oe.connect(Pe)}}let V=new P,le=new P;function oe(ne,ce,Pe){V.setFromMatrixPosition(ce.matrixWorld),le.setFromMatrixPosition(Pe.matrixWorld);let We=V.distanceTo(le),Oe=ce.projectionMatrix.elements,rt=Pe.projectionMatrix.elements,Rt=Oe[14]/(Oe[10]-1),k=Oe[14]/(Oe[10]+1),de=(Oe[9]+1)/Oe[5],he=(Oe[9]-1)/Oe[5],O=(Oe[8]-1)/Oe[0],B=(rt[8]+1)/rt[0],W=Rt*O,X=Rt*B,z=We/(-O+B),re=z*-O;if(ce.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(re),ne.translateZ(z),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Oe[10]===-1)ne.projectionMatrix.copy(ce.projectionMatrix),ne.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let ie=Rt+z,I=k+z,A=W-re,q=X+(We-re),J=de*k/I*ie,fe=he*k/I*ie;ne.projectionMatrix.makePerspective(A,q,J,fe,ie,I),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function xe(ne,ce){ce===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ce.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ce=ne.near,Pe=ne.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Pe=g.depthFar)),C.near=v.near=M.near=ce,C.far=v.far=M.far=Pe,(U!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),U=C.near,N=C.far),C.layers.mask=ne.layers.mask|6,M.layers.mask=C.layers.mask&3,v.layers.mask=C.layers.mask&5;let We=ne.parent,Oe=C.cameras;xe(C,We);for(let rt=0;rt<Oe.length;rt++)xe(Oe[rt],We);Oe.length===2?oe(C,M,v):C.projectionMatrix.copy(M.projectionMatrix),Ue(ne,C,We)};function Ue(ne,ce,Pe){Pe===null?ne.matrix.copy(ce.matrixWorld):(ne.matrix.copy(Pe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ce.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ce.projectionMatrix),ne.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Ms*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ne){c=ne,d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(ne){return p[ne]};let Ce=null;function Ve(ne,ce){if(h=ce.getViewerPose(l||a),m=ce,h!==null){let Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let We=!1;Pe.length!==C.cameras.length&&(C.cameras.length=0,We=!0);for(let k=0;k<Pe.length;k++){let de=Pe[k],he=null;if(f!==null)he=f.getViewport(de);else{let B=u.getViewSubImage(d,de);he=B.viewport,k===0&&(e.setRenderTargetTextures(b,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(b))}let O=w[k];O===void 0&&(O=new Gt,O.layers.enable(k),O.viewport=new wt,w[k]=O),O.matrix.fromArray(de.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(de.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(he.x,he.y,he.width,he.height),k===0&&(C.matrix.copy(O.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),We===!0&&C.cameras.push(O)}let Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let k=u.getDepthInformation(Pe[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(Oe&&Oe.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let k=0;k<Pe.length;k++){let de=Pe[k].camera;if(de){let he=p[de];he||(he=new Ia,p[de]=he);let O=u.getCameraImage(de);he.sourceTexture=O}}}}for(let Pe=0;Pe<S.length;Pe++){let We=T[Pe],Oe=S[Pe];We!==null&&Oe!==void 0&&Oe.update(We,ce,l||a)}Ce&&Ce(ne,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}let Ne=new Ep;Ne.setAnimationLoop(Ve),this.setAnimationLoop=function(ne){Ce=ne},this.dispose=function(){}}},Hs=new bn,j_=new st;function Y_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Xh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,b=x.envMapRotation;_&&(g.envMap.value=_,Hs.copy(b),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),g.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(Hs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function K_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let b=_.program;n.uniformBlockBinding(x,b)}function l(x,_){let b=s[x.id];b===void 0&&(m(x),b=h(x),s[x.id]=b,x.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(x,S);let T=e.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){let _=u();x.__bindingPointIndex=_;let b=i.createBuffer(),S=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=s[x.id],b=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,R=b.length;T<R;T++){let E=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,v=E.length;M<v;M++){let w=E[M];if(f(w,T,M,S)===!0){let C=w.__offset,U=Array.isArray(w.value)?w.value:[w.value],N=0;for(let F=0;F<U.length;F++){let D=U[F],G=y(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,C+N,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,N),N+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,_,b,S){let T=x.value,R=_+"_"+b;if(S[R]===void 0)return typeof T=="number"||typeof T=="boolean"?S[R]=T:S[R]=T.clone(),!0;{let E=S[R];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return S[R]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function m(x){let _=x.uniforms,b=0,S=16;for(let R=0,E=_.length;R<E;R++){let M=Array.isArray(_[R])?_[R]:[_[R]];for(let v=0,w=M.length;v<w;v++){let C=M[v],U=Array.isArray(C.value)?C.value:[C.value];for(let N=0,F=U.length;N<F;N++){let D=U[N],G=y(D),V=b%S,le=V%G.boundary,oe=V+le;b+=le,oe!==0&&S-oe<G.storage&&(b+=S-oe),C.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=b,b+=G.storage}}}let T=b%S;return T>0&&(b+=S-T),x.__size=b,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var fl=class{constructor(e={}){let{canvas:t=Yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,S=!1;this._outputColorSpace=bt;let T=0,R=0,E=null,M=-1,v=null,w=new wt,C=new wt,U=null,N=new Ye(0),F=0,D=t.width,G=t.height,V=1,le=null,oe=null,xe=new wt(0,0,D,G),Ue=new wt(0,0,D,G),Ce=!1,Ve=new Pr,Ne=!1,ne=!1,ce=new st,Pe=new P,We=new wt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function Rt(){return E===null?V:1}let k=n;function de(L,Y){return t.getContext(L,Y)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",ye,!1),k===null){let Y="webgl2";if(k=de(Y,L),k===null)throw de(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let he,O,B,W,X,z,re,ie,I,A,q,J,fe,Q,be,ae,_e,Re,me,we,je,ke,Le,ct;function j(){he=new fy(k),he.init(),ke=new W_(k,he),O=new ay(k,he,e,ke),B=new H_(k,he),O.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),W=new gy(k),X=new C_,z=new V_(k,he,B,X,O,ke,W),re=new cy(b),ie=new dy(b),I=new M0(k),Le=new sy(k,I),A=new py(k,I,W,Le),q=new xy(k,A,I,W),me=new by(k,O,z),ae=new oy(X),J=new R_(b,re,ie,he,O,Le,ae),fe=new Y_(b,X),Q=new P_,be=new O_(he),Re=new iy(b,re,ie,B,q,f,c),_e=new z_(b,q,O),ct=new K_(k,W,O,B),we=new ry(k,he,W),je=new my(k,he,W),W.programs=J.programs,b.capabilities=O,b.extensions=he,b.properties=X,b.renderLists=Q,b.shadowMap=_e,b.state=B,b.info=W}j();let Me=new lu(b,k);this.xr=Me,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let L=he.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=he.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(L){L!==void 0&&(V=L,this.setSize(D,G,!1))},this.getSize=function(L){return L.set(D,G)},this.setSize=function(L,Y,ee=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=L,G=Y,t.width=Math.floor(L*V),t.height=Math.floor(Y*V),ee===!0&&(t.style.width=L+"px",t.style.height=Y+"px"),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(D*V,G*V).floor()},this.setDrawingBufferSize=function(L,Y,ee){D=L,G=Y,V=ee,t.width=Math.floor(L*ee),t.height=Math.floor(Y*ee),this.setViewport(0,0,L,Y)},this.getCurrentViewport=function(L){return L.copy(w)},this.getViewport=function(L){return L.copy(xe)},this.setViewport=function(L,Y,ee,te){L.isVector4?xe.set(L.x,L.y,L.z,L.w):xe.set(L,Y,ee,te),B.viewport(w.copy(xe).multiplyScalar(V).round())},this.getScissor=function(L){return L.copy(Ue)},this.setScissor=function(L,Y,ee,te){L.isVector4?Ue.set(L.x,L.y,L.z,L.w):Ue.set(L,Y,ee,te),B.scissor(C.copy(Ue).multiplyScalar(V).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(L){B.setScissorTest(Ce=L)},this.setOpaqueSort=function(L){le=L},this.setTransparentSort=function(L){oe=L},this.getClearColor=function(L){return L.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(L=!0,Y=!0,ee=!0){let te=0;if(L){let K=!1;if(E!==null){let Se=E.texture.format;K=Se===Dc||Se===Lc||Se===Pc}if(K){let Se=E.texture.type,Ee=Se===ii||Se===ss||Se===Br||Se===kr||Se===Rc||Se===Cc,He=Re.getClearColor(),qe=Re.getClearAlpha(),nt=He.r,at=He.g,et=He.b;Ee?(m[0]=nt,m[1]=at,m[2]=et,m[3]=qe,k.clearBufferuiv(k.COLOR,0,m)):(y[0]=nt,y[1]=at,y[2]=et,y[3]=qe,k.clearBufferiv(k.COLOR,0,y))}else te|=k.COLOR_BUFFER_BIT}Y&&(te|=k.DEPTH_BUFFER_BIT),ee&&(te|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Re.dispose(),Q.dispose(),be.dispose(),X.dispose(),re.dispose(),ie.dispose(),q.dispose(),Le.dispose(),ct.dispose(),J.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",pe),Me.removeEventListener("sessionend",De),ze.stop()};function Ae(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let L=W.autoReset,Y=_e.enabled,ee=_e.autoUpdate,te=_e.needsUpdate,K=_e.type;j(),W.autoReset=L,_e.enabled=Y,_e.autoUpdate=ee,_e.needsUpdate=te,_e.type=K}function ye(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ue(L){let Y=L.target;Y.removeEventListener("dispose",ue),Ke(Y)}function Ke(L){ot(L),X.remove(L)}function ot(L){let Y=X.get(L).programs;Y!==void 0&&(Y.forEach(function(ee){J.releaseProgram(ee)}),L.isShaderMaterial&&J.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,ee,te,K,Se){Y===null&&(Y=Oe);let Ee=K.isMesh&&K.matrixWorld.determinant()<0,He=vt(L,Y,ee,te,K);B.setMaterial(te,Ee);let qe=ee.index,nt=1;if(te.wireframe===!0){if(qe=A.getWireframeAttribute(ee),qe===void 0)return;nt=2}let at=ee.drawRange,et=ee.attributes.position,xt=at.start*nt,Dt=(at.start+at.count)*nt;Se!==null&&(xt=Math.max(xt,Se.start*nt),Dt=Math.min(Dt,(Se.start+Se.count)*nt)),qe!==null?(xt=Math.max(xt,0),Dt=Math.min(Dt,qe.count)):et!=null&&(xt=Math.max(xt,0),Dt=Math.min(Dt,et.count));let Qt=Dt-xt;if(Qt<0||Qt===1/0)return;Le.setup(K,te,He,ee,qe);let Vt,Ot=we;if(qe!==null&&(Vt=I.get(qe),Ot=je,Ot.setIndex(Vt)),K.isMesh)te.wireframe===!0?(B.setLineWidth(te.wireframeLinewidth*Rt()),Ot.setMode(k.LINES)):Ot.setMode(k.TRIANGLES);else if(K.isLine){let it=te.linewidth;it===void 0&&(it=1),B.setLineWidth(it*Rt()),K.isLineSegments?Ot.setMode(k.LINES):K.isLineLoop?Ot.setMode(k.LINE_LOOP):Ot.setMode(k.LINE_STRIP)}else K.isPoints?Ot.setMode(k.POINTS):K.isSprite&&Ot.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Ot.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let it=K._multiDrawStarts,qt=K._multiDrawCounts,Ct=K._multiDrawCount,Un=qe?I.get(qe).bytesPerElement:1,nr=X.get(te).currentProgram.getUniforms();for(let Fn=0;Fn<Ct;Fn++)nr.setValue(k,"_gl_DrawID",Fn),Ot.render(it[Fn]/Un,qt[Fn])}else if(K.isInstancedMesh)Ot.renderInstances(xt,Qt,K.count);else if(ee.isInstancedBufferGeometry){let it=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,qt=Math.min(ee.instanceCount,it);Ot.renderInstances(xt,Qt,qt)}else Ot.render(xt,Qt)};function H(L,Y,ee){L.transparent===!0&&L.side===Ht&&L.forceSinglePass===!1?(L.side=dn,L.needsUpdate=!0,Xe(L,Y,ee),L.side=ni,L.needsUpdate=!0,Xe(L,Y,ee),L.side=Ht):Xe(L,Y,ee)}this.compile=function(L,Y,ee=null){ee===null&&(ee=L),p=be.get(ee),p.init(Y),_.push(p),ee.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),L!==ee&&L.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let te=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Se=K.material;if(Se)if(Array.isArray(Se))for(let Ee=0;Ee<Se.length;Ee++){let He=Se[Ee];H(He,ee,K),te.add(He)}else H(Se,ee,K),te.add(Se)}),p=_.pop(),te},this.compileAsync=function(L,Y,ee=null){let te=this.compile(L,Y,ee);return new Promise(K=>{function Se(){if(te.forEach(function(Ee){X.get(Ee).currentProgram.isReady()&&te.delete(Ee)}),te.size===0){K(L);return}setTimeout(Se,10)}he.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Z=null;function se(L){Z&&Z(L)}function pe(){ze.stop()}function De(){ze.start()}let ze=new Ep;ze.setAnimationLoop(se),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(L){Z=L,Me.setAnimationLoop(L),L===null?ze.stop():ze.start()},Me.addEventListener("sessionstart",pe),Me.addEventListener("sessionend",De),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(Y),Y=Me.getCamera()),L.isScene===!0&&L.onBeforeRender(b,L,Y,E),p=be.get(L,_.length),p.init(Y),_.push(p),ce.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Ve.setFromProjectionMatrix(ce,ti,Y.reversedDepth),ne=this.localClippingEnabled,Ne=ae.init(this.clippingPlanes,ne),g=Q.get(L,x.length),g.init(),x.push(g),Me.enabled===!0&&Me.isPresenting===!0){let Se=b.xr.getDepthSensingMesh();Se!==null&&ht(Se,Y,-1/0,b.sortObjects)}ht(L,Y,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(le,oe),rt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,rt&&Re.addToRenderList(g,L),this.info.render.frame++,Ne===!0&&ae.beginShadows();let ee=p.state.shadowsArray;_e.render(ee,L,Y),Ne===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=g.opaque,K=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let Se=Y.cameras;if(K.length>0)for(let Ee=0,He=Se.length;Ee<He;Ee++){let qe=Se[Ee];ve(te,K,L,qe)}rt&&Re.render(L);for(let Ee=0,He=Se.length;Ee<He;Ee++){let qe=Se[Ee];Be(g,L,qe,qe.viewport)}}else K.length>0&&ve(te,K,L,Y),rt&&Re.render(L),Be(g,L,Y);E!==null&&R===0&&(z.updateMultisampleRenderTarget(E),z.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(b,L,Y),Le.resetDefaultState(),M=-1,v=null,_.pop(),_.length>0?(p=_[_.length-1],Ne===!0&&ae.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function ht(L,Y,ee,te){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)ee=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Ve.intersectsSprite(L)){te&&We.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ce);let Ee=q.update(L),He=L.material;He.visible&&g.push(L,Ee,He,ee,We.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Ve.intersectsObject(L))){let Ee=q.update(L),He=L.material;if(te&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),We.copy(L.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),We.copy(Ee.boundingSphere.center)),We.applyMatrix4(L.matrixWorld).applyMatrix4(ce)),Array.isArray(He)){let qe=Ee.groups;for(let nt=0,at=qe.length;nt<at;nt++){let et=qe[nt],xt=He[et.materialIndex];xt&&xt.visible&&g.push(L,Ee,xt,ee,We.z,et)}}else He.visible&&g.push(L,Ee,He,ee,We.z,null)}}let Se=L.children;for(let Ee=0,He=Se.length;Ee<He;Ee++)ht(Se[Ee],Y,ee,te)}function Be(L,Y,ee,te){let K=L.opaque,Se=L.transmissive,Ee=L.transparent;p.setupLightsView(ee),Ne===!0&&ae.setGlobalState(b.clippingPlanes,ee),te&&B.viewport(w.copy(te)),K.length>0&&$(K,Y,ee),Se.length>0&&$(Se,Y,ee),Ee.length>0&&$(Ee,Y,ee),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function ve(L,Y,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new Yn(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?zn:ii,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let Se=p.state.transmissionRenderTarget[te.id],Ee=te.viewport||w;Se.setSize(Ee.z*b.transmissionResolutionScale,Ee.w*b.transmissionResolutionScale);let He=b.getRenderTarget(),qe=b.getActiveCubeFace(),nt=b.getActiveMipmapLevel();b.setRenderTarget(Se),b.getClearColor(N),F=b.getClearAlpha(),F<1&&b.setClearColor(16777215,.5),b.clear(),rt&&Re.render(ee);let at=b.toneMapping;b.toneMapping=Gi;let et=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),Ne===!0&&ae.setGlobalState(b.clippingPlanes,te),$(L,ee,te),z.updateMultisampleRenderTarget(Se),z.updateRenderTargetMipmap(Se),he.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Dt=0,Qt=Y.length;Dt<Qt;Dt++){let Vt=Y[Dt],Ot=Vt.object,it=Vt.geometry,qt=Vt.material,Ct=Vt.group;if(qt.side===Ht&&Ot.layers.test(te.layers)){let Un=qt.side;qt.side=dn,qt.needsUpdate=!0,Ie(Ot,ee,te,it,qt,Ct),qt.side=Un,qt.needsUpdate=!0,xt=!0}}xt===!0&&(z.updateMultisampleRenderTarget(Se),z.updateRenderTargetMipmap(Se))}b.setRenderTarget(He,qe,nt),b.setClearColor(N,F),et!==void 0&&(te.viewport=et),b.toneMapping=at}function $(L,Y,ee){let te=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Se=L.length;K<Se;K++){let Ee=L[K],He=Ee.object,qe=Ee.geometry,nt=Ee.group,at=Ee.material;at.allowOverride===!0&&te!==null&&(at=te),He.layers.test(ee.layers)&&Ie(He,Y,ee,qe,at,nt)}}function Ie(L,Y,ee,te,K,Se){L.onBeforeRender(b,Y,ee,te,K,Se),L.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(b,Y,ee,te,L,Se),K.transparent===!0&&K.side===Ht&&K.forceSinglePass===!1?(K.side=dn,K.needsUpdate=!0,b.renderBufferDirect(ee,Y,te,K,L,Se),K.side=ni,K.needsUpdate=!0,b.renderBufferDirect(ee,Y,te,K,L,Se),K.side=Ht):b.renderBufferDirect(ee,Y,te,K,L,Se),L.onAfterRender(b,Y,ee,te,K,Se)}function Xe(L,Y,ee){Y.isScene!==!0&&(Y=Oe);let te=X.get(L),K=p.state.lights,Se=p.state.shadowsArray,Ee=K.state.version,He=J.getParameters(L,K.state,Se,Y,ee),qe=J.getProgramCacheKey(He),nt=te.programs;te.environment=L.isMeshStandardMaterial?Y.environment:null,te.fog=Y.fog,te.envMap=(L.isMeshStandardMaterial?ie:re).get(L.envMap||te.environment),te.envMapRotation=te.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,nt===void 0&&(L.addEventListener("dispose",ue),nt=new Map,te.programs=nt);let at=nt.get(qe);if(at!==void 0){if(te.currentProgram===at&&te.lightsStateVersion===Ee)return lt(L,He),at}else He.uniforms=J.getUniforms(L),L.onBeforeCompile(He,b),at=J.acquireProgram(He,qe),nt.set(qe,at),te.uniforms=He.uniforms;let et=te.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(et.clippingPlanes=ae.uniform),lt(L,He),te.needsLights=pn(L),te.lightsStateVersion=Ee,te.needsLights&&(et.ambientLightColor.value=K.state.ambient,et.lightProbe.value=K.state.probe,et.directionalLights.value=K.state.directional,et.directionalLightShadows.value=K.state.directionalShadow,et.spotLights.value=K.state.spot,et.spotLightShadows.value=K.state.spotShadow,et.rectAreaLights.value=K.state.rectArea,et.ltc_1.value=K.state.rectAreaLTC1,et.ltc_2.value=K.state.rectAreaLTC2,et.pointLights.value=K.state.point,et.pointLightShadows.value=K.state.pointShadow,et.hemisphereLights.value=K.state.hemi,et.directionalShadowMap.value=K.state.directionalShadowMap,et.directionalShadowMatrix.value=K.state.directionalShadowMatrix,et.spotShadowMap.value=K.state.spotShadowMap,et.spotLightMatrix.value=K.state.spotLightMatrix,et.spotLightMap.value=K.state.spotLightMap,et.pointShadowMap.value=K.state.pointShadowMap,et.pointShadowMatrix.value=K.state.pointShadowMatrix),te.currentProgram=at,te.uniformsList=null,at}function Te(L){if(L.uniformsList===null){let Y=L.currentProgram.getUniforms();L.uniformsList=Wr.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function lt(L,Y){let ee=X.get(L);ee.outputColorSpace=Y.outputColorSpace,ee.batching=Y.batching,ee.batchingColor=Y.batchingColor,ee.instancing=Y.instancing,ee.instancingColor=Y.instancingColor,ee.instancingMorph=Y.instancingMorph,ee.skinning=Y.skinning,ee.morphTargets=Y.morphTargets,ee.morphNormals=Y.morphNormals,ee.morphColors=Y.morphColors,ee.morphTargetsCount=Y.morphTargetsCount,ee.numClippingPlanes=Y.numClippingPlanes,ee.numIntersection=Y.numClipIntersection,ee.vertexAlphas=Y.vertexAlphas,ee.vertexTangents=Y.vertexTangents,ee.toneMapping=Y.toneMapping}function vt(L,Y,ee,te,K){Y.isScene!==!0&&(Y=Oe),z.resetTextureUnits();let Se=Y.fog,Ee=te.isMeshStandardMaterial?Y.environment:null,He=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:nn,qe=(te.isMeshStandardMaterial?ie:re).get(te.envMap||Ee),nt=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,at=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),et=!!ee.morphAttributes.position,xt=!!ee.morphAttributes.normal,Dt=!!ee.morphAttributes.color,Qt=Gi;te.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Qt=b.toneMapping);let Vt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Ot=Vt!==void 0?Vt.length:0,it=X.get(te),qt=p.state.lights;if(Ne===!0&&(ne===!0||L!==v)){let vn=L===v&&te.id===M;ae.setState(te,L,vn)}let Ct=!1;te.version===it.__version?(it.needsLights&&it.lightsStateVersion!==qt.state.version||it.outputColorSpace!==He||K.isBatchedMesh&&it.batching===!1||!K.isBatchedMesh&&it.batching===!0||K.isBatchedMesh&&it.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&it.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&it.instancing===!1||!K.isInstancedMesh&&it.instancing===!0||K.isSkinnedMesh&&it.skinning===!1||!K.isSkinnedMesh&&it.skinning===!0||K.isInstancedMesh&&it.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&it.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&it.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&it.instancingMorph===!1&&K.morphTexture!==null||it.envMap!==qe||te.fog===!0&&it.fog!==Se||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==ae.numPlanes||it.numIntersection!==ae.numIntersection)||it.vertexAlphas!==nt||it.vertexTangents!==at||it.morphTargets!==et||it.morphNormals!==xt||it.morphColors!==Dt||it.toneMapping!==Qt||it.morphTargetsCount!==Ot)&&(Ct=!0):(Ct=!0,it.__version=te.version);let Un=it.currentProgram;Ct===!0&&(Un=Xe(te,Y,K));let nr=!1,Fn=!1,ea=!1,jt=Un.getUniforms(),Hn=it.uniforms;if(B.useProgram(Un.program)&&(nr=!0,Fn=!0,ea=!0),te.id!==M&&(M=te.id,Fn=!0),nr||v!==L){B.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),jt.setValue(k,"projectionMatrix",L.projectionMatrix),jt.setValue(k,"viewMatrix",L.matrixWorldInverse);let En=jt.map.cameraPosition;En!==void 0&&En.setValue(k,Pe.setFromMatrixPosition(L.matrixWorld)),O.logarithmicDepthBuffer&&jt.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&jt.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),v!==L&&(v=L,Fn=!0,ea=!0)}if(K.isSkinnedMesh){jt.setOptional(k,K,"bindMatrix"),jt.setOptional(k,K,"bindMatrixInverse");let vn=K.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),jt.setValue(k,"boneTexture",vn.boneTexture,z))}K.isBatchedMesh&&(jt.setOptional(k,K,"batchingTexture"),jt.setValue(k,"batchingTexture",K._matricesTexture,z),jt.setOptional(k,K,"batchingIdTexture"),jt.setValue(k,"batchingIdTexture",K._indirectTexture,z),jt.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&jt.setValue(k,"batchingColorTexture",K._colorsTexture,z));let Vn=ee.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&me.update(K,ee,Un),(Fn||it.receiveShadow!==K.receiveShadow)&&(it.receiveShadow=K.receiveShadow,jt.setValue(k,"receiveShadow",K.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Hn.envMap.value=qe,Hn.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Y.environment!==null&&(Hn.envMapIntensity.value=Y.environmentIntensity),Fn&&(jt.setValue(k,"toneMappingExposure",b.toneMappingExposure),it.needsLights&&zt(Hn,ea),Se&&te.fog===!0&&fe.refreshFogUniforms(Hn,Se),fe.refreshMaterialUniforms(Hn,te,V,G,p.state.transmissionRenderTarget[L.id]),Wr.upload(k,Te(it),Hn,z)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Wr.upload(k,Te(it),Hn,z),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&jt.setValue(k,"center",K.center),jt.setValue(k,"modelViewMatrix",K.modelViewMatrix),jt.setValue(k,"normalMatrix",K.normalMatrix),jt.setValue(k,"modelMatrix",K.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let vn=te.uniformsGroups;for(let En=0,Fl=vn.length;En<Fl;En++){let us=vn[En];ct.update(us,Un),ct.bind(us,Un)}}return Un}function zt(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function pn(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,Y,ee){let te=X.get(L);te.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),X.get(L.texture).__webglTexture=Y,X.get(L.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Y){let ee=X.get(L);ee.__webglFramebuffer=Y,ee.__useDefaultFramebuffer=Y===void 0};let Dn=k.createFramebuffer();this.setRenderTarget=function(L,Y=0,ee=0){E=L,T=Y,R=ee;let te=!0,K=null,Se=!1,Ee=!1;if(L){let qe=X.get(L);if(qe.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(k.FRAMEBUFFER,null),te=!1;else if(qe.__webglFramebuffer===void 0)z.setupRenderTarget(L);else if(qe.__hasExternalTextures)z.rebindTextures(L,X.get(L.texture).__webglTexture,X.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let et=L.depthTexture;if(qe.__boundDepthTexture!==et){if(et!==null&&X.has(et)&&(L.width!==et.image.width||L.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(L)}}let nt=L.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ee=!0);let at=X.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(at[Y])?K=at[Y][ee]:K=at[Y],Se=!0):L.samples>0&&z.useMultisampledRTT(L)===!1?K=X.get(L).__webglMultisampledFramebuffer:Array.isArray(at)?K=at[ee]:K=at,w.copy(L.viewport),C.copy(L.scissor),U=L.scissorTest}else w.copy(xe).multiplyScalar(V).floor(),C.copy(Ue).multiplyScalar(V).floor(),U=Ce;if(ee!==0&&(K=Dn),B.bindFramebuffer(k.FRAMEBUFFER,K)&&te&&B.drawBuffers(L,K),B.viewport(w),B.scissor(C),B.setScissorTest(U),Se){let qe=X.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Y,qe.__webglTexture,ee)}else if(Ee){let qe=Y;for(let nt=0;nt<L.textures.length;nt++){let at=X.get(L.textures[nt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+nt,at.__webglTexture,ee,qe)}}else if(L!==null&&ee!==0){let qe=X.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qe.__webglTexture,ee)}M=-1},this.readRenderTargetPixels=function(L,Y,ee,te,K,Se,Ee,He=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=X.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(qe=qe[Ee]),qe){B.bindFramebuffer(k.FRAMEBUFFER,qe);try{let nt=L.textures[He],at=nt.format,et=nt.type;if(!O.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-te&&ee>=0&&ee<=L.height-K&&(L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+He),k.readPixels(Y,ee,te,K,ke.convert(at),ke.convert(et),Se))}finally{let nt=E!==null?X.get(E).__webglFramebuffer:null;B.bindFramebuffer(k.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(L,Y,ee,te,K,Se,Ee,He=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=X.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(qe=qe[Ee]),qe)if(Y>=0&&Y<=L.width-te&&ee>=0&&ee<=L.height-K){B.bindFramebuffer(k.FRAMEBUFFER,qe);let nt=L.textures[He],at=nt.format,et=nt.type;if(!O.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,xt),k.bufferData(k.PIXEL_PACK_BUFFER,Se.byteLength,k.STREAM_READ),L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+He),k.readPixels(Y,ee,te,K,ke.convert(at),ke.convert(et),0);let Dt=E!==null?X.get(E).__webglFramebuffer:null;B.bindFramebuffer(k.FRAMEBUFFER,Dt);let Qt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Kf(k,Qt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,xt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Se),k.deleteBuffer(xt),k.deleteSync(Qt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Y=null,ee=0){let te=Math.pow(2,-ee),K=Math.floor(L.image.width*te),Se=Math.floor(L.image.height*te),Ee=Y!==null?Y.x:0,He=Y!==null?Y.y:0;z.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,ee,0,0,Ee,He,K,Se),B.unbindTexture()};let li=k.createFramebuffer(),An=k.createFramebuffer();this.copyTextureToTexture=function(L,Y,ee=null,te=null,K=0,Se=null){Se===null&&(K!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=K,K=0):Se=0);let Ee,He,qe,nt,at,et,xt,Dt,Qt,Vt=L.isCompressedTexture?L.mipmaps[Se]:L.image;if(ee!==null)Ee=ee.max.x-ee.min.x,He=ee.max.y-ee.min.y,qe=ee.isBox3?ee.max.z-ee.min.z:1,nt=ee.min.x,at=ee.min.y,et=ee.isBox3?ee.min.z:0;else{let Vn=Math.pow(2,-K);Ee=Math.floor(Vt.width*Vn),He=Math.floor(Vt.height*Vn),L.isDataArrayTexture?qe=Vt.depth:L.isData3DTexture?qe=Math.floor(Vt.depth*Vn):qe=1,nt=0,at=0,et=0}te!==null?(xt=te.x,Dt=te.y,Qt=te.z):(xt=0,Dt=0,Qt=0);let Ot=ke.convert(Y.format),it=ke.convert(Y.type),qt;Y.isData3DTexture?(z.setTexture3D(Y,0),qt=k.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(z.setTexture2DArray(Y,0),qt=k.TEXTURE_2D_ARRAY):(z.setTexture2D(Y,0),qt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Y.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Y.unpackAlignment);let Ct=k.getParameter(k.UNPACK_ROW_LENGTH),Un=k.getParameter(k.UNPACK_IMAGE_HEIGHT),nr=k.getParameter(k.UNPACK_SKIP_PIXELS),Fn=k.getParameter(k.UNPACK_SKIP_ROWS),ea=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Vt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Vt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,nt),k.pixelStorei(k.UNPACK_SKIP_ROWS,at),k.pixelStorei(k.UNPACK_SKIP_IMAGES,et);let jt=L.isDataArrayTexture||L.isData3DTexture,Hn=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isDepthTexture){let Vn=X.get(L),vn=X.get(Y),En=X.get(Vn.__renderTarget),Fl=X.get(vn.__renderTarget);B.bindFramebuffer(k.READ_FRAMEBUFFER,En.__webglFramebuffer),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,Fl.__webglFramebuffer);for(let us=0;us<qe;us++)jt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,X.get(L).__webglTexture,K,et+us),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,X.get(Y).__webglTexture,Se,Qt+us)),k.blitFramebuffer(nt,at,Ee,He,xt,Dt,Ee,He,k.DEPTH_BUFFER_BIT,k.NEAREST);B.bindFramebuffer(k.READ_FRAMEBUFFER,null),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||L.isRenderTargetTexture||X.has(L)){let Vn=X.get(L),vn=X.get(Y);B.bindFramebuffer(k.READ_FRAMEBUFFER,li),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,An);for(let En=0;En<qe;En++)jt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vn.__webglTexture,K,et+En):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Vn.__webglTexture,K),Hn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vn.__webglTexture,Se,Qt+En):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vn.__webglTexture,Se),K!==0?k.blitFramebuffer(nt,at,Ee,He,xt,Dt,Ee,He,k.COLOR_BUFFER_BIT,k.NEAREST):Hn?k.copyTexSubImage3D(qt,Se,xt,Dt,Qt+En,nt,at,Ee,He):k.copyTexSubImage2D(qt,Se,xt,Dt,nt,at,Ee,He);B.bindFramebuffer(k.READ_FRAMEBUFFER,null),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Hn?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(qt,Se,xt,Dt,Qt,Ee,He,qe,Ot,it,Vt.data):Y.isCompressedArrayTexture?k.compressedTexSubImage3D(qt,Se,xt,Dt,Qt,Ee,He,qe,Ot,Vt.data):k.texSubImage3D(qt,Se,xt,Dt,Qt,Ee,He,qe,Ot,it,Vt):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Se,xt,Dt,Ee,He,Ot,it,Vt.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Se,xt,Dt,Vt.width,Vt.height,Ot,Vt.data):k.texSubImage2D(k.TEXTURE_2D,Se,xt,Dt,Ee,He,Ot,it,Vt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ct),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Un),k.pixelStorei(k.UNPACK_SKIP_PIXELS,nr),k.pixelStorei(k.UNPACK_SKIP_ROWS,Fn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ea),Se===0&&Y.generateMipmaps&&k.generateMipmap(qt),B.unbindTexture()},this.initRenderTarget=function(L){X.get(L).__webglFramebuffer===void 0&&z.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?z.setTextureCube(L,0):L.isData3DTexture?z.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?z.setTexture2DArray(L,0):z.setTexture2D(L,0),B.unbindTexture()},this.resetState=function(){T=0,R=0,E=null,B.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var ml=class extends Ya{constructor(e){super(e),this.type=zn}parse(e){let a=function(E,M){switch(E){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},u=function(E,M,v){M=M||1024;let C=E.pos,U=-1,N=0,F="",D=String.fromCharCode.apply(null,new Uint16Array(E.subarray(C,C+128)));for(;0>(U=D.indexOf(`
`))&&N<M&&C<E.byteLength;)F+=D,N+=D.length,C+=128,D+=String.fromCharCode.apply(null,new Uint16Array(E.subarray(C,C+128)));return-1<U?(v!==!1&&(E.pos+=N+U+1),F+D.slice(0,U)):!1},d=function(E){let M=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,w=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},F,D;for((E.pos>=E.byteLength||!(F=u(E)))&&a(1,"no header found"),(D=F.match(M))||a(3,"bad initial token"),N.valid|=1,N.programtype=D[1],N.string+=F+`
`;F=u(E),F!==!1;){if(N.string+=F+`
`,F.charAt(0)==="#"){N.comments+=F+`
`;continue}if((D=F.match(v))&&(N.gamma=parseFloat(D[1])),(D=F.match(w))&&(N.exposure=parseFloat(D[1])),(D=F.match(C))&&(N.valid|=2,N.format=D[1]),(D=F.match(U))&&(N.valid|=4,N.height=parseInt(D[1],10),N.width=parseInt(D[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||a(3,"missing format specifier"),N.valid&4||a(3,"missing image size specifier"),N},f=function(E,M,v){let w=M;if(w<8||w>32767||E[0]!==2||E[1]!==2||E[2]&128)return new Uint8Array(E);w!==(E[2]<<8|E[3])&&a(3,"wrong scanline width");let C=new Uint8Array(4*M*v);C.length||a(4,"unable to allocate buffer space");let U=0,N=0,F=4*w,D=new Uint8Array(4),G=new Uint8Array(F),V=v;for(;V>0&&N<E.byteLength;){N+4>E.byteLength&&a(1),D[0]=E[N++],D[1]=E[N++],D[2]=E[N++],D[3]=E[N++],(D[0]!=2||D[1]!=2||(D[2]<<8|D[3])!=w)&&a(3,"bad rgbe scanline format");let le=0,oe;for(;le<F&&N<E.byteLength;){oe=E[N++];let Ue=oe>128;if(Ue&&(oe-=128),(oe===0||le+oe>F)&&a(3,"bad scanline data"),Ue){let Ce=E[N++];for(let Ve=0;Ve<oe;Ve++)G[le++]=Ce}else G.set(E.subarray(N,N+oe),le),le+=oe,N+=oe}let xe=w;for(let Ue=0;Ue<xe;Ue++){let Ce=0;C[U]=G[Ue+Ce],Ce+=w,C[U+1]=G[Ue+Ce],Ce+=w,C[U+2]=G[Ue+Ce],Ce+=w,C[U+3]=G[Ue+Ce],U+=4}V--}return C},m=function(E,M,v,w){let C=E[M+3],U=Math.pow(2,C-128)/255;v[w+0]=E[M+0]*U,v[w+1]=E[M+1]*U,v[w+2]=E[M+2]*U,v[w+3]=1},y=function(E,M,v,w){let C=E[M+3],U=Math.pow(2,C-128)/255;v[w+0]=es.toHalfFloat(Math.min(E[M+0]*U,65504)),v[w+1]=es.toHalfFloat(Math.min(E[M+1]*U,65504)),v[w+2]=es.toHalfFloat(Math.min(E[M+2]*U,65504)),v[w+3]=es.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),x=p.width,_=p.height,b=f(g.subarray(g.pos),x,_),S,T,R;switch(this.type){case yn:R=b.length/4;let E=new Float32Array(R*4);for(let v=0;v<R;v++)m(b,v*4,E,v*4);S=E,T=yn;break;case zn:R=b.length/4;let M=new Uint16Array(R*4);for(let v=0;v<R;v++)y(b,v*4,M,v*4);S=M,T=zn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:_,data:S,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,o){switch(a.type){case yn:case zn:a.colorSpace=nn,a.minFilter=Kt,a.magFilter=Kt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,s)}};function uu(i,e){if(e===zh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Gr||e===so){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Gr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ri=class extends kn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ki.extractUrlBase(e);a=ki.resolveURL(l,this.path)}else a=ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new bi(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Np){try{a[_t.KHR_BINARY_GLTF]=new Du(e)}catch(u){s&&s(u);return}r=JSON.parse(a[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new zu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:a[u]=new gu;break;case _t.KHR_DRACO_MESH_COMPRESSION:a[u]=new Uu(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:a[u]=new Fu;break;case _t.KHR_MESH_QUANTIZATION:a[u]=new Nu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function J_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mu=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ye(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],nn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ds(h),l.distance=u;break;case"spot":l=new xi(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},gu=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let s=[];e.color=new Ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],nn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,bt))}return Promise.all(s)}},bu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},xu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Et}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(o,o)}return Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Et}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},_u=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Et}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Et}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],nn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,bt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Et}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Et}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(o[0],o[1],o[2],nn),Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Et}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Tu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Et}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(o[0],o[1],o[2],nn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,bt)),Promise.all(r)}},Au=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Et}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Eu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Et}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Cu=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Iu=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Pu=class{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Lu=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Jn.TRIANGLES&&l.mode!==Jn.TRIANGLE_STRIP&&l.mode!==Jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let y=new st,g=new P,p=new en,x=new P(1,1,1),_=new tn(m.geometry,m.material,d);for(let b=0;b<d;b++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&x.fromBufferAttribute(c.SCALE,b),_.setMatrixAt(b,y.compose(g,p,x));for(let b in c)if(b==="_COLOR_0"){let S=c[b];_.instanceColor=new ns(S.array,S.itemSize,S.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,c[b]);Lt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Np="glTF",ao=12,Lp={JSON:1313821514,BIN:5130562},Du=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ao),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Np)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ao,r=new DataView(e,ao),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Lp.JSON){let l=new Uint8Array(e,ao+a,o);this.content=n.decode(l)}else if(c===Lp.BIN){let l=ao+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Bu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Bu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=qr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let y=f.attributes[m],g=c[m];g!==void 0&&(y.normalized=g)}u(f)},o,l,nn,d)})})}},Fu=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Nu=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},gl=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,y=m-l,g=-2*f+3*d,p=f-d,x=1-g,_=p-d+u;for(let b=0;b!==o;b++){let S=a[y+b+o],T=a[y+b+c]*h,R=a[m+b+o],E=a[m+b]*h;r[b]=x*S+_*T+g*R+p*E}return r}},Z_=new en,Ou=class extends gl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Z_.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dp={9728:un,9729:Kt,9984:Ac,9985:Or,9986:ks,9987:In},Up={33071:qn,33648:Mr,10497:hn},du={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$_={CUBICSPLINE:void 0,LINEAR:vs,STEP:_s},fu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Q_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),i.DefaultMaterial}function Xs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ev(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function tv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nv(i){let e,t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pu(t.attributes):e=i.indices+":"+pu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+pu(i.targets[n]);return e}function pu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ku(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function iv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var sv=new st,zu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new J_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Is(this.options.manager):this.textureLoader=new Ja(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Xs(r,o,s),vi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ki.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=du[s.type],o=qr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Mt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=du[s.type],l=qr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,g;if(f&&f!==u){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(x);_||(y=new l(o,p*f,s.count*f/h),_=new ws(y,f/h),t.cache.add(x,_)),g=new ts(_,c,d%f/h,m)}else o===null?y=new l(s.count*c):y=new l(o,d,s.count*c),g=new Mt(y,c,m);if(s.sparse!==void 0){let p=du.SCALAR,x=qr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,S=new x(a[1],_,s.sparse.count*p),T=new l(a[2],b,s.sparse.count*c);o!==null&&(g=new Mt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,E=S.length;R<E;R++){let M=S[R];if(g.setX(M,T[R*c]),c>=2&&g.setY(M,T[R*c+1]),c>=3&&g.setZ(M,T[R*c+2]),c>=4&&g.setW(M,T[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Dp[d.magFilter]||Kt,h.minFilter=Dp[d.minFilter]||In,h.wrapS=Up[d.wrapS]||hn,h.wrapT=Up[d.wrapT]||hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==un&&h.minFilter!==Kt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(y){let g=new rn(y);g.needsUpdate=!0,d(g)}),t.load(ki.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),vi(u,a),u.userData.mimeType=a.mimeType||iv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new is,xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new di,xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return tt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[_t.KHR_MATERIALS_UNLIT]){let u=s[_t.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ye(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],nn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ht);let h=r.alphaMode||fu.OPAQUE;if(h===fu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===fu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ut&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ut&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ut){let u=r.emissiveFactor;o.emissive=new Ye().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&a!==Ut&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,bt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Xs(s,u,r),u})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Fp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=nv(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Fp(new dt,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Q_(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let y=h[f],g=a[f],p,x=l[f];if(g.mode===Jn.TRIANGLES||g.mode===Jn.TRIANGLE_STRIP||g.mode===Jn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Aa(y,x):new Ze(y,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Jn.TRIANGLE_STRIP?p.geometry=uu(p.geometry,so):g.mode===Jn.TRIANGLE_FAN&&(p.geometry=uu(p.geometry,Gr));else if(g.mode===Jn.LINES)p=new Di(y,x);else if(g.mode===Jn.LINE_STRIP)p=new Ts(y,x);else if(g.mode===Jn.LINE_LOOP)p=new Ra(y,x);else if(g.mode===Jn.POINTS)p=new As(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&tv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),vi(p,r),g.extensions&&Xs(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Xs(s,u[0],r),u[0];let d=new $e;r.extensions&&Xs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Gt(mt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Us(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new st;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ea(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],y=f.target,g=y.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],y=u[3],g=u[4],p=[];for(let _=0,b=d.length;_<b;_++){let S=d[_],T=f[_],R=m[_],E=y[_],M=g[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let v=n._createAnimationTracks(S,T,R,E,M);if(v)for(let w=0;w<v.length;w++)p.push(v[w])}let x=new ja(r,void 0,p);return vi(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,sv)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Ir:l.length>1?h=new $e:l.length===1?h=l[0]:h=new Lt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),vi(h,r),r.extensions&&Xs(n,h,r),r.matrix!==void 0){let u=new st;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new $e;n.name&&(r.name=s.createUniqueName(n.name)),vi(r,n),n.extensions&&Xs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof xn||d instanceof rn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];as[r.path]===as.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(as[r.path]){case as.weights:l=pi;break;case as.rotation:l=mi;break;case as.translation:case as.scale:l=gi;break;default:switch(n.itemSize){case 1:l=pi;break;case 2:case 3:default:l=gi;break}break}let h=s.interpolation!==void 0?$_[s.interpolation]:vs,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+as[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ku(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof mi?Ou:gl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function rv(i,e,t){let n=e.attributes,s=new kt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let h=ku(qr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let y=ku(qr[d.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Rn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Fp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Bu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return yt.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),vi(i,e),rv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ev(i,e.targets,t):i})}var Gu=new WeakMap,bl=class extends kn{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new bi(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,a=>{this.parse(a,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,bt,n).catch(n)}decodeDracoFile(e,t,n,s,r=nn,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Gu.has(e)){let c=Gu.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(r,a).then(c=>(s=c,new Promise((l,h)=>{s._callbacks[r]={resolve:l,reject:h},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return o.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),Gu.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new dt;e.index&&t.setIndex(new Mt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let s=e.attributes[n],r=s.name,a=s.array,o=s.itemSize,c=new Mt(a,o);r==="color"&&(this._assignVertexColorSpace(c,s.vertexColorSpace),c.normalized=!(a instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==bt)return;let n=new Ye;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),yt.colorSpaceToWorking(n,bt),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new bi(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let s=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let r=av.toString(),a=["/* draco decoder */",s,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let a=r.data;switch(a.type){case"decode":s._callbacks[a.id].resolve(a);break;case"error":s._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function av(){let i,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(h){i.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(i)});break;case"decode":let c=o.buffer,l=o.taskConfig;e.then(h=>{let u=h.draco,d=new u.Decoder;try{let f=t(u,d,new Int8Array(c),l),m=f.attributes.map(y=>y.array.buffer);f.index&&m.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},m)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{u.destroy(d)}});break}};function t(a,o,c,l){let h=l.attributeIDs,u=l.attributeTypes,d,f,m=o.GetEncodedGeometryType(c);if(m===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(c,c.byteLength,d);else if(m===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(c,c.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let y={index:null,attributes:[]};for(let g in h){let p=self[u[g]],x,_;if(l.useUniqueIDs)_=h[g],x=o.GetAttributeByUniqueId(d,_);else{if(_=o.GetAttributeId(d,a[h[g]]),_===-1)continue;x=o.GetAttribute(d,_)}let b=s(a,o,d,g,p,x);g==="color"&&(b.vertexColorSpace=l.vertexColorSpace),y.attributes.push(b)}return m===a.TRIANGULAR_MESH&&(y.index=n(a,o,d)),a.destroy(d),y}function n(a,o,c){let h=c.num_faces()*3,u=h*4,d=a._malloc(u);o.GetTrianglesUInt32Array(c,u,d);let f=new Uint32Array(a.HEAPF32.buffer,d,h).slice();return a._free(d),{array:f,itemSize:1}}function s(a,o,c,l,h,u){let d=u.num_components(),m=c.num_points()*d,y=m*h.BYTES_PER_ELEMENT,g=r(a,h),p=a._malloc(y);o.GetAttributeDataArrayForAllPoints(c,u,g,y,p);let x=new h(a.HEAPF32.buffer,p,m).slice();return a._free(p),{name:l,array:x,itemSize:d}}function r(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var Hu=new Map;function Op(i,e){let t=document.createElement("canvas");t.width=2048,t.height=512;let n=t.getContext("2d"),s=t.width;n.fillStyle=e?"#aaa":"#4a4b4d",n.fillRect(0,0,s,512);let r=(u,d)=>e?u:d,a=613733;for(let u=0;u<18e3;u++){a=Math.imul(a,1664525)+1013904223>>>0;let d=a%s,f=(a>>>12)%512;n.fillStyle=a%3===0?"rgba(255,255,255,.055)":"rgba(0,0,0,.09)",n.fillRect(d,f,3,1)}let o=(u,d,f)=>{n.fillStyle=r("#808080","#383a3c"),n.fillRect(0,u-d/2,s,d),n.fillStyle=r("#3a3a3a","#252629"),n.fillRect(0,u-f/2,s,f)};for(let u of[171,222,289,337])o(u,11,7);for(let u of[22,34,103,114,398,410,478,490])o(u,3,1);n.lineCap="round";function c(u,d){for(let[f,m]of[[d+3,r("#777","#393b3e")],[d,r("#494949","#25272a")]])n.lineWidth=f,n.strokeStyle=m,n.beginPath(),u.forEach(([y,g],p)=>p===0?n.moveTo(y,g):n.lineTo(y,g)),n.stroke()}for(let u=-64;u<=s+64;u+=64)c([[u,112],[u+13,139],[u+36,174],[u+35,200],[u+49,223]],5),c([[u+26,291],[u+14,310],[u+17,339],[u+41,370],[u+51,402]],5),c([[u+36,221],[u+41,241],[u+29,256]],3),c([[u+61,290],[u+57,264],[u+46,252]],3),c([[u+12,129],[u+23,159]],2),c([[u+8,383],[u+3,363]],2);function l(u,d){n.save(),n.translate(0,u),d&&(n.translate(s,0),n.scale(-1,-1)),n.textBaseline="middle";let f=r("#dedede","#646668");n.fillStyle=f;for(let m of[100,1124]){n.font="900 33px Arial",n.fillText(i,m,0),n.font="700 17px Arial",n.fillText("TUBELESS  \u2022  RADIAL",m+385,-1),n.font="700 14px monospace",n.fillText("OUTSIDE",m+675,10);for(let y=0;y<6;y++)n.fillRect(m+802+y*7,-8,2,16)}n.restore()}l(68,!1),l(444,!0);let h=new Jt(t);return h.wrapS=hn,h.anisotropy=8,e||(h.colorSpace=bt),h}function ov(i){return Hu.has(i)||Hu.set(i,new tt({color:12303810,metalness:0,roughness:.81,map:Op(i,!1),bumpMap:Op(i,!0),bumpScale:.012})),Hu.get(i)}var Vu=[[-1,.784],[-1,.818],[-.996,.848],[-.98,.875],[-.958,.902],[-.902,.926],[-.825,.951],[-.715,.971],[-.575,.984],[-.42,.993],[-.24,.998],[0,1],[.24,.998],[.42,.993],[.575,.984],[.715,.971],[.825,.951],[.902,.926],[.958,.902],[.98,.875],[.996,.848],[1,.818],[1,.784]];function Wu(i,e,t,n=e*.784){let s=Vu.map(([o,c])=>new ge(mt.lerp(n,e,(c-.784)/.216),o*i)),r=new Va(s,160);r.rotateZ(-Math.PI/2);let a=r.attributes.uv;for(let o=0;o<a.count;o++){let c=o%s.length,l=Vu[c][0],h=Vu[c][1],u=.5+l*.315,d=Math.sign(l)*mt.lerp(.48,.315,(h-.784)/.216)+.5,f=mt.smoothstep(Math.abs(l),.72,1);a.setY(o,mt.lerp(u,d,f))}return new Ze(r,ov(t))}function Bp(i,e,t,n){let s=Object.fromEntries(["wheel_fl","wheel_fr","wheel_rl","wheel_rr"].map(o=>[o,new kt])),r=i.geometry.attributes.position,a=new P;for(let o=0;o<r.count;o++){a.fromBufferAttribute(r,o).applyMatrix4(i.matrixWorld);let c=a.z>0?"f":"r",l=a.x>0?"l":"r";s["wheel_"+c+l].expandByPoint(a)}for(let[o,c]of Object.entries(s)){let l=c.getCenter(new P),h=c.getSize(new P),u=o.startsWith("wheel_f"),{marking:d,innerRadius:f}=u?t:n,m=Wu(h.x/2,Math.max(h.y,h.z)/2,d,f);m.position.copy(l),e[o].add(m)}}function kp(){let i=new tt({color:2697771,metalness:.22,roughness:.73}),e=new tt({color:7039855,metalness:.8,roughness:.39});function t(s){s.geometry.computeBoundingBox();let r=s.geometry.boundingBox.getSize(new P),a=s.geometry.boundingBox.getCenter(new P),o=Wu(r.x/2,Math.max(r.y,r.z)/2,"PERFORMANCE");o.geometry.translate(a.x,a.y,a.z),s.geometry=o.geometry,s.material=o.material}function n(s){s.geometry.computeBoundingBox();let r=s.geometry.boundingBox,a=(r.max.y-r.min.y)/2,o=(r.min.z+r.max.z)/2,c=(r.min.y+r.max.y)/2,l=s.position.x<0?-1:1,h=l<0?r.min.x:r.max.x,u=new $e;u.position.copy(s.position),u.quaternion.copy(s.quaternion),u.scale.copy(s.scale);let d=new Ze(new It(a*.55,a*.55,.012,42),e);d.position.set(h+l*.004,c,o),d.rotation.z=Math.PI/2,u.add(d);let f=new st,m=new Wt(a*.022,8,5);m.scale(.16,1,1);let y=new tn(m,i,72);for(let g=0;g<72;g++){let p=Math.floor(g/4)*Math.PI/9,x=g%4,_=p+x*.031,b=a*(.67+x*.076);f.makeTranslation(h+l*.003,c+Math.cos(_)*b,o+Math.sin(_)*b),y.setMatrixAt(g,f)}return u.add(y),u}return{detailTire:t,detailRotor:n}}function Pt(i,e,t,n){return{axis:i,threshold:e,lower:t,upper:n}}function qs(i,e,t){if(typeof e=="string"){t(e,i);return}let{axis:n,threshold:s,lower:r,upper:a}=e,o=i.map(c=>c[n]<=s);if(o.every(Boolean))qs(i,r,t);else if(!o.some(Boolean))qs(i,a,t);else{let c=[[],[]];for(let l=0;l<i.length;l++){let h=(l+1)%i.length,u=i[l],d=i[h];if(c[o[l]?0:1].push(u),o[l]!==o[h]){let f=(s-u[n])/(d[n]-u[n]),m=u.map((y,g)=>mt.lerp(y,d[g],f));c[0].push(m),c[1].push(m)}}qs(c[0],r,t),qs(c[1],a,t)}}var js=[["front",[-.094,.082],[-.08,-.31,-.025],.13,1.26],["rear",[.274,-.235],[.08,2.65,-.075],.06,.97],["cabin",[-.222,-.158],[.11,.31,-.07],.22,.79],["floor",[.025,-.366],[.33,-.61,.05],0,.62],["doorRight",[.031,.325],[.25,-.73,.23],.21,.86],["doorLeft",[-.347,.092],[-.02,.53,-.15],.23,.77],["wheel_fl",[.254,.245],[.08,-.15,.04],.32,1.25],["wheel_fr",[.365,.162],[-.17,1.23,-.18],.28,1.02],["wheel_rl",[.42,-.06],[-.13,.03,-.23],.34,.99],["wheel_rr",[-.405,-.289],[.12,1.88,-.19],.3,.93],["brake_wheel_fl",[.138,.21],[.04,-.27,.17],.19,1.05],["brake_wheel_fr",[.43,.262],[-.035,1.35,-.23],.16,.78],["brake_wheel_rl",[.315,.045],[.12,-.4,.34],.18,.98],["brake_wheel_rr",[-.335,-.158],[.09,1.64,-.18],.17,.85],["headlampLeft",[-.23,.171],[.07,1.09,-.06],.38,1.06],["headlampRight",[-.199,.256],[.11,-.05,.29],.39,1.1],["tailLeft",[.43,-.226],[.07,2.8,-.22],.42,1.12],["tailRight",[.372,-.351],[.22,2.9,-.22],.42,1.15],["windshield",[-.103,-.323],[.23,.58,.11],.4,.88],["cockpit",[-.264,-.355],[.18,.46,-.14],.11,.67]];function jr(i,e){let t=new $e,n=e.filter(([s])=>i[s].children.length>0).map(([s,r,a,o,c])=>{let l=i[s],h=new kt().setFromObject(l).getCenter(new P);for(let u of l.children)u.position.sub(h);return t.add(l),{name:s,group:l,center:h,position:r,rotation:a,delay:o,size:c}});return{rig:t,parts:n}}function Xu(i){let e=i.geometry.clone();for(let t of["position","normal"]){let n=e.getAttribute(t),s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++)s.set([n.getX(r),n.getY(r),n.getZ(r)],r*3);e.setAttribute(t,new Mt(s,3))}return e.applyMatrix4(i.matrixWorld)}function Yr(i,e,t){let n=Xu(i),s=i.material;if(typeof t=="string"){e[t].add(new Ze(n,s));return}let{position:r,normal:a,uv:o}=n.attributes,c=n.index,l=c?.count??r.count,h=new Map;function u(d,f){h.has(d)||h.set(d,{positions:[],normals:[],uvs:[]});let m=h.get(d);for(let y=1;y<f.length-1;y++)for(let[g,p,x,_,b,S,T,R]of[f[0],f[y],f[y+1]])m.positions.push(g,p,x),m.normals.push(_,b,S),m.uvs.push(T,R)}for(let d=0;d<l;d+=3){let f=[d,d+1,d+2].map(m=>{let y=c?c.getX(m):m;return[r.getX(y),r.getY(y),r.getZ(y),a.getX(y),a.getY(y),a.getZ(y),o?.getX(y)??0,o?.getY(y)??0]});qs(f,t,u)}n.dispose();for(let[d,f]of h){let m=new dt;m.setAttribute("position",new Je(f.positions,3)),m.setAttribute("normal",new Je(f.normals,3)),m.setAttribute("uv",new Je(f.uvs,2)),e[d].add(new Ze(m,s))}}var Ys={ferrari:{wheelbase:2.65,topKmh:320,launchAcceleration:9.3,redline:9e3,shiftSpeeds:[67,106,146,186,231,277]},bmw:{wheelbase:2.857,topKmh:290,launchAcceleration:8.3,redline:7200,shiftSpeeds:[47,75,105,137,175,217,255]},lamborghini:{wheelbase:2.7,topKmh:350,launchAcceleration:10.9,redline:8500,shiftSpeeds:[74,114,158,205,250,302]},bugatti:{wheelbase:2.711,topKmh:420,launchAcceleration:12.1,redline:6700,shiftSpeeds:[88,127,177,226,279,342]}};function zp(i,e,t){if(i<-.1)return{gear:"R",revs:Math.min(1,.17+Math.abs(i)/8)};if(i<.1&&!e)return{gear:"N",revs:.12};let n=Math.max(0,i*3.6),s=t.shiftSpeeds.findIndex(l=>n<l),r=s<0?t.shiftSpeeds.length:s,a=t.shiftSpeeds[r-1]??0,o=t.shiftSpeeds[r]??t.topKmh,c=Math.min(1,(n-a)/(o-a));return{gear:String(r+1),revs:.15+(r>0?.33:0)+c*(r>0?.52:.85)}}var os={ferrari:{center:[.346,.799,.346],tilt:.36,radius:.133},bmw:{center:[.375,.905,.354],tilt:.41,radius:.166,meshes:["Object_10","Object_19"],min:[.178,.728,.253],max:[.568,1.093,.445]},lamborghini:{center:[.348,.686,.407],tilt:.38,radius:.145,meshes:["Interior_Interior_0"],min:[.175,.525,.325],max:[.52,.848,.497]},bugatti:{center:[.411,.767,.558],tilt:.31,radius:.139,meshes:["Object_21","Object_32"],min:[.23,.656,.5],max:[.59,.86,.639]}};function Kr(i,e,t){if(!e.children.length)return;let n=new P(...t.center);for(let r of e.children)r.position.sub(n);e.position.copy(n),i.add(e);let s=new P(0,-t.tilt,1).normalize();return{wheel:e,axis:s,radius:t.radius,pivot:n}}function oo(i,e,t,n){if(!n?.meshes?.includes(i.name))return!1;let s=Xu(i),r=s.attributes.position,a=s.index,o=Int32Array.from({length:r.count},(p,x)=>x);function c(p){for(;o[p]!==p;)o[p]=o[o[p]],p=o[p];return p}let l=new Map;for(let p=0;p<r.count;p++){let x=[r.getX(p),r.getY(p),r.getZ(p)].map(b=>Math.round(b*1e5)).join(","),_=l.get(x);_===void 0?l.set(x,p):o[c(p)]=c(_)}let h=a?.count??r.count,u=p=>a?a.getX(p):p;for(let p=0;p<h;p+=3){let x=c(u(p));o[c(u(p+1))]=x,o[c(u(p+2))]=x}let d=new Set,f=new kt(new P(...n.min),new P(...n.max)),m=new P;for(let p=0;p<r.count;p++)f.containsPoint(m.fromBufferAttribute(r,p))||d.add(c(p));let y=[],g=[];for(let p=0;p<h;p+=3)(d.has(c(u(p)))?g:y).push(u(p),u(p+1),u(p+2));for(let[p,x]of[[e,g],[t,y]]){if(!x.length)continue;let _=s.clone();_.setIndex(x),p.add(new Ze(_,i.material))}return s.dispose(),!0}function cv(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d"),r=new Jt(n);return r.colorSpace=bt,{map:r,update(a){t(s,n.width,n.height,a),r.needsUpdate=!0}}}function xl(i,e){let t=e==="lamborghini",n=new kt(new P(t?.173:-.19,t?.636:.816,0),new P(t?.522:.545,t?.792:.996,0)),s=Ys[e].redline,r=cv(768,384,(h,u,d,{speed:f,gear:m,revs:y})=>{let g=h.createLinearGradient(0,0,0,d);g.addColorStop(0,"#111c27"),g.addColorStop(1,"#04090e"),h.fillStyle=g,h.fillRect(0,0,u,d);let p=t?u/2:u*.265,x=t?"#d4e7c4":"#89c5ff";if(h.textAlign="center",t){let S=Math.PI*1.03,T=Math.PI*1.97;for(let E=0;E<=32;E++){let M=S+(T-S)*E/32,v=E%4===0;h.strokeStyle=E>=28?"#fb6756":E/32<=y?x:"#516069",h.lineWidth=v?4:2,h.beginPath(),h.moveTo(p+Math.cos(M)*148,230+Math.sin(M)*148),h.lineTo(p+Math.cos(M)*(157+(v?10:3)),230+Math.sin(M)*(157+(v?10:3))),h.stroke(),v&&(h.fillStyle="#d7e1e5",h.font="bold 22px system-ui",h.fillText(String(E/4+1),p+Math.cos(M)*132,230+Math.sin(M)*132+7))}let R=S+(T-S)*y;h.strokeStyle="#fc6753",h.lineWidth=6,h.beginPath(),h.moveTo(p+Math.cos(R)*76,230+Math.sin(R)*76),h.lineTo(p+Math.cos(R)*147,230+Math.sin(R)*147),h.stroke()}else{h.lineJoin="bevel";for(let[_,b]of[47,90,133,176,219,262,305,348].entries()){h.fillStyle=_/8<=y?_>=6?"#ef6353":"#6bade8":"#32434f";let S=56+(7-_)*4;h.beginPath(),h.moveTo(b,S),h.lineTo(b+37,S-4),h.lineTo(b+42,S+10),h.lineTo(b+4,S+14),h.fill()}}h.fillStyle="#eef4f7",h.textAlign="center",h.font="bold "+(t?100:122)+"px system-ui",h.fillText(String(f),p,t?274:222),h.fillStyle=x,h.font="bold 31px system-ui",h.fillText("km/h",p,t?317:264),h.fillStyle="#edf3f6",h.font="bold 65px system-ui",h.fillText(m,t?523:324,t?271:227),h.fillStyle="#a9bfd1",h.font="bold 28px monospace",h.fillText(Math.round(s*y/100)*100+" RPM",t?p:u*.75,t?342:238)});r.update({speed:0,gear:"N",revs:.12});let a=i.geometry.clone(),o=a.attributes.position,c=new Float32Array(o.count*2),l=new P;for(let h=0;h<o.count;h++)l.fromBufferAttribute(o,h).applyMatrix4(i.matrixWorld),c[h*2]=mt.clamp((n.max.x-l.x)/(n.max.x-n.min.x),0,1),c[h*2+1]=mt.clamp((l.y-n.min.y)/(n.max.y-n.min.y),0,1);return a.setAttribute("uv",new Mt(c,2)),i.geometry=a,i.material=new Ut({map:r.map,side:i.material.side,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1}),r.update.setLighting=h=>i.material.color.setScalar(h?.58:1),r.update}var Ks=class i extends Ze{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Gt;let n=this,s=t.color!==void 0?new Ye(t.color):new Ye(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Xn,u=new P,d=new P,f=new P,m=new st,y=new P(0,0,-1),g=new wt,p=new P,x=new P,_=new wt,b=new st,S=this.camera,T=new Yn(r,a,{samples:l,type:zn}),R=new Sn({name:c.name!==void 0?c.name:"unspecified",uniforms:ll.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=T.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=b,this.material=R,this.onBeforeRender=function(E,M,v){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(v.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(v.matrixWorld),y.set(0,0,-1),y.applyMatrix4(m),y.add(f),x.subVectors(d,y),x.reflect(u).negate(),x.add(d),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(u),S.lookAt(x),S.far=v.far,S.updateMatrixWorld(),S.projectionMatrix.copy(v.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(S.projectionMatrix),b.multiply(S.matrixWorldInverse),b.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(S.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=S.projectionMatrix;_.x=(Math.sign(g.x)+C.elements[8])/C.elements[0],_.y=(Math.sign(g.y)+C.elements[9])/C.elements[5],_.z=-1,_.w=(1+C.elements[10])/C.elements[14],g.multiplyScalar(2/g.dot(_)),C.elements[2]=g.x,C.elements[6]=g.y,C.elements[10]=g.z+1-o,C.elements[14]=g.w,n.visible=!1;let U=E.getRenderTarget(),N=E.xr.enabled,F=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(T),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(M,S),E.xr.enabled=N,E.shadowMap.autoUpdate=F,E.setRenderTarget(U);let D=v.viewport;D!==void 0&&E.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};Ks.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function yl(i,e,t=!1){let n=document.createElement("canvas");n.width=n.height=i,e(n.getContext("2d"),i);let s=new Jt(n);return s.colorSpace=bt,s.anisotropy=8,t&&(s.wrapS=s.wrapT=hn),s}function Gp(i){return yl(128,(e,t)=>{let n=e.createImageData(t,t),s=726171;for(let r=0;r<t;r++)for(let a=0;a<t;a++){s=Math.imul(s,1664525)+1013904223>>>0;let o=(s/4294967296-.5)*2,c=Math.floor((a+r)/8)%4<2,l=(Math.floor((a-r+t)/8)+Math.floor((a+r)/8))%2===0,h=i==="carbon"?66+(l?18:-14)+16*Math.cos((c?a+r:a-r)*Math.PI/2)+o*5:153+o*31+19*Math.sin(a*.34+Math.cos(r*.58))*Math.sin(r*.41),u=(r*t+a)*4;n.data[u]=n.data[u+1]=n.data[u+2]=h,n.data[u+3]=255}e.putImageData(n,0,0)},!0)}function lv(i,e,t,n,s,r){i.fillStyle="#181413";for(let[a,o,c]of e)i.beginPath(),i.moveTo(t+(a[0]+.028)/.059*s,n+(.331-a[1])/.085*r),i.lineTo(t+(o[0]+.028)/.059*s,n+(.331-o[1])/.085*r),i.lineTo(t+(c[0]+.028)/.059*s,n+(.331-c[1])/.085*r),i.fill()}function hv(i){let e=i.geometry,t=e.attributes.position,n=[],s=[],r=new P;for(let o=0;o<e.index.count;o+=3){n.length=0;for(let c=0;c<3&&(r.fromBufferAttribute(t,e.index.getX(o+c)).applyMatrix4(i.matrixWorld),!(Math.abs(r.x)>.034||r.y<.242||r.y>.334||r.z<2.19||r.z>2.205));c++)n.push(r.toArray());n.length===3&&s.push([...n])}function a(o){return yl(384,(c,l)=>{let h=c.createLinearGradient(0,0,l,l);h.addColorStop(0,"#fce379"),h.addColorStop(.5,"#f1bf29"),h.addColorStop(1,"#b3790c"),c.fillStyle=h,c.fillRect(0,0,l,l),o==="shield"&&["#167248","#f2ead1","#a92624"].forEach((u,d)=>{c.fillStyle=u,c.fillRect(d*l/3,0,l/3,33)}),lv(c,s,l*.26,l*.135,l*.48,l*.7)})}return{round:a("round"),shield:a("shield")}}function uv(){let i,e=yl(512,(t,n)=>{let s=n/2,r=n*.46,a=t.createRadialGradient(s,s,0,s,s,s);a.addColorStop(0,"#e7ab21"),a.addColorStop(.76,"#efbb39"),a.addColorStop(1,"#9b6a13"),t.fillStyle=a,t.fillRect(0,0,n,n);let o=h=>(144+270*h)*Math.PI/180,c=(h,u)=>[s+Math.cos(h)*u,s+Math.sin(h)*u];t.strokeStyle="#9a2119",t.lineWidth=21,t.beginPath(),t.arc(s,s,r*.93,o(.8888888888888888),o(1)),t.stroke();for(let h=0;h<=36;h++){let u=o(h/36),d=h%4===0;t.strokeStyle=d?"#1c180d":"#382812",t.lineWidth=d?7:3,t.beginPath(),t.moveTo(...c(u,r*.92)),t.lineTo(...c(u,r*(d?.8:.86))),t.stroke(),d&&(t.fillStyle="#24180b",t.font="bold 46px Arial",t.textAlign="center",t.textBaseline="middle",t.fillText(String(h/4),...c(u,r*.69)))}t.fillStyle="#282015",t.font="bold 24px system-ui",t.fillText("RPM \xD71000",s,s+106);let l=t.getImageData(0,0,n,n);i=({gear:h,revs:u})=>{t.putImageData(l,0,0);let d=o(u);t.lineCap="round",t.strokeStyle="#821d14",t.lineWidth=8,t.beginPath(),t.moveTo(...c(d+Math.PI,22)),t.lineTo(...c(d,r*.8)),t.stroke(),t.fillStyle="#211e18",t.beginPath(),t.arc(s,s,14,0,Math.PI*2),t.fill(),t.fillStyle="#090c10",t.fillRect(s+55,s+56,56,45),t.font="bold 32px monospace",t.fillStyle="#f0ead9",t.fillText(h,s+83,s+79)},i({gear:"N",revs:.12})});return{map:e,update(t){i(t),e.needsUpdate=!0}}}var dv={...Ks.ReflectorShader,fragmentShader:Ks.ReflectorShader.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );",`float height = vUv.y / max(vUv.w,.001);
     float softbox = exp(-pow((height-.75)*9.0,2.0));
     vec3 studio = vec3(.025,.030,.041) * (1.0+1.7*softbox);
     vec3 surface = mix(studio,base.rgb,base.a);
     gl_FragColor = vec4(blendOverlay(surface,color),1.0);`)},Hp={driver:{center:[1.025,.86,.425],normal:[-.441,.013,-.897],part:"doorRight"},passenger:{center:[-1.025,.86,.425],normal:[.441,.012,-.897],part:"doorLeft"},rearview:{center:[.007,1.093,.286],normal:[.134,.015,-.991],part:"cabin"}};function fv(i,e,t){if(Math.abs(i)>.943&&e>.794&&e<.94&&t>.352&&t<.49)return i>0?"driver":"passenger";if(Math.abs(i-.007)<.122&&Math.abs(e-1.093)<.033&&Math.abs(t-.286)<.029)return"rearview"}function Vp(i){let e=hv(i.getObjectByName("chrome")),t=x=>new tt(x),n=Gp("leather"),s=Gp("carbon"),r=uv(),a=[],o=[],c=(x,_)=>({bumpMap:x,bumpScale:_}),l={leather:t({color:2105637,roughness:.86,metalness:0,...c(n,.007)}),trim:t({color:7482153,roughness:.73,metalness:0,...c(n,.003)}),carbon:t({color:5592925,map:s,roughness:.38,metalness:.42,...c(s,.003)}),soft:t({color:2698288,roughness:.78,metalness:0,...c(n,.004)}),hard:t({color:2435115,roughness:.62,metalness:.07,...c(n,.002)}),carpet:t({color:2368551,roughness:.97,metalness:0,...c(n,.014)}),undertray:t({color:5593181,map:s,roughness:.61,metalness:.27,...c(s,.006)}),dial:t({map:r.map,emissive:16777215,emissiveMap:r.map,emissiveIntensity:.18,roughness:.58}),round:t({map:e.round,roughness:.3,metalness:.14}),shield:t({map:e.shield,roughness:.37,metalness:.2}),mirror:t({color:5989486,roughness:.075,metalness:1,envMapIntensity:.5})},h=[],u=!1;function d(x,_,b,S){if(x.name==="chrome"){let T=fv(_,b,S);if(T)return"mirror:"+T}if(x.name==="yellow_trim"){if(S>1.8)return"bonnetBadge";if(Math.abs(_)>.73)return _>0?"rightBadge":"leftBadge";if(Math.abs(_-.346)<.07&&Math.abs(b-.821)<.07&&Math.abs(S-.682)<.04)return"dial"}return x.name==="steering_centre"?"steeringBadge":b<.22&&x.name==="interior_dark"?"undertray":{Leather:"leather",Leather_red:"trim",Carbon_Fiber:"carbon",Interior_dark:"hard",Interior_light:"soft",plastic_gray:"hard",Carpet:"carpet"}[x.material.name]??"source"}let f=(x,_,b)=>(x-_)/(b-_);function m(x,_,b){let[S,T,R]=_;if(x==="dial")return[f(S,.398,.293),f(T,.769,.873)];if(x==="steeringBadge")return[f(S,.367,.325),f(T,.779,.819)];if(x==="bonnetBadge")return[f(S,-.014,.022),f(R,2.123,2.066)];if(x==="rightBadge")return[f(R,.847,.763),f(T,.694,.78)];if(x==="leftBadge")return[f(R,.763,.847),f(T,.694,.78)];let E=x==="carbon"||x==="undertray"?38:13;return[E*_[b[0]],E*_[b[1]]]}function y(x,_,b){if(x.startsWith("mirror:")){let T=Hp[x.split(":")[1]],R=new P(...T.normal).normalize(),E=new P(...T.center),M=new en().setFromUnitVectors(new P(0,0,1),R),v=_.clone().translate(-E.x,-E.y,-E.z).applyQuaternion(M.clone().invert()),w=v.attributes.position;for(let F=0;F<w.count;F++)w.setZ(F,0);v.computeBoundingSphere();let C=new Ks(v,{textureWidth:512,textureHeight:384,multisample:0,color:11779013,clipBias:.001,shader:dv});C.quaternion.copy(M),C.position.copy(E).addScaledVector(R,.0013),C.visible=!1;let U=C.onBeforeRender;C.onBeforeRender=function(F,D,G){if(u)return;let V=performance.now();if(!(C.userData.drive&&V-(C.userData.lastReflection??-1/0)<100)){C.userData.lastReflection=V,u=!0;try{U.call(this,F,D,G)}finally{u=!1}}};let N=new Ze(_,l.mirror);return N.add(C),h.push(C),N}let S=x==="steeringBadge"?"round":x.endsWith("Badge")?"shield":x;return new Ze(_,l[S]??b)}function g(x){let _=x.geometry.clone(),b=_.attributes.position,S=[];for(let T=0;T<b.count;T++)S.push(.5+Math.sign(x.position.x)*b.getZ(T)/.073,.5+b.getY(T)/.073);_.setAttribute("uv",new Je(S,2)),x.geometry=_,x.material=l.round}function p(x){let _=new $e;for(let[b,S]of[[-.13,"speed"],[.13,"telemetry"]]){let T,R=yl(288,(M,v)=>{let w=v/384;v=384,T=({speed:C,gear:U,brake:N})=>{M.setTransform(w,0,0,w,0,0),M.fillStyle="#0c1117",M.fillRect(0,0,v,v),M.strokeStyle="#2e3c48",M.lineWidth=7,M.strokeRect(13,13,v-26,v-26),M.textAlign="center",M.fillStyle="#acbdc7",M.font="30px monospace",M.fillText(S==="speed"?"VEHICLE":"MANETTINO",v/2,76),M.fillStyle="#edecea",M.font=S==="speed"?"120px monospace":"57px monospace",M.fillText(S==="speed"?String(C):N?"BRAKE":"SPORT",v/2,224),M.fillStyle="#b83e32",M.fillRect(51,256,v-102,5),M.fillStyle="#8fa8ba",M.font="32px monospace",M.fillText(S==="speed"?"km/h  \xB7  "+U:"ESC ON",v/2,311)},T({speed:0,gear:"N",brake:!1})});a.push(M=>{T(M),R.needsUpdate=!0});let E=new Ze(new an(.085,.061),new Ut({map:R,color:13095388}));o.push(E.material),E.rotation.y=Math.PI,E.position.set(x+b,.79,.659),_.add(E)}return _}return{finishFor:d,uvFor:m,meshFor:y,wheelCenter:g,instrumentScreens:p,undertray:l.undertray,updateInstruments(x){r.update(x);for(let _ of a)_(x)},setInstrumentLighting(x){l.dial.emissiveIntensity=x?.42:.18;for(let _ of o)_.color.setHex(x?8162206:13095388)},mirrorPlanes:Hp,setMirrors(x,{driving:_=!1}={}){for(let b of h)b.visible=x,b.userData.drive=_,b.userData.lastReflection=void 0}}}function Pn(i,e,t,n,s,r){let a=new Ze(e,t);return a.position.set(n,s,r),i.add(a),a}function Wp(i){let e=new $e,t=new tt({color:5131594,metalness:.8,roughness:.42}),n=new tt({color:10066069,metalness:.82,roughness:.39}),s=new tt({color:1052947,roughness:.86}),r=[];for(let a of[-1,1]){for(let o of[-1.39,-1.11,-.84,-.55,-.22,.15,.5,.84,1.14,1.45]){let c=(Math.abs(o)>1.08?.49:.69)*a;r.push([c,.144,o])}Pn(e,new At(.018,.006,1.83),s,a*.595,.147,-.026),Pn(e,new At(.036,.009,1.71),t,a*.49,.146,.04)}for(let a of[-.96,-.35,.29,.94])Pn(e,new At(1.26,.006,.012),s,0,.146,a),r.push([-.31,.144,a-.024],[.31,.144,a-.024]);for(let[a,o,c]of r)Pn(e,new It(.013,.013,.004,18),t,a,o,c),Pn(e,new It(.007,.008,.005,6),n,a,o-.003,c);Pn(e,new At(.44,.016,.36),i,0,.143,.58),Pn(e,new At(.39,.006,.31),t,0,.132,.58);for(let a of[-1,1]){for(let o=0;o<5;o++)Pn(e,new At(.074,.009,.012),s,a*.128,.127,.496+o*.043);for(let o of[.445,.715])Pn(e,new It(.011,.011,.007,6),n,a*.168,.129,o)}for(let a of[-1,1]){let o=Pn(e,new At(.145,.012,.58),t,a*.281,.14,-1.226);o.rotation.y=a*.11;for(let c=0;c<12;c++)Pn(e,new At(.115,.005,.011),n,a*(.31-c*.0056),.133,-1.479+c*.047)}return e}function qu(i){let e=new $e,t=new tt({color:2894635,metalness:.7,roughness:.42}),n=new tt({color:7634048,metalness:.78,roughness:.28}),s=new tt({color:10037796,metalness:.25,roughness:.44});for(let r of[-1,1]){let a=r*(i>0?.617:.636),o=[];for(let l=0;l<=112;l++){let h=l/112,u=h*Math.PI*13;o.push(new P(a+r*h*.03+Math.cos(u)*.037,.375+h*.245,i+Math.sin(u)*.037))}Pn(e,new Cs(new fi(o),112,.0055,8,!1),s,0,0,0);let c=Pn(e,new It(.016,.019,.263,16),n,a+r*.014,.495,i);c.rotation.z=-r*.13;for(let l of[.367,.622])Pn(e,new It(.041,.041,.012,22),t,a+r*(l>.5?.03:0),l,i)}return e}var Xp=i=>new URL("./assets/"+i,import.meta.url).href;function pv(i){let e=i.material,t=e.name;if(t==="Body_Color")i.material=new Et({color:11866128,metalness:.33,roughness:.3,clearcoat:.9,clearcoatRoughness:.165,envMapIntensity:.69});else if(t==="Glass_Gray"||t==="Projector_Glass")i.material=new Et({color:t==="Glass_Gray"?6057335:11975866,metalness:.13,roughness:.09,clearcoat:1,clearcoatRoughness:.07,transparent:!0,opacity:t==="Glass_Gray"?.28:.23,depthWrite:!1,envMapIntensity:.8});else if(t==="Carbon_Fiber")e.color.setHex(2894635),e.roughness=.38,e.metalness=.35;else if(t==="metal_chrome"||t==="metal_gray")e.color.setHex(t==="metal_chrome"?11645620:8750730),e.metalness=.86,e.roughness=t==="metal_chrome"?.22:.36;else if(t==="Carpet"||t==="Interior_light"||t==="Interior_dark"||t==="plastic_gray"||t==="Leather"){let n={Carpet:2236446,Interior_light:5854803,Interior_dark:3618359,plastic_gray:4802375,Leather:2433826};e.color.setHex(n[t]),e.metalness=.06,e.roughness=.68}else t==="Taillight_Glass"?(e.color.setHex(8983319),e.roughness=.21):t==="Ferrari_Yellow"&&(e.color.setHex(16763210),e.roughness=.38)}var mv=Pt(0,-.642,"doorLeft",Pt(0,.642,"cabin","doorRight")),ju=Pt(2,-.99,"rear",Pt(2,.92,Pt(1,.189,"floor",Pt(1,.851,mv,"cabin")),"front")),Yp=Pt(0,0,"headlampLeft","headlampRight"),gv=Pt(0,0,"tailLeft","tailRight"),bv=Pt(2,-1.4,"rear",Pt(2,1.27,"windshield",Yp)),xv=Pt(2,-1.68,gv,ju),qp=Pt(2,1.2,ju,Yp),yv=new Set(["trim","leather","carpet","carbon_fibre_trim","wipers","metal","yellow_trim","blue"]),_v=Pt(2,-.94,"rear",Pt(2,1.16,"cockpit","front")),vv=new Map([["glass",bv],["lights_red",xv],["lights",qp],["leds",qp]]);function jp(i,e,t){let n=i.geometry.clone().applyMatrix4(i.matrixWorld),{position:s,normal:r}=n.attributes,a=n.index,o=a?a.count:s.count,c=new Map,l=i.parent.name==="steering_wheel"?"steering":vv.get(i.name)??(yv.has(i.name)||i.parent.name==="steering_wheel"?_v:ju);function h(u,d,f,m){let y=u+"/"+f;c.has(y)||c.set(y,{panel:u,finish:f,positions:[],normals:[],uv:[]});let g=c.get(y);for(let p=1;p<d.length-1;p++)for(let x of[d[0],d[p],d[p+1]])g.positions.push(...x.slice(0,3)),g.normals.push(...x.slice(3)),g.uv.push(...t.uvFor(f,x,m))}for(let u=0;u<o;u+=3){let d=[u,u+1,u+2].map(_=>{let b=a?a.getX(_):_;return[s.getX(b),s.getY(b),s.getZ(b),r.getX(b),r.getY(b),r.getZ(b)]}),f=_=>(d[0][_]+d[1][_]+d[2][_])/3,m=t.finishFor(i,f(0),f(1),f(2)),[y,g,p]=[3,4,5].map(_=>Math.abs(f(_))),x=g>=y&&g>=p?[0,2]:y>=p?[2,1]:[0,1];m.startsWith("mirror:")?f(5)<0&&h(t.mirrorPlanes[m.split(":")[1]].part,d,m,x):qs(d,l,(_,b)=>h(_,b,m,x))}n.dispose();for(let{panel:u,finish:d,positions:f,normals:m,uv:y}of c.values()){let g=new dt;g.setAttribute("position",new Je(f,3)),g.setAttribute("normal",new Je(m,3)),g.setAttribute("uv",new Je(y,2)),e[u].add(t.meshFor(d,g,i.material))}}async function Kp(){let i=new bl;i.setDecoderPath(Xp("draco/gltf/")).setDecoderConfig({type:"wasm"}).setWorkerLimit(1);let e=new ri().setDRACOLoader(i),t;try{t=(await e.loadAsync(Xp("ferrari.glb"))).scene}finally{i.dispose()}t.rotation.y=Math.PI,t.updateMatrixWorld(!0);let s=t.getObjectByName("steering_wheel").getWorldPosition(new P).x,r=Object.fromEntries(js.map(([h])=>[h,new $e]));r.steering=new $e;let{detailTire:a,detailRotor:o}=kp(),c=Vp(t);t.traverse(h=>{if(h.isMesh)if(pv(h),h.parent.name==="steering_wheel")jp(h,r,c);else if(r[h.parent.name]){let u=h.clone(!1);h.matrixWorld.decompose(u.position,u.quaternion,u.scale),h.name.startsWith("tire")&&a(u),h.name.startsWith("centre")&&c.wheelCenter(u),h.name.startsWith("brake")?r["brake_"+h.parent.name].add(u,o(u)):r[h.parent.name].add(u)}else jp(h,r,c)}),r.floor.add(Wp(c.undertray)),r.front.add(qu(1.155)),r.rear.add(qu(-1.496)),r.cockpit.add(c.instrumentScreens(s));let l=Kr(r.cockpit,r.steering,os.ferrari);return{...jr(r,js),seats:{driverX:s,eyeHeight:1.085,eyeDepth:-.263},steering:l,updateInstruments:c.updateInstruments,setInstrumentLighting:c.setInstrumentLighting,setMirrors:c.setMirrors}}var co=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),_=0;_<p.length;++_){var b=p.charCodeAt(_);x[_]=b>96?b-97:b>64?b-39:b+4}for(var S=0,_=0;_<p.length;++_)x[S++]=x[_]<60?n[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,S)}function c(p,x,_,b,S,T,R){var E=p.exports.sbrk,M=b+3&-4,v=E(M*S),w=E(T.length),C=new Uint8Array(p.exports.memory.buffer);C.set(T,w);var U=x(v,b,S,w,T.length);if(U==0&&R&&R(v,M,S),_.set(C.subarray(v,v+b*S)),E(v-E(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(_){var b=_.data;x.pending-=b.count,x.requests[b.id][b.action](b.value),delete x.requests[b.id]},x}function m(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),_=new Blob([x],{type:"text/javascript"}),b=URL.createObjectURL(_),S=u.length;S<p;++S)u[S]=f(b);for(var S=p;S<u.length;++S)u[S].object.postMessage({});u.length=p,URL.revokeObjectURL(b)}function y(p,x,_,b,S){for(var T=u[0],R=1;R<u.length;++R)u[R].pending<T.pending&&(T=u[R]);return new Promise(function(E,M){var v=new Uint8Array(_),w=++d;T.pending+=p,T.requests[w]={resolve:E,reject:M},T.object.postMessage({id:w,count:p,size:x,source:v,mode:b,filter:S},[v.buffer])})}function g(p){var x=p.data;if(!x.id)return self.close();self.ready.then(function(_){try{var b=new Uint8Array(x.count*x.size);c(_,_.exports[x.mode],b,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:b},[b.buffer])}catch(S){self.postMessage({id:x.id,count:x.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,_,b,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,_,b,r.exports[l[S]])},decodeIndexBuffer:function(p,x,_,b){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,_,b)},decodeIndexSequence:function(p,x,_,b){c(r,r.exports.meshopt_decodeIndexSequence,p,x,_,b)},decodeGltfBuffer:function(p,x,_,b,S,T){c(r,r.exports[h[S]],p,x,_,b,r.exports[l[T]])},decodeGltfBufferAsync:function(p,x,_,b,S){return u.length>0?y(p,x,_,h[b],l[S]):a.then(function(){var T=new Uint8Array(p*x);return c(r,r.exports[h[b]],T,p,x,_,r.exports[l[S]]),T})}}})();var Jp=[...js.map(([i,e,t,n,s])=>[i,e,t,n,i==="cabin"?.72:s*.92]),["engine",[.28,-.025],[.24,-.35,-.32],.12,.86]],Mv=Pt(0,-.57,"doorLeft",Pt(0,.57,"cockpit","doorRight")),Sv=Pt(2,-1.14,"rear",Pt(2,1.03,Pt(1,.235,"floor",Pt(1,1.065,Mv,"cabin")),"front")),Ku=(i,e)=>Pt(2,0,e,i),Jr=(i,e)=>Pt(0,0,i,e),Zp=Ku(Jr("wheel_fr","wheel_fl"),Jr("wheel_rr","wheel_rl")),wv=Ku(Jr("brake_wheel_fr","brake_wheel_fl"),Jr("brake_wheel_rr","brake_wheel_rl")),Yu=Ku(Jr("headlampLeft","headlampRight"),Jr("tailLeft","tailRight")),Tv={Meshesheadlight51Mtl:Yu,Meshesled111Mtl:Yu,Meshesredlight1Mtl:Yu,Mesheswindows1Mtl:"windshield",Meshesinterior71Mtl:"cockpit",Meshesinterior231Mtl:"cockpit",Caliper1Mtl:wv,Meshesm8rim1Mtl:Zp,Meshesm8rim0011Mtl:Zp};function Av(i){return i.name==="Meshesbody151Mtl"?new Et({map:i.map,color:9415758,metalness:.42,roughness:.25,clearcoat:.85,clearcoatRoughness:.16,side:i.side}):i.name==="Mesheswindows1Mtl"?new Et({color:6321537,metalness:.08,roughness:.12,opacity:.25,transparent:!0,depthWrite:!1,clearcoat:1,clearcoatRoughness:.065,side:i.side}):(i.transparent&&(i.depthWrite=!1),i.envMapIntensity=.85,i)}async function $p(){let i=new ri().setMeshoptDecoder(co),e=new URL("./assets/bmw-m4.glb",import.meta.url).href,t=(await i.loadAsync(e)).scene,n=new kt().setFromObject(t,!0),s=n.getCenter(new P),r=4.79/(n.max.z-n.min.z);t.scale.setScalar(r),t.position.set(-s.x*r,-n.min.y*r,-s.z*r),t.updateMatrixWorld(!0);let a=Object.fromEntries(Jp.map(([u])=>[u,new $e])),o=new $e,c,l=new Map;return t.traverse(u=>{if(!u.isMesh)return;if(u.name==="Object_34"){Bp(u,a,{marking:"275/35 ZR19",innerRadius:.28},{marking:"285/30 ZR20",innerRadius:.288});return}let d=u.material;if(!l.has(d)){let m=Av(d);m.name=d.name,l.set(d,m)}if(u.material=l.get(d),oo(u,a.cockpit,o,os.bmw))return;if(u.name==="Object_15"){c=xl(u,"bmw"),Yr(u,a,"cockpit");return}let f=u.name==="Object_21"?"engine":Tv[d.name]??Sv;Yr(u,a,f)}),{steering:Kr(a.cockpit,o,os.bmw),updateInstruments:c,...jr(a,Jp),seats:{driverX:.335,eyeHeight:1.155,eyeDepth:-.255}}}var ai=(i,e)=>Pt(0,0,i,e),em=Pt(2,0,ai("wheel_rr","wheel_rl"),ai("wheel_fr","wheel_fl")),tm=Pt(2,0,ai("brake_wheel_rr","brake_wheel_rl"),ai("brake_wheel_fr","brake_wheel_fl")),nm=Pt(2,-.91,"rear",Pt(2,1.03,Pt(1,.23,"floor",Pt(1,.88,ai("doorLeft","doorRight"),"cabin")),"front")),Ev=["engine",[.28,-.025],[.24,-.35,-.32],.12,.86],Qp=[...js,Ev];function Rv(i){let{name:e}=i;return e.startsWith("Headlights")?ai("headlampLeft","headlampRight"):e.startsWith("Taillights")?ai("tailLeft","tailRight"):e.startsWith("Tires")||e.startsWith("Wheels")?em:e.startsWith("Brake")?tm:e.startsWith("Door")||e.startsWith("Inner_door")?ai("doorLeft","doorRight"):e.startsWith("Motor")||e.startsWith("EngineHood")?"engine":e.startsWith("Interior")||e.startsWith("Seam")||e.startsWith("Display")?"cockpit":e.includes("Window")&&e!=="Window_base_Glossy_Black_0"?"windshield":e.startsWith("Undercarriage")?"floor":e.startsWith("Trunk")?"front":nm}function Cv(i){return i.name==="Body"?new Et({color:6197286,metalness:.46,roughness:.26,clearcoat:.9,clearcoatRoughness:.12,side:i.side,envMapIntensity:1.1}):i.name==="Window_Glass"?new Et({color:9214624,metalness:.1,roughness:.13,opacity:.22,transparent:!0,depthWrite:!1,clearcoat:1,clearcoatRoughness:.08,side:i.side}):(i.envMapIntensity=.88,i.transparent&&(i.depthWrite=!1),i)}async function im(i){let e=new URL("./assets/"+i.file,import.meta.url),t=(await new ri().setMeshoptDecoder(co).loadAsync(e.href)).scene,n=new $e;n.rotation.y=i.yaw??0,n.add(t);let s=new kt().setFromObject(n,!0),r=s.getCenter(new P),a=4.79/(s.max.z-s.min.z);n.scale.setScalar(a),n.position.set(-r.x*a,-s.min.y*a,-r.z*a),n.updateMatrixWorld(!0);let o=Object.fromEntries(Qp.map(([f])=>[f,new $e])),c=new $e,l=os[i.id],h,u=new Map;t.traverse(f=>{if(!f.isMesh||i.tyres?.(f,o))return;let m=i.part(f);if(!m)return;let y=f.material,g=i.materialKey?.(f)??y;u.has(g)||u.set(g,i.finish(y,f)),f.material=u.get(g),!oo(f,o.cockpit,c,l)&&(i.id==="lamborghini"&&f.name==="Display_Display_0"&&(h=xl(f,"lamborghini")),Yr(f,o,m))}),i.addInterior&&(h=await i.addInterior(o,c));let d=Kr(o.cockpit,c,l);return{...jr(o,Qp),seats:i.seats,steering:d,updateInstruments:h}}function sm(){return im({id:"lamborghini",file:"lamborghini.glb",part:Rv,finish:Cv,seats:{driverX:.348,eyeHeight:.915,eyeDepth:-.035}})}function Iv(i){let e=i.material.name,t=i.parent.name;if(t.startsWith("mycar-wheelbrake")||e==="Wheel Brake Disk.007")return tm;if(t.startsWith("mycar-wheel"))return em;if(e==="Window Glass")return"windshield";if(e==="Engine"||e==="Material.008")return"engine";if(["Plane035","Plane036","Cube","Mesh_36","Mesh_37","Mesh_38"].includes(i.name))return ai("headlampLeft","headlampRight");if(["Plane040","Plane044"].includes(i.name))return ai("tailLeft","tailRight");if(e.includes("second body color door")||i.name==="Plane066")return ai("doorLeft","doorRight");if(e==="UnderBody")return"floor";if(!(/plate|Number plate/i.test(e)||i.name==="Plane017"))return nm}function Pv(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=256,n=e.createRadialGradient(t,t,20,t,t,255);n.addColorStop(0,"#151e2c"),n.addColorStop(1,"#090c12"),e.fillStyle=n,e.fillRect(0,0,512,512),e.strokeStyle="#8eaac8",e.lineWidth=3,e.beginPath(),e.arc(t,t,225,Math.PI*.77,Math.PI*2.23),e.stroke();for(let o=0;o<=50;o++){let c=Math.PI*(.77+1.46*o/50),l=o%5===0;e.lineWidth=l?5:2,e.beginPath(),e.moveTo(t+Math.cos(c)*221,t+Math.sin(c)*221);let h=l?194:207;e.lineTo(t+Math.cos(c)*h,t+Math.sin(c)*h),e.stroke(),l&&(e.font="22px Arial",e.textAlign="center",e.textBaseline="middle",e.fillStyle="#d4e1ea",e.fillText(o*10,t+Math.cos(c)*171,t+Math.sin(c)*171))}e.fillStyle="#879eae",e.font="20px Arial",e.fillText("km/h",t,t+72);let s=e.getImageData(0,0,512,512),r=new Jt(i);r.colorSpace=bt;let a=({speed:o,gear:c})=>{e.putImageData(s,0,0);let l=Math.PI*(.77+1.46*Math.min(1,o/500));e.strokeStyle="#c54334",e.lineWidth=6,e.beginPath(),e.moveTo(t,t),e.lineTo(t+Math.cos(l)*188,t+Math.sin(l)*188),e.stroke(),e.fillStyle="#eee",e.font="bold 34px monospace",e.fillText(String(o),t,t+107),e.fillStyle="#94a9c2",e.font="bold 30px monospace",e.fillText(c,t,t-70),r.needsUpdate=!0};return a({speed:0,gear:"N"}),{texture:r,update:a}}function Lv(i){if(i.name!=="Object_9")return;let e=i.geometry.clone(),t=e.attributes.position,n=new Float32Array(t.count*2),s=new P;for(let a=0;a<t.count;a++)s.fromBufferAttribute(t,a).applyMatrix4(i.matrixWorld),n[a*2]=(.471-s.x)/.12,n[a*2+1]=(s.y-.775)/.118;e.setAttribute("uv",new Mt(n,2)),i.geometry=e;let r=Pv();return i.material=new Ut({map:r.texture,side:Ht,toneMapped:!1}),r.update.setLighting=a=>i.material.color.setScalar(a?.58:1),r.update}function Dv(i){let{name:e}=i;return i.envMapIntensity=.92,e==="Window Glass"?new Et({color:10137016,metalness:.08,roughness:.1,opacity:.18,transparent:!0,depthWrite:!1,clearcoat:1,clearcoatRoughness:.07,side:Ht}):e==="Material.002"?new Et({color:12584976,roughness:.2,metalness:.1,emissive:10486536,emissiveIntensity:.65,clearcoat:1,side:Ht}):((e==="Headlights plastic parts"||e==="Mesh")&&(i.color.setHex(e==="Mesh"?1119e3:856087),i.roughness=.43,i.metalness=.45),i.transparent&&(i.depthWrite=!1),i)}function Uv(i,e){let t=new tt({color:2499626,metalness:.03,roughness:.87,side:Ht}),n=new Et({color:3352358,metalness:0,roughness:.74,clearcoat:.12,side:Ht}),s=new tt({color:7963276,metalness:.82,roughness:.28,side:Ht}),r=new Et({color:1712168,roughness:.35,metalness:.46,clearcoat:.3,side:Ht});return["Object_13","Object_21"].includes(e.name)?n:["Object_32","Object_33","Object_34"].includes(e.name)?t:e.name==="Object_11"?s:r}async function Fv(i,e){let t=new URL("./assets/chiron-cabin.glb",import.meta.url),n=(await new ri().setMeshoptDecoder(co).loadAsync(t.href)).scene;n.updateMatrixWorld(!0);let s=new Map,r;return n.traverse(a=>{if(!a.isMesh)return;let o=a.material,c=a.name;if(s.has(c)||s.set(c,Uv(o,a)),a.material=s.get(c),oo(a,i.cockpit,e,os.bugatti))return;let l=Lv(a);l&&(r=l),Yr(a,i,"cockpit")}),r}function Ju({driving:i=!1}={}){return im({id:"bugatti",file:i?"chiron-drive.glb":"chiron-detailed.glb",part:Iv,finish:Dv,addInterior:Fv,seats:{driverX:.409,eyeHeight:1.045,eyeDepth:.05}})}var rm=new P(0,.62,0),Zu=new $a().setFromVector3(new P(6.9,2.68,6.18)),am=-.17,om=Math.PI/2-.012;function cm(i){return new kt(new P(i-.205,.66,-.72),new P(i+.205,1.12,.17))}function lm(i,e,t){let n=new Gt(39,1,.017,100),s,r="",a={},o=!1,c=Zu.clone(),l=new P,h=new Za,u=new Map,d=!1,f="exterior",m=1,y=1,g=0,p=am,x,_=0;function b(){return`${r} exterior. Drag or use the arrow keys to orbit. Select a seat or press 1 for the driver or 2 for the passenger.`}function S(D,G){let{driverX:V,eyeHeight:le,eyeDepth:oe}=D.seats;s=D.rig,r=G,a={driver:{eye:new P(V,le,oe),box:cm(V)},passenger:{eye:new P(-V,le,oe),box:cm(-V)}},T("exterior"),d=!1,c.copy(Zu),m=1,u.clear(),x=void 0,i.style.cursor="",i.setAttribute("aria-label",`${G} components. Scroll to assemble the car.`)}function T(D){if(f===D)return;f=D,g=0,p=am,y=1;let G=D==="exterior"?b():`${r} ${D} seat. Drag or use the arrow keys to look around. Press Escape or tap to return outside.`;i.setAttribute("aria-label",G),i.style.cursor="",e(D)}function R(D){if(d!==D){if(d=D,!d){c.copy(Zu),m=1,T("exterior"),i.style.cursor="",i.setAttribute("aria-label",`${r} components. Scroll to assemble the car.`);return}i.setAttribute("aria-label",b())}}function E(D,G){if(n.aspect=D,f==="exterior")n.fov=39,c.radius=G/(2*Math.tan(mt.degToRad(n.fov/2)))/m,n.position.setFromSpherical(c).add(rm),n.lookAt(rm);else{let V=a[f];n.fov=(D<.8?82:70)/y,n.position.copy(V.eye),l.set(Math.sin(g)*Math.cos(p),Math.sin(p),Math.cos(g)*Math.cos(p)).add(V.eye),n.lookAt(l)}n.updateProjectionMatrix(),n.updateMatrixWorld()}function M(D,G){f==="exterior"?(c.theta-=D,c.phi=mt.clamp(c.phi-G,.012,Math.PI-.012)):(g+=D,p=mt.clamp(p+G,-om,om)),e(f)}function v(D){f==="exterior"?m=mt.clamp(m*D,.76,1.85):y=mt.clamp(y*D,.9,1.45),e(f)}function w(D,G){let V=i.getBoundingClientRect();h.setFromCamera({x:(D-V.left)/V.width*2-1,y:1-(G-V.top)/V.height*2},n)}function C(D,G,V){w(D,G);let le=1/0,oe;for(let[Ue,Ce]of Object.entries(a)){if(Ue===f||h.ray.origin.y<.53)continue;let Ve=h.ray.intersectBox(Ce.box,l);if(!Ve)continue;let Ne=Ve.distanceTo(h.ray.origin);Ne<le&&(le=Ne,oe=Ue)}if(!oe||!V)return oe;let xe=h.intersectObject(s,!0).find(Ue=>!Ue.object.material.transparent);return!xe||xe.distance+.16>=le?oe:void 0}function U(D,G){return w(D,G),h.ray.intersectsBox(new kt().setFromObject(s))}function N(){let[D,G]=u.values();return Math.hypot(D.x-G.x,D.y-G.y)}i.addEventListener("pointerdown",D=>{!d||D.button!==0||(i.setAttribute("data-pointer-focus",""),i.focus({preventScroll:!0}),u.set(D.pointerId,{x:D.clientX,y:D.clientY}),i.setPointerCapture(D.pointerId),u.size===1?(x={x:D.clientX,y:D.clientY,dragged:!1,canScroll:D.pointerType==="touch"&&f==="exterior"&&!U(D.clientX,D.clientY)},o=!1):(x=void 0,o=!1,_=N()))}),i.addEventListener("pointermove",D=>{if(!d)return;let G=u.get(D.pointerId);if(!G){let V=f==="exterior"?C(D.clientX,D.clientY,!1):void 0;i.style.cursor=V?"zoom-in":"";return}if(u.set(D.pointerId,{x:D.clientX,y:D.clientY}),u.size>1){let V=N();_>0&&V>0&&v(V/_),_=V;return}if(x&&!x.dragged){if(Math.hypot(D.clientX-x.x,D.clientY-x.y)<5)return;x.dragged=!0,o=x.canScroll&&Math.abs(D.clientY-x.y)>Math.abs(D.clientX-x.x)}if(o){window.scrollBy(0,G.y-D.clientY);return}M((D.clientX-G.x)*.008,(D.clientY-G.y)*.008)});function F(D,G){if(u.delete(D.pointerId)){if(G&&d&&x&&!x.dragged){let V=C(D.clientX,D.clientY,!0);V?T(V):f!=="exterior"&&T("exterior")}x=void 0,_=u.size>1?N():0}}return i.addEventListener("pointerup",D=>F(D,!0)),i.addEventListener("pointercancel",D=>F(D,!1)),i.addEventListener("lostpointercapture",D=>F(D,!1)),i.addEventListener("wheel",D=>{!d||!D.ctrlKey&&!D.shiftKey||(D.preventDefault(),v(Math.exp(-D.deltaY*.009)))},{passive:!1}),i.addEventListener("blur",()=>i.removeAttribute("data-pointer-focus")),i.addEventListener("keydown",D=>{if(!d)return;i.removeAttribute("data-pointer-focus");let V={1:()=>T("driver"),2:()=>T("passenger"),Escape:()=>f==="exterior"?t():T("exterior"),ArrowLeft:()=>M(-.16,0),ArrowRight:()=>M(.16,0),ArrowUp:()=>M(0,-.13),ArrowDown:()=>M(0,.13),"+":()=>v(1.14),"=":()=>v(1.14),"-":()=>v(1/1.14)}[D.key];V&&(D.preventDefault(),V())}),{camera:n,position:E,setVehicle:S,setComplete:R,get mode(){return f}}}var Nv=`
varying vec3 skyRay;
uniform vec3 sunDirection;
uniform float overcast;
uniform float nightSky;
uniform float cloudTime;
uniform int cloudOctaves;

float hashCloud(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float cloudNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hashCloud(cell), hashCloud(cell + vec2(1., 0.)), f.x),
    mix(hashCloud(cell + vec2(0., 1.)), hashCloud(cell + 1.), f.x), f.y);
}

float cloudMass(vec2 p) {
  float mass = cloudNoise(p) * .57 + cloudNoise(p * 2.07 + 17.) * .27;
  return mass + cloudNoise(p * 4.23 - 13.) * .11;
}

vec3 daylightClouds(vec3 view, vec3 sky, vec3 sun, float alignment) {
  float horizon = smoothstep(.015, .13, view.y);
  vec3 ground = mix(vec3(.11, .10, .078), vec3(.40, .51, .59), smoothstep(-.44, 0., view.y));
  if (view.y <= .015) return mix(sky, ground, 1. - smoothstep(-.024, .015, view.y));

  // Sample broad masses on a horizontal layer and use a sunward sample to shade their edges.
  vec2 uv = view.xz * (1.75 / (view.y + .13)) + vec2(12.4 + cloudTime, 9.8);
  uv += vec2(cloudNoise(uv * 1.51), cloudNoise(uv * 1.38 + 23.)) * .2;
  float body = cloudMass(uv);
  float threshold = mix(.535, .27, overcast);
  float density = body + cloudNoise(uv * 9.1) * .092;
  if (cloudOctaves >= 5) density += cloudNoise(uv * 19.3) * .036;
  if (cloudOctaves >= 6) density += cloudNoise(uv * 39.1) * .014;
  float coverage = smoothstep(threshold, threshold + .115, density) * horizon;
  float shade = smoothstep(threshold - .015, threshold + .22, cloudMass(uv + sun.xz * .21));
  vec3 cloud = mix(vec3(1.38, 1.26, 1.13), vec3(.34, .41, .53), shade);
  float rim = exp2(-33. * max(0., 1. - alignment)) * (1. - shade);
  cloud += vec3(.72, .55, .38) * rim * (1. - overcast);
  cloud = mix(cloud, vec3(.23, .28, .33) * (1.15 - .44 * shade), overcast);
  float veil = smoothstep(.59, .81, cloudNoise(uv * .66 + 11.) * .7 + cloudNoise(uv * 3.1) * .3);
  sky = mix(sky, mix(vec3(.66, .73, .80), vec3(.29, .35, .41), overcast), veil * .32 * horizon);
  return mix(sky, cloud, coverage);
}
void main() {
  vec3 direction = normalize(skyRay);
  float elevation = max(0., direction.y);
  float alignment = dot(direction, sunDirection);
  float sunDistance = max(0., 1. - alignment);
  float skyDepth = 1. - exp2(-elevation * 5.4);
  vec3 horizon = mix(vec3(.49, .65, .81), vec3(.46, .54, .61), overcast);
  vec3 zenith = mix(vec3(.063, .224, .56), vec3(.23, .31, .43), overcast);
  vec3 day = mix(horizon, zenith, skyDepth);

  // Keep the sun's photosphere sharp under its wider atmospheric glare.
  float pixel = clamp(fwidth(alignment), .000001, .000024);
  float disc = 1. - smoothstep(.000023 - pixel, .000023 + pixel, sunDistance);
  vec3 sunlight = vec3(1., .75, .46);
  float glare = .38 * exp2(-sunDistance * 48.) + 1.65 * exp2(-sunDistance * 520.);
  day += sunlight * (disc * 36. + glare) * (1. - overcast);
  vec3 color = nightSky > .5
    ? mix(vec3(.008, .014, .024), vec3(.018, .029, .050), exp2(-abs(direction.y) * 6.))
    : daylightClouds(direction, day, sunDirection, alignment);
  gl_FragColor = vec4(color, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function _l(i){let e=new Ze(new At(1,1,1),new Sn({side:dn,depthWrite:!1,uniforms:{sunDirection:{value:i.clone().normalize()},overcast:{value:0},nightSky:{value:0},cloudTime:{value:0},cloudOctaves:{value:6}},vertexShader:`
      varying vec3 skyRay;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.);
        skyRay = worldPosition.xyz - cameraPosition;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        gl_Position.z = gl_Position.w;
      }
    `,fragmentShader:Nv}));return e.scale.setScalar(1e4),e.frustumCulled=!1,e}function vl(i,e,t){let{uniforms:n}=i.material;n.overcast.value=Number(t),n.nightSky.value=Number(e)}function hm(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");for(let u=0;u<12;u++){let d=u*2.4,f=4*Math.sqrt(u),m=32+Math.cos(d)*f,y=32+Math.sin(d)*f,g=e.createRadialGradient(m,y,0,m,y,16);g.addColorStop(0,"rgba(255,255,255,.38)"),g.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=g,e.fillRect(m-16,y-16,32,32)}let t=new Ut({map:new Jt(i),transparent:!0,depthWrite:!1,opacity:.45}),n=64,s=new tn(new an,t,n);s.frustumCulled=!1,s.instanceMatrix.setUsage(Hi);let r=Array.from({length:n},()=>({p:new P,v:new P,t:0,life:0,color:new Ye})),a=new Lt,o=0,c=0;function l(){for(let u of r)u.life=0;s.count=0,c=0}function h(u,d,f,m,y){let g=Math.abs(d.speed);if((f||!m)&&g>4){c+=u*Math.min(38,g*1.4);let x=Math.sin(d.heading),_=Math.cos(d.heading);for(;c>=1;){c--;for(let b of[-1,1]){let S=r[o];o=(o+1)%n;let T=-Math.sign(d.speed)*(d.spec.wheelbase*.5);S.p.set(d.x+x*T+_*b*.82,.15,d.z+_*T-x*b*.82),S.v.set(x*d.speed*.17+_*b*.8,1+Math.random()*.9,_*d.speed*.17-x*b*.8),S.t=0,S.life=.47+Math.random()*.31,S.color.setHex(m?12176338:10060390)}}}else c=0;let p=0;a.quaternion.copy(y.quaternion);for(let x of r){if(x.t+=u,x.t>=x.life)continue;let _=x.t/x.life;x.p.addScaledVector(x.v,u),x.v.multiplyScalar(Math.exp(-u*2.4)),a.position.copy(x.p),a.scale.setScalar((.24+1.8*_)*Math.min(1,(1-_)*4)),a.updateMatrix(),s.setMatrixAt(p,a.matrix),s.setColorAt(p++,x.color)}s.count=p,s.visible=p>0,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}return l(),{mesh:s,reset:l,update:h}}function $u(i,e,t,n){let s=Math.ceil(t/.01);for(let r=0;r<s;r++)i.velocity+=((e-i.value)*n*n-1.54*n*i.velocity)*t/s,i.value+=i.velocity*t/s}function Ov(i,e,t){return t*(Math.sin(e*1.37+i*.47)*.55+Math.cos(i*2.73-e*.81)*.31+Math.sin(i*4.11+e*3.23)*.14)}function Qu(){let i=()=>({value:0,velocity:0});return{pitch:i(),roll:i(),heave:i(),heights:[0,0,0,0]}}function um(i,e,t,n,s){let r=(e.spec?.wheelbase??2.7)/2,a=.8,o=Math.sin(e.heading),c=Math.cos(e.heading);for(let y=0;y<4;y++){let g=y%2?-a:a,p=y<2?r:-r;i.heights[y]=Ov(e.x+g*c+p*o,e.z-g*o+p*c,n?.006:.038)}let[l,h,u,d]=i.heights,f=Math.max(-16,Math.min(12,t)),m=Math.max(-11,Math.min(11,(e.yawRate??0)*e.speed));$u(i.heave,(l+h+u+d)/4,s,14),$u(i.pitch,(u+d-l-h)/(4*r)-f*.0024,s,12),$u(i.roll,(l+u-h-d)/(4*a)+m*.0038,s,13)}var dm=`
float surfaceHash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float surfaceNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = smoothstep(0., 1., fract(p));
  return mix(mix(surfaceHash(i), surfaceHash(i + vec2(1., 0.)), f.x),
    mix(surfaceHash(i + vec2(0., 1.)), surfaceHash(i + 1.), f.x), f.y);
}
`;function fm(i,e){let t=new tt({map:i,normalMap:e,color:9869465,roughness:.88}),n={value:0};return t.normalScale.setScalar(.53),t.onBeforeCompile=s=>{s.uniforms.wetRoad=n,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 surfacePosition;`).replace("#include <uv_vertex>",`
        #include <uv_vertex>
        surfacePosition = (modelMatrix * vec4(position, 1.)).xz;
        // Road ribbons, turnarounds and service lots share the same metres per tile.
        vMapUv = surfacePosition / 8.;
        vNormalMapUv = vMapUv;
      `),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 surfacePosition;
uniform float wetRoad;
`+dm).replace("#include <map_fragment>",`
        #include <map_fragment>
        float aging = surfaceNoise(surfacePosition * .075);
        float repair = smoothstep(.65, .82, surfaceNoise(surfacePosition * vec2(.73, .29)));
        float runoff = smoothstep(.33, .66, surfaceNoise(surfacePosition * .38));
        diffuseColor.rgb *= (mix(.83, 1.18, aging) - repair * .20) * mix(1., .68, wetRoad);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor = mix(.78 + aging * .19, mix(.22, .48, runoff), wetRoad);
      `)},{material:t,setRain(s){n.value=Number(s),t.normalScale.setScalar(s?.29:.53)}}}function Zr(i,e){let t=new tt({color:i,roughness:.94});return t.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vergeUv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vergeUv = uv;`);let s=e!=="concrete"?"":`
      float slab = surfaceHash(vec2(floor(vergeUv.y / 1.85), floor(vergeUv.x / 1.4)));
      vec2 joint = abs(fract(vergeUv / vec2(1.4, 1.85) + .5) - .5);
      vec2 aa = fwidth(vergeUv) / vec2(1.4, 1.85);
      vec2 seams = 1. - smoothstep(vec2(.008), vec2(.012) + aa, joint);
      finish *= mix(.84, 1.12, slab) * (1. - max(seams.x, seams.y) * .37);
    `;n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vergeUv;
`+dm).replace("#include <color_fragment>",`
        #include <color_fragment>
        float grain = surfaceNoise(vergeUv * 74.);
        grain = mix(grain, .5, smoothstep(.2, 1.5, length(fwidth(vergeUv * 74.))));
        float finish = ${e==="plaster"?"mix(.85, 1.09, grain) * mix(.86, 1.06, surfaceNoise(vergeUv * 1.2))":"mix(.69, 1.19, grain) * mix(.74, 1.10, surfaceNoise(vergeUv * 2.4))"};
        ${s}
        diffuseColor.rgb *= finish;
      `)},t.customProgramCacheKey=()=>"verge-"+e,t}function Bv(i){let t=i.map(s=>s.geometry.index?.count??s.geometry.attributes.position.count).reduce((s,r)=>s+r,0),n=new dt;for(let[s,r]of[["position",3],["normal",3],["uv",2]]){let a=new Float32Array(t*r),o=0;for(let c of i){let l=c.geometry.clone().applyMatrix4(c.matrixWorld),h=l.getAttribute(s),u=l.index,d=u?.count??l.attributes.position.count;for(let f=0;f<d;f++){let m=u?u.getX(f):f;for(let y=0;y<r;y++)a[o++]=h?h.getComponent(m,y):0}l.dispose()}n.setAttribute(s,new Mt(a,r))}return n.computeBoundingSphere(),n}function pm(i,e){i.updateMatrixWorld(!0);let t=new Map;for(let d of e)d.traverse(f=>{f.isMesh&&t.set(f,d)});let n=new Map,s=new Map,r=0;i.traverse(d=>{if(!d.isMesh||d.isInstancedMesh||Array.isArray(d.material))return;let f=d.material;if(!(f.transparent||f.isShaderMaterial))if(r++,t.has(d)){let m=d.userData.trafficPart?[d.geometry.uuid,f.userData.trafficLamp??f.uuid].join(":"):d.geometry.type+JSON.stringify(d.geometry.parameters)+f.type+f.roughness+f.metalness;s.has(m)||s.set(m,[]),s.get(m).push(d)}else{let m=new P().setFromMatrixPosition(d.matrixWorld),y=[f.uuid,Math.floor(m.x/40),Math.floor(m.z/40),d.castShadow].join(":");n.has(y)||n.set(y,[]),n.get(y).push(d)}});let a=0;for(let d of n.values()){if(d.length<2){a++;continue}let f=new Ze(Bv(d),d[0].material);f.castShadow=d[0].castShadow,f.receiveShadow=!0,i.add(f),a++;for(let m of d)m.removeFromParent(),m.geometry.dispose()}let o=[];for(let d of s.values()){let f=d[0].material.clone();f.color.set(16777215);let m=new tn(d[0].geometry,f,d.length);m.instanceMatrix.setUsage(Hi),m.castShadow=!0,m.receiveShadow=!0,m.frustumCulled=!1,d.forEach((y,g)=>{y.visible=!1,m.setColorAt(g,y.material.color)}),i.add(m),o.push({batch:m,objects:d,owners:d.map(y=>t.get(y))})}let c=new Ye,l=new Set,h=new P;function u(d){l.clear();for(let f of e)f.visible&&(f.updateWorldMatrix(!0,!1),h.setFromMatrixPosition(f.matrixWorld),!(d&&(h.x-d.x)**2+(h.z-d.z)**2>970**2)&&(l.add(f),f.updateMatrixWorld(!0)));for(let{batch:f,objects:m,owners:y}of o){let g=0;for(let p=0;p<m.length;p++){if(!l.has(y[p]))continue;let x=m[p],_=x.material;f.setMatrixAt(g,x.matrixWorld),c.copy(_.color),_.emissive?.getHex()&&c.multiplyScalar(1+_.emissiveIntensity*3),f.setColorAt(g++,c)}f.count=g,g&&(f.instanceMatrix.clearUpdateRanges(),f.instanceMatrix.addUpdateRange(0,g*16),f.instanceMatrix.needsUpdate=!0,f.instanceColor.clearUpdateRanges(),f.instanceColor.addUpdateRange(0,g*3),f.instanceColor.needsUpdate=!0)}}return u(),{update:u,stats:{original:r,batches:a+o.length}}}var Vi={india:{name:"India \xB7 Grand Trunk Highway",icon:"highway",region:"india",closed:!1,leftHand:!0,start:.025,points:[[0,-1e4],[0,-7e3],[130,-4200],[380,-1800],[300,600],[-160,3e3],[-250,6e3],[100,1e4]]},newyork:{name:"New York \xB7 Westside",icon:"city",region:"newyork",urban:!0,closed:!1,start:.06,points:[[0,-2800],[0,-1600],[0,0],[0,1600],[0,2800]]},japan:{name:"Japan \xB7 Sakura Route",icon:"japan",region:"japan",urban:!0,closed:!1,leftHand:!0,start:.04,points:[[0,-6200],[0,-4200],[180,-2500],[250,-800],[140,900],[-140,2700],[-80,4400],[200,6200]]},germany:{name:"Germany \xB7 Autobahn",icon:"highway",region:"germany",closed:!1,start:.025,points:[[0,-12e3],[0,-8e3],[100,-4e3],[350,-1600],[250,1600],[-200,5e3],[-300,8500],[0,12e3]]},forest:{legacy:!0,name:"Forest Ridge",icon:"forest",start:.012,points:[[-1380,-770],[-780,-810],[-300,-730],[80,-880],[660,-880],[1390,-660],[1590,-140],[1350,430],[1560,910],[1020,1220],[410,1150],[-85,890],[-520,1100],[-1170,1170],[-1590,710],[-1640,30]]},coast:{legacy:!0,name:"Coastal Causeway",icon:"coast",start:.29,points:[[-1180,-1040],[-530,-1130],[200,-1050],[850,-790],[1040,-290],[1010,220],[1130,770],[820,1270],[230,1500],[-600,1420],[-1150,1120],[-1380,560],[-1260,120],[-1500,-450]]},desert:{legacy:!0,name:"Red Rock Highway",icon:"desert",start:.031,points:[[-3e3,-1e3],[-2675,-1e3],[-1800,-1e3],[-300,-1e3],[1200,-1e3],[2290,-1e3],[2730,-1e3],[3010,-730],[2840,-195],[2120,-180],[1590,330],[1110,650],[1330,1120],[740,1490],[-180,1400],[-920,1220],[-1660,1260],[-2410,670],[-3030,-230],[-3190,-770]]},park:{legacy:!0,name:"Garden Circuit",icon:"park",start:.025,points:[[-78,-59],[0,-69],[74,-59],[93,-25],[93,30],[74,59],[0,69],[-74,59],[-93,25],[-93,-28]]}};function Ml(i){let e=Vi[i]??Vi.india,t=new fi(e.points.map(([n,s])=>new P(n,0,s)),e.closed!==!1,"centripetal");return t.arcLengthDivisions=2048,{curve:t,profile:e}}function $r(i,e=48){let t=new Map,n=(s,r)=>s+":"+r;for(let s=0;s<i.length-1;s++){let r=i[s],a=i[s+1];if(!r||!a)continue;let o=a.x-r.x,c=a.z-r.z,l={x:r.x,z:r.z,dx:o,dz:c,inverse:1/(o*o+c*c||1)};for(let h=Math.floor((Math.min(r.x,a.x)-24)/e);h<=Math.floor((Math.max(r.x,a.x)+24)/e);h++)for(let u=Math.floor((Math.min(r.z,a.z)-24)/e);u<=Math.floor((Math.max(r.z,a.z)+24)/e);u++){let d=n(h,u);t.has(d)||t.set(d,[]),t.get(d).push(l)}}return(s,r)=>{let a=t.get(n(Math.floor(s/e),Math.floor(r/e))),o=1/0;if(a)for(let c of a){let l=Math.max(0,Math.min(1,((s-c.x)*c.dx+(r-c.z)*c.dz)*c.inverse));o=Math.min(o,(c.x+l*c.dx-s)**2+(c.z+l*c.dz-r)**2)}return Math.sqrt(o)}}function lo(i,e=0){return Math.max(0,Math.sqrt((4.8*.8)**2+e**2+2*4.8*Math.max(0,i))-4.8*.8)}var oi=(i,e=.65,t=0)=>new tt({color:i,roughness:e,metalness:t}),Sl=oi(3164483),wl=oi(2701373,.36,.32),ho=oi(14863266,.43),Tl=oi(16755783,.32);Tl.emissive.setHex(16737545);Tl.emissiveIntensity=1.6;var Mi=new Wt(1,18,14),uo=new Ui(1,1,10),mm=new At;function $t(i,e,t,n,s,r,a,o,c){let l=new Ze(e,t);return l.position.set(n,s,r),l.scale.set(a,o,c),l.castShadow=l.receiveShadow=!0,i.add(l),l}function Js(i,e,t,n){let s=new $e;return i.add(s),s.position.set(e,t,n),s}function gm(i,e,t,n){let s=Js(i,0,0,0),r=Js(s,0,1.68,0);s.name="road-monster",$t(r,Mi,Sl,0,0,0,.87,.77,1.69);let a=Js(r,0,.34,1.12);$t(a,Mi,wl,0,.12,.52,.67,.5,.84),$t(a,Mi,Sl,0,-.18,1,.48,.23,.63);for(let g of[-1,1]){$t(a,uo,ho,g*.54,.52,.28,.16,.97,.19).rotation.x=-.83,$t(a,Mi,Tl,g*.57,.21,.86,.095,.086,.16);for(let p=0;p<4;p++)$t(a,uo,ho,g*(.43-p*.021),-.19,.78+p*.18,.057,.22,.061).rotation.z=Math.PI;for(let p=0;p<7;p++){let x=-1.27+p*.4;$t(r,Mi,wl,g*(.46+.24*Math.cos(x)),.26,x,.23,.4,.33).rotation.z=-g*.45}}for(let g=0;g<9;g++){let p=-1.45+g*.34;$t(r,uo,ho,0,.74+.13*Math.cos(p*1.4),p,.18,.57+.18*Math.cos(p),.25).rotation.x=-.5}let o=[];for(let g of[-1,1])for(let p of[-1,1]){let x=Js(r,g*.63,-.04,p*.95),_=Js(x,0,-.72,.18);$t(x,Mi,Sl,0,-.31,.08,.33,.54,.4),$t(_,Mi,wl,0,-.31,-.09,.19,.47,.21),$t(_,Mi,Sl,0,-.71,.03,.24,.16,.38);for(let b of[-1,0,1])$t(_,uo,ho,b*.14,-.72,.35,.063,.3,.072).rotation.x=1.4;o.push({hip:x,knee:_,phase:g*p<0?Math.PI:0})}let c=[],l=Js(r,0,-.02,-1.16);for(let g=0;g<8;g++){l=Js(l,0,0,-.29);let p=.34-g*.035;$t(l,Mi,wl,0,0,-.12,p,p,.35),c.push(l)}let h=e.getLength(),u=n.leftHand?5.8:-5.8,d=n.start*h+36,f=0,m=1;function y(g,p){Math.abs(d-p)>240&&(d=mt.clamp(p+m*83,12,h-12)),d>h-11&&(m=-1),d<11&&(m=1),d+=m*g*9.2,f+=g*8.7,s.position.copy(t.at(d/h,u+Math.sin(d*.029)*.75));let x=e.getTangentAt(d/h);s.rotation.y=Math.atan2(x.x,x.z)+(m<0?Math.PI:0),r.position.y=1.63+.13*Math.cos(f*2),r.rotation.x=.064*Math.sin(f*2),a.rotation.x=-r.rotation.x*.72;for(let{hip:_,knee:b,phase:S}of o)_.rotation.x=.76*Math.sin(f+S),b.rotation.x=-.79*Math.max(0,Math.cos(f+S));c.forEach((_,b)=>{_.rotation.y=.11*Math.sin(f*.54-b*.43),_.rotation.x=.035*Math.cos(f-b*.38)})}return{rig:s,update:y}}function bm(i,e){let t=oi(9729106),n=oi(5463907,.41,.62),s=oi({india:11429433,japan:8139834,newyork:3369825,germany:4677763}[e]),r=(o,c,l,h,u,d,f)=>$t(i,mm,o,c,l,h,u,d,f);r(n,0,.09,0,4.4,.18,7.1);for(let o of[-1.82,1.82])for(let c of[-2.95,2.95])r(n,o,1.52,c,.105,2.9,.105);let a=r(s,0,3.03,0,4.56,.16,7.36);a.rotation.z=.055;for(let o=0;o<17;o++)r(t,1.86,1.54,-2.84+o*.35,.13,2.45,.115);for(let o=0;o<4;o++)r(t,.67+o*.14,.72,.36,.12,.095,3.58);for(let o of[-1.1,1.83])r(n,.91,.39,o,.42,.64,.14);r(s,.86,1.04,-2.26,.95,1.78,.72),r(n,.36,1.22,-2.26,.05,.72,.56);for(let o=0;o<3;o++)r(ho,.32,1.43-o*.18,-2.27,.03,.049,.41);for(let o=0;o<3;o++)r(Tl,-.34,2.86,-2+o*2,.34,.046,.65)}function xm(i,e){let t=oi(11840406),n=oi(4541003,.52,.52),s=oi(8805953),r=oi(10961708),a=(o,c,l,h,u,d,f)=>$t(i,mm,o,c,l,h,u,d,f);if(e==="newyork"){for(let o of[-1.6,1.6])for(let c of[-1.6,1.6])a(n,o,2.7,c,.19,5.4,.19),a(n,o,2.74,0,.1,4.2,.1).rotation.x=.86;$t(i,new It(2.36,2.24,3.8,32),s,0,7.22,0,1,1,1);for(let o=0;o<5;o++)$t(i,new It(2.38,2.38,.08,32),n,0,5.56+o*.82,0,1,1,1);$t(i,new Ui(2.65,1.55,32),n,0,9.89,0,1,1,1)}else if(e==="japan"){for(let o of[-2.8,2.8])$t(i,new It(.29,.37,5.9,20),r,0,2.95,o,1,1,1),a(t,0,.24,o,.94,.48,.94);a(r,0,4.37,0,.38,.26,7.3),a(r,0,5.63,0,.54,.47,8.5);for(let o=-3;o<=3;o++)a(n,0,5.92+.018*o*o,o*1.23,.71,.19,1.29).rotation.x=-o*.025}else if(e==="india"){for(let o=0;o<3;o++)a(t,0,.14+o*.27,0,7-o*.6,.28,7-o*.6);for(let o of[-2.35,2.35])for(let c of[-2.35,2.35])$t(i,new It(.2,.27,3,14),t,o,2.27,c,1,1,1),a(r,o,3.65,c,.78,.35,.78);a(r,0,3.94,0,6.53,.39,6.53),$t(i,Mi,t,0,4.14,0,2.65,1.76,2.65),$t(i,uo,r,0,6.1,0,.29,.79,.29)}else{a(t,0,2.82,0,4.5,5.64,4.5);for(let o of[-1,1])for(let c of[-2,0,2])a(s,o*2.27,2.84,c,.1,5.63,.19),c<2&&(a(s,o*2.3,3.68,c+1,.1,2.94,.16).rotation.x=-.72);for(let o of[1.1,2.75,5.4])a(s,0,o,0,4.66,.16,4.66);$t(i,new Ui(3.78,3.9,4),r,0,7.59,0,1,1,1).rotation.y=Math.PI/4}}function ym(i,e){let t=i.getLength(),n=!!e.urban,s=[],r=[],a=e.region==="newyork"?160:e.region==="japan"?360:1400,o=(m,y)=>{let g=i.getPointAt(Math.max(0,Math.min(1,m))),p=i.getTangentAt(Math.max(0,Math.min(1,m)));return g.add(new P(p.z,0,-p.x).multiplyScalar(y))};for(let m=120;m<t-100;m+=a){let y=m/t;if(s.push({t:y,point:o(y,0),distance:m}),n||r.push({points:[o(y,30),o(y,60)],halfWidth:4}),e.region==="germany")for(let g of[-1,1])r.push({points:Array.from({length:17},(p,x)=>{let _=x/16,b=_*_*(3-2*_);return o(y+(_-.5)*180/t,g*(8+22*b))}),halfWidth:3.6});else r.push({points:[o(y,n?-310:-43),o(y,n?310:43)],halfWidth:n?6:5})}if(n)for(let m of[-1,1])for(let y of[92,220]){let g=Array.from({length:181},(p,x)=>o(x/180,m*y));r.push({points:g,halfWidth:5.5})}else for(let m of[-1,1])r.push({points:Array.from({length:361},(y,g)=>o(g/360,m*30)),halfWidth:4});let c=r.map(m=>({distance:$r(m.points),halfWidth:m.halfWidth})),l=$r(i.getSpacedPoints(2400)),h={minX:1/0,maxX:-1/0,minZ:1/0,maxZ:-1/0},u=m=>{h.minX=Math.min(h.minX,m.x),h.maxX=Math.max(h.maxX,m.x),h.minZ=Math.min(h.minZ,m.z),h.maxZ=Math.max(h.maxZ,m.z)};i.getSpacedPoints(180).forEach(u),r.forEach(m=>m.points.forEach(u));let d=[i.getPointAt(0),i.getPointAt(1)],f=(m,y)=>d.some(g=>Math.hypot(g.x-m,g.z-y)<27);return{roads:r,junctions:s,at:o,bounds:h,atTerminus:f,onRoad(m,y){return f(m,y)||l(m,y)<10.5||c.some(g=>g.distance(m,y)<g.halfWidth)},atJunction(m,y){return s.some(g=>Math.hypot(m-g.point.x,y-g.point.z)<48)},mainDistance:l}}function Zs(i){let e=[],t=[],n=[];for(let[a,o,c,l,h]of i){let u=Math.min(.11,(c-o)*.28);[[-l+u,o],[-l,o+u],[-l,c-u],[-h,c],[h,c],[l,c-u],[l,o+u],[l-u,o]].forEach(([f,m],y)=>{e.push(f,m,a),t.push(y/7,a/3)})}for(let a=0;a<i.length-1;a++)for(let o=0;o<8;o++){let c=a*8+o,l=a*8+(o+1)%8;n.push(c,c+8,l,l,c+8,l+8)}let s=(i.length-1)*8;for(let a=1;a<7;a++)n.push(0,a,a+1,s,s+a+1,s+a);let r=new dt;return r.setAttribute("position",new Je(e,3)),r.setAttribute("uv",new Je(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function ed(i){let t=new Uint8Array(16384);for(let s=0;s<64;s++)for(let r=0;r<64;r++){let a=i(r,s);t.set([a,a,a,255],(s*64+r)*4)}let n=new ui(t,64,64);return n.wrapS=n.wrapT=hn,n.magFilter=Kt,n.minFilter=In,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}function _m(){let i=(T,R,E=0,M={})=>new tt({color:T,roughness:R,metalness:E,...M}),e=ed((T,R)=>210+((T*37^R*67^T*R*13)&31)),t=ed((T,R)=>(R+Math.floor(Math.abs(T-32)*.55))%16<4||T%16<3?62:182),n=ed(T=>T%8<2?100:224),s=i(2303274,.92,0,{bumpMap:t,bumpScale:.027}),r=i(2106923,.76,0,{bumpMap:e,bumpScale:.008}),a=i(11384767,.27,.76),o=i(1778215,.51,.35,{map:n,bumpMap:n,bumpScale:.021}),c=i(12107200,.52,.47,{map:n,bumpMap:n,bumpScale:.038}),l=new Et({color:2440009,metalness:.28,roughness:.14,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.6}),h=i(14216703,.21,.15,{emissive:14215935,emissiveIntensity:.46}),u=i(14255144,.28,.1,{emissive:15307296,emissiveIntensity:.4}),d=i(14802894,.55,.18),f=i(13483426,.44,.24),m=i(3685698,.31,.35),y=new Map,g=new At,p=new Map,x=new Map,_={car:Zs([[-2.23,.39,.81,.81,.67],[-1.89,.33,.98,.94,.77],[.73,.33,1.02,.94,.79],[1.83,.35,.89,.9,.75],[2.23,.42,.73,.77,.65]]),canopy:Zs([[-1.6,.85,.99,.78,.68],[-.89,.91,1.45,.76,.59],[.33,.94,1.49,.76,.61],[1.06,.92,1.01,.79,.68]]),roof:Zs([[-.99,1.401,1.45,.62,.57],[-.81,1.42,1.49,.65,.6],[.27,1.45,1.53,.66,.6],[.46,1.425,1.49,.63,.56]]),bus:Zs([[-4.75,.5,2.04,1.04,.97],[-4.5,.46,2.13,1.19,1.07],[4.43,.46,2.13,1.19,1.07],[4.75,.51,2.04,1.07,.99]]),busRoof:Zs([[-4.73,2.97,3.1,1.04,.92],[-4.44,2.96,3.23,1.18,1.02],[4.33,2.96,3.23,1.18,1.02],[4.72,2.97,3.1,1.05,.91]]),busGlass:Zs([[-4.72,2.02,2.99,1.02,.96],[-4.5,2.02,3.02,1.14,1.07],[4.44,2.02,3.02,1.14,1.07],[4.72,2.02,2.98,1.05,.97]]),truck:Zs([[1.92,.59,2.39,1.03,.98],[2.12,.54,2.55,1.16,1.03],[4.13,.54,2.55,1.16,1],[4.49,.63,2.23,1.02,.89]])};function b(T,R,E,M,v,w){let C=new Ze(R,E);return C.position.set(M,v,w),C.castShadow=!0,C.receiveShadow=!0,C.userData.trafficPart=!0,T.add(C),C}function S(T,R,E,M,v,w,C,U){let N=b(T,g,R,E,M,v);return N.scale.set(w,C,U),N}return function(R,E,M){y.has(E)||y.set(E,new Et({color:E,metalness:.39,roughness:.31,clearcoat:.92,clearcoatRoughness:.17,envMapIntensity:1.45,roughnessMap:e}));let v=y.get(E),w=new $e;w.name="traffic-"+R;let C=R==="car",U=R==="bus",N=C?.97:1.2,F=C?2.27:U?4.77:4.55,D=C?1.53:U?3.23:3.54,G=C?.34:.48,V=C?[-1.39,1.34]:U?[-2.84,2.94]:[-3.04,-1.83,3.3];if(S(w,r,0,.51,0,N*1.8,.22,F*1.9),b(w,_[R],v,0,0,0),C)b(w,_.canopy,l,0,0,0),b(w,_.roof,v,0,0,0),M&&S(w,h,0,1.62,-.19,.49,.16,.26);else if(U)b(w,_.busGlass,l,0,0,0),b(w,_.busRoof,v,0,0,0),S(w,r,0,2.87,4.734,1.33,.18,.04),S(w,u,0,2.86,4.76,1.09,.047,.022),S(w,r,0,3.25,-.72,1.25,.16,2.05),S(w,a,0,3.34,-1.3,.89,.03,.53),S(w,f,0,1.57,-4.757,1.76,.13,.023);else{S(w,c,0,2.08,-1.23,2.32,2.82,6.5),S(w,l,0,2.044,4.487,1.81,.5,.046).rotation.x=-.24,S(w,v,0,2.338,4.429,1.92,.08,.065).rotation.x=-.24,S(w,l,0,2.016,2.21,2.33,.48,.9),S(w,a,0,3.51,-1.23,2.34,.06,6.52),S(w,a,0,.68,-1.23,2.34,.08,6.52);for(let Ce of[-.83,.83])S(w,a,Ce,2.04,-4.495,.037,2.68,.045)}for(let Ce of[-1,1]){let Ve=Ce*N;if(S(w,r,Ve*.98,C?.49:U?1.04:.53,C||U?0:2.9,.061,.12,C?3.05:U?8.95:2.1),S(w,r,Ve*1.1,C?1.04:2.17,C?.74:U?4.19:3.87,C?.26:.25,C?.13:.43,.19),U){for(let Ne of[-3.37,-2.04,-.71,.62,1.95,3.28])S(w,r,Ve*.956,2.5,Ne,.035,.88,.075);S(w,f,Ve,1.57,0,.025,.16,8.91),S(w,r,Ve,1.25,3.39,.046,1.77,.028),S(w,r,Ve,1.25,4.31,.046,1.77,.028)}if(!C&&!U&&(S(w,a,Ve*.984,1.47,3.32,.043,.045,.19),S(w,r,Ve*1.02,.66,2.92,.21,.11,.62)),C){S(w,r,Ve*.785,1.2,-.39,.032,.46,.105).rotation.x=.1;for(let Ne of[-.59,.24])S(w,a,Ve*.995,.84,Ne,.04,.036,.17)}if(!C)for(let Ne of[-3.83,-.8,1.42])S(w,u,Ve,.74,Ne,.035,.061,.12)}let le=C?.58:U?.9:1.24,oe=N*(C?1.03:1.15);S(w,o,0,le,F-.025,oe,C?.21:U?.33:.71,.15);for(let Ce of C?[.61]:U?[.86,.96]:[1.01,1.14,1.27,1.4,1.53])S(w,a,0,Ce,F+.057,oe*.95,.018,.029);if(!C)for(let Ce of[-1,1]){let Ve=S(w,r,Ce*.42,U?2.31:1.92,U?4.758:4.537,.47,.027,.029);Ve.rotation.z=Ce*.41}S(w,r,0,C?.41:.57,-F+.03,N*1.74,.15,.17),S(w,d,0,C?.62:.82,-F-.044,C?.43:.51,.13,.026),S(w,d,0,C?.53:.77,F+.05,.43,.12,.03);let xe=i(10235429,.26,.12,{emissive:16131602,emissiveIntensity:.14});xe.userData.trafficLamp="brake";for(let Ce of[-1,1]){let Ve=Ce*N*.7,Ne=C?.74:.98;S(w,m,Ve,Ne,F-.019,C?.41:.48,C?.16:.244,.149).rotation.y=Ce*.14,S(w,h,Ve,Ne,F+.034,C?.29:.32,C?.077:.115,.071).rotation.y=Ce*.14,S(w,u,Ve+Ce*.177,Ne-.014,F+.02,.059,.064,.056).rotation.y=Ce*.14,S(w,xe,Ce*N*.75,C?.72:1.12,-F-.013,C?.35:.22,C?.12:.34,.1)}p.has(G)||(p.set(G,new It(G,G,C?.235:.32,24)),x.set(G,new It(G*.65,G*.65,C?.244:.33,20)));let Ue=[];for(let Ce of[-1,1])for(let Ve of V){let Ne=new $e;Ne.position.set(Ce*(N-.073),G,Ve),Ne.rotation.z=Math.PI/2,w.add(Ne),b(Ne,p.get(G),s,0,0,0),b(Ne,x.get(G),a,0,0,0);for(let ne=0;ne<5;ne++){let ce=ne*Math.PI*2/5;S(Ne,r,Math.sin(ce)*G*.38,-Ce*(C?.125:.168),Math.cos(ce)*G*.38,.049,.014,.073).rotation.y=ce}Ue.push(Ne)}return{group:w,wheels:Ue,brakeMaterial:xe,color:E,halfWidth:N,halfLength:F,height:D,radius:G,axles:V}}}var vm=240,td=72,kv=4;function Mm(i){let e=new La(1),t=new It(1,1,1,18),n=new tt({metalness:.36,roughness:.46,vertexColors:!1}),s=new tt({color:2434344,roughness:.87}),r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");for(let b=0;b<17;b++){let S=b*2.39996,T=b===0?0:Math.sqrt(b/16)*37,R=64+Math.cos(S)*T,E=64+Math.sin(S)*T,M=b===0?48:17+b%5*3,v=a.createRadialGradient(R,E,0,R,E,M);v.addColorStop(0,"rgba(255,255,255,.42)"),v.addColorStop(.55,"rgba(255,255,255,.16)"),v.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=v,a.fillRect(R-M,E-M,M*2,M*2)}let o=new Jt(r),c=new di({vertexColors:!0,blending:Fs,transparent:!0,depthWrite:!1,toneMapped:!1}),l=new Ds(16751939,0,15,2);i.add(l);let h=[],u=new Lt,d=new Ye;function f(b,S,T,R){let E=new tn(b,S,T);return E.instanceMatrix.setUsage(Hi),E.frustumCulled=!1,R.add(E),E}function m(){let b=new $e;b.name="traffic-impact",i.add(b);let S=f(e,n,vm,b),T=f(t,s,6,b),R=new dt;R.setAttribute("position",new Mt(new Float32Array(td*6),3).setUsage(Hi)),R.setAttribute("color",new Mt(new Float32Array(td*6),3).setUsage(Hi));let E=new Di(R,c);E.frustumCulled=!1,b.add(E);let M=Array.from({length:15},()=>{let v=new Ta(new Cr({map:o,transparent:!0,depthWrite:!1}));return b.add(v),v});return{group:b,shards:S,wheels:T,streaks:E,smoke:M,age:0}}function y(b,S,T,R,E,M){return{position:b,velocity:S,scale:T,radius:R,life:E,bounce:M,rotation:new bn(Math.random()*6,Math.random()*6,Math.random()*6),spin:new P().randomDirection().multiplyScalar(2+Math.random()*15)}}function g(b,S){let T=h.find(G=>!G.group.visible)??(h.length<kv?m():h.reduce((G,V)=>V.age>G.age?V:G));h.includes(T)||h.push(T),T.age=0,T.group.visible=!0,T.group.position.copy(b.group.position);let R=b.group.rotation.y,E=Math.sin(R),M=Math.cos(R),v=(G,V,le)=>new P(G*M+le*E,V,le*M-G*E),w=v(0,0,b.velocity),C=new P(Math.sin(S.heading),0,Math.cos(S.heading)).multiplyScalar(Math.sign(S.speed)),U=mt.clamp(Math.abs(S.speed)*.2+b.velocity*.15,5,20),N=C.multiplyScalar(U*.56).addScaledVector(w,.48),F=new P(S.x-b.group.position.x,0,S.z-b.group.position.z),D=v(mt.clamp(F.dot(v(1,0,0)),-b.halfWidth,b.halfWidth),.66,mt.clamp(F.dot(v(0,0,1)),-b.halfLength,b.halfLength));T.contact=D,T.fragments=Array.from({length:vm},(G,V)=>{let le=V<22,oe=V>=22&&V<89,xe=V>=89&&V<180,Ue=(Math.random()*2-1)*b.halfWidth,Ce=(Math.random()*2-1)*b.halfLength,Ve=oe?b.height*(.68+Math.random()*.29):.45+Math.random()*(b.height-.45),Ne=v(V%3===0?Math.sign(Ue)*b.halfWidth:Ue,Ve,Ce),ne=Ne.clone().sub(D);ne.y=Math.abs(ne.y)+.5;let ce=ne.normalize().multiplyScalar(U*(.2+Math.random()*.73)).add(N),Pe=le?.19+Math.random()*.36:.033+Math.random()*.13;return d.setHex(oe?7574690:xe?9015440:V%4===0?3158328:b.color),T.shards.setColorAt(V,d.multiplyScalar(.62+Math.random()*.42)),y(Ne,ce,new P(Pe*(1+Math.random()),Pe*(xe?.58:.23),Pe),Pe*.56,2.5+Math.random()*2.5,oe?.26:.38)}),T.shards.instanceColor.needsUpdate=!0,T.tyres=[];for(let G of[-1,1])for(let V of b.axles){let le=v(G*b.halfWidth,b.radius,V),oe=v(G*(1.6+Math.random()*3),3+Math.random()*3,V*.55).add(N);T.tyres.push(y(le,oe,new P(b.radius,b.radius*.72,b.radius),b.radius,5.3,.55))}T.wheels.count=T.tyres.length,T.sparks=Array.from({length:td},()=>{let G=new P().randomDirection().multiplyScalar(U*(.6+Math.random()*1.35));return G.y=Math.abs(G.y)*.68+1,{position:D.clone(),velocity:G.addScaledVector(N,.4),life:.19+Math.random()*.49}}),T.plumes=T.smoke.map((G,V)=>(G.material.color.setHex(V<4?8875863:4934215),G.material.rotation=Math.random()*6,G.visible=!1,{origin:D.clone().lerp(v(0,b.height*.7,0),Math.random()),drift:N.clone().multiplyScalar(.14),delay:V*.052,life:2.1+Math.random()*1.9,scale:1+Math.random()*1.1}))}function p(b,S,T,R){let E=R>0?Math.exp(-R*.24):1;S.forEach((M,v)=>{let{position:w,velocity:C,spin:U,rotation:N,scale:F,radius:D}=M;if(T>=M.life)u.scale.setScalar(0);else{if(C.y-=9.81*R,C.x*=E,C.z*=E,w.addScaledVector(C,R),w.y<D+.05){w.y=D+.05,C.y=C.y<-.8?-C.y*M.bounce:0;let G=Math.exp(-R*7);C.x*=G,C.z*=G,U.multiplyScalar(G)}N.set(N.x+U.x*R,N.y+U.y*R,N.z+U.z*R),u.scale.copy(F).multiplyScalar(Math.min(1,(M.life-T)*2))}u.position.copy(w),u.rotation.copy(N),u.updateMatrix(),b.setMatrixAt(v,u.matrix)}),b.instanceMatrix.needsUpdate=!0}function x(b){l.intensity=0;for(let S of h){if(!S.group.visible)continue;S.age+=b;let{age:T}=S;if(T>=5.4){S.group.visible=!1;continue}let R=Math.max(0,1-T/.24)*105;R>l.intensity&&(l.intensity=R,l.position.copy(S.group.position).add(S.contact)),p(S.shards,S.fragments,T,b),p(S.wheels,S.tyres,T,b);let{position:E,color:M}=S.streaks.geometry.attributes;S.streaks.visible=T<.68,S.streaks.visible&&S.sparks.forEach((v,w)=>{let C=v.position,U=v.velocity;U.y-=16*b,C.addScaledVector(U,b),C.y<.075&&(C.y=.075,U.y=Math.abs(U.y)*.42,U.x*=.79,U.z*=.79);let N=Math.max(0,1-T/v.life);E.setXYZ(w*2,C.x,C.y,C.z),E.setXYZ(w*2+1,C.x-U.x*.025*N,Math.max(.075,C.y-U.y*.025*N),C.z-U.z*.025*N),M.setXYZ(w*2,N,N*.64,N*.24),M.setXYZ(w*2+1,N*.44,N*.12,0)}),E.needsUpdate=M.needsUpdate=!0,S.smoke.forEach((v,w)=>{let C=S.plumes[w],U=T-C.delay;if(v.visible=U>=0&&U<C.life,!v.visible)return;let N=U/C.life;v.position.copy(C.origin).addScaledVector(C.drift,U),v.position.x+=Math.sin(w*2.4+U)*U*.41,v.position.y+=U*(.92+w%3*.24),v.position.z+=Math.cos(w*2.4+U)*U*.41,v.scale.setScalar(C.scale*(.55+2.5*N)),v.material.opacity=Math.min(1,U*12)*(1-N)**1.55*(w<4?.68:.8)})}}function _(){l.intensity=0;for(let b of h)b.group.visible=!1}return{explode:g,update:x,reset:_}}var zv=new At(1,1,1),Gv=new It(1,1,1,10),nd=new Map,Tt=(i,e=.8,t=0)=>{let n=[i,e,t].join();return nd.has(n)||nd.set(n,new tt({color:i,roughness:e,metalness:t})),nd.get(n)};function Qe(i,e,t,n){let s=new Ze(zv.clone(),n);return s.scale.set(...e),s.position.set(...t),s.castShadow=!0,s.receiveShadow=!0,i.add(s),s}function cs(i,e,t,n,s=8){let r=new Ze(Gv.clone(),Tt(4344656,.55,.5));return r.scale.set(.075,s,.075),r.position.set(e,t+s/2,n),i.add(r),r}function Hv(i,e="#174c36",t="#f2efe4",n=512){let s=document.createElement("canvas");s.width=n,s.height=256;let r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,n,256),r.strokeStyle=t,r.lineWidth=5,r.strokeRect(10,10,n-20,236),r.fillStyle=t,r.textAlign="center",r.font="600 45px system-ui";let a=i.split(`
`);a.forEach((c,l)=>r.fillText(c,n/2,a.length===1?145:92+l*82,n-45));let o=new Jt(s);return o.colorSpace=bt,o}var id=new Map;function $s(i,e,t,n=5,s){let r=e+":"+s;id.has(r)||id.set(r,new tt({map:Hv(e,s),roughness:.8,side:Ht}));let a=id.get(r);return Qe(i,[n,n*.5,.08],t,a)}function Sm(i,e,t,n,s=.036){let r=[],a=[],o=[],c=0;e.forEach((u,d)=>{let f=e[Math.min(e.length-1,d+1)].clone().sub(e[Math.max(0,d-1)]).normalize();for(let m of[-1,1])r.push(u.x+f.z*m*t/2,s,u.z-f.x*m*t/2);if(d&&(c+=u.distanceTo(e[d-1])),a.push(0,c,t,c),d<e.length-1){let m=d*2;o.push(m,m+2,m+1,m+1,m+2,m+3)}});let l=new dt;l.setAttribute("position",new Je(r,3)),l.setAttribute("uv",new Je(a,2)),l.setIndex(o),l.computeVertexNormals();let h=new Ze(l,n);h.receiveShadow=!0,i.add(h)}function Vv(i,e,t){let n={newyork:[0,.5],japan:[.5,.5],india:[0,0],germany:[.5,0]}[e],s=new tt({map:i,color:[16777215,14539216,13357262,15656925][t%4],roughness:.88});return s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
    vec2 facadeUv=fract(vMapUv)*0.495+vec2(${n[0]+.0025},${n[1]+.0025});
    diffuseColor*=texture2D(map,facadeUv);
  #endif`)},s.customProgramCacheKey=()=>e+"-facade",s}function wm(i,e,t,n,s,r){let a=ym(e,t),o=t.region,c=!!t.urban,l=[],h=[],u=[],d=[],f=[],m=[],y=[],g=Zr(c?10526101:8485481,c?"concrete":"gravel"),p=Tt(12762026),x=Tt(14867920),_=[5464164,4147014,5921103].map(O=>new tt({color:O,roughness:.26,metalness:.18,envMapIntensity:.65})),b=_[0],S=Tt(7368549),T=Tt(12235943),R=Tt(3882039,.52,.25),E=[12101252,12299672,11181191,12433835].map(O=>Zr(O,"plaster")),M=Zr(o==="germany"?8735290:6708302,"gravel");for(let O of a.roads)Sm(i,O.points,O.halfWidth*2,n),Sm(i,O.points,O.halfWidth*2+(c?3:1.6),g,.016);for(let O of[0,1]){let B=new Ze(new Es(27,48),n);B.rotation.x=-Math.PI/2,B.position.copy(a.at(O,0)),B.position.y=.04,B.receiveShadow=!0,i.add(B);let W=U(O,O===0?18:-18);$s(W,`ROUTE END
TURN AROUND`,[0,2,0],3.5,"#535b55").rotation.y=O===0?0:Math.PI}let v=[];if(c){let O=r.load("/assets/drive/regional-facades.jpg");O.colorSpace=bt,O.anisotropy=8;for(let B=0;B<4;B++)v.push(Vv(O,o,B))}let w=e.getLength(),C=[];function U(O,B){let W=new $e,X=a.at(O,B),z=e.getTangentAt(O);return W.position.copy(X),W.rotation.y=Math.atan2(z.x,z.z),i.add(W),W}function N(O,B,W,X,z,re,ie,I=b){Qe(O,[.14,ie+.16,re+.16],[B,W,X],R),Qe(O,[.035,ie,re],[B+z*.08,W,X],I).castShadow=!1,Qe(O,[.075,ie,.045],[B+z*.105,W,X],R).castShadow=!1,ie>2&&(Qe(O,[.075,.05,re],[B+z*.105,W+ie*.28,X],R).castShadow=!1),Qe(O,[.33,.105,re+.22],[B,W-ie/2-.055,X],T)}function F(O,B,W,X,z){let re=new Dr;re.moveTo(-B/2,0),re.lineTo(B/2,0),re.lineTo(0,z),re.closePath();let ie=new Ha(re,{depth:W,bevelEnabled:!1}),I=new Ze(ie,S);I.position.set(0,X,-W/2),I.castShadow=!0,I.receiveShadow=!0,O.add(I);let A=B/2+.44,q=z/(B/2);for(let J of[-1,1]){let fe=Qe(O,[Math.hypot(A,A*q),.17,W+.85],[J*A/2,X+z-A*q/2,0],M);fe.rotation.z=-J*Math.atan(q),Qe(O,[.18,.17,W+.87],[J*A,X-.44*q,0],Tt(4539715,.46,.45))}Qe(O,[.23,.21,W+.9],[0,X+z+.06,0],M)}function D(O,B,W,X,z,re){let ie=U(O,B),I=-Math.sign(B),A=I*W/2,q=re%4,J=c?3.5:.28,Q=Qe(ie,[W,z-J,X],[0,(z+J)/2,0],c?v[q]:E[q]).geometry.attributes.uv;for(let be=0;be<Q.count;be++){let ae=be<8?X:W,_e=c?Math.max(1,Math.round(ae/12)):ae,Re=c?(z-J)/13.6:z-J;Q.setXY(be,Q.getX(be)*_e,Q.getY(be)*Re)}if(Q.needsUpdate=!0,Qe(ie,[W+.035,J,X+.035],[0,J/2,0],c?Tt(5393476):S),We(ie,W,z,X),c){let be=Tt(o==="newyork"?9142643:9868171);Qe(ie,[W+.38,.33,X+.38],[0,z+.02,0],be);let ae=Tt(6709850);for(let we of[-W/2,W/2])Qe(ie,[.24,.75,X],[we,z+.52,0],ae);for(let we of[-X/2,X/2])Qe(ie,[W,.75,.24],[0,z+.52,we],ae);re%3!==1&&(Qe(ie,[W*.36,1.8,X*.33],[W*.13,z+.9,-X*.15],be),Qe(ie,[W*.38,.19,X*.35],[W*.13,z+1.85,-X*.15],ae)),Qe(ie,[W+.18,.22,X+.42],[0,J+.05,0],be);let _e=Math.max(3,Math.round(X/4.5)),Re=X/_e;for(let we=0;we<_e;we++)N(ie,A,1.64,(we+.5)*Re-X/2,I,Re*.72,2.18,_[(we+re)%3]);let me=Math.abs(B)-W/2-14.3;if(me>0&&me<18){let we=Qe(ie,[me,.025,X+.5],[A+I*me/2,.031,0],g),je=we.geometry.attributes.uv;for(let ke=8;ke<12;ke++)je.setXY(ke,je.getX(ke)*me,je.getY(ke)*(X+.5));je.needsUpdate=!0,we.castShadow=!1}if(o==="newyork"&&re%3===0){let we=Tt(3159610,.54,.64);for(let je=5.4;je<Math.min(z,25);je+=3.4){Qe(ie,[W*.38,.15,.95],[0,je,-X/2-.46],we),Qe(ie,[W*.38,.075,.07],[0,je+.86,-X/2-.92],we);for(let ke of[-W*.18,0,W*.18])Qe(ie,[.05,.86,.05],[ke,je+.43,-X/2-.92],we)}}}else{if(o==="germany"||re%3===1)F(ie,W,X,z,Math.min(4.5,W*.2));else{Qe(ie,[W+.48,.24,X+.48],[0,z,0],M);for(let be of[-W/2,W/2])Qe(ie,[.22,.58,X],[be,z+.38,0],E[q]);for(let be of[-X/2,X/2])Qe(ie,[W,.58,.22],[0,z+.38,be],E[q]);re%2===0&&Qe(ie,[1.1,.85,1.1],[W*.24,z+.5,X*.2],Tt(4278863,.5,.26))}for(let be=1.68;be<z-.8;be+=2.85){for(let ae of[-X*.31,X*.31])N(ie,A,be,ae,I,1.55,1.28);be>2&&N(ie,A,be,0,I,1.55,1.28)}for(let be of[-X/2,X/2]){let ae=Math.sign(be);for(let _e of[-W*.27,W*.27])Qe(ie,[1.52,1.25,.14],[_e,1.76,be],R),Qe(ie,[1.35,1.08,.038],[_e,1.76,be+ae*.081],_[1]).castShadow=!1,Qe(ie,[1.62,.1,.31],[_e,1.14,be],T)}Qe(ie,[.13,2.15,1.42],[A+I*.06,1.18,0],R),Qe(ie,[.11,1.95,1.19],[A+I*.131,1.12,0],Tt(6377021,.85)),Qe(ie,[.49,.16,1.72],[A+I*.12,.08,0],T),re%3===0&&(Qe(ie,[1.45,.13,3.25],[A+I*.62,2.56,0],M).rotation.z=-I*.1)}if(re%4===0&&o!=="germany"){let be=o==="newyork"?["DELI \xB7 COFFEE","WESTSIDE MARKET","PHARMACY"]:o==="japan"?["\u55AB\u8336 \xB7 COFFEE","\u30E9\u30FC\u30E1\u30F3","\u30B3\u30F3\u30D3\u30CB"]:["\u0922\u093E\u092C\u093E \xB7 DHABA","TYRE SERVICE","\u091A\u093E\u092F \xB7 TEA"],ae=$s(ie,be[re%be.length],[A+I*.2,c?3.05:3.15,0],Math.min(X-1,6),o==="japan"?"#a34135":"#3a574e");if(ae.rotation.y=I*Math.PI/2,ae.scale.y=.6,c){let _e=Qe(ie,[1.75,.16,Math.min(X-1,6.6)],[A+I*.81,2.68,0],Tt(o==="japan"?7092524:4609613));_e.rotation.z=-I*.11}}}let G=c?o==="newyork"?40:70:180;for(let O=50,B=0;O<w-60;O+=G,B++){let W=O/w;if(!a.junctions.some(X=>Math.abs(X.distance-O)<(c?25:65))){for(let X of[-1,1])if(c){let z=o==="newyork"?18+s()*65:7+s()*15;D(W,X*(29+s()*8),20+s()*10,22+s()*9,z,B),B%2===0&&D(W,X*(145+s()*15),28,34,z*.8,B+1)}else o==="india"&&(B<12||B%9<5)?D(W,X*(48+s()*12),12+s()*12,14,4+s()*6,B):o==="germany"&&B%16===0&&D(W,X*58,36,24,9,B);if(o==="india"&&B%5===0){let X=U(W,49);cs(X,0,0,0,9),Qe(X,[2.4,.1,.14],[0,8.8,0],Tt(4933952));let z=new Ze(new It(.012,.012,Math.min(G*5,700),4),Tt(2698027));z.rotation.x=Math.PI/2,z.position.set(0,8.5,Math.min(G*5,700)/2),X.add(z)}}}if(!c)for(let O=350,B=0;O<w;O+=550,B++){for(let W of[-1,1]){let X=U(O/w,W*165);Qe(X,[180,.035,340],[0,.003,0],Tt([6714189,9209947,8095056,9602410][B%4]))}if(o==="germany"&&B%5===0){let W=U(O/w,220);cs(W,0,0,0,42);let X=new $e;X.position.set(0,42,0),W.add(X);for(let z=0;z<3;z++){let re=new $e;re.rotation.z=z*Math.PI*2/3,X.add(re),Qe(re,[.7,19,.22],[0,9,0],Tt(13225930))}u.push(X),C.push(X)}}for(let[O,B]of a.junctions.entries()){let W=U(B.t,0);if(c){for(let X of[-1,1]){for(let ie=-9;ie<10;ie+=1.5)Qe(W,[.75,.01,3],[ie,.055,X*10],x).castShadow=!1;let z=new $e;z.position.set(X*12,0,X*13),W.add(z),z.rotation.y=X<0?Math.PI:0,cs(z,0,0,0,4.6),Qe(z,[.38,1.05,.3],[0,4.2,0],Tt(2369836));let re=[];for(let ie=0;ie<3;ie++){let I=new Ze(new Wt(.115,8,6),new Ut({color:[15030338,15184725,6667139][ie],toneMapped:!1}));I.position.set(0,4.52-ie*.31,-.16),z.add(I),re.push(I)}d.push({lamps:re,index:O})}if(O%2===0){let X=B.t+.002,z=U(X,17);h.push(a.at(X,8.85)),Qe(z,[1.5,2.5,4],[0,1.25,0],b),Qe(z,[2,.16,4.5],[0,2.6,0],p),cs(z,-1,0,3,3),$s(z,o==="japan"?"\u30D0\u30B9 \xB7 BUS":"BUS STOP",[0,2.8,3],1.6,"#224e62")}}else{let X=U(B.t-.003,0);for(let I of[-1,1])cs(X,I*12,0,0,7);Qe(X,[24,.22,.22],[0,7,0],Tt(7371648,.5,.6));let re=$s(X,(o==="india"?["NH 44 \xB7 \u0926\u093F\u0932\u094D\u0932\u0940 / DELHI","NH 44 \xB7 \u0906\u0917\u0930\u093E / AGRA","SERVICES \xB7 500 m"]:["A7 \xB7 HAMBURG","A7 \xB7 HANNOVER","RASTST\xC4TTE \xB7 500 m"])[O%3]+`
\u2191 THROUGH     \u2197 EXIT`,[0,6.1,0],10,o==="germany"?"#20517e":"#1f6047");re.rotation.y=Math.PI;let ie=U(B.t,60);Qe(ie,[32,.04,42],[0,0,0],Tt(7830393)),Qe(ie,[20,.45,12],[0,4.5,0],Tt(o==="india"?8745038:3166314));for(let I of[-7,7])for(let A of[-4,4])cs(ie,I,0,A,4.4);for(let I of[-5,5])Qe(ie,[1.1,1.8,.8],[I,.9,0],Tt(14078655));m.push({type:"fuel",position:ie.position.clone(),radius:17}),h.push(a.at(B.t,49))}}if(c){for(let O=32;O<w-20;O+=29)if(!a.junctions.some(B=>Math.abs(B.distance-O)<14))for(let B of[-1,1]){let W=U(O/w,B*10.21);Qe(W,[.34,.012,.65],[0,.039,0],Tt(3290935,.51,.45)).castShadow=!1;for(let X=-2;X<=2;X++)Qe(W,[.26,.005,.038],[0,.047,X*.106],Tt(1119254)).castShadow=!1}}if(!c)for(let O=25;O<w;O+=50)for(let B of[-1,1]){let W=U(O/w,B*12.1);Qe(W,[.13,1,.13],[0,.5,0],Tt(15065814)),Qe(W,[.16,.2,.15],[0,.78,0],Tt(3160121))}let V=_m(),le=Mm(i),oe=[],xe=[12699332,4609380,9189937,8752014,14932408];function Ue(O,B){let W=!B&&(o==="india"&&O%9===0||c&&O%11===0),X=!B&&!W&&!c&&O%7===0,z=o==="newyork"&&O%3===0&&!W,re=V(W?"bus":X?"truck":"car",z?14199858:W?10250049:xe[O%xe.length],z);if(i.add(re.group),u.push(re.group),re.velocity=0,B){re.group.position.copy(B.position),re.group.rotation.y=B.heading,oe.push(re);return}let ie=O%3===0?-1:1,I=(t.leftHand?1:-1)*ie*(O%2?6.2:2.6),A=t.start*w+110+O*42;f.push(Object.assign(re,{direction:ie,lane:I,distance:A,respawn:0,speed:W?14:X?17:c?10+O%4*2:23+O%6}))}for(let O=0;O<30;O++)Ue(O);if(c){for(let[O,B]of a.junctions.entries())if(O%3===0){let W=U(B.t,62);Qe(W,[32,.025,34],[0,.018,0],n);for(let z=0;z<5;z++)Qe(W,[.09,.015,5],[z*5-10,.047,12],x).castShadow=!1,z!==2&&Ue(O+z,{position:a.at((B.distance+12)/w,52+z*5),heading:W.rotation.y});let X=a.at((B.distance-10)/w,62);m.push({type:"parking",position:X,radius:7}),$s(W,"P",[0,2,-15],1.8,"#234e76")}}if(o==="india"){let O=t.start+240/w,B=U(O,0);for(let W of[-12,12])cs(B,W,0,0,5.3);Qe(B,[26,.4,7],[0,5.4,0],Tt(8227965)),$s(B,"FASTag \xB7 \u091F\u094B\u0932 PLAZA",[0,6,0],10,"#295f45").rotation.y=Math.PI;for(let W of[-6.2,-2.6,2.6,6.2]){Qe(B,[.8,2.3,2],[W-2,1.15,0],Tt(9147529));let X=new $e;X.position.set(W-2,1.15,-2),B.add(X),Qe(X,[3.7,.09,.1],[1.85,0,0],Tt(14798765));for(let z=0;z<4;z++)Qe(X,[.3,.105,.11],[z*.85+.4,0,0],Tt(12208954));u.push(X),y.push({arm:X,position:a.at(O,W),angle:0})}}if(c){let O=a.junctions[3],B=U(O.t,-62);Qe(B,[28,.025,30],[0,.02,0],n),Qe(B,[16,.4,10],[0,4.3,0],Tt(4679772));for(let W of[-6,6])cs(B,W,0,0,4.1);for(let W of[-4,4])Qe(B,[.8,1.6,.7],[W,.8,0],Tt(13551542));$s(B,"FUEL",[0,5,0],3,"#35594b"),m.push({type:"fuel",position:B.position.clone(),radius:12})}let Ce=gm(i,e,a,t);u.push(Ce.rig);let Ve=0;for(let O=t.start*w+65;O<w-60;O+=c?510:950){if(a.junctions.some(W=>Math.abs(W.distance-O)<38))continue;let B=U(O/w,c?17:20);if(bm(B,o),Ve++%3===0){let W=U((O+20)/w,c?-17:-23);xm(W,o),We(W,5.5,5,5.5)}We(B,4.4,3.2,7.1)}let Ne=t.start*w,ne=e.getSpacedPoints(320);function ce(O){O.group.position.copy(a.at(O.distance/w,O.lane));let B=e.getTangentAt(O.distance/w);O.group.rotation.y=Math.atan2(B.x,B.z)+(O.direction<0?Math.PI:0)}function Pe(O,B,W){for(let z of C)z.rotation.z+=B*.23;for(let z of y){let re=Math.hypot(W.x-z.position.x,W.z-z.position.z)<70||f.some(ie=>ie.group.visible&&ie.group.position.distanceTo(z.position)<40);z.angle=mt.lerp(z.angle,re?1.5:0,1-Math.exp(-B*5)),z.arm.rotation.z=z.angle}let X=1/0;for(let z=0;z<ne.length;z++){let re=ne[z],ie=(re.x-W.x)**2+(re.z-W.z)**2;ie<X&&(X=ie,Ne=z/(ne.length-1)*w)}Ce.update(B,Ne);for(let z of f){if(!z.group.visible){if(z.respawn-=B,z.respawn>0)continue;let ae=440+s()*500,_e=Ne+(Ne+ae<w-30?ae:-ae);z.distance=mt.clamp(_e,30,w-30),ce(z),z.velocity=0,z.group.visible=!0}Math.abs(z.distance-Ne)>1350&&(z.distance=mt.clamp(Ne+z.direction*(300+s()*800),30,w-30));let re=z.speed,ie=1/0,I=e.getTangentAt(z.distance/w),A=W.x-z.group.position.x,q=W.z-z.group.position.z,J=(A*I.x+q*I.z)*z.direction;if(J>0&&Math.abs(A*I.z-q*I.x)<2.35){let ae=(W.speed??0)*Math.cos((W.heading??0)-z.group.rotation.y),_e=J-z.halfLength-2.35-1.4;ie=Math.min(ie,_e),re=Math.min(re,lo(_e,Math.max(0,ae)))}for(let ae of f)if(ae!==z&&ae.group.visible&&ae.direction===z.direction&&ae.lane===z.lane){let _e=(ae.distance-z.distance)*z.direction;if(_e<=0)continue;let Re=_e-z.halfLength-ae.halfLength-1.6;ie=Math.min(ie,Re),re=Math.min(re,lo(Re,ae.velocity))}if(c)for(let ae of a.junctions){let _e=(ae.distance-z.distance)*z.direction-10-z.halfLength;if(_e<-.1||_e>90)continue;let Re=(O+ae.t*20)%26;(Re>16||Re>13&&_e>z.velocity**2/9.6)&&(ie=Math.min(ie,_e),re=Math.min(re,lo(_e)))}let fe=(z.direction===1?w-z.distance:z.distance)-10;re=Math.min(re,lo(fe));let Q=z.velocity;z.velocity=mt.clamp(re,Math.max(0,Q-B*4.8),Q+B*2),B>0&&(z.velocity=Math.min(z.velocity,Math.max(0,ie)/B));let be=z.velocity;z.brakeMaterial.emissiveIntensity=be<Q-.02||re<.15?1.2:.14,z.distance=mt.clamp(z.distance+be*B*z.direction,1,w-1),ce(z);for(let ae of z.wheels)ae.rotateY(-be*B/z.radius)}le.update(B);for(let z of d){let re=(O+a.junctions[z.index].t*20)%26,ie=re>16?0:re>13?1:2;z.lamps.forEach((I,A)=>I.material.color.setHex(A===ie?[15030338,15184725,6667139][A]:2370347))}}function We(O,B,W,X){l.push({x:O.position.x,z:O.position.z,c:Math.cos(O.rotation.y),s:Math.sin(O.rotation.y),w:B/2,d:X/2,height:W})}let Oe=new Map;for(let O of l){let B=Math.hypot(O.w,O.d)+2;for(let W=Math.floor((O.x-B)/48);W<=Math.floor((O.x+B)/48);W++)for(let X=Math.floor((O.z-B)/48);X<=Math.floor((O.z+B)/48);X++){let z=W+","+X;Oe.has(z)||Oe.set(z,[]),Oe.get(z).push(O)}}function rt(O,B,W=2,X=0){return!!Oe.get(Math.floor(O/48)+","+Math.floor(B/48))?.some(re=>{let ie=O-re.x,I=B-re.z;return X<re.height&&Math.abs(ie*re.c-I*re.s)<re.w+W&&Math.abs(ie*re.s+I*re.c)<re.d+W})}function Rt(O,B){if(rt(O,B,1))return!0;let W=a.bounds;return O<W.minX-120||O>W.maxX+120||B<W.minZ-28||B>W.maxZ+28}function k(O){let B=0;for(let W of f)B+=de(W,O);for(let W of oe)B+=de(W,O);return B}function de(O,B){if(!O.group.visible)return 0;let{x:W,z:X}=O.group.position,z=B.x-W,re=B.z-X;return z*z+re*re>64||!Wv(O,B,z,re)?0:(O.group.visible=!1,O.respawn=8,le.explode(O,B),1)}function he(){le.reset();for(let[O,B]of f.entries())B.group.visible=!0,B.distance=t.start*w+110+O*42,B.velocity=B.respawn=0,ce(B);for(let O of oe)O.group.visible=!0}return he(),{network:a,actors:u,update:Pe,collision:Rt,hitTraffic:k,resetTraffic:he,mapRoads:a.roads,occupied:rt,shuttleStops:h,interaction:O=>m.find(B=>Math.hypot(B.position.x-O.x,B.position.z-O.z)<B.radius)}}function Wv(i,e,t,n){let s=i.group.rotation.y,r=e.heading,a=Math.sin(r-s),o=Math.cos(r-s),c=Math.abs(a),l=Math.abs(o),h=e.halfWidth??1,u=e.halfLength??2.35;return Math.abs(t*Math.cos(s)-n*Math.sin(s))<=i.halfWidth+h*l+u*c&&Math.abs(t*Math.sin(s)+n*Math.cos(s))<=i.halfLength+h*c+u*l&&Math.abs(t*Math.cos(r)-n*Math.sin(r))<=h+i.halfWidth*l+i.halfLength*c&&Math.abs(t*Math.sin(r)+n*Math.cos(r))<=u+i.halfWidth*c+i.halfLength*l}var sd=new P(0,1,0),ft=new Lt,wn=(i,e=.85,t=0)=>new tt({color:i,roughness:e,metalness:t});function St(i,e,t,n=[0,0,0]){let s=new Ze(e,t);return s.position.set(...n),s.castShadow=!0,s.receiveShadow=!0,i.add(s),s}function Xv(i,e,t,n,s){let r=new P(...e),a=new P(...t),o=St(i,new It(n,n,r.distanceTo(a),8),s);return o.position.copy(r).lerp(a,.5),o.quaternion.setFromUnitVectors(sd,a.sub(r).normalize()),o}function qv(){let i=231475;return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Al(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new Jt(t);return n.colorSpace=bt,n}function rd(i="india",e){let t=new Is(new Nr(e));function n(H,Z,se=!0){let pe=t.load("/assets/drive/"+H);return pe.colorSpace=se?bt:si,pe.wrapS=pe.wrapT=hn,pe.repeat.set(...Z),pe.anisotropy=8,pe.userData.asset=H,pe}let s=i!=="park",r=["india","newyork","japan","germany"].includes(i),a=i==="newyork"||i==="japan",o=r?44:s?18:1,c=i==="desert",l=i==="coast",h=s?2400:600,u=s?10.5:6.5,d=new $e,f=qv(),{curve:m,profile:y}=Ml(i),g=m.getSpacedPoints(h),p=$r(g),x=fm(n("asphalt.jpg",[1,1]),n("asphalt-normal.jpg",[1,1],!1)),_=x.material,b=new tt({map:n(c?"sand.jpg":"grass.jpg",[72*o,72*o]),color:c?15191980:9808751,roughness:.98});b.normalMap=n(c?"sand-normal.jpg":"grass-normal.jpg",[72*o,72*o],!1),b.normalScale.set(.65,.65);let S=new an(700*o,700*o,80,80),T=S.attributes.position;for(let H=0;H<T.count;H++){let Z=T.getX(H),se=T.getY(H),pe=r?0:Math.max(0,Math.min(1,(Math.max(Math.abs(Z),Math.abs(se))-185*o)/(95*o)));T.setZ(H,pe*pe*(8+Math.sin(Z*.018/o)*5+Math.cos(se*.023/o)*4)*Math.sqrt(o))}S.computeVertexNormals();let R=St(d,S,b,[0,-.025,0]);R.rotation.x=-Math.PI/2;let E=Zr(a?10920600:8485482,a?"concrete":"gravel"),M=wn(12302251,.82),v=wn(14933437,.88),w=wn(3488315,.42,.75),C=wn(6572854,.9),U=wn(7830905,.95);function N(H,Z=0,se=0){let pe=m.closed?(H%1+1)%1:mt.clamp(H,0,1),De=m.getPointAt(pe),ze=m.getTangentAt(pe);return De.add(new P(ze.z,0,-ze.x).multiplyScalar(Z)).setY(se)}function F(H,Z,se,pe,{lift:De=0,cutouts:ze=[]}={}){let ht=[],Be=[],ve=[],$=m.getLength();for(let Te=0;Te<=h;Te++){let lt=Te/h;for(let vt of[-1,1])ht.push(...N(lt,H+vt*Z/2,se+(vt*H>0?De:0)).toArray());if(Be.push(0,lt*$,Z,lt*$),Te<h&&!ze.some(vt=>Math.abs(vt.distance-(Te+.5)*$/h)<7)){let vt=Te*2;ve.push(vt,vt+2,vt+1,vt+1,vt+2,vt+3)}}let Ie=new dt;Ie.setAttribute("position",new Je(ht,3)),Ie.setAttribute("uv",new Je(Be,2)),Ie.setIndex(ve),Ie.computeVertexNormals();let Xe=St(d,Ie,pe);return Xe.castShadow=!1,Xe}F(0,u*2,.02,_);let D=r?wm(d,m,y,_,f,t):null,G=a?D.network.junctions:[];for(let H of[-1,1])a?(F(H*(u+.13),.26,.024,M,{lift:.115,cutouts:G}),F(H*(u+2.05),3.6,.139,E,{cutouts:G}),F(H*(u+4),.3,.018,E,{lift:.121,cutouts:G})):(r||F(H*(u+.18),.34,.1,M),F(H*(u+1.65),3.3,.013,E)),F(H*(u-.62),.095,.027,v),s&&F(H*.6,.11,.03,v);let V=Math.round(m.getLength()/(s?13:5)),le=s?[-4.1,4.1]:[0];for(let H=0;H<V;H+=24){let Z=new tn(new an(.13,s?3.8:2.7),v,Math.min(24,V-H)*le.length),se=0;for(let pe=H;pe<Math.min(H+24,V);pe++){let De=m.getTangentAt(pe/V);for(let ze of le)ft.position.copy(N(pe/V,ze,.032)),ft.rotation.set(-Math.PI/2,Math.atan2(De.x,De.z),0,"YXZ"),ft.scale.setScalar(1),ft.updateMatrix(),Z.setMatrixAt(se++,ft.matrix)}Z.receiveShadow=!0,d.add(Z)}let oe=[];if(s&&!a){let se=function(ht,Be){if(!D)return!0;let ve=ht*Z;if(ve<80||Z-ve<80)return!1;if(i==="germany"&&Be===0)return!0;let $=i==="germany"?108:46;return!D.network.junctions.some(Ie=>Math.abs(Ie.distance-ve)<$)},pe=function(ht){let Be=[[-.075,.51],[-.105,.6],[-.042,.67],[-.105,.74],[-.075,.82],[.075,.82],[.075,.51]];for(let ve=0;ve<h;){if(!se((ve+.5)/h,ht)){ve++;continue}let $=ve+1;for(;$<h&&$-ve<24&&se(($+.5)/h,ht);)$++;let Ie=[],Xe=[];for(let vt=ve;vt<=$;vt++){oe.push(N(vt/h,ht));for(let[zt,pn]of Be)Ie.push(...N(vt/h,ht+zt,pn).toArray());if(vt<$)for(let zt=0;zt<Be.length;zt++){let pn=(vt-ve)*Be.length+zt,Dn=(vt-ve)*Be.length+(zt+1)%Be.length;Xe.push(pn,Dn,pn+Be.length,Dn,Dn+Be.length,pn+Be.length)}}let Te=new dt;Te.setAttribute("position",new Je(Ie,3)),Te.setIndex(Xe),Te.computeVertexNormals();let lt=St(d,Te,H);lt.castShadow=!1,oe.push(null),ve=$}},H=wn(10200493,.44,.52),Z=m.getLength(),De=Math.round(m.getLength()/12),ze=new tn(new At(.1,.85,.1),H,De*3);for(let[ht,Be]of[-10.45,0,10.45].entries()){pe(Be);for(let ve=0;ve<De;ve++)ft.position.copy(N(ve/De,Be,.425)),se(ve/De,Be)||(ft.position.y=-10),ft.rotation.set(0,0,0),ft.scale.setScalar(1),ft.updateMatrix(),ze.setMatrixAt(ht*De+ve,ft.matrix)}ze.castShadow=!0,d.add(ze)}let xe=[],Ue=c?0:a?240:s?640:170;for(let H=0;H<1600&&xe.length<Ue;H++){let Z,se;if(s){let pe=N(f(),(f()<.5?-1:1)*(22+f()*115),0);Z=pe.x,se=pe.z}else Z=(f()-.5)*330,se=(f()-.5)*270;D?.network.onRoad(Z,se)||D?.occupied(Z,se)||D?.interaction({x:Z,z:se})||p(Z,se)<(s?23:15)||!s&&Math.abs(Z)<35&&Math.abs(se)<29||xe.push({x:Z,z:se,height:7+f()*8,seed:f()})}let Ce=Al(128,(H,Z)=>{H.fillStyle="#4f4639",H.fillRect(0,0,Z,Z);for(let se=0;se<140;se++){H.strokeStyle=se%2?"#302b24":"#6f6651",H.lineWidth=1+f()*2;let pe=f()*Z;H.beginPath(),H.moveTo(pe,0),H.bezierCurveTo(pe+8,30,pe-9,80,pe+3,Z),H.stroke()}});Ce.wrapS=Ce.wrapT=hn,Ce.repeat.set(2,4);let Ve=new tt({map:Ce,roughness:1,color:11182474}),Ne=new tn(new It(.16,.31,1,7),Ve,xe.length),ne=new tn(new It(.06,.13,1,6),Ve,xe.length*5),ce=[],Pe=[],We=[],Oe=[];for(let H=0;H<3;H++){let Z=H*Math.PI/3,se=Math.cos(Z),pe=Math.sin(Z),De=H*4;ce.push(-se,-1,-pe,se,-1,pe,-se,1,-pe,se,1,pe);for(let ze=0;ze<4;ze++)Pe.push(-pe,0,se);We.push(0,0,1,0,0,1,1,1),Oe.push(De,De+1,De+2,De+1,De+3,De+2)}let rt=new dt;rt.setAttribute("position",new Je(ce,3)),rt.setAttribute("normal",new Je(Pe,3)),rt.setAttribute("uv",new Je(We,2)),rt.setIndex(Oe);let Rt=Al(512,(H,Z)=>{H.clearRect(0,0,Z,Z);for(let se=0;se<1400;se++){let pe=f()*Math.PI*2,De=Math.sqrt(f())*.46,ze=(.5+Math.cos(pe)*De)*Z,ht=(.5+Math.sin(pe)*De*.9)*Z,Be=7+f()*10,ve=Be*.42,$=f()*Math.PI*2;H.save(),H.translate(ze,ht),H.rotate($),H.fillStyle=["#264329","#3f6332","#608344","#789a51","#8da75c"][Math.floor(f()*5)],H.beginPath(),H.moveTo(0,-Be/2),H.bezierCurveTo(ve,-Be*.2,ve,Be*.28,0,Be/2),H.bezierCurveTo(-ve,Be*.28,-ve,-Be*.2,0,-Be/2),H.fill(),H.strokeStyle="#b8bd7460",H.lineWidth=.65,H.beginPath(),H.moveTo(0,-Be*.4),H.lineTo(0,Be*.4),H.stroke(),H.restore()}}),k=new Xa({map:Rt,color:16777215,emissive:1318922,emissiveIntensity:.12,alphaTest:.45,side:Ht}),de=new tn(rt,k,xe.length*8);xe.forEach((H,Z)=>{ft.position.set(H.x,H.height*.3,H.z),ft.scale.set(1,H.height*.6,1),ft.rotation.set(0,H.seed*6,.025),ft.updateMatrix(),Ne.setMatrixAt(Z,ft.matrix);for(let se=0;se<8;se++){let pe=se*2.399+H.seed*6,De=(se<5?1.75:.9)*H.height/10;if(ft.position.set(H.x+Math.sin(pe)*De,H.height*(.56+se%3*.12),H.z+Math.cos(pe)*De),ft.scale.set(2.35*H.height/11,1.65*H.height/11,2.1*H.height/11),ft.rotation.set(.1,pe,.05),ft.updateMatrix(),de.setMatrixAt(Z*8+se,ft.matrix),de.setColorAt(Z*8+se,new Ye().setRGB(.78+H.seed*.2,.86+H.seed*.14,.72+H.seed*.25)),se<5){let ze=new P(H.x,H.height*.34,H.z),ht=ft.position.clone();ft.position.copy(ze).lerp(ht,.5);let Be=ht.sub(ze),ve=Be.length();ft.quaternion.setFromUnitVectors(sd,Be.normalize()),ft.scale.set(1,ve,1),ft.updateMatrix(),ne.setMatrixAt(Z*5+se,ft.matrix)}}});for(let H of[Ne,ne,de])H.castShadow=!0,H.receiveShadow=!0,d.add(H);if(!r){let H=new tn(new Fr(.095,1),wn(15315883),900);for(let pe=0;pe<900;pe++){let De=f()*Math.PI*2,ze=15+f()*2;ft.position.set(Math.cos(De)*ze,.15+f()*.25,Math.sin(De)*ze*.68),ft.rotation.set(f(),f(),f()),ft.scale.setScalar(.7+f()*.7),ft.updateMatrix(),H.setMatrixAt(pe,ft.matrix),H.setColorAt(pe,new Ye([13939816,11951731,14736829,7114082][pe%4]))}d.add(H);let Z=new Et({color:3497574,metalness:.62,roughness:.21,clearcoat:1}),se=St(d,new Es(12,80),Z,[0,.015,0]);se.rotation.x=-Math.PI/2,se.scale.y=.62,se.castShadow=!1;for(let pe=0;pe<36;pe++){let De=pe*Math.PI/18,ze=St(d,new Fr(.65+f()*.4,1),U,[Math.cos(De)*12.3,.18,Math.sin(De)*7.7]);ze.scale.set(1.3,.55,.85),ze.rotation.y=De}}let he=a?80:24,O=Al(64,(H,Z)=>{let se=H.createRadialGradient(32,32,0,32,32,32);se.addColorStop(0,"rgba(255,231,183,.60)"),se.addColorStop(.38,"rgba(255,218,154,.27)"),se.addColorStop(1,"rgba(255,211,146,0)"),H.fillStyle=se,H.fillRect(0,0,Z,Z)}),B=new tn(new an(12,11),new Ut({map:O,transparent:!0,blending:Fs,depthWrite:!1,opacity:.48}),he);d.add(B);for(let H=0;H<he;H++){let Z=H/(a?80:24),se=N(Z,-(s?16.4:12.4),0),pe=m.getTangentAt(Z),De=new $e;De.position.copy(se),De.rotation.y=Math.atan2(pe.x,pe.z);for(let Be=0;Be<4;Be++)St(De,new At(.1,.075,2),C,[Be*.11-.15,.48,0]);for(let Be of[-.72,.72])St(De,new At(.13,.47,.12),w,[.05,.235,Be]),St(De,new At(.12,.8,.12),w,[-.25,.4,Be]);for(let Be=0;Be<3;Be++)St(De,new At(.08,.11,2),C,[-.27,.68+Be*.13,0]);d.add(De);let ze=new $e;ze.position.copy(N(Z,s?16.8:12.8,0)),St(ze,new It(.035,.055,4.8,8),w,[0,2.4,0]),St(ze,new At(.45,.16,.42),w,[0,4.83,0]);let ht=St(ze,new an(.34,.3),new Ut({color:16766352}),[0,4.735,0]);ht.rotation.x=Math.PI/2,ft.position.copy(ze.position),ft.position.y=.059,ft.rotation.set(-Math.PI/2,ze.rotation.y,0,"YXZ"),ft.scale.setScalar(1),ft.updateMatrix(),B.setMatrixAt(H,ft.matrix),d.add(ze)}let W=[],X=[11633763,8411456,14727579];function z(H){let Z=new $e,se=wn(X[H%3],.88),pe=wn([4280940,9135964,12298378,6188633][H%4]),De=wn([3356993,4868937,3422802][H%3]),ze=wn(2697769,.85);St(Z,new Wt(.105,12,10),se,[0,1.58,0]).scale.set(.85,1.18,.92),St(Z,new Wt(.108,12,8,0,Math.PI*2,0,Math.PI*.57),wn(3483935),[0,1.63,0]).scale.set(.87,.86,.97),St(Z,new Kn(.15,.31,4,10),pe,[0,1.21,0]).scale.set(1,.95,.67),St(Z,new Wt(.125,10,8),De,[0,.89,0]).scale.set(1.28,.87,.8);let $=[];for(let Ie of[-1,1]){let Xe=new $e;Xe.position.set(Ie*.088,.88,0),St(Xe,new Kn(.056,.63,4,8),De,[0,-.35,0]),St(Xe,new At(.1,.085,.22),ze,[0,-.79,.04]);let Te=new $e;Te.position.set(Ie*.19,1.39,0),St(Te,new Kn(.047,.22,4,8),pe,[0,-.12,0]),St(Te,new Kn(.033,.21,3,8),se,[0,-.35,0]),St(Te,new Wt(.038,8,6),se,[0,-.49,0]),Z.add(Xe,Te),$.push({leg:Xe,arm:Te,side:Ie})}d.add(Z),W.push({group:Z,limbs:$,t:r?y.start+(H*17-90)/m.getLength():H/11,offset:H%2?s?13.8:9.2:-(s?13.8:9.2),speed:(.9+f()*.55)/m.getLength(),direction:H%3===0?-1:1,pace:1,yieldOffset:0,phase:f()*6})}for(let H=0;H<(a?30:r||c?4:11);H++)z(H);let re=[];for(let H=0;H<(r?i==="india"?2:0:6);H++){let Z=new $e,se=wn([10189137,6771269,13678219][H%3]);St(Z,new Wt(.25,14,10),se,[0,.48,0]).scale.set(.7,.85,1.4),St(Z,new Wt(.15,12,8),se,[0,.64,.3]).scale.set(.88,1.2,1),St(Z,new Wt(.15,12,10),se,[0,.78,.38]),St(Z,new Kn(.065,.12,3,8),se,[0,.72,.54]).rotation.x=Math.PI/2;let ze=wn(1512725,.65);St(Z,new Wt(.036,8,6),ze,[0,.73,.64]);for(let ve of[-1,1]){let $=St(Z,new Ui(.07,.19,5),se,[ve*.102,.92,.37]);$.rotation.z=-ve*.27,St(Z,new Wt(.015,7,6),ze,[ve*.125,.8,.45])}let ht=[];for(let ve of[-.12,.12])for(let $ of[-.23,.23]){let Ie=St(Z,new Kn(.038,.3,3,7),se,[ve,.22,$]);ht.push(Ie)}let Be=Xv(Z,[0,.55,-.3],[0,.78,-.68],.045,se);d.add(Z),re.push({group:Z,legs:ht,tail:Be,t:.1+H*.14,phase:f()*6})}if(s&&!a){let H=new Wt(1,34,20),Z=H.attributes.position;for(let pe=0;pe<Z.count;pe++){let De=Z.getX(pe),ze=Z.getY(pe),ht=Z.getZ(pe),Be=.07*Math.sin(De*13+ht*12)+.04*Math.cos(ht*28+De*17);Z.setY(pe,ze*(1+Be))}H.computeVertexNormals();let se=new tn(H,wn(c?11106387:l?6716272:4875070,.98),72);for(let pe=0;pe<72;pe++){let De=N(pe/72,(pe%2?1:-1)*(230+f()*250),0);ft.position.copy(De),ft.rotation.set(0,f()*6,0),ft.scale.set(60+f()*100,18+f()*50,50+f()*100),ft.updateMatrix(),se.setMatrixAt(pe,ft.matrix)}se.receiveShadow=!0,d.add(se)}if(l){let H=new Uint8Array(65536);for(let De=0;De<128;De++)for(let ze=0;ze<128;ze++){let ht=(De*128+ze)*4;H.set([128+Math.sin(ze*.35+De*.18)*22,128+Math.cos(De*.4+ze*.17)*18,249,255],ht)}let Z=new ui(H,128,128);Z.wrapS=Z.wrapT=hn,Z.repeat.set(110,160),Z.needsUpdate=!0;let se=St(d,new an(5e3,7700),new Et({color:2191235,normalMap:Z,normalScale:new ge(.45,.45),roughness:.26,metalness:.3,clearcoat:.8}),[3600,-.012,0]);se.rotation.x=-Math.PI/2,se.castShadow=!1;let pe=St(d,new an(320,7700),new tt({map:n("sand.jpg",[8,190]),color:13022862,roughness:1}),[1220,-.015,0]);pe.rotation.x=-Math.PI/2}if(s&&!r){let H=Al(512,(Be,ve)=>{Be.fillStyle=l?"#174b62":"#21433c",Be.fillRect(0,0,ve,ve),Be.strokeStyle="#dce8de",Be.lineWidth=9,Be.strokeRect(18,135,476,242),Be.fillStyle="#e8f0eb",Be.textAlign="center",Be.font="600 38px system-ui",Be.fillText(y.name.toUpperCase(),256,217,430),Be.font="500 26px system-ui",Be.fillText((m.getLength()/1e3).toFixed(1)+" KM LOOP",256,278),Be.font="42px system-ui",Be.fillText("\u2191",256,331)}),Z=new tt({map:H,roughness:.92}),se=y.start+.009,pe=N(se,-15.5,0),De=m.getTangentAt(se),ze=new $e;ze.position.copy(pe),ze.rotation.y=Math.atan2(-De.x,-De.z),St(ze,new At(3.8,1.9,.13),w,[0,2.55,0]);let ht=St(ze,new an(3.76,1.88),Z,[0,2.55,.071]);H.repeat.set(1,.5),H.offset.y=.25,ht.castShadow=!1;for(let Be of[-1.24,1.24])St(ze,new At(.09,2,.09),w,[Be,1,0]);d.add(ze)}let ie=new P(-24,24,117),I=new P(-55,69,101),A=_l(ie);d.add(A);let q=new Bi(16772820,2.5);q.position.copy(ie),q.castShadow=!0,q.shadow.mapSize.set(1024,1024),q.shadow.camera.left=-42,q.shadow.camera.right=42,q.shadow.camera.top=42,q.shadow.camera.bottom=-42,q.shadow.camera.near=.1,q.shadow.camera.far=220,q.shadow.bias=-25e-5,q.shadow.normalBias=.055,d.add(q,q.target);let J=new Ls(12179442,6583122,1.7);d.add(J);let fe=St(d,new Wt(8,28,18),new Ut({color:14213621}),[-190,240,350]);fe.castShadow=!1;let Q=new dt,be=[];for(let H=0;H<900;H++){let Z=f()*Math.PI*2,se=f()*Math.PI*.5;be.push(Math.cos(Z)*Math.cos(se)*700,Math.sin(se)*700+50,Math.sin(Z)*Math.cos(se)*700)}Q.setAttribute("position",new Je(be,3));let ae=new As(Q,new is({color:14477564,size:1.5,sizeAttenuation:!0}));d.add(ae);let _e=new dt,Re=new Float32Array(2300*6);for(let H=0;H<2300;H++){let Z=H*6,se=(f()-.5)*65,pe=f()*40,De=(f()-.5)*65;Re.set([se,pe,De,se-.11,pe-.7,De-.05],Z)}_e.setAttribute("position",new Mt(Re,3));let me=new Di(_e,new di({color:12110552,transparent:!0,opacity:.38,depthWrite:!1}));d.add(me);let we=pm(d,[...W,...re].map(H=>H.group).concat(D?.actors??[])),je=!1,ke=!1;function Le(H,Z){return je=H,ke=Z,fe.visible=ae.visible=H,vl(A,H,Z),me.visible=Z,B.visible=H,B.material.opacity=Z?.66:.46,x.setRain(Z),q.color.setHex(H?9679852:16772820),q.intensity=H?.32:Z?.72:2.65,J.intensity=H?.32:Z?.85:1,J.color.setHex(H?7639740:Z?10201268:13096938),new wa(H?857894:Z?8950940:10926533,Z?.006:H?.0033:.0018)}let ct=new P,j=new P,Me=[ct,j];function Ae(H,Z,se,pe){let De=Math.min(Z,.05),ze=je?I:ie;ct.crossVectors(sd,ze).normalize(),j.crossVectors(ze,ct).normalize(),q.target.position.set(se.x,0,se.z);let ht=q.target.position,Be=84/q.shadow.mapSize.x;for(let ve of Me){let $=ht.dot(ve);ht.addScaledVector(ve,Math.round($/Be)*Be-$)}q.position.copy(ht).add(ze),A.position.copy(pe.position),A.material.uniforms.cloudTime.value=H*.008,fe.position.copy(I).multiplyScalar(3.4).add(pe.position),ae.position.set(se.x,0,se.z);for(let ve of W){let $=ve.group.position.x-se.x,Ie=ve.group.position.z-se.z,Xe=$*Math.sin(se.heading??0)+Ie*Math.cos(se.heading??0),Te=$*Math.cos(se.heading??0)-Ie*Math.sin(se.heading??0),lt=se.speed??0,vt=Math.abs(lt)>1&&Xe*Math.sign(lt)>-1&&Math.abs(Xe)<Math.min(19,3+Math.abs(lt)*1.2)&&Math.abs(Te)<3.3,zt=1-Math.exp(-De*4);ve.pace+=((vt?.18:1)-ve.pace)*zt,ve.yieldOffset+=((vt?1.35:0)-ve.yieldOffset)*zt,ve.t+=De*ve.speed*ve.direction*ve.pace,!m.closed&&(ve.t<0||ve.t>1)&&(ve.direction*=-1),ve.t=m.closed?(ve.t%1+1)%1:mt.clamp(ve.t,0,1);let pn=N(ve.t,ve.offset+Math.sign(ve.offset)*ve.yieldOffset),Dn=m.getTangentAt(ve.t);ve.phase+=De*ve.speed*m.getLength()*5.2*ve.pace,ve.group.position.copy(pn),ve.group.rotation.y=Math.atan2(Dn.x,Dn.z)+(ve.direction<0?Math.PI:0);let li=Math.sin(ve.phase)*ve.pace;ve.group.position.y=.015+Math.abs(li)*.012;for(let An of ve.limbs)An.leg.rotation.x=li*.42*An.side,An.arm.rotation.x=-li*.33*An.side}if(re.forEach((ve,$)=>{let Ie=ve.t+H*1.5/m.getLength(),Xe=!m.closed&&Math.floor(Ie)%2===1,Te=Xe?1-Ie%1:Ie%1;ve.group.position.copy(N(Te,-(s?23:17)-$%2*3,0));let lt=m.getTangentAt((Te%1+1)%1);ve.group.rotation.y=Math.atan2(lt.x,lt.z)+(Xe?Math.PI:0),ve.legs.forEach((vt,zt)=>vt.rotation.x=Math.sin(H*6+ve.phase+zt*Math.PI)*.23),ve.tail.rotation.z=Math.sin(H*4+ve.phase)*.19}),D?.update(H,De,se),we.update(se),ke){me.position.set(se.x,0,se.z);for(let ve=0;ve<Re.length;ve+=6)Re[ve+1]-=De*30,Re[ve+4]-=De*30,Re[ve+1]<.1&&(Re[ve+1]+=40,Re[ve+4]+=40);_e.attributes.position.needsUpdate=!0}}let Ge=$r(oe);function ye(H,Z){if(oe.length&&Ge(H,Z)<1.03)return!0;if(D){if(D.collision(H,Z))return!0;for(let se of xe)if((se.x-H)**2+(se.z-Z)**2<2.2)return!0;return!1}if(s&&p(H,Z)>u-.12)return!0;for(let se of xe)if((se.x-H)**2+(se.z-Z)**2<2.2)return!0;for(let se of[...W,...re])if((se.group.position.x-H)**2+(se.group.position.z-Z)**2<2.3)return!0;return Math.abs(H)>180*o||Math.abs(Z)>145*o}function ue(H){q.shadow.mapSize.x!==H.shadow&&(q.shadow.map?.dispose(),q.shadow.map=null,q.shadow.mapSize.set(H.shadow,H.shadow),q.shadow.needsUpdate=!0),de.castShadow=H.foliageShadows,_e.setDrawRange(0,H.rain),A.material.uniforms.cloudOctaves.value=H.shadow>1024?6:H.shadow>512?5:4}function Ke(){let H=N(y.start,s?y.leftHand?6.2:-6.2:-3.1,0),Z=m.getTangentAt(y.start);return{x:H.x,z:H.z,heading:Math.atan2(Z.x,Z.z)}}function ot(){let H=new Set,Z=new Set,se=new Set;d.traverse(pe=>{pe.geometry&&H.add(pe.geometry),pe.isInstancedMesh&&pe.dispose();let De=Array.isArray(pe.material)?pe.material:[pe.material];for(let ze of De)if(ze){Z.add(ze);for(let ht of Object.values(ze))ht?.isTexture&&se.add(ht)}pe.shadow?.map?.dispose()});for(let pe of H)pe.dispose();for(let pe of Z)pe.dispose();for(let pe of se)pe.dispose();d.removeFromParent()}return Le(!1,!1),{root:d,route:m,dispose:ot,daylight:ie,roadDistance:p,onRoad:D?((H,Z)=>D.network.onRoad(H,Z)||!!D.interaction({x:H,z:Z})):((H,Z)=>p(H,Z)<u+.1),mapRoads:D?.mapRoads,shuttleStops:D?.shuttleStops,cameraBlocked:D?.occupied,interaction:D?.interaction,hitTraffic:D?.hitTraffic,resetTraffic:D?.resetTraffic,update:Ae,weather:Le,spawn:Ke,collision:ye,quality:ue,roadHalfWidth:u,theme:i,length:m.getLength(),stats:we.stats}}function Tm(){let i,e,t,n,s,r,a,o,c,l,h=-1/0,u,d=!1,f=!1,m=0;function y(){return i||(i=new AudioContext,e=i.createGain(),e.gain.value=d?0:.7,e.connect(i.destination)),i.resume()}async function g(){f=!0;let R=++m;if(await y(),!t)try{s||(s=fetch(new URL("./assets/drive/engine.wav",import.meta.url)).then(async M=>{if(!M.ok)throw new Error("Engine recording unavailable");return i.decodeAudioData(await M.arrayBuffer())}).catch(M=>{throw s=void 0,M}));let E=await s;if(!f||R!==m)return;if(t=i.createBufferSource(),t.buffer=E,t.loop=!0,n=i.createGain(),n.gain.value=.14,t.connect(n).connect(e),t.start(),!c){c=i.createBuffer(1,i.sampleRate,i.sampleRate);let M=c.getChannelData(0);for(let v=0;v<M.length;v++)M[v]=Math.random()*2-1}r=i.createBufferSource(),r.buffer=c,r.loop=!0,a=i.createGain(),a.gain.value=0,o=i.createBiquadFilter(),o.type="lowpass",r.connect(o).connect(a).connect(e),r.start()}catch(E){console.warn("Engine audio could not start",E)}}function p(){if(!u)return;let R=u;u=void 0,R.gain.gain.setTargetAtTime(0,i.currentTime,.025);for(let E of R.oscillators)E.stop(i.currentTime+.15)}function x(R){if(!R||!f||!i){p();return}if(u)return;let E=i.createGain();E.gain.value=.075,E.connect(e);let M=[392,494].map(v=>{let w=i.createOscillator();return w.type="sawtooth",w.frequency.value=v,w.connect(E),w.start(),w});u={gain:E,oscillators:M}}function _(R,E){if(!i||!f||R<1.4||i.currentTime-h<.16)return;if(h=i.currentTime,!l){let w=i.sampleRate;l=i.createBuffer(1,Math.ceil(w*.52),w);let C=l.getChannelData(0),U=0;for(let N=0;N<C.length;N++){let F=N/w,D=Math.random()*2-1;U+=.08*(D-U),C[N]=.7*Math.sin(2*Math.PI*(69*F-24*F*F))*Math.exp(-F*17)+U*Math.exp(-F*12)+D*.31*Math.exp(-F*23)}}let M=i.createBufferSource(),v=i.createGain();M.buffer=l,M.playbackRate.value=.9+Math.random()*.22,v.gain.value=Math.min(.77,.1+R*.018)*(E?.63:1),M.connect(v).connect(e),M.onended=()=>{M.disconnect(),v.disconnect()},M.start()}function b(R,E,M=0,v=!1,w=!0,C=!1){if(!t||!f)return;let U=Math.min(1,Math.abs(M)/45);a.gain.setTargetAtTime(U*(w?v?.15:.063:.19)*(C?.54:1),i.currentTime,.13),o.frequency.setTargetAtTime((w?v?3600:1400:760)*(C?.58:1),i.currentTime,.13),t.playbackRate.setTargetAtTime(.65+R*1.25,i.currentTime,.13),n.gain.setTargetAtTime(.11+R*.23+E*.06,i.currentTime,.12)}function S(){f=!1,m++,p(),r?.stop(),r?.disconnect(),o?.disconnect(),a?.disconnect(),r=void 0,t?.stop(),t?.disconnect(),n?.disconnect(),t=void 0,i?.suspend()}function T(){return d=!d,e&&e.gain.setTargetAtTime(d?0:.7,i.currentTime,.04),d}return{start:g,stop:S,update:b,impact:_,setHorn:x,toggleMute:T,unlock:y}}var jv={sprint:{spacing:[160,220,190,250],radius:10},shuttle:{spacing:[130,340],radius:7},precision:{spacing:[100,145,120],radius:4}};function Am(i,e,t,n=!1){let s=jv[i];if(!s)return null;let r=e.route,a=r.getLength(),o=r.getSpacedPoints(Math.ceil(a/10)),c=0,l=1/0;o.forEach((m,y)=>{let g=(m.x-t.x)**2+(m.z-t.z)**2;g<l&&(l=g,c=y)});let h=a*c/(o.length-1),u=r.getTangentAt(h/a),d=u.x*Math.sin(t.heading)+u.z*Math.cos(t.heading)>=0?1:-1,f=s.spacing.map(m=>{!r.closed&&(h+m*d>a-10||h+m*d<10)&&(d*=-1),h=(h+d*m+a)%a;let y=h/a,g=r.getPointAt(y),p=r.getTangentAt(y),x=(n?1:-1)*d*(i==="sprint"?4.5:6.7);return g.x+=p.z*x,g.z-=p.x*x,g});if(i==="shuttle"&&e.shuttleStops?.length>=2){let m=e.shuttleStops,y=0;for(let p=1;p<m.length;p++)Math.hypot(m[p].x-t.x,m[p].z-t.z)<Math.hypot(m[y].x-t.x,m[y].z-t.z)&&(y=p);let g=y+d;f.splice(0,f.length,m[y],m[g]??m[y-d])}return{mode:i,points:f,index:0,elapsed:0,penalty:0,hold:0,radius:i==="shuttle"&&e.shuttleStops?.length>=2?2.6:s.radius,comfort:100,complete:!1,message:""}}function Em(i,e,t,n,s){if(!i||i.complete)return;i.elapsed+=t,s&&(i.mode==="sprint"&&(i.penalty+=3),i.comfort=Math.max(0,i.comfort-15));let r=i.points[i.index],a=Math.hypot(r.x-e.x,r.z-e.z),o=i.mode==="sprint"?"Gate":i.mode==="precision"?"Stop":i.index===0?"Pick up passenger":"Drop off passenger",c=Math.abs(e.speed)<.45,l=a<=i.radius;if(i.mode==="shuttle"&&i.index>0){let u=Math.max(0,Math.abs(n)-3.5)+Math.max(0,Math.abs((e.yawRate??0)*e.speed)-3);i.comfort=Math.max(0,i.comfort-u*t*.5)}i.hold=l&&c?i.hold+t:0;let h=i.mode==="shuttle"?2:1;i.message=o+" "+(i.index+1)+"/"+i.points.length+" \xB7 "+Math.round(a)+" m",i.mode==="sprint"?i.message+=" \xB7 "+(i.elapsed+i.penalty).toFixed(1)+" s":l?i.message+=c?" \xB7 Hold "+Math.max(0,h-i.hold).toFixed(1)+" s":" \xB7 Brake to a stop":i.mode==="shuttle"&&i.index&&(i.message+=" \xB7 Comfort "+Math.round(i.comfort)+"%"),!(!l||i.mode!=="sprint"&&i.hold<h)&&(i.mode==="precision"&&(i.penalty+=a),i.hold=0,!(++i.index<i.points.length)&&(i.complete=!0,i.mode==="shuttle"&&(i.message="Passenger delivered \xB7 Comfort "+Math.round(i.comfort)+"%"),i.mode==="sprint"&&(i.message="Sprint finished \xB7 "+(i.elapsed+i.penalty).toFixed(1)+" s including "+i.penalty+" s penalty"),i.mode==="precision"&&(i.message="Stops complete \xB7 Average error "+(i.penalty/i.points.length).toFixed(1)+" m")))}function Rm(i,e,t,n,s=1){let r=Math.min(Math.max(t,0),.05),a=e.steer??e.left-e.right,o=.52/(1+Math.pow(Math.abs(i.speed)/15,1.5)),c=Math.max(-1,Math.min(1,a))*o;i.steering+=(c-i.steering)*(1-Math.exp(-r*(a===0?9:6)));let l=(n?1:.55)*s,h=e.brake?0:e.forward-e.reverse,u=Math.sign(i.speed),d=i.spec??Ys.ferrari,f=d.topKmh/3.6,m=Math.min(1,Math.abs(i.speed)/f),y=u*(.38+i.speed**2*12e-5+(n?0:3.7)),g=h!==0&&u!==0&&Math.sign(h)!==u,p=d.launchAcceleration/(1+3.2*m**2),x=h*(g?13:p)*l-y,_=i.speed+x*r;e.brake?_=Math.sign(_)*Math.max(0,Math.abs(_)-13.5*l*r):h===0&&u!==0&&Math.sign(_)!==u&&(_=0);let b=n?f:Math.max(12,i.speed-6.5*r);i.speed=Math.max(-7,Math.min(b,_)),Math.abs(i.speed)<.035&&h===0&&(i.speed=0);let S=i.speed/(d.wheelbase??2.8)*Math.tan(i.steering),T=e.brake?.78:Math.min(.6,Math.abs(h*p)/16),R=8.5*l*Math.sqrt(1-T**2)/Math.max(3,Math.abs(i.speed)),E=Math.max(-R,Math.min(R,S)),M=1-Math.exp(-r*l*(8+8/(1+Math.abs(i.speed)*.12)));return i.yawRate=Math.max(-R,Math.min(R,(i.yawRate??0)+(E-(i.yawRate??0))*M)),Math.abs(i.speed)<.035&&(i.yawRate=0),i.heading+=i.yawRate*r,i.x+=Math.sin(i.heading)*i.speed*r,i.z+=Math.cos(i.heading)*i.speed*r,i.wheelRotation+=i.speed*r/.37,i}function Cm(i,e,t){let n=i.x-e.x,s=i.z-e.z,r=Math.hypot(n,s);if(i.x=e.x,i.z=e.z,r>1e-4&&Math.abs(i.speed)>2){let a=Math.atan2(n,s),o=Math.max(.55,r);for(let c=8;c<=40;c+=8)for(let l of[-1,1]){let h=l*c*Math.PI/180,u=a+h,d=Math.sin(u),f=Math.cos(u),m=Math.cos(h)*.96,y=i.x+d*r*m,g=i.z+f*r*m;if(!(t(i.x+d*o,i.z+f*o)||t(y,g))){i.x=y,i.z=g,i.heading+=h,i.speed*=m,i.yawRate=0;return}}}i.speed=0,i.yawRate=0}var El=new Map,Yv=new P(0,0,1);async function Kv(i){let e=i>0?"left":"right";if(!El.has(e)){let t=new URL("./assets/driver/"+e+".glb",import.meta.url);El.set(e,fetch(t).then(n=>{if(!n.ok)throw new Error("Driver hand unavailable");return n.arrayBuffer()}).catch(n=>{throw El.delete(e),n}))}return(await new ri().parseAsync(await El.get(e),"")).scene}function Im(i,e,t,n){let s=e.map(a=>i.getObjectByName(a)),r=new en;for(let a=0;a<t.length;a++){let o=s[a].position;r.setFromAxisAngle(Yv,t[a]*n);for(let c=a;c<s.length;c++)s[c].position.sub(o).applyQuaternion(r).add(o),s[c].quaternion.premultiply(r)}}async function Pm(i,e){let t=await Kv(i);for(let[r,a]of["index","middle","ring","pinky"].entries()){let o=a+"-finger-";Im(t,["phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].map(c=>o+c),[.77+r*.09,.86,.57],i)}Im(t,["thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip"],[-.39,-.25],i),t.traverse(r=>{r.isSkinnedMesh&&(r.material=e,r.frustumCulled=!1)});let n=t.getObjectByName("wrist").position;t.scale.setScalar(.82),t.position.copy(n).multiplyScalar(-.82);let s=new $e;return s.add(t),s}var Jv=new P(0,1,0);function Lm(i,e){if(!e)return;let t=new $e,n=new tt({color:2108215,roughness:.85}),s=new tt({color:5727347,roughness:.9}),r=new tt({color:12157537,roughness:.8}),a=new tt({color:2169626,roughness:.94}),o=new tt({color:5719356,roughness:.79}),c=e.axis,l=new P(0,c.z,-c.y).normalize(),h=new P(1,0,0),u=new en().setFromRotationMatrix(new st().makeBasis(h.clone().negate(),c.clone().negate(),l.clone().negate())),d=new en;function f(F,D,G,V){let le=new Ze(new Wt(1,16,12),F);return le.scale.set(D,G,V),t.add(le),le}function m(F,D){let G=new Ze(new Kn(D,1,4,10),F);return t.add(G),G}let y=new P;function g(F,D,G){y.subVectors(G,D);let V=y.length();F.position.copy(D).lerp(G,.5),F.quaternion.setFromUnitVectors(Jv,y.normalize()),F.scale.y=V/(F.geometry.parameters.height+2*F.geometry.parameters.radius)}let p=i.driverX,x=i.eyeHeight,_=x-.23,b=i.eyeDepth-.115,S=f(n,.168,.187,.099);S.position.set(p,_-.075,b-.028);let T=f(r,.046,.073,.042);T.position.set(p,x-.123,i.eyeDepth-.075);let R=f(r,.078,.105,.083);R.position.set(p,x-.027,i.eyeDepth-.065);let E=f(a,.08,.068,.084);E.position.copy(R.position).add(new P(0,.046,-.012));let M=f(r,.025,.031,.026);M.position.copy(R.position).add(new P(0,-.002,.078));let v=[-1,1].map(F=>{let D=f(r,.019,.033,.022);return D.position.copy(R.position).add(new P(F*.073,-.015,0)),D}),w=[-1,1].map(F=>({side:F,shoulder:new P(p+F*.145,_,b),elbow:new P,grip:new P,wrist:new P,upper:m(n,.05),forearm:m(n,.043),cuff:f(s,.034,.023,.031),hand:null}));for(let F of w)Pm(F.side,o).then(D=>{F.hand=D,t.add(D),N(C,U)}).catch(D=>console.warn("Driver hands unavailable",D));let C=0,U=!1;function N(F,D){C=F,U=D,d.setFromAxisAngle(c,F);for(let G of[R,E,M,T,S,...v])G.visible=!D;for(let G of w)G.grip.copy(h).multiplyScalar(G.side*(e.radius+.022)).addScaledVector(l,e.radius*.22).applyAxisAngle(c,F).add(e.pivot),G.wrist.copy(G.grip).addScaledVector(c,-.067),G.wrist.y-=.012,G.elbow.copy(G.shoulder).lerp(G.wrist,.48),G.elbow.x+=G.side*.055,G.elbow.y-=.125,g(G.upper,G.shoulder,G.elbow),g(G.forearm,G.elbow,G.wrist),G.cuff.position.copy(G.wrist).lerp(G.elbow,.06),G.cuff.quaternion.copy(G.forearm.quaternion),G.hand&&(G.hand.position.copy(G.wrist),G.hand.quaternion.multiplyQuaternions(d,u))}return N(0,!1),{rig:t,update:N}}function ad(){return{fuel:1,refueling:!1,parked:!1}}function Dm(i,e,t){if(i.parked){i.parked=!1;return}Math.abs(t)>.6||!e||(e.type==="fuel"&&(i.refueling=!i.refueling),e.type==="parking"&&(i.parked=!0))}function Um(i,e,t,n,s){let r=Math.max(0,Math.min(n,.05));return i.refueling?s?.type!=="fuel"||Math.abs(e)>.6?i.refueling=!1:(i.fuel=Math.min(1,i.fuel+r/8),i.fuel===1&&(i.refueling=!1)):i.parked||(i.fuel=Math.max(0,i.fuel-r*(Math.abs(e)/5e5*(1+t*.7)+1e-6))),i}var Fm={ferrari:{door:.72,trim:.64,foot:.58,roof:1.15,header:.3,color:16768947,ambient:!1},bmw:{door:.76,trim:.76,foot:.53,roof:1.27,header:.12,color:9158143,ambient:!0},lamborghini:{door:.7,trim:.55,foot:.54,roof:1.03,header:.26,color:16769726,ambient:!1},bugatti:{door:.75,trim:.69,foot:.73,roof:1.19,header:.27,color:16772571,ambient:!0}};function Nm(i){let e=Fm[i]??Fm.ferrari,t=new $e;t.name="Cabin lighting";let n=[],s=[],r=[],a=new Ut({color:e.color,toneMapped:!1}),o=new tt({color:13684165,roughness:.36,emissive:16772046,emissiveIntensity:0});for(let c of[-1,1]){let l=new xi(16770501,.34,.85,.64,.85,2);l.position.set(c*.32,e.trim-.09,e.foot),l.target.position.set(c*.32,.12,e.foot-.12),t.add(l,l.target),n.push(l);let h=new xi(16772570,.52,1.35,.56,.85,2);h.position.set(c*.24,e.roof,e.header),h.target.position.set(c*.3,.47,-.08),t.add(h,h.target),s.push(h);let u=new Ze(new Wt(.012,12,6),o);if(u.scale.set(1,.3,1.5),u.position.copy(h.position),t.add(u),e.ambient){let d=new fi([new P(c*e.door,e.trim,-.35),new P(c*(e.door-.015),e.trim+.012,.05),new P(c*(e.door-.06),e.trim+.025,.4)]),f=new Ze(new Cs(d,20,.0015,4,!1),a);t.add(f),r.push(f)}}return{root:t,update({night:c=!1,cabin:l=!1,reading:h=!1}={}){for(let u of n)u.visible=l&&(c||h);for(let u of s)u.visible=l&&h;for(let u of r)u.visible=c;a.color.setHex(e.color).multiplyScalar(.42),o.emissiveIntensity=h?.65:0}}}var Zv={high:{ratio:1.5,shadow:1536,foliageShadows:!0,rain:4600},balanced:{ratio:1.15,shadow:1024,foliageShadows:!1,rain:3200},performance:{ratio:.85,shadow:512,foliageShadows:!1,rain:2e3}};function Om(i,e,t){let n=matchMedia("(pointer: coarse)").matches,s=["high","balanced","performance"],r="auto",a=n?1:0,o=1,c=1,l=0,h=0,u=1500,d=0;function f(){let p=Zv[s[a]];i.setPixelRatio(Math.min(devicePixelRatio,p.ratio)),i.setSize(o,c,!1),e.quality(p),t.textContent=r==="auto"?"Auto":s[a][0].toUpperCase()+s[a].slice(1),t.setAttribute("aria-label","Graphics quality: "+t.textContent+". Click to change.")}function m(p,x){o=p,c=x,f()}function y(){r={auto:"high",high:"balanced",balanced:"performance",performance:"auto"}[r],a=r==="auto"?n?1:0:s.indexOf(r),u=1500,l=0,h=0,f()}function g(p){let x=d?p-d:0;if(d=p,r!=="auto"||x<=0||x>1e3)return;if(u>0){u-=x;return}if(h+=x,l++,h<2400||l<12)return;h/l>(n?29:23)&&a<2&&(a++,f(),u=1800),l=0,h=0}return t.addEventListener("click",y),{resize:m,sample:g,setPark(p){e=p,f()},reset(){d=0,u=1500},get label(){return s[a]}}}function od(i,e,t=[]){let n=i.getContext("2d"),s=e.getSpacedPoints(600),r=t.map(c=>c.points);i.width=320,i.height=230;let a=-1;function o(c,l,h=!1,u=null){if(!h&&c-a<100)return;a=c;let d=.32,f=g=>160+(g-l.x)*d,m=g=>115+(g-l.z)*d;n.fillStyle="#172127",n.fillRect(0,0,320,230),n.lineJoin="round",n.lineCap="round";let y=(g,p,x)=>{n.beginPath(),g.forEach((_,b)=>b?n.lineTo(f(_.x),m(_.z)):n.moveTo(f(_.x),m(_.z))),n.strokeStyle=x,n.lineWidth=p,n.stroke()};for(let g of r)y(g,4,"#657377");if(y(s,11,"#8b999b"),y(s,3,"#dfc18b"),u){let g=(u.x-l.x)*d,p=(u.z-l.z)*d,x=Math.max(1,Math.abs(g)/148,Math.abs(p)/100);n.fillStyle="#ffc45c",n.strokeStyle="#172127",n.lineWidth=2,n.beginPath(),n.arc(160+g/x,115+p/x,5,0,Math.PI*2),n.fill(),n.stroke()}n.save(),n.translate(160,115),n.rotate(Math.PI-l.heading),n.fillStyle="#f5deac",n.strokeStyle="#172127",n.lineWidth=2,n.beginPath(),n.moveTo(0,-9),n.lineTo(6,7),n.lineTo(0,4),n.lineTo(-6,7),n.closePath(),n.fill(),n.stroke(),n.restore(),n.fillStyle="#bec8c9",n.font="11px system-ui",n.fillText("N",300,18),n.fillRect(15,210,64,2),n.fillText("200 m",15,204)}return{update:o}}var $v={fuel:"Fuel",parking:"SquareParking",city:"Building2",highway:"Milestone",japan:"Landmark",light:"Lightbulb",back:"ArrowLeft",sun:"Sun",moon:"Moon",rain:"CloudRain",sound:"Volume2",mute:"VolumeX",cabin:"Armchair",chase:"CarFront",horn:"Megaphone",reset:"RotateCcw",play:"Play",pause:"Pause",route:"Route",settings:"SlidersHorizontal",park:"Flower2",forest:"Trees",coast:"Waves",desert:"Mountain",brake:"CircleStop",forward:"ChevronsUp",reverse:"ArrowDown"},Bm=new Map;function km(i,e){let t=window.lucide,n=t?.icons[$v[e]]??t?.icons.CarFront;if(!n)return;let s=t.createElement(n);s.setAttribute("aria-hidden","true"),s.setAttribute("stroke-width","1.7"),i.replaceChildren(s)}function ls(i,e,t){i&&(Bm.set(i,e),km(i,e),i.dataset.icon=e,i.setAttribute("aria-label",t),i.setAttribute("title",t))}window.addEventListener("iconsready",()=>{for(let[i,e]of Bm)km(i,e)});function zm(i){for(let[e,t,n]of[["[data-exit-drive]","back","Return to car"],["[data-cabin-light]","light","Toggle cabin reading lights"],["[data-day]","sun","Switch to night"],["[data-rain]","rain","Toggle rain"],["[data-sound]","sound","Mute sound"],["[data-camera]","cabin","Driver seat view"],['[data-control="horn"]',"horn","Hold for horn"],["[data-reset]","reset","Reset car on the road"],["[data-resume]","play","Resume drive"],["[data-pause]","pause","Pause drive"],["[data-theme]","route","Choose route"],["[data-settings]","settings","Drive settings"],['[data-control="brake"]',"brake","Brake"],['[data-control="forward"]',"forward","Accelerate"],['[data-control="reverse"]',"reverse","Reverse"]])ls(i.querySelector(e),t,n)}function Gm(i,e,t){let n=document.querySelector(".drive-hud");zm(n);let s=n.querySelector("[data-speed]"),r=n.querySelector("[data-gear]"),a=n.querySelector("[data-revs]"),o=n.querySelector("[data-drive-model]"),c=n.querySelector("[data-resume]"),l=Tm(),h=new Gt(49,1,.04,900),u=new Set,d=new Set,f=new P,m=new P,y=0,g=Ys.ferrari,p,x,_,b=ad(),S=n.querySelector("[data-interaction]"),T=n.querySelector("[data-fuel]"),R,E=!1,M=-1/0,v=!1,w=!1,C=!1,U=!1,N=!1,F,D=0,G,V,le=new Map,oe,xe,Ue=Object.keys(Vi).filter($=>!Vi[$].legacy),Ce=new Map,Ve=0,Ne=0,ne=0,ce=!1,Pe=0,We={x:0,z:0},Oe=[],rt=new Map,Rt=new Set(["Taillight_Glass","Meshesredlight1Mtl","Red_Lights","Material.002"]),k=!1,de=Qu(),he=hm(),O=0,B=document.createElement("canvas");B.width=B.height=128;let W=B.getContext("2d"),X=W.createRadialGradient(64,64,14,64,64,62);X.addColorStop(0,"#0b1118aa"),X.addColorStop(1,"#0b111800"),W.fillStyle=X,W.fillRect(0,0,128,128);let z=new Ze(new an(3.4,6.1),new Ut({map:new Jt(B),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));z.rotation.x=-Math.PI/2,z.position.y=.003;let re=n.querySelector("[data-activity]"),ie=n.querySelector("[data-objective]"),I=new $e,A=new Ut({color:16761948,transparent:!0,opacity:.72,depthWrite:!1,side:Ht}),q=new Ze(new Wa(.91,1,48),A);q.rotation.x=-Math.PI/2,I.add(q);for(let $ of[-1,1]){let Ie=new Ze(new It(.1,.1,2.5,8),A);Ie.position.set($,1.25,0),I.add(Ie)}let J=null;function fe(){if(I.visible=!!J&&!J.complete,!I.visible)return;let $=J.points[J.index];I.position.set($.x,.12,$.z),q.scale.setScalar(J.radius),I.children[1].position.x=-J.radius,I.children[2].position.x=J.radius}re.addEventListener("change",()=>{Q(),J=Am(re.value,p,F,Vi[p.theme]?.leftHand),ie.textContent="",fe(),document.querySelector("#car").focus({preventScroll:!0})});function Q(){Pe=0;let $=n.querySelector("[data-steering-pad] span");$&&($.style.transform=""),u.clear(),d.clear(),l.setHorn(!1)}function be(){let $=(Ie,Xe)=>u.has(Ie)||d.has(Xe);return{forward:Number($("KeyW","forward")||u.has("ArrowUp")),reverse:Number($("KeyS","reverse")||u.has("ArrowDown")),left:Number($("KeyA","left")||u.has("ArrowLeft")),right:Number($("KeyD","right")||u.has("ArrowRight")),brake:$("Space","brake"),steer:Pe||Number($("KeyA","left")||u.has("ArrowLeft"))-Number($("KeyD","right")||u.has("ArrowRight"))}}function ae(){R?.update({night:U,cabin:C,reading:E}),x?.updateInstruments?.setLighting?.(U),x?.setInstrumentLighting?.(U),n.querySelector("[data-cabin-light]").setAttribute("aria-pressed",String(E))}function _e(){ce=!1}function Re(){if(!p||!v)return;_e(),e.fog=p.weather(U,N),e.background=null;let $=U?"night":N?"rain":"day";if(!le.has($)){let Ie=new Ss,Xe=_l(p.daylight);vl(Xe,U,N),Ie.add(Xe);let Te=new rs(i);le.set($,Te.fromScene(Ie,.018,.1,2e3)),Te.dispose(),Xe.geometry.dispose(),Xe.material.dispose()}e.environment=le.get($).texture,n.querySelector("[data-day]").setAttribute("aria-pressed",String(U)),ls(n.querySelector("[data-day]"),U?"moon":"sun",U?"Switch to daylight":"Switch to night"),n.querySelector("[data-rain]").setAttribute("aria-pressed",String(N));for(let Ie of Oe)Ie.visible=U||N;i.toneMappingExposure=U?1.05:N?.9:.84,e.environmentIntensity=U?.24:N?.74:.69,De(k,!0),ae()}function me(){_e(),J=null,re.value="",ie.textContent="",he.reset(),p.root.add(I,z,he.mesh),fe(),p.resetTraffic?.(),b=ad(),S.hidden=!0,T.value=1,F={...p.spawn(),speed:0,steering:0,wheelRotation:0,spec:g},We.x=F.x,We.z=F.z,x.rig.position.set(F.x,.025,F.z),x.rig.rotation.set(0,F.heading,0),x.rig.updateMatrixWorld(!0),z.position.set(F.x,.052,F.z),z.rotation.set(-Math.PI/2,F.heading,0,"YXZ"),y=F.heading,de=Qu();for(let $ of x.parts)$.name.includes("wheel_")&&$.group.position.copy($.center);De(!1),Be(0),p.update(D,0,F,h),xe.update(performance.now(),F,!0),ht(0,{speed:0,gear:"N",revs:.12,brake:!1},!0),s.textContent="000",r.textContent="N",a.style.transform="scaleX(.12)",Q()}function we($,{id:Ie,name:Xe}){l.start().catch(Te=>console.warn("Audio unavailable",Te)),p||(p=rd(Ue[Ve],_e),Ce.set(Ue[Ve],p),p.root.visible=!1,e.add(p.root),oe=Om(i,p,n.querySelector("[data-quality]")),xe=od(n.querySelector("[data-drive-map]"),p.route,p.mapRoads)),V={background:e.background,fog:e.fog,environment:e.environment,intensity:e.environmentIntensity,exposure:i.toneMappingExposure,shadow:i.shadowMap.enabled,ratio:i.getPixelRatio(),size:i.getSize(new ge),lights:e.children.filter(Te=>Te.isLight).map(Te=>[Te,Te.visible])};for(let[Te]of V.lights)Te.visible=!1;i.shadowMap.enabled=!0,i.shadowMap.type=mc,x=$,g=Ys[Ie],o.textContent=Xe,x.rig.visible=!0,x.setMirrors?.(!1);for(let Te of x.parts)Te.group.position.copy(Te.center),Te.group.rotation.set(0,0,0),Te.group.scale.setScalar(1);if(x.rig.traverse(Te=>{if(!Te.isMesh)return;Te.castShadow=!Te.material.transparent&&!Te.isReflector,Te.receiveShadow=!0;let lt=Te.material;lt.emissive&&Rt.has(lt.name)&&!rt.has(lt)&&rt.set(lt,{color:lt.emissive.clone(),intensity:lt.emissiveIntensity})}),p.root.visible=!0,v=!0,w=!1,D=0,G=void 0,C=!1,ls(n.querySelector("[data-camera]"),"cabin","Driver seat view"),n.hidden=!1,c.hidden=!0,document.body.setAttribute("data-driving",""),_=x.driver??=Lm(x.seats,x.steering),_&&x.rig.add(_.rig),R=x.cabinLighting??=Nm(Ie),x.rig.add(R.root),me(),Oe.length===0)for(let Te of[-.65,.65]){let lt=new xi(14019071,46,50,.36,.5,1.1);lt.position.set(Te,.64,1.8),lt.target.position.set(Te,.25,25),Oe.push(lt)}for(let Te of Oe)x.rig.add(Te,Te.target);p.root.add(z),oe.reset(),Ne=0,ne=0,Re()}function je(){if(v){v=!1,l.stop(),Q(),n.hidden=!0,ue(),document.body.removeAttribute("data-driving"),x.setMirrors?.(!1),_?.rig.removeFromParent(),R?.root.removeFromParent(),x.updateInstruments?.setLighting?.(!1),x.setInstrumentLighting?.(!1),ht(0,{speed:0,gear:"N",revs:.12,brake:!1},!0),x.rig.visible=!1,x.rig.position.set(0,0,0),x.rig.rotation.set(0,0,0);for(let $ of x.parts)$.group.quaternion.identity(),$.group.position.copy($.center);for(let $ of Oe)$.removeFromParent(),$.target.removeFromParent();z.removeFromParent(),De(!1,!0),rt.clear(),p.root.visible=!1,e.background=V.background,e.fog=V.fog,e.environment=V.environment,e.environmentIntensity=V.intensity,i.toneMappingExposure=V.exposure,i.shadowMap.enabled=V.shadow,i.setPixelRatio(V.ratio),i.setSize(Ne||V.size.x,ne||V.size.y,!1);for(let[$,Ie]of V.lights)$.visible=Ie;t()}}function ke(){C=!C,ls(n.querySelector("[data-camera]"),C?"chase":"cabin",C?"Chase camera":"Driver seat view"),x.setMirrors?.(C,{driving:!0}),_?.update(ze(),C),ae(),M=-1/0,y=F.heading,Be(0)}function Le(){!v||w||(w=!0,ce=!1,Q(),l.stop(),ue(),c.hidden=!1)}function ct(){v&&(w=!1,G=void 0,c.hidden=!0,Q(),document.querySelector("#car").focus({preventScroll:!0}),l.start().catch($=>console.warn("Audio unavailable",$)))}let j=n.querySelector("[data-theme]"),Me=n.querySelector("[data-settings]"),Ae=n.querySelector("#drive-routes"),Ge=n.querySelector("#drive-settings"),ye=n.querySelector("[data-route-options]");function ue(){for(let[$,Ie]of[[j,Ae],[Me,Ge]])Ie.hidden=!0,$.setAttribute("aria-expanded","false")}function Ke($,Ie){let Xe=Ie.hidden;ue(),Xe&&(Ie.hidden=!1,$.setAttribute("aria-expanded","true"),Q())}j.addEventListener("click",()=>Ke(j,Ae)),Me.addEventListener("click",()=>Ke(Me,Ge));for(let $ of Ue){let Ie=Vi[$],Xe=document.createElement("button");Xe.type="button",Xe.dataset.routeOption=$;let Te=document.createElement("span"),lt=document.createElement("span");lt.textContent=Ie.name;let vt=document.createElement("small");vt.textContent=(Ml($).curve.getLength()/1e3).toFixed(1)+" km",ls(Te,Ie.icon,Ie.name),Te.setAttribute("aria-hidden","true"),Xe.append(Te,lt,vt),ye.append(Xe),Xe.setAttribute("aria-pressed",String($===Ue[Ve])),Xe.addEventListener("click",()=>{ot($),ue(),j.focus();let zt=new URL(location.href);zt.searchParams.set("theme",$),history.replaceState(null,"",zt)})}function ot($){let Ie=Ue.indexOf($);if(!(!Vi[$]||!v)){if(!Ce.has($)){he.mesh.removeFromParent(),z.removeFromParent(),I.removeFromParent(),p.root.visible=!1,p.dispose(),Ce.clear();let Xe=rd($,_e);Xe.root.visible=!1,e.add(Xe.root),Ce.set($,Xe)}Ie>=0&&(Ve=Ie),p.root.visible=!1,p=Ce.get($),p.root.visible=!0,oe.setPark(p),xe=od(n.querySelector("[data-drive-map]"),p.route,p.mapRoads),j.title=Vi[$].name+" \xB7 choose route";for(let Xe of ye.children)Xe.setAttribute("aria-pressed",String(Xe.dataset.routeOption===$));me(),D=0,G=void 0,Re()}}function H(){Dm(b,p.interaction?.(F),F.speed)}S.addEventListener("click",H),n.querySelector("[data-exit-drive]").addEventListener("click",je),n.querySelector("[data-camera]").addEventListener("click",ke),n.querySelector("[data-reset]").addEventListener("click",()=>{me(),l.start().catch($=>console.warn("Audio unavailable",$))}),n.querySelector("[data-cabin-light]").addEventListener("click",()=>{E=!E,ae()}),n.querySelector("[data-day]").addEventListener("click",()=>{U=!U,Re()}),n.querySelector("[data-rain]").addEventListener("click",()=>{N=!N,Re()}),n.querySelector("[data-sound]").addEventListener("click",$=>{let Ie=l.toggleMute();ls($.currentTarget,Ie?"mute":"sound",Ie?"Unmute sound":"Mute sound"),$.currentTarget.setAttribute("aria-pressed",String(Ie))}),c.addEventListener("click",ct),n.querySelector("[data-pause]").addEventListener("click",Le);let Z=n.querySelector("[data-steering-pad]"),se=Z.querySelector("span");function pe($){let Ie=Z.getBoundingClientRect(),Xe=Math.max(-1,Math.min(1,($.clientX-Ie.left-Ie.width/2)/(Ie.width*.36)));Pe=-Xe,se.style.transform="translateX("+Xe*30+"px)"}Z.addEventListener("pointerdown",$=>{$.preventDefault(),Z.setPointerCapture($.pointerId),pe($)}),Z.addEventListener("pointermove",$=>{Z.hasPointerCapture($.pointerId)&&pe($)});for(let $ of["pointerup","pointercancel","lostpointercapture"])Z.addEventListener($,()=>{Pe=0,se.style.transform=""});for(let $ of n.querySelectorAll("[data-control]")){let Ie=$.dataset.control,Xe=()=>{d.delete(Ie),Ie==="horn"&&l.setHorn(!1)};$.addEventListener("pointerdown",Te=>{Te.preventDefault(),$.setPointerCapture(Te.pointerId),d.add(Ie),Ie==="horn"&&l.setHorn(!0)});for(let Te of["pointerup","pointercancel","lostpointercapture"])$.addEventListener(Te,Xe)}window.addEventListener("keydown",$=>{if(!v||$.target===re)return;if(!Ae.hidden||!Ge.hidden){$.code==="Escape"&&($.preventDefault(),ue());return}if(w&&$.code!=="Escape"||$.code==="Space"&&$.target instanceof HTMLButtonElement)return;let Ie={Escape:je,KeyC:ke,KeyR:me,KeyE:H};if(Ie[$.code]){$.preventDefault(),$.repeat||Ie[$.code]();return}["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyH"].includes($.code)&&($.preventDefault(),u.add($.code),$.code==="KeyH"&&l.setHorn(!0))}),window.addEventListener("keyup",$=>{u.delete($.code),$.code==="KeyH"&&l.setHorn(!1)}),window.addEventListener("blur",Le),document.addEventListener("visibilitychange",()=>{document.hidden&&Le()});function De($,Ie=!1){if(!(k===$&&!Ie)){k=$;for(let[Xe,Te]of rt){Xe.emissive.copy(Te.color);let lt=v&&(U||N);($||lt)&&Xe.emissive.setHex(13903381),Xe.emissiveIntensity=$?2.5:lt?.65:Te.intensity}}}function ze(){return-F.steering*4}function ht($,Ie,Xe=!1){let Te=x.steering;Te?.wheel.quaternion.setFromAxisAngle(Te.axis,$),_?.update($,C),(Xe||C&&D-M>=1/24)&&(M=D,x.updateInstruments?.(Ie))}function Be($){if(C){let{driverX:Ie,eyeHeight:Xe,eyeDepth:Te}=x.seats;h.position.set(Ie,Xe,Te).applyMatrix4(x.rig.matrixWorld),f.set(Math.sin(F.heading),0,Math.cos(F.heading)),m.copy(h.position).addScaledVector(f,15);let lt=(F.yawRate??0)*F.speed;O=mt.lerp(O,mt.clamp(lt*.003,-.035,.035),1-Math.exp(-$*5)),h.position.addScaledVector(new P(f.z,0,-f.x),O),m.y-=.7}else{let Ie=F.heading-y,Xe=Math.atan2(Math.sin(Ie),Math.cos(Ie));y+=Xe*(1-Math.exp(-$*8)),f.set(Math.sin(y),0,Math.cos(y));let Te=Math.min(1,Math.abs(F.speed)/(g.topKmh/3.6)),vt=(h.aspect<1?7.4:5.9)+Te*.45;if(h.position.copy(x.rig.position).addScaledVector(f,-vt),h.position.y+=2.35,p.cameraBlocked)for(let zt=.12;zt<=1.01;zt+=.08){let pn=F.x+(h.position.x-F.x)*zt,Dn=F.z+(h.position.z-F.z)*zt,li=.85+(h.position.y-.85)*zt;if(!p.cameraBlocked(pn,Dn,.24,li))continue;let An=Math.max(.06,zt-.09);h.position.set(F.x+(h.position.x-F.x)*An,.85+(h.position.y-.85)*An,F.z+(h.position.z-F.z)*An);break}m.copy(x.rig.position).addScaledVector(f,4.2),m.y+=.88}h.lookAt(m)}function ve($,Ie,Xe){if(!v)return!1;let Te=G===void 0?0:Math.min(($-G)/1e3,.05);if(G=$,(Ie!==Ne||Xe!==ne)&&(Ne=Ie,ne=Xe,oe.resize(Ie,Xe),ce=!1),w&&ce)return!0;if(w||oe.sample($),h.aspect=Ie/Xe,h.fov=mt.lerp(h.fov,C?61:49+Math.min(5,Math.abs(F.speed)*.045),1-Math.exp(-Te*3)),h.updateProjectionMatrix(),!w&&Ae.hidden&&Ge.hidden){D+=Te;let lt=be(),vt=p.interaction?.(F);if(Um(b,F.speed,lt.forward,Te,vt),(b.fuel<=0||b.parked||b.refueling)&&(lt.forward=0,lt.reverse=0,lt.brake=b.parked||b.refueling),S.hidden=!b.parked&&(!vt||Math.abs(F.speed)>.6),!S.hidden){let Ee=b.parked?"play":vt.type==="fuel"?"fuel":"parking",He=b.parked?"Leave parking \xB7 E":b.refueling?"Stop refueling \xB7 E":vt.type==="fuel"?"Refuel \xB7 E":"Park car \xB7 E";S.title!==He&&ls(S,Ee,He),S.setAttribute("aria-pressed",String(b.parked||b.refueling))}T.value=b.fuel,T.setAttribute("aria-valuetext",Math.round(b.fuel*100)+" percent");let zt=F.speed,pn=!1,Dn=Math.max(1,Math.ceil(Math.abs(F.speed)*Te/.65));for(let Ee=0;Ee<Dn;Ee++){if(We.x=F.x,We.z=F.z,Rm(F,lt,Te/Dn,p.onRoad(F.x,F.z),N?.8:1),p.collision(F.x,F.z)){pn=Math.abs(F.speed)>1,Cm(F,We,p.collision);break}let He=p.hitTraffic?.(F);He&&(pn=!0,F.speed*=.94**He)}let li=Te>0?(F.speed-zt)/Te:0,An=p.onRoad(F.x,F.z);um(de,F,li,An,Te);let L=de.pitch.value,Y=de.roll.value,ee=de.heave.value;x.rig.position.set(F.x,.025+ee,F.z),x.rig.rotation.set(L,F.heading,Y,"YXZ"),z.position.set(F.x,.052,F.z),z.rotation.set(-Math.PI/2,F.heading,0,"YXZ"),De(lt.brake||lt.reverse>0&&F.speed>0);for(let Ee of x.parts){if(!Ee.name.startsWith("wheel_")&&!Ee.name.startsWith("brake_wheel_"))continue;let He=Ee.name.includes("wheel_f"),qe=Ee.name.endsWith("l"),nt=(He?0:2)+(qe?0:1),{x:at,y:et,z:xt}=Ee.center;Ee.group.position.y=et+de.heights[nt]-ee-at*Y+xt*L;let Dt=He?Math.atan2(Math.tan(F.steering),1-at*Math.tan(F.steering)/g.wheelbase):0;Ee.group.rotation.set(Ee.name.startsWith("brake_")?0:F.wheelRotation,Dt,0,"YXZ")}x.rig.updateMatrixWorld(!0),Be(Te),he.update(Te,F,N,An,h),p.update(D,Te,F,h),J&&!J.complete&&(Em(J,F,Te,li,pn),ie.textContent!==J.message&&(ie.textContent=J.message),fe(),J.complete&&(re.value="")),xe.update($,F,!1,I.visible?I.position:null);let{gear:te,revs:K}=zp(F.speed,lt.forward,g),Se=Math.round(Math.abs(F.speed)*3.6);ht(ze(),{speed:Se,gear:te,revs:K,brake:lt.brake}),l.update(K,lt.forward,F.speed,N,An,C),pn&&l.impact(Math.abs(zt),C),s.textContent=String(Se).padStart(3,"0"),r.textContent=te,a.style.transform="scaleX("+K+")"}return i.render(e,h),ce=w,!0}return{begin:we,end:je,frame:ve,pause:Le,setTheme:ot,unlockAudio:()=>l.unlock().catch($=>console.warn("Audio unavailable",$)),get running(){return v}}}var Qv=[{brand:"FERRARI",model:"458",trim:"SPIDER",id:"ferrari",label:"Ferrari 458"},{brand:"BMW",model:"M4",trim:"COMPETITION",id:"bmw",label:"BMW M4 Competition"},{brand:"LAMBORGHINI",model:"AVENTADOR",trim:"SVJ",id:"lamborghini",label:"Lamborghini Aventador SVJ"},{brand:"BUGATTI",model:"CHIRON",trim:"",id:"bugatti",label:"Bugatti Chiron"}];function cd(i,e){let t=Qv[e];t&&(i.classList.add("vehicle-name"),i.dataset.vehicle=t.id,i.setAttribute("aria-label",t.label),i.innerHTML="<small>"+t.brand+"</small><strong>"+(e===1?'<i class="m-stripes" aria-hidden="true"><b></b><b></b><b></b></i>':"")+t.model+"</strong>"+(t.trim?"<em>"+t.trim+"</em>":""))}var Rl=[{id:"ferrari",slug:"ferrari-458",name:"Ferrari 458",brand:"Ferrari"},{id:"bmw",slug:"bmw-m4-competition",name:"BMW M4 Competition",brand:"BMW"},{id:"lamborghini",slug:"lamborghini-aventador-svj",name:"Lamborghini Aventador SVJ",brand:"Lamborghini"},{id:"bugatti",slug:"bugatti-chiron",name:"Bugatti Chiron",brand:"Bugatti"}];function Qr(i,e="assembly"){let t=Rl[i];return t?e==="drive"?"/drive/"+t.slug+"/":"/cars/"+t.slug+"/"+(e==="explore"?"explore/":""):"/"}var eM=[{path:"/",mode:"garage",index:-1},...Rl.flatMap((i,e)=>["assembly","explore","drive"].map(t=>({path:Qr(e,t),mode:t,index:e})))];function fo(i){let e=new URL(i,"https://route.invalid"),t=e.pathname.replace(/\/+$/,"")+"/";if(t==="/index.html/"&&(t="/"),t==="/"&&e.hash){let n=e.hash.slice(1),s=n.replace(/-reveal$/,""),r=Rl.findIndex(a=>a.id===s);if(r>=0){let a=n.endsWith("-reveal")?"explore":"assembly";return{path:Qr(r,a),mode:a,index:r,legacy:!0}}if(["assembly","exploded","reveal"].includes(n)){let a=n==="reveal"?"explore":"assembly";return{path:Qr(0,a),mode:a,index:0,legacy:!0}}}return eM.find(n=>n.path===t)??{path:t,mode:"not-found",index:-1}}function Hm(i,e){let t=Rl[i.index],n=t?(i.mode==="drive"?"Test Drive "+t.name:t.name+" \u2014 "+(i.mode==="explore"?"360\xB0 Interior & Exterior":"3D Assembly"))+" | Apex Drive":"Apex Drive \u2014 Assemble. Explore. Drive.",s=t?i.mode==="drive"?"Take the "+t.name+" onto long forest, coastal and desert highways. Switch camera views, weather and time of day in an interactive browser test drive.":i.mode==="explore"?"Explore the "+t.name+" from every angle. Rotate the exterior, inspect the details and step into the driver or passenger seat in 3D.":"Watch the "+t.name+" come together as you scroll, then explore its exterior and cabin in 360\xB0 and head out for a test drive.":"Four remarkable cars. Discover what goes into them, assemble every detail and take the wheel. Explore Ferrari, BMW, Lamborghini and Bugatti in 3D.",r="/assets/social/models/"+(t?.id??"collection")+".jpg",a=o=>new URL(o,e).href;return{title:n,description:s,url:a(i.path),image:a(r),imageAlt:t?"Render of the in-app 3D model of the "+t.name+" in a concrete automotive studio.":"Render of the in-app 3D model of the Ferrari 458, BMW M4 Competition, Lamborghini Aventador and Bugatti Chiron.",car:t}}function ld(i){let e=document.querySelector('meta[name="site-origin"]')?.content||location.origin,t=Hm(i,e);document.title=t.title;for(let[r,a]of[['meta[name="description"]',t.description],['meta[property="og:title"]',t.title],['meta[property="og:description"]',t.description],['meta[property="og:url"]',t.url],['meta[property="og:image"]',t.image],['meta[property="og:image:alt"]',t.imageAlt],['meta[name="twitter:title"]',t.title],['meta[name="twitter:description"]',t.description],['meta[name="twitter:image"]',t.image],['meta[name="twitter:image:alt"]',t.imageAlt]]){let o=document.querySelector(r);o&&(o.content=a)}let n=document.querySelector('link[rel="canonical"]');n&&(n.href=t.url);let s=document.querySelector("#page-schema");if(s){let r=JSON.parse(s.textContent);r.name=t.title,r.description=t.description,r.url=t.url,r.image=t.image,delete r.about,t.car&&(r.about={"@type":"Vehicle",name:t.car.name,brand:{"@type":"Brand",name:t.car.brand}}),s.textContent=JSON.stringify(r)}}var Pl=document.querySelector(".screen"),Ll=document.querySelector(".journey"),Ln=document.querySelector("#car"),ud=document.querySelector("h1"),Qs=document.querySelector('[role="status"]'),tM=document.querySelector(".garage"),po=[...tM.querySelectorAll("a")],er=document.querySelector(".test-drive");po.forEach((i,e)=>cd(i.querySelector("span"),e));var Dl=matchMedia("(prefers-reduced-motion: reduce)"),dd=i=>mt.clamp(i,0,1);function Vm(i){let e=dd(i);return e*e*(3-2*e)}var Wi=[{id:"ferrari",name:"Ferrari 458",load:Kp},{id:"bmw",name:"BMW M4 Competition",load:$p},{id:"lamborghini",name:"Lamborghini Aventador SVJ",load:sm},{id:"bugatti",name:"Bugatti Chiron",load:Ju}],ci,Tn,Wm,fn=-1,fd=0,hs=!1,Xi=!0,Xt,pd=!1,md,Xm=!1,hd=!1;function Cl(){Pl.toggleAttribute("data-complete",hs&&!!Xt),ud.hidden=!hs||!Xt||ci.mode!=="exterior"||Tn?.running,er.hidden=ud.hidden,Xi=!0}function tr(){if(Tn?.running)return;let i=Math.max(1,Ll.offsetHeight-Pl.offsetHeight),e=Math.max(0,-Ll.getBoundingClientRect().top),t=dd(e/i),n=fn<0?0:dd((t-.235)/.72);hs=n===1,fd=Dl.matches?Math.floor(n*4)/4:n,Wm?.(fn),ci?.setComplete(hs&&!!Xt),Cl()}function Ul(i){let e=fo(location.href);if(e.mode==="not-found"){location.replace("/404.html");return}pd=!0,Tn?.running&&Tn.end(),pd=!1,e.legacy&&history.replaceState(null,"",e.path),ld(e),fn=e.index;let t=fn<0;Pl.toggleAttribute("data-catalog",t),Pl.dataset.model=t?"":Wi[fn].id,Ll.toggleAttribute("data-selected",!t),Ln.tabIndex=t?-1:0,Ln.setAttribute("aria-hidden",String(t)),t&&Ln.setAttribute("aria-label","Four cars in the collection."),["explore","drive"].includes(e.mode)&&!t?window.scrollTo(0,Ll.offsetHeight):(i||t)&&window.scrollTo(0,0),tr(),Il()}function gd(i,e=!1){let t=new URL(i,location.href);t.href!==location.href&&history[e?"replaceState":"pushState"](null,"",t),Ul(!0)}function Il(){!Xm||!Xt||Tn?.running||hd||fo(location.href).mode!=="drive"||(hd=!0,Promise.resolve().then(()=>md(!0)).finally(()=>{hd=!1}))}po.forEach(i=>i.addEventListener("click",e=>{e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||(e.preventDefault(),gd(i.getAttribute("href")),Ln.focus({preventScroll:!0}))}));function qm(){let i=fn;gd("/"),po[i]?.focus({preventScroll:!0})}window.addEventListener("scroll",tr,{passive:!0});window.addEventListener("resize",tr);window.addEventListener("hashchange",()=>Ul(!0));window.addEventListener("popstate",()=>Ul(!0));window.addEventListener("keydown",i=>{!Tn?.running&&i.key==="Escape"&&!i.defaultPrevented&&fn>=0&&ci?.mode==="exterior"&&qm()});Dl.addEventListener("change",tr);function nM(i){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,512);for(let[o,c]of[[0,"#faf5ec"],[.23,"#bdb9b5"],[.43,"#797978"],[.49,"#303432"],[.56,"#555450"],[.75,"#8c857b"],[1,"#b4aca0"]])n.addColorStop(o,c);t.fillStyle=n,t.fillRect(0,0,1024,512);for(let[o,c,l,h,u]of[[55,82,329,77,"#fffaf0"],[489,65,315,107,"#fffdf7"],[887,130,82,128,"#f8f4eb"],[378,174,68,111,"#cbcdd1"],[68,202,224,14,"#eae8e3"],[564,227,220,15,"#eae9e4"]])t.fillStyle=u,t.fillRect(o,c,l,h);let s=new Jt(e);s.mapping=Bs,s.colorSpace=bt;let r=new rs(i),a=r.fromEquirectangular(s);return s.dispose(),r.dispose(),a}async function iM(){let i=new fl({canvas:Ln,alpha:!0,antialias:!0,powerPreference:"high-performance"});i.setClearColor(0,0),i.toneMapping=wc,i.toneMappingExposure=1.07;let e=new Ss;Tn=Gm(i,e,()=>{Xt.rig.visible=!0,ci.setVehicle(Xt,Wi[fn].name),!pd&&fo(location.href).mode==="drive"?gd(Qr(fn,"explore"),!0):tr()});let t=new Map;md=async(w=!1)=>{if(!Xt||!hs||Tn.running||er.disabled)return;w||Tn.unlockAudio();let C=fn,U=location.pathname;er.disabled=!0,er.textContent="Preparing drive\u2026";try{let N=Xt;if(Wi[C].id==="bugatti"&&matchMedia("(pointer: coarse)").matches){if(t.has(C)||t.set(C,Ju({driving:!0})),N=await t.get(C),C!==fn||!hs||location.pathname!==U)return;N.rig.parent||e.add(N.rig)}Tn.begin(N,Wi[C]);let F=new URL(location.href).searchParams.get("theme");F&&Tn.setTheme(F),w?Tn.pause():(history.pushState(null,"",Qr(C,"drive")),ld(fo(location.href))),N!==Xt&&(Xt.rig.visible=!1),ci.setComplete(!1),Ln.setAttribute("aria-label","Driving "+Wi[C].name+". Use WASD or arrow keys to drive, Space to brake, H for horn, C for cabin and Escape to exit."),Ln.focus({preventScroll:!0}),Cl()}catch(N){t.delete(C),Qs.textContent="Drive could not start. Please try again.",console.error(N)}finally{er.disabled=!1,er.innerHTML='Test drive <span aria-hidden="true">\u2197</span>'}},er.addEventListener("click",()=>md(!1));let n=new ml().loadAsync(new URL("./assets/studio.hdr",import.meta.url)).catch(()=>null),s=new Map,r=new Map,a=new Gt(38,1,.05,50),o=-1;po.forEach((w,C)=>{w.addEventListener("pointerenter",()=>{o=C,Xi=!0}),w.addEventListener("pointerleave",()=>{o=-1,Xi=!0})});function c(w){if(!s.has(w)){let C=Wi[w].load().then(U=>(U.rig.visible=!1,e.add(U.rig),r.set(w,U),w===fn&&tr(),Xi=!0,U)).catch(U=>{throw s.delete(w),U});s.set(w,C)}return s.get(w)}ci=lm(Ln,w=>{Xt?.setMirrors?.(w!=="exterior"),Cl()},qm),Wm=w=>{if(Xt&&(w<0||Xt!==r.get(w))&&(Xt.rig.visible=!1,Xt.setMirrors?.(!1),Xt=void 0),w<0)return;let C=r.get(w);if(!C){let U=Wi[w].name;Ln.setAttribute("aria-label",U+" 3D model"),Qs.textContent="Loading "+U+".",c(w).catch(N=>{w===fn&&(Qs.textContent=U+" could not load. Reload to try again."),console.error(N)});return}if(Xt===C){Il();return}Xt=C,Xt.rig.visible=!0,Xt.catalogReady=!1,cd(ud,w),Qs.textContent="",ci.setVehicle(Xt,Wi[w].name),Il()},Ul(!1);let l=Math.max(fn,0);await c(l);for(let[w,C]of Wi.entries())w!==l&&c(w).catch(U=>{w===fn&&(Qs.textContent=C.name+" could not load. Reload to try again."),console.error(U)});e.environment=nM(i).texture,n.then(w=>{w&&(w.mapping=Bs,e.environment=w,Xi=!0)}),e.environmentIntensity=.62,e.environmentRotation.y=-.9,e.add(new Ls(16775144,5725814,.45));for(let[w,C,U]of[[[1,7,5],16774893,1.42],[[-3,3,1],14411519,.72],[[2,5,-6],16772576,1.27],[[-4,-5,1],13886452,.64]]){let N=new Bi(C,U);N.position.set(...w),e.add(N)}let h={front:[-.09,.078],rear:[.19,-.218],cabin:[-.255,-.171],floor:[.009,-.347],doorRight:[.067,.359],doorLeft:[-.363,.044],wheel_fl:[.233,.239],wheel_fr:[.36,.114],wheel_rl:[.33,-.09],wheel_rr:[-.305,-.294],brake_wheel_fl:[.111,.138],brake_wheel_fr:[.391,.326],brake_wheel_rl:[.35,.01],brake_wheel_rr:[-.346,-.123],headlampLeft:[-.274,.135],headlampRight:[-.087,.283],tailLeft:[.374,-.261],tailRight:[.254,-.321],windshield:[-.11,-.274],cockpit:[-.272,-.384],engine:[.19,.365]},u=new P,d=new P,f=new P(0,.62,0),m=new en,y=new en,g=new bn,p=performance.now(),x=1,_=1,b=!0,S=!1,T;new ResizeObserver(()=>{b=!0,Xi=!0}).observe(Ln),Ln.addEventListener("webglcontextlost",w=>{w.preventDefault(),S=!0,Qs.textContent="3D rendering paused."}),Ln.addEventListener("webglcontextrestored",()=>{S=!1,Qs.textContent="",Xi=!0});function E(){i.setScissorTest(!1),i.setViewport(0,0,x,_),i.clear(),i.setScissorTest(!0);for(let[w,C]of r.entries()){if(!C.catalogReady){for(let G of C.parts)G.group.position.copy(G.center),G.group.quaternion.identity(),G.group.scale.setScalar(1);C.catalogReady=!0}let U=po[w].getBoundingClientRect();if(U.width===0||U.height===0)continue;let N=U.width/U.height,F=Math.max(4.35,5.25/N)/(2*Math.tan(Math.PI*19/180)),D=.77+(o===w?.14:0);a.aspect=N,a.updateProjectionMatrix(),a.position.set(Math.sin(D)*F,.62+F*.25,Math.cos(D)*F),a.lookAt(0,.62,0),i.setViewport(U.left,_-U.bottom,U.width,U.height),i.setScissor(U.left,_-U.bottom,U.width,U.height),C.rig.visible=!0,i.render(e,a),C.rig.visible=!1}i.setScissorTest(!1),i.setViewport(0,0,x,_)}function M(w){if(S)return;let C=Tn.running||fn>=0&&!Dl.matches&&fd===0;if(!Xi&&!C)return;if(Xi=!1,b&&(b=!1,x=Math.max(1,Ln.clientWidth),_=Math.max(1,Ln.clientHeight),i.setPixelRatio(Math.min(devicePixelRatio,x<650?1.65:1.85)),i.setSize(x,_,!1)),Tn.running){Tn.frame(w,x,_);return}if(fn<0){E(),T=void 0;return}let U=x<720,N=x/_,F=Math.max(4.8,5.35/N);if(!Xt){i.clear();return}if(ci.position(N,F),T!==Xt||!hs){u.setFromMatrixColumn(ci.camera.matrixWorld,0),d.setFromMatrixColumn(ci.camera.matrixWorld,1);let D=(w-p)/1e3,G=F*N,V=Dl.matches?1:Vm(D/1.1);for(let[le,oe]of Xt.parts.entries()){let xe=Vm((fd-oe.delay*.45)/(.99-oe.delay*.45)),[Ue,Ce]=U?h[oe.name]:oe.position,Ve=C?Math.sin(D*.92+le*1.17)*.042:0;oe.group.position.copy(f).addScaledVector(u,Ue*Math.min(G,12)+(1-V)*Math.sign(Ue)*.16).addScaledVector(d,Ce*F+Ve).lerp(oe.center,xe);let[Ne,ne,ce]=oe.rotation;g.set(Ne,ne+(C?Math.sin(D*.63+le)*.04:0),ce),oe.group.quaternion.copy(m.setFromEuler(g)).slerp(y,xe);let Pe=U?Math.min(.92,x/476):1;oe.group.scale.setScalar(mt.lerp(oe.size*Pe*(.94+.06*V),1,xe))}T=hs?Xt:void 0}i.render(e,ci.camera)}function v(w){M(w),requestAnimationFrame(v)}tr(),M(performance.now()),Cl(),requestAnimationFrame(v),Xm=!0,Il()}async function CT(){await iM()}export{CT as start};
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
