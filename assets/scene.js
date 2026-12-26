(()=>{var gl=0,Ja=1,_l=2;var is=1,xl=2,Ri=3,Mn=0,It=1,hn=2,Xt=0,$n=1,Ka=2,$a=3,ja=4,vl=5;var Dn=100,yl=101,Ml=102,Sl=103,bl=104,Tl=200,Al=201,wl=202,El=203,Gs=204,Hs=205,Cl=206,Rl=207,Il=208,Pl=209,Ll=210,Dl=211,Ul=212,Nl=213,Fl=214,Ws=0,Xs=1,qs=2,jn=3,Ys=4,Zs=5,Js=6,Ks=7,Qa=0,Ol=1,Bl=2,Kt=0,eo=1,to=2,no=3,ss=4,io=5,so=6,ro=7;var ao=300,zn=301,ti=302,Sr=303,br=304,rs=306,yi=1e3,rn=1001,$s=1002,yt=1003,zl=1004;var as=1005;var mt=1006,Tr=1007;var Vn=1008;var Vt=1009,oo=1010,lo=1011,Ii=1012,Ar=1013,$t=1014,jt=1015,un=1016,wr=1017,Er=1018,Pi=1020,co=35902,ho=35899,uo=1021,fo=1022,Dt=1023,an=1026,kn=1027,po=1028,Cr=1029,Gn=1030,Rr=1031;var Ir=1033,os=33776,ls=33777,cs=33778,hs=33779,Pr=35840,Lr=35841,Dr=35842,Ur=35843,Nr=36196,Fr=37492,Or=37496,Br=37488,zr=37489,us=37490,Vr=37491,kr=37808,Gr=37809,Hr=37810,Wr=37811,Xr=37812,qr=37813,Yr=37814,Zr=37815,Jr=37816,Kr=37817,$r=37818,jr=37819,Qr=37820,ea=37821,ta=36492,na=36494,ia=36495,sa=36283,ra=36284,ds=36285,aa=36286;var Vi=2300,js=2301,Vs=2302,ka=2303,Ga=2400,Ha=2401,Wa=2402;var Vl=3200;var mo=0,kl=1,Qt="",Et="srgb",ki="srgb-linear",Gi="linear",Ke="srgb";var Jn=7680;var Xa=519,Gl=512,Hl=513,Wl=514,oa=515,Xl=516,ql=517,la=518,Yl=519,qa=35044;var go="300 es",Jt=2e3,Hi=2001;function kc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zl(){let i=Mi("canvas");return i.style.display="block",i}var $o={},Si=null;function _o(...i){let e="THREE."+i.shift();Si?Si("log",e,...i):console.log(e,...i)}function Jl(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=Jl(i);let e="THREE."+i.shift();if(Si)Si("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ie(...i){i=Jl(i);let e="THREE."+i.shift();if(Si)Si("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qs(...i){let e=i.join(" ");e in $o||($o[e]=!0,Ce(...i))}function Kl(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $l={[Ws]:Xs,[qs]:Js,[Ys]:Ks,[jn]:Zs,[Xs]:Ws,[Js]:qs,[Ks]:Ys,[Zs]:jn},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xa=Math.PI/180,er=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Hc(i,e){return(i%e+e)%e}function va(i,e,t){return(1-t)*i+t*e}function Ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var So=class So{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};So.prototype.isVector2=!0;var qe=So,ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],_=r[a+2],S=r[a+3];if(d!==S||l!==h||c!==m||u!==_){let p=l*h+c*m+u*_+d*S;p<0&&(h=-h,m=-m,_=-_,S=-S,p=-p);let f=1-o;if(p<.9995){let M=Math.acos(p),b=Math.sin(M);f=Math.sin(f*M)/b,o=Math.sin(o*M)/b,l=l*f+h*o,c=c*f+m*o,u=u*f+_*o,d=d*f+S*o}else{l=l*f+h*o,c=c*f+m*o,u=u*f+_*o,d=d*f+S*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+u*d+l*m-c*h,e[t+1]=l*_+u*h+c*d-o*m,e[t+2]=c*_+u*m+o*h-l*d,e[t+3]=u*_-o*d-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*_,this._y=c*m*d-h*u*_,this._z=c*u*_+h*m*d,this._w=c*u*d-h*m*_;break;case"YXZ":this._x=h*u*d+c*m*_,this._y=c*m*d-h*u*_,this._z=c*u*_-h*m*d,this._w=c*u*d+h*m*_;break;case"ZXY":this._x=h*u*d-c*m*_,this._y=c*m*d+h*u*_,this._z=c*u*_+h*m*d,this._w=c*u*d-h*m*_;break;case"ZYX":this._x=h*u*d-c*m*_,this._y=c*m*d+h*u*_,this._z=c*u*_-h*m*d,this._w=c*u*d+h*m*_;break;case"YZX":this._x=h*u*d+c*m*_,this._y=c*m*d+h*u*_,this._z=c*u*_-h*m*d,this._w=c*u*d-h*m*_;break;case"XZY":this._x=h*u*d-c*m*_,this._y=c*m*d-h*u*_,this._z=c*u*_+h*m*d,this._w=c*u*d+h*m*_;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bo=class bo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ya.copy(this).projectOnVector(e),this.sub(ya)}reflect(e){return this.sub(ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bo.prototype.isVector3=!0;var k=bo,ya=new k,jo=new ln,To=class To{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],m=n[5],_=n[8],S=s[0],p=s[3],f=s[6],M=s[1],b=s[4],T=s[7],R=s[2],A=s[5],I=s[8];return r[0]=a*S+o*M+l*R,r[3]=a*p+o*b+l*A,r[6]=a*f+o*T+l*I,r[1]=c*S+u*M+d*R,r[4]=c*p+u*b+d*A,r[7]=c*f+u*T+d*I,r[2]=h*S+m*M+_*R,r[5]=h*p+m*b+_*A,r[8]=h*f+m*T+_*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,_=t*d+n*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=d*S,e[1]=(s*c-u*n)*S,e[2]=(o*n-s*a)*S,e[3]=h*S,e[4]=(u*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=m*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ma.makeScale(e,t)),this}rotate(e){return this.premultiply(Ma.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};To.prototype.isMatrix3=!0;var Ue=To,Ma=new Ue,Qo=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wc(){let i={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ke&&(s.r=yn(s.r),s.g=yn(s.g),s.b=yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qt?Gi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ki]:{primaries:e,whitePoint:n,transfer:Gi,toXYZ:Qo,fromXYZ:el,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:Ke,toXYZ:Qo,fromXYZ:el,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var ke=Wc();function yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ai,tr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ai===void 0&&(ai=Mi("canvas")),ai.width=e.width,ai.height=e.height;let s=ai.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yn(t[n]/255)*255):t[n]=yn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xc=0,bi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xc++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sa(s[a].image)):r.push(Sa(s[a]))}else r=Sa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var qc=0,ba=new k,Ct=class i extends on{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=rn,s=rn,r=mt,a=Vn,o=Dt,l=Vt,c=i.DEFAULT_ANISOTROPY,u=Qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=fs(),this.name="",this.source=new bi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ao)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case rn:e.x=e.x<0?0:1;break;case $s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case rn:e.y=e.y<0?0:1;break;case $s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=ao;Ct.DEFAULT_ANISOTROPY=1;var Ao=class Ao{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],_=l[9],S=l[2],p=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-S)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+S)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,T=(m+1)/2,R=(f+1)/2,A=(u+h)/4,I=(d+S)/4,x=(_+p)/4;return b>T&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=I/n):T>R?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=A/s,r=x/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=x/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-_)*(p-_)+(d-S)*(d-S)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(d-S)/M,this.z=(h-u)/M,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ao.prototype.isVector4=!0;var ct=Ao,nr=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Ct(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wi=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ir=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class Mr{constructor(e,t,n,s,r,a,o,l,c,u,d,h,m,_,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,m,_,S,p)}set(e,t,n,s,r,a,o,l,c,u,d,h,m,_,S,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=m,f[7]=_,f[11]=S,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/oi.setFromMatrixColumn(e,0).length(),r=1/oi.setFromMatrixColumn(e,1).length(),a=1/oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*d,_=o*u,S=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+_*c,t[5]=h-S*c,t[9]=-o*l,t[2]=S-h*c,t[6]=_+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,m=l*d,_=c*u,S=c*d;t[0]=h+S*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-_,t[6]=S+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,m=l*d,_=c*u,S=c*d;t[0]=h-S*o,t[4]=-a*d,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*u,t[9]=S-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,m=a*d,_=o*u,S=o*d;t[0]=l*u,t[4]=_*c-m,t[8]=h*c+S,t[1]=l*d,t[5]=S*c+h,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,_=o*l,S=o*c;t[0]=l*u,t[4]=S-h*d,t[8]=_*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+_,t[10]=h-S*d}else if(e.order==="XZY"){let h=a*l,m=a*c,_=o*l,S=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+S,t[5]=a*u,t[9]=m*d-_,t[2]=_*d-m,t[6]=o*u,t[10]=S*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yc,e,Zc)}lookAt(e,t,n){let s=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),wn.crossVectors(n,Nt),wn.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),wn.crossVectors(n,Nt)),wn.normalize(),ys.crossVectors(Nt,wn),s[0]=wn.x,s[4]=ys.x,s[8]=Nt.x,s[1]=wn.y,s[5]=ys.y,s[9]=Nt.y,s[2]=wn.z,s[6]=ys.z,s[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],m=n[13],_=n[2],S=n[6],p=n[10],f=n[14],M=n[3],b=n[7],T=n[11],R=n[15],A=s[0],I=s[4],x=s[8],w=s[12],U=s[1],E=s[5],F=s[9],H=s[13],X=s[2],D=s[6],V=s[10],z=s[14],j=s[3],Q=s[7],ce=s[11],ve=s[15];return r[0]=a*A+o*U+l*X+c*j,r[4]=a*I+o*E+l*D+c*Q,r[8]=a*x+o*F+l*V+c*ce,r[12]=a*w+o*H+l*z+c*ve,r[1]=u*A+d*U+h*X+m*j,r[5]=u*I+d*E+h*D+m*Q,r[9]=u*x+d*F+h*V+m*ce,r[13]=u*w+d*H+h*z+m*ve,r[2]=_*A+S*U+p*X+f*j,r[6]=_*I+S*E+p*D+f*Q,r[10]=_*x+S*F+p*V+f*ce,r[14]=_*w+S*H+p*z+f*ve,r[3]=M*A+b*U+T*X+R*j,r[7]=M*I+b*E+T*D+R*Q,r[11]=M*x+b*F+T*V+R*ce,r[15]=M*w+b*H+T*z+R*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],m=e[14],_=e[3],S=e[7],p=e[11],f=e[15],M=l*m-c*h,b=o*m-c*d,T=o*h-l*d,R=a*m-c*u,A=a*h-l*u,I=a*d-o*u;return t*(S*M-p*b+f*T)-n*(_*M-p*R+f*A)+s*(_*b-S*R+f*I)-r*(_*T-S*A+p*I)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],m=e[11],_=e[12],S=e[13],p=e[14],f=e[15],M=t*o-n*a,b=t*l-s*a,T=t*c-r*a,R=n*l-s*o,A=n*c-r*o,I=s*c-r*l,x=u*S-d*_,w=u*p-h*_,U=u*f-m*_,E=d*p-h*S,F=d*f-m*S,H=h*f-m*p,X=M*H-b*F+T*E+R*U-A*w+I*x;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/X;return e[0]=(o*H-l*F+c*E)*D,e[1]=(s*F-n*H-r*E)*D,e[2]=(S*I-p*A+f*R)*D,e[3]=(h*A-d*I-m*R)*D,e[4]=(l*U-a*H-c*w)*D,e[5]=(t*H-s*U+r*w)*D,e[6]=(p*T-_*I-f*b)*D,e[7]=(u*I-h*T+m*b)*D,e[8]=(a*F-o*U+c*x)*D,e[9]=(n*U-t*F-r*x)*D,e[10]=(_*A-S*T+f*M)*D,e[11]=(d*T-u*A-m*M)*D,e[12]=(o*w-a*E-l*x)*D,e[13]=(t*E-n*w+s*x)*D,e[14]=(S*b-_*R-p*M)*D,e[15]=(u*R-d*b+h*M)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,_=r*d,S=a*u,p=a*d,f=o*d,M=l*c,b=l*u,T=l*d,R=n.x,A=n.y,I=n.z;return s[0]=(1-(S+f))*R,s[1]=(m+T)*R,s[2]=(_-b)*R,s[3]=0,s[4]=(m-T)*A,s[5]=(1-(h+f))*A,s[6]=(p+M)*A,s[7]=0,s[8]=(_+b)*I,s[9]=(p-M)*I,s[10]=(1-(h+S))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=oi.set(s[0],s[1],s[2]).length(),o=oi.set(s[4],s[5],s[6]).length(),l=oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qt.copy(this);let c=1/a,u=1/o,d=1/l;return qt.elements[0]*=c,qt.elements[1]*=c,qt.elements[2]*=c,qt.elements[4]*=u,qt.elements[5]*=u,qt.elements[6]*=u,qt.elements[8]*=d,qt.elements[9]*=d,qt.elements[10]*=d,t.setFromRotationMatrix(qt),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Jt,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),_,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===Jt)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Hi)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Jt,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),_,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===Jt)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===Hi)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Mr.prototype.isMatrix4=!0;var pt=Mr,oi=new k,qt=new pt,Yc=new k(0,0,0),Zc=new k(1,1,1),wn=new k,ys=new k,Nt=new k,tl=new pt,nl=new ln,Un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nl.setFromEuler(this),this.setFromQuaternion(nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Xi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jc=0,il=new k,li=new ln,mn=new pt,Ms=new k,Fi=new k,Kc=new k,$c=new ln,sl=new k(1,0,0),rl=new k(0,1,0),al=new k(0,0,1),ol={type:"added"},jc={type:"removed"},ci={type:"childadded",child:null},Ta={type:"childremoved",child:null},Wt=class i extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Un,n=new ln,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ue}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.multiply(li),this}rotateOnWorldAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.premultiply(li),this}rotateX(e){return this.rotateOnAxis(sl,e)}rotateY(e){return this.rotateOnAxis(rl,e)}rotateZ(e){return this.rotateOnAxis(al,e)}translateOnAxis(e,t){return il.copy(e).applyQuaternion(this.quaternion),this.position.add(il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sl,e)}translateY(e){return this.translateOnAxis(rl,e)}translateZ(e){return this.translateOnAxis(al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ms.copy(e):Ms.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Fi,Ms,this.up):mn.lookAt(Ms,Fi,this.up),this.quaternion.setFromRotationMatrix(mn),s&&(mn.extractRotation(s.matrixWorld),li.setFromRotationMatrix(mn),this.quaternion.premultiply(li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ol),ci.child=e,this.dispatchEvent(ci),ci.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jc),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ol),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,e,Kc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,$c,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new k(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qc={type:"move"},Ti=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,n),f=this._getHandJoint(c,S);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qc)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Aa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ke.workingColorSpace){if(e=Hc(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Aa(a,r,e+1/3),this.g=Aa(a,r,e),this.b=Aa(a,r,e-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=jl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return ke.workingToColorSpace(bt.copy(this),e),Math.round(He(bt.r*255,0,255))*65536+Math.round(He(bt.g*255,0,255))*256+Math.round(He(bt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.workingToColorSpace(bt.copy(this),t);let n=bt.r,s=bt.g,r=bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ke.workingColorSpace){return ke.workingToColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=Et){ke.workingToColorSpace(bt.copy(this),e);let t=bt.r,n=bt.g,s=bt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Ss);let n=va(En.h,Ss.h,t),s=va(En.s,Ss.s,t),r=va(En.l,Ss.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bt=new Ze;Ze.NAMES=jl;var qi=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yt=new k,gn=new k,wa=new k,_n=new k,hi=new k,ui=new k,ll=new k,Ea=new k,Ca=new k,Ra=new k,Ia=new ct,Pa=new ct,La=new ct,Ln=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yt.subVectors(e,t),s.cross(Yt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yt.subVectors(s,t),gn.subVectors(n,t),wa.subVectors(e,t);let a=Yt.dot(Yt),o=Yt.dot(gn),l=Yt.dot(wa),c=gn.dot(gn),u=gn.dot(wa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(a,_n.y),l.addScaledVector(o,_n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ia.setScalar(0),Pa.setScalar(0),La.setScalar(0),Ia.fromBufferAttribute(e,t),Pa.fromBufferAttribute(e,n),La.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ia,r.x),a.addScaledVector(Pa,r.y),a.addScaledVector(La,r.z),a}static isFrontFacing(e,t,n,s){return Yt.subVectors(n,t),gn.subVectors(e,t),Yt.cross(gn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yt.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Yt.cross(gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;hi.subVectors(s,n),ui.subVectors(r,n),Ea.subVectors(e,n);let l=hi.dot(Ea),c=ui.dot(Ea);if(l<=0&&c<=0)return t.copy(n);Ca.subVectors(e,s);let u=hi.dot(Ca),d=ui.dot(Ca);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(hi,a);Ra.subVectors(e,r);let m=hi.dot(Ra),_=ui.dot(Ra);if(_>=0&&m<=_)return t.copy(r);let S=m*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(ui,o);let p=u*_-m*d;if(p<=0&&d-u>=0&&m-_>=0)return ll.subVectors(r,s),o=(d-u)/(d-u+(m-_)),t.copy(s).addScaledVector(ll,o);let f=1/(p+S+h);return a=S*f,o=h*f,t.copy(n).addScaledVector(hi,a).addScaledVector(ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zt):Zt.fromBufferAttribute(r,a),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bs.copy(n.boundingBox)),bs.applyMatrix4(e.matrixWorld),this.union(bs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oi),Ts.subVectors(this.max,Oi),di.subVectors(e.a,Oi),fi.subVectors(e.b,Oi),pi.subVectors(e.c,Oi),Cn.subVectors(fi,di),Rn.subVectors(pi,fi),Xn.subVectors(di,pi);let t=[0,-Cn.z,Cn.y,0,-Rn.z,Rn.y,0,-Xn.z,Xn.y,Cn.z,0,-Cn.x,Rn.z,0,-Rn.x,Xn.z,0,-Xn.x,-Cn.y,Cn.x,0,-Rn.y,Rn.x,0,-Xn.y,Xn.x,0];return!Da(t,di,fi,pi,Ts)||(t=[1,0,0,0,1,0,0,0,1],!Da(t,di,fi,pi,Ts))?!1:(As.crossVectors(Cn,Rn),t=[As.x,As.y,As.z],Da(t,di,fi,pi,Ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xn=[new k,new k,new k,new k,new k,new k,new k,new k],Zt=new k,bs=new Nn,di=new k,fi=new k,pi=new k,Cn=new k,Rn=new k,Xn=new k,Oi=new k,Ts=new k,As=new k,qn=new k;function Da(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qn.fromArray(i,r);let o=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),u=n.dot(qn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ft=new k,ws=new qe,eh=0,Ot=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qa,this.updateRanges=[],this.gpuType=jt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyMatrix3(e),this.setXY(t,ws.x,ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qa&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Yi=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zi=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ht=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},th=new Nn,Bi=new k,Ua=new k,Ai=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):th.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bi.subVectors(e,this.center);let t=Bi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bi.copy(e.center).add(Ua)),this.expandByPoint(Bi.copy(e.center).sub(Ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nh=0,Gt=new pt,Na=new Wt,mi=new k,Ft=new Nn,zi=new Nn,vt=new k,cn=class i extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kc(e)?Zi:Yi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return Na.lookAt(e),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ft.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zi.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Ft.min,zi.min),Ft.expandByPoint(vt),vt.addVectors(Ft.max,zi.max),Ft.expandByPoint(vt)):(Ft.expandByPoint(zi.min),Ft.expandByPoint(zi.max))}Ft.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vt.fromBufferAttribute(o,c),l&&(mi.fromBufferAttribute(e,c),vt.add(mi)),s=Math.max(s,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new k,l[x]=new k;let c=new k,u=new k,d=new k,h=new qe,m=new qe,_=new qe,S=new k,p=new k;function f(x,w,U){c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,U),h.fromBufferAttribute(r,x),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,U),u.sub(c),d.sub(c),m.sub(h),_.sub(h);let E=1/(m.x*_.y-_.x*m.y);isFinite(E)&&(S.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(E),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(E),o[x].add(S),o[w].add(S),o[U].add(S),l[x].add(p),l[w].add(p),l[U].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let x=0,w=M.length;x<w;++x){let U=M[x],E=U.start,F=U.count;for(let H=E,X=E+F;H<X;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let b=new k,T=new k,R=new k,A=new k;function I(x){R.fromBufferAttribute(s,x),A.copy(R);let w=o[x];b.copy(w),b.sub(R.multiplyScalar(R.dot(w))).normalize(),T.crossVectors(A,w);let E=T.dot(l[x])<0?-1:1;a.setXYZW(x,b.x,b.y,b.z,E)}for(let x=0,w=M.length;x<w;++x){let U=M[x],E=U.start,F=U.count;for(let H=E,X=E+F;H<X;H+=3)I(e.getX(H+0)),I(e.getX(H+1)),I(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,d=new k;if(e)for(let h=0,m=e.count;h<m;h+=3){let _=e.getX(h+0),S=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,_=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?m=l[S]*o.data.stride+o.offset:m=l[S]*u;for(let f=0;f<u;f++)h[_++]=c[m++]}return new Ot(h,u,d)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=e(h,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ih=0,Qn=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=$n,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gs,this.blendDst=Hs,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jn,this.stencilZFail=Jn,this.stencilZPass=Jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$n&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gs&&(n.blendSrc=this.blendSrc),this.blendDst!==Hs&&(n.blendDst=this.blendDst),this.blendEquation!==Dn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vn=new k,Fa=new k,Es=new k,In=new k,Oa=new k,Cs=new k,Ba=new k,sr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.origin).addScaledVector(this.direction,t),vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fa.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),In.copy(this.origin).sub(Fa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Es),o=In.dot(this.direction),l=-In.dot(Es),c=In.lengthSq(),u=Math.abs(1-a*a),d,h,m,_;if(u>0)if(d=a*l-o,h=a*o-l,_=r*u,d>=0)if(h>=-_)if(h<=_){let S=1/u;d*=S,h*=S,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fa).addScaledVector(Es,h),m}intersectSphere(e,t){vn.subVectors(e.center,this.origin);let n=vn.dot(this.direction),s=vn.dot(vn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,n,s,r){Oa.subVectors(t,e),Cs.subVectors(n,e),Ba.crossVectors(Oa,Cs);let a=this.direction.dot(Ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;In.subVectors(this.origin,e);let l=o*this.direction.dot(Cs.crossVectors(In,Cs));if(l<0)return null;let c=o*this.direction.dot(Oa.cross(In));if(c<0||l+c>a)return null;let u=-o*In.dot(Ba);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cl=new pt,Yn=new sr,Rs=new Ai,hl=new k,Is=new k,Ps=new k,Ls=new k,za=new k,Ds=new k,ul=new k,Us=new k,Lt=class extends Wt{constructor(e=new cn,t=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ds.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(za.fromBufferAttribute(d,e),a?Ds.addScaledVector(za,u):Ds.addScaledVector(za.sub(t),u))}t.add(Ds)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(r),Yn.copy(e.ray).recast(e.near),!(Rs.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Rs,hl)===null||Yn.origin.distanceToSquared(hl)>(e.far-e.near)**2))&&(cl.copy(r).invert(),Yn.copy(e.ray).applyMatrix4(cl),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){let p=h[_],f=a[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let T=M,R=b;T<R;T+=3){let A=o.getX(T),I=o.getX(T+1),x=o.getX(T+2);s=Ns(this,f,e,n,c,u,d,A,I,x),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let p=_,f=S;p<f;p+=3){let M=o.getX(p),b=o.getX(p+1),T=o.getX(p+2);s=Ns(this,a,e,n,c,u,d,M,b,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){let p=h[_],f=a[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let T=M,R=b;T<R;T+=3){let A=T,I=T+1,x=T+2;s=Ns(this,f,e,n,c,u,d,A,I,x),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let p=_,f=S;p<f;p+=3){let M=p,b=p+1,T=p+2;s=Ns(this,a,e,n,c,u,d,M,b,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function sh(i,e,t,n,s,r,a,o){let l;if(e.side===It?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Mn,o),l===null)return null;Us.copy(o),Us.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Us);return c<t.near||c>t.far?null:{distance:c,point:Us.clone(),object:i}}function Ns(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Is),i.getVertexPosition(l,Ps),i.getVertexPosition(c,Ls);let u=sh(i,e,t,n,Is,Ps,Ls,ul);if(u){let d=new k;Ln.getBarycoord(ul,Is,Ps,Ls,d),s&&(u.uv=Ln.getInterpolatedAttribute(s,o,l,c,d,new qe)),r&&(u.uv1=Ln.getInterpolatedAttribute(r,o,l,c,d,new qe)),a&&(u.normal=Ln.getInterpolatedAttribute(a,o,l,c,d,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Ln.getNormal(Is,Ps,Ls,h.normal),u.face=h,u.barycoord=d}return u}var wi=class extends Ct{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yt,u=yt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Va=new k,rh=new k,ah=new Ue,sn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Va.subVectors(n,t).cross(rh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Va),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ah.getNormalMatrix(e),s=this.coplanarPoint(Va).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zn=new Ai,oh=new qe(.5,.5),Fs=new k,Ki=class{constructor(e=new sn,t=new sn,n=new sn,s=new sn,r=new sn,a=new sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],_=r[8],S=r[9],p=r[10],f=r[11],M=r[12],b=r[13],T=r[14],R=r[15];if(s[0].setComponents(c-a,m-u,f-_,R-M).normalize(),s[1].setComponents(c+a,m+u,f+_,R+M).normalize(),s[2].setComponents(c+o,m+d,f+S,R+b).normalize(),s[3].setComponents(c-o,m-d,f-S,R-b).normalize(),n)s[4].setComponents(l,h,p,T).normalize(),s[5].setComponents(c-l,m-h,f-p,R-T).normalize();else if(s[4].setComponents(c-l,m-h,f-p,R-T).normalize(),t===Jt)s[5].setComponents(c+l,m+h,f+p,R+T).normalize();else if(t===Hi)s[5].setComponents(l,h,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(e){Zn.center.set(0,0,0);let t=oh.distanceTo(e.center);return Zn.radius=.7071067811865476+t,Zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fs.x=s.normal.x>0?e.max.x:e.min.x,Fs.y=s.normal.y>0?e.max.y:e.min.y,Fs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $i=class extends Ct{constructor(e=[],t=zn,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Sn=class extends Ct{constructor(e,t,n=$t,s,r,a,o=yt,l=yt,c,u=an,d=1){if(u!==an&&u!==kn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rr=class extends Sn{constructor(e,t=$t,n=zn,s,r,a=yt,o=yt,l,c=an){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ji=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ei=class i extends cn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(d,2));function _(S,p,f,M,b,T,R,A,I,x,w){let U=T/I,E=R/x,F=T/2,H=R/2,X=A/2,D=I+1,V=x+1,z=0,j=0,Q=new k;for(let ce=0;ce<V;ce++){let ve=ce*E-H;for(let Se=0;Se<D;Se++){let Ge=Se*U-F;Q[S]=Ge*M,Q[p]=ve*b,Q[f]=X,c.push(Q.x,Q.y,Q.z),Q[S]=0,Q[p]=0,Q[f]=A>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(Se/I),d.push(1-ce/x),z+=1}}for(let ce=0;ce<x;ce++)for(let ve=0;ve<I;ve++){let Se=h+ve+D*ce,Ge=h+ve+D*(ce+1),Je=h+(ve+1)+D*(ce+1),Re=h+(ve+1)+D*ce;l.push(Se,Ge,Re),l.push(Ge,Je,Re),j+=6}o.addGroup(m,j,w),m+=j,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ei=class i extends cn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,m=[],_=[],S=[],p=[];for(let f=0;f<u;f++){let M=f*h-a;for(let b=0;b<c;b++){let T=b*d-r;_.push(T,-M,0),S.push(0,0,1),p.push(b/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let b=M+c*f,T=M+c*(f+1),R=M+1+c*(f+1),A=M+1+c*f;m.push(b,T,A),m.push(T,R,A)}this.setIndex(m),this.setAttribute("position",new Ht(_,3)),this.setAttribute("normal",new Ht(S,3)),this.setAttribute("uv",new Ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ni(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(dl(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(dl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function At(i){let e={};for(let t=0;t<i.length;t++){let n=ni(i[t]);for(let s in n)e[s]=n[s]}return e}function dl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ke.workingColorSpace}var Ql={clone:ni,merge:At},ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ch,this.fragmentShader=hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ni(e.uniforms),this.uniformsGroups=lh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ar=class extends Rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var or=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lr=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var Fn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cr=class extends Fn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ga,endingEnd:Ga}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ha:r=e,o=2*t-n;break;case Wa:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ha:a=e,l=2*n-t;break;case Wa:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),S=_*_,p=S*_,f=-h*p+2*h*S-h*_,M=(1+h)*p+(-1.5-2*h)*S+(-.5+h)*_+1,b=(-1-m)*p+(1.5+m)*S+.5*_,T=m*p-m*S;for(let R=0;R!==o;++R)r[R]=f*a[u+R]+M*a[c+R]+b*a[l+R]+T*a[d+R];return r}},hr=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},ur=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dr=class extends Fn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,d=u.inTangents,h=u.outTangents;if(!d||!h){let S=(n-t)/(s-t),p=1-S;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*S;return r}let m=o*2,_=e-1;for(let S=0;S!==o;++S){let p=a[c+S],f=a[l+S],M=_*m+S*2,b=h[M],T=h[M+1],R=e*m+S*2,A=d[R],I=d[R+1],x=(n-t)/(s-t),w,U,E,F,H;for(let X=0;X<8;X++){w=x*x,U=w*x,E=1-x,F=E*E,H=F*E;let V=H*t+3*F*x*b+3*E*w*A+U*s-n;if(Math.abs(V)<1e-10)break;let z=3*F*(b-t)+6*E*x*(A-b)+3*w*(s-A);if(Math.abs(z)<1e-10)break;x=x-V/z,x=Math.max(0,Math.min(1,x))}r[S]=H*p+3*F*x*T+3*E*w*I+U*f}return r}},zt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ur(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Vi:t=this.InterpolantFactoryMethodDiscrete;break;case js:t=this.InterpolantFactoryMethodLinear;break;case Vs:t=this.InterpolantFactoryMethodSmooth;break;case ka:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vi;case this.InterpolantFactoryMethodLinear:return js;case this.InterpolantFactoryMethodSmooth:return Vs;case this.InterpolantFactoryMethodBezier:return ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ie("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ie("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Gc(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ie("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vs,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,m=d+n;for(let _=0;_!==n;++_){let S=t[d+_];if(S!==t[h+_]||S!==t[m+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zt.prototype.ValueTypeName="";zt.prototype.TimeBufferType=Float32Array;zt.prototype.ValueBufferType=Float32Array;zt.prototype.DefaultInterpolation=js;var On=class extends zt{constructor(e,t,n){super(e,t,n)}};On.prototype.ValueTypeName="bool";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=Vi;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends zt{constructor(e,t,n,s){super(e,t,n,s)}};fr.prototype.ValueTypeName="color";var pr=class extends zt{constructor(e,t,n,s){super(e,t,n,s)}};pr.prototype.ValueTypeName="number";var mr=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qi=class extends zt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new mr(this.times,this.values,this.getValueSize(),e)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends zt{constructor(e,t,n){super(e,t,n)}};Bn.prototype.ValueTypeName="string";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=Vi;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends zt{constructor(e,t,n,s){super(e,t,n,s)}};gr.prototype.ValueTypeName="vector";var ks={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(fl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!fl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function fl(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var _r=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ec=new _r,Ci=class{constructor(e){this.manager=e!==void 0?e:ec,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi=new WeakMap,xr=class extends Ci{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ks.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=gi.get(a);d===void 0&&(d=[],gi.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Mi("img");function l(){u(),t&&t(this);let d=gi.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onLoad&&m.onLoad(this)}gi.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),ks.remove(`image:${e}`);let h=gi.get(this)||[];for(let m=0;m<h.length;m++){let _=h[m];_.onError&&_.onError(d)}gi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ks.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var es=class extends Ci{constructor(e){super(e)}load(e,t,n,s){let r=new Ct,a=new xr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Bs=new k,zs=new ln,nn=new k,ts=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bs,zs,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bs,zs,nn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Bs,zs,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bs,zs,nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pn=new k,pl=new qe,ml=new qe,Tt=class extends ts{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z)}getViewSize(e,t){return this.getViewBounds(e,pl,ml),t.subVectors(ml,pl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ns=class extends ts{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var _i=-90,xi=1,vr=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tt(_i,xi,e,t);s.layers=this.layers,this.add(s);let r=new Tt(_i,xi,e,t);r.layers=this.layers,this.add(r);let a=new Tt(_i,xi,e,t);a.layers=this.layers,this.add(a);let o=new Tt(_i,xi,e,t);o.layers=this.layers,this.add(o);let l=new Tt(_i,xi,e,t);l.layers=this.layers,this.add(l);let c=new Tt(_i,xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Jt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},yr=class extends Tt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vo="\\[\\]\\.:\\/",uh=new RegExp("["+vo+"]","g"),yo="[^"+vo+"]",dh="[^"+vo.replace("\\.","")+"]",fh=/((?:WC+[\/:])*)/.source.replace("WC",yo),ph=/(WCOD+)?/.source.replace("WCOD",dh),mh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yo),gh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yo),_h=new RegExp("^"+fh+ph+mh+gh+"$"),xh=["material","materials","bones","map"],Ya=class{constructor(e,t,n){let s=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uh,"")}static parseTrackName(e){let t=_h.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Ya;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mm=new Float32Array(1);var wo=class wo{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};wo.prototype.isMatrix2=!0;var Za=wo;function Mo(i,e,t,n){let s=vh(n);switch(t){case uo:return i*e;case po:return i*e/s.components*s.byteLength;case Cr:return i*e/s.components*s.byteLength;case Gn:return i*e*2/s.components*s.byteLength;case Rr:return i*e*2/s.components*s.byteLength;case fo:return i*e*3/s.components*s.byteLength;case Dt:return i*e*4/s.components*s.byteLength;case Ir:return i*e*4/s.components*s.byteLength;case os:case ls:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cs:case hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lr:case Ur:return Math.max(i,16)*Math.max(e,8)/4;case Pr:case Dr:return Math.max(i,8)*Math.max(e,8)/2;case Nr:case Fr:case Br:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Or:case us:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $r:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ea:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ta:case na:case ia:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sa:case ra:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ds:case aa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vh(i){switch(i){case Vt:case oo:return{byteLength:1,components:1};case Ii:case lo:case un:return{byteLength:2,components:1};case wr:case Er:return{byteLength:2,components:4};case $t:case Ar:case jt:return{byteLength:4,components:1};case co:case ho:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function bc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mh(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((m,_)=>m.start-_.start);let h=0;for(let m=1;m<d.length;m++){let _=d[h],S=d[m];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++h,d[h]=S)}d.length=h+1;for(let m=0,_=d.length;m<_;m++){let S=d[m];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Sh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bh=`#ifdef USE_ALPHAHASH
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
#endif`,Th=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ah=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ch=`#ifdef USE_AOMAP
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
#endif`,Rh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ih=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ph=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nh=`#ifdef USE_IRIDESCENCE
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
#endif`,Fh=`#ifdef USE_BUMPMAP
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
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Xh=`#define PI 3.141592653589793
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
} // validated`,qh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yh=`vec3 transformedNormal = objectNormal;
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
#endif`,Zh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$h=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eu=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,tu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,nu=`#ifdef USE_ENVMAP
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
#endif`,iu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ru=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,au=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ou=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cu=`#ifdef USE_GRADIENTMAP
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
}`,hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fu=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,pu=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,mu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_u=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,yu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mu=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Su=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,bu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tu=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Au=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ru=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lu=`#if defined( USE_POINTS_UV )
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
#endif`,Du=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ou=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bu=`#ifdef USE_MORPHTARGETS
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
#endif`,zu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ku=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xu=`#ifdef USE_NORMALMAP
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
#endif`,qu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ju=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ku=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$u=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ju=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ed=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,td=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,id=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ad=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,od=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,ld=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cd=`#ifdef USE_SKINNING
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
#endif`,hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ud=`#ifdef USE_SKINNING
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
#endif`,dd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,md=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gd=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_d=`#ifdef USE_TRANSMISSION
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
#endif`,xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bd=`uniform sampler2D t2D;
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
}`,Td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ad=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ed=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cd=`#include <common>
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
}`,Rd=`#if DEPTH_PACKING == 3200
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
}`,Id=`#define DISTANCE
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
}`,Pd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ld=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`uniform float scale;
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
}`,Nd=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,Od=`uniform vec3 diffuse;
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
}`,Bd=`#define LAMBERT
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
}`,zd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Vd=`#define MATCAP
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
}`,kd=`#define MATCAP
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
}`,Gd=`#define NORMAL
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
}`,Hd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wd=`#define PHONG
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
}`,Xd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,qd=`#define STANDARD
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
}`,Yd=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Zd=`#define TOON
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
}`,Jd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Kd=`uniform float size;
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
}`,$d=`uniform vec3 diffuse;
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
}`,jd=`#include <common>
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
}`,Qd=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,ef=`uniform float rotation;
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
}`,tf=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Sh,alphahash_pars_fragment:bh,alphamap_fragment:Th,alphamap_pars_fragment:Ah,alphatest_fragment:wh,alphatest_pars_fragment:Eh,aomap_fragment:Ch,aomap_pars_fragment:Rh,batching_pars_vertex:Ih,batching_vertex:Ph,begin_vertex:Lh,beginnormal_vertex:Dh,bsdfs:Uh,iridescence_fragment:Nh,bumpmap_pars_fragment:Fh,clipping_planes_fragment:Oh,clipping_planes_pars_fragment:Bh,clipping_planes_pars_vertex:zh,clipping_planes_vertex:Vh,color_fragment:kh,color_pars_fragment:Gh,color_pars_vertex:Hh,color_vertex:Wh,common:Xh,cube_uv_reflection_fragment:qh,defaultnormal_vertex:Yh,displacementmap_pars_vertex:Zh,displacementmap_vertex:Jh,emissivemap_fragment:Kh,emissivemap_pars_fragment:$h,colorspace_fragment:jh,colorspace_pars_fragment:Qh,envmap_fragment:eu,envmap_common_pars_fragment:tu,envmap_pars_fragment:nu,envmap_pars_vertex:iu,envmap_physical_pars_fragment:pu,envmap_vertex:su,fog_vertex:ru,fog_pars_vertex:au,fog_fragment:ou,fog_pars_fragment:lu,gradientmap_pars_fragment:cu,lightmap_pars_fragment:hu,lights_lambert_fragment:uu,lights_lambert_pars_fragment:du,lights_pars_begin:fu,lights_toon_fragment:mu,lights_toon_pars_fragment:gu,lights_phong_fragment:_u,lights_phong_pars_fragment:xu,lights_physical_fragment:vu,lights_physical_pars_fragment:yu,lights_fragment_begin:Mu,lights_fragment_maps:Su,lights_fragment_end:bu,lightprobes_pars_fragment:Tu,logdepthbuf_fragment:Au,logdepthbuf_pars_fragment:wu,logdepthbuf_pars_vertex:Eu,logdepthbuf_vertex:Cu,map_fragment:Ru,map_pars_fragment:Iu,map_particle_fragment:Pu,map_particle_pars_fragment:Lu,metalnessmap_fragment:Du,metalnessmap_pars_fragment:Uu,morphinstance_vertex:Nu,morphcolor_vertex:Fu,morphnormal_vertex:Ou,morphtarget_pars_vertex:Bu,morphtarget_vertex:zu,normal_fragment_begin:Vu,normal_fragment_maps:ku,normal_pars_fragment:Gu,normal_pars_vertex:Hu,normal_vertex:Wu,normalmap_pars_fragment:Xu,clearcoat_normal_fragment_begin:qu,clearcoat_normal_fragment_maps:Yu,clearcoat_pars_fragment:Zu,iridescence_pars_fragment:Ju,opaque_fragment:Ku,packing:$u,premultiplied_alpha_fragment:ju,project_vertex:Qu,dithering_fragment:ed,dithering_pars_fragment:td,roughnessmap_fragment:nd,roughnessmap_pars_fragment:id,shadowmap_pars_fragment:sd,shadowmap_pars_vertex:rd,shadowmap_vertex:ad,shadowmask_pars_fragment:od,skinbase_vertex:ld,skinning_pars_vertex:cd,skinning_vertex:hd,skinnormal_vertex:ud,specularmap_fragment:dd,specularmap_pars_fragment:fd,tonemapping_fragment:pd,tonemapping_pars_fragment:md,transmission_fragment:gd,transmission_pars_fragment:_d,uv_pars_fragment:xd,uv_pars_vertex:vd,uv_vertex:yd,worldpos_vertex:Md,background_vert:Sd,background_frag:bd,backgroundCube_vert:Td,backgroundCube_frag:Ad,cube_vert:wd,cube_frag:Ed,depth_vert:Cd,depth_frag:Rd,distance_vert:Id,distance_frag:Pd,equirect_vert:Ld,equirect_frag:Dd,linedashed_vert:Ud,linedashed_frag:Nd,meshbasic_vert:Fd,meshbasic_frag:Od,meshlambert_vert:Bd,meshlambert_frag:zd,meshmatcap_vert:Vd,meshmatcap_frag:kd,meshnormal_vert:Gd,meshnormal_frag:Hd,meshphong_vert:Wd,meshphong_frag:Xd,meshphysical_vert:qd,meshphysical_frag:Yd,meshtoon_vert:Zd,meshtoon_frag:Jd,points_vert:Kd,points_frag:$d,shadow_vert:jd,shadow_frag:Qd,sprite_vert:ef,sprite_frag:tf},ue={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},fn={basic:{uniforms:At([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:At([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:At([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:At([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:At([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:At([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:At([ue.points,ue.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:At([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:At([ue.common,ue.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:At([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:At([ue.sprite,ue.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:At([ue.common,ue.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:At([ue.lights,ue.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};fn.physical={uniforms:At([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var ca={r:0,b:0,g:0},nf=new pt,Tc=new Ue;Tc.set(-1,0,0,0,1,0,0,0,1);function sf(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function m(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let T=M.backgroundBlurriness>0;b=e.get(b,T)}return b}function _(M){let b=!1,T=m(M);T===null?p(a,o):T&&T.isColor&&(p(T,1),b=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,b){let T=m(b);T&&(T.isCubeTexture||T.mapping===rs)?(c===void 0&&(c=new Lt(new Ei(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:ni(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nf.makeRotationFromEuler(b.backgroundRotation)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tc),c.material.toneMapped=ke.getTransfer(T.colorSpace)!==Ke,(u!==T||d!==T.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Lt(new ei(2,2),new Rt({name:"BackgroundMaterial",uniforms:ni(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ke.getTransfer(T.colorSpace)!==Ke,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,b){M.getRGB(ca,xo(i)),t.buffers.color.setClear(ca.r,ca.g,ca.b,b,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:_,addToRenderList:S,dispose:f}}function rf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(E,F,H,X,D){let V=!1,z=d(E,X,H,F);r!==z&&(r=z,c(r.object)),V=m(E,X,H,D),V&&_(E,X,H,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,T(E,F,H,X),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function d(E,F,H,X){let D=X.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let z=E.isInstancedMesh===!0?E.id:0,j=V[z];j===void 0&&(j={},V[z]=j);let Q=j[H.id];Q===void 0&&(Q={},j[H.id]=Q);let ce=Q[D];return ce===void 0&&(ce=h(l()),Q[D]=ce),ce}function h(E){let F=[],H=[],X=[];for(let D=0;D<t;D++)F[D]=0,H[D]=0,X[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:X,object:E,attributes:{},index:null}}function m(E,F,H,X){let D=r.attributes,V=F.attributes,z=0,j=H.getAttributes();for(let Q in j)if(j[Q].location>=0){let ve=D[Q],Se=V[Q];if(Se===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(Se=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(Se=E.instanceColor)),ve===void 0||ve.attribute!==Se||Se&&ve.data!==Se.data)return!0;z++}return r.attributesNum!==z||r.index!==X}function _(E,F,H,X){let D={},V=F.attributes,z=0,j=H.getAttributes();for(let Q in j)if(j[Q].location>=0){let ve=V[Q];ve===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(ve=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(ve=E.instanceColor));let Se={};Se.attribute=ve,ve&&ve.data&&(Se.data=ve.data),D[Q]=Se,z++}r.attributes=D,r.attributesNum=z,r.index=X}function S(){let E=r.newAttributes;for(let F=0,H=E.length;F<H;F++)E[F]=0}function p(E){f(E,0)}function f(E,F){let H=r.newAttributes,X=r.enabledAttributes,D=r.attributeDivisors;H[E]=1,X[E]===0&&(i.enableVertexAttribArray(E),X[E]=1),D[E]!==F&&(i.vertexAttribDivisor(E,F),D[E]=F)}function M(){let E=r.newAttributes,F=r.enabledAttributes;for(let H=0,X=F.length;H<X;H++)F[H]!==E[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function b(E,F,H,X,D,V,z){z===!0?i.vertexAttribIPointer(E,F,H,D,V):i.vertexAttribPointer(E,F,H,X,D,V)}function T(E,F,H,X){S();let D=X.attributes,V=H.getAttributes(),z=F.defaultAttributeValues;for(let j in V){let Q=V[j];if(Q.location>=0){let ce=D[j];if(ce===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(ce=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(ce=E.instanceColor)),ce!==void 0){let ve=ce.normalized,Se=ce.itemSize,Ge=e.get(ce);if(Ge===void 0)continue;let Je=Ge.buffer,Re=Ge.type,Y=Ge.bytesPerElement,le=Re===i.INT||Re===i.UNSIGNED_INT||ce.gpuType===Ar;if(ce.isInterleavedBufferAttribute){let ie=ce.data,we=ie.stride,Pe=ce.offset;if(ie.isInstancedInterleavedBuffer){for(let Ee=0;Ee<Q.locationSize;Ee++)f(Q.location+Ee,ie.meshPerAttribute);E.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ee=0;Ee<Q.locationSize;Ee++)p(Q.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let Ee=0;Ee<Q.locationSize;Ee++)b(Q.location+Ee,Se/Q.locationSize,Re,ve,we*Y,(Pe+Se/Q.locationSize*Ee)*Y,le)}else{if(ce.isInstancedBufferAttribute){for(let ie=0;ie<Q.locationSize;ie++)f(Q.location+ie,ce.meshPerAttribute);E.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ie=0;ie<Q.locationSize;ie++)p(Q.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let ie=0;ie<Q.locationSize;ie++)b(Q.location+ie,Se/Q.locationSize,Re,ve,Se*Y,Se/Q.locationSize*ie*Y,le)}}else if(z!==void 0){let ve=z[j];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(Q.location,ve);break;case 3:i.vertexAttrib3fv(Q.location,ve);break;case 4:i.vertexAttrib4fv(Q.location,ve);break;default:i.vertexAttrib1fv(Q.location,ve)}}}}M()}function R(){w();for(let E in n){let F=n[E];for(let H in F){let X=F[H];for(let D in X){let V=X[D];for(let z in V)u(V[z].object),delete V[z];delete X[D]}}delete n[E]}}function A(E){if(n[E.id]===void 0)return;let F=n[E.id];for(let H in F){let X=F[H];for(let D in X){let V=X[D];for(let z in V)u(V[z].object),delete V[z];delete X[D]}}delete n[E.id]}function I(E){for(let F in n){let H=n[F];for(let X in H){let D=H[X];if(D[E.id]===void 0)continue;let V=D[E.id];for(let z in V)u(V[z].object),delete V[z];delete D[E.id]}}}function x(E){for(let F in n){let H=n[F],X=E.isInstancedMesh===!0?E.id:0,D=H[X];if(D!==void 0){for(let V in D){let z=D[V];for(let j in z)u(z[j].object),delete z[j];delete D[V]}delete H[X],Object.keys(H).length===0&&delete n[F]}}}function w(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:I,initAttributes:S,enableAttribute:p,disableUnusedAttributes:M}}function af(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function of(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Dt&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let x=I===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Vt&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==jt&&!x)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:T,maxSamples:R,samples:A}}function lf(i){let e=this,t=null,n=0,s=!1,r=!1,a=new sn,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let _=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{let M=r?0:n,b=M*4,T=f.clippingState||null;l.value=T,T=u(_,h,b,m);for(let R=0;R!==b;++R)T[R]=t[R];f.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,m,_){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,_!==!0||p===null){let f=m+S*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<f)&&(p=new Float32Array(f));for(let b=0,T=m;b!==S;++b,T+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var Hn=4,tc=[.125,.215,.35,.446,.526,.582],ii=20,cf=256,ps=new ns,nc=new Ze,Eo=null,Co=0,Ro=0,Io=!1,hf=new k,ua=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=hf}=r;Eo=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Eo,Co,Ro),this._renderer.xr.enabled=Io,e.scissorTest=!1,Li(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zn||e.mapping===ti?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eo=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mt,minFilter:mt,generateMipmaps:!1,type:un,format:Dt,colorSpace:ki,depthBuffer:!1},s=ic(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ic(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=uf(r)),this._blurMaterial=ff(r,e,t),this._ggxMaterial=df(r,e,t)}return s}_compileMaterial(e){let t=new Lt(new cn,e);this._renderer.compile(t,ps)}_sceneToCubeUV(e,t,n,s,r){let l=new Tt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,m=d.toneMapping;d.getClearColor(nc),d.toneMapping=Kt,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Lt(new Ei,new Ji({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,p=S.material,f=!1,M=e.background;M?M.isColor&&(p.color.copy(M),e.background=null,f=!0):(p.color.copy(nc),f=!0);for(let b=0;b<6;b++){let T=b%3;T===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):T===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let R=this._cubeSize;Li(s,T*R,b>2?R:0,R,R),d.setRenderTarget(s),f&&d.render(S,l),d.render(e,l)}d.toneMapping=m,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===zn||e.mapping===ti;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Li(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ps)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,m=d*h,{_lodMax:_}=this,S=this._sizeLods[n],p=3*S*(n>_-Hn?n-_+Hn:0),f=4*(this._cubeSize-S);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=_-t,Li(r,p,f,3*S,2*S),s.setRenderTarget(r),s.render(o,ps),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-n,Li(e,p,f,3*S,2*S),s.setRenderTarget(e),s.render(o,ps)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ie("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=c;let h=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ii-1),S=r/_,p=isFinite(r)?1+Math.floor(u*S):ii;p>ii&&Ce(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ii}`);let f=[],M=0;for(let I=0;I<ii;++I){let x=I/S,w=Math.exp(-x*x/2);f.push(w),I===0?M+=w:I<p&&(M+=2*w)}for(let I=0;I<f.length;I++)f[I]=f[I]/M;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=_,h.mipInt.value=b-n;let T=this._sizeLods[s],R=3*T*(s>b-Hn?s-b+Hn:0),A=4*(this._cubeSize-T);Li(t,R,A,3*T,2*T),l.setRenderTarget(t),l.render(d,ps)}};function uf(i){let e=[],t=[],n=[],s=i,r=i-Hn+1+tc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Hn?l=tc[a-i+Hn-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,_=6,S=3,p=2,f=1,M=new Float32Array(S*_*m),b=new Float32Array(p*_*m),T=new Float32Array(f*_*m);for(let A=0;A<m;A++){let I=A%3*2/3-1,x=A>2?0:-1,w=[I,x,0,I+2/3,x,0,I+2/3,x+1,0,I,x,0,I+2/3,x+1,0,I,x+1,0];M.set(w,S*_*A),b.set(h,p*_*A);let U=[A,A,A,A,A,A];T.set(U,f*_*A)}let R=new cn;R.setAttribute("position",new Ot(M,S)),R.setAttribute("uv",new Ot(b,p)),R.setAttribute("faceIndex",new Ot(T,f)),n.push(new Lt(R,null)),s>Hn&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function ic(i,e,t){let n=new Bt(i,e,t);return n.texture.mapping=rs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Li(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function df(i,e,t){return new Rt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cf,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:pa(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Xt,depthTest:!1,depthWrite:!1})}function ff(i,e,t){let n=new Float32Array(ii),s=new k(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pa(),fragmentShader:`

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
		`,blending:Xt,depthTest:!1,depthWrite:!1})}function sc(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pa(),fragmentShader:`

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
		`,blending:Xt,depthTest:!1,depthWrite:!1})}function rc(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xt,depthTest:!1,depthWrite:!1})}function pa(){return`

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
	`}var da=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $i(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:It,blending:Xt});r.uniforms.tEquirect.value=t;let a=new Lt(s,r),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=mt),new vr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function pf(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Sr||m===br)if(e.has(h)){let _=e.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let S=new da(_.height);return S.fromEquirectangularTexture(i,h),e.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let m=h.mapping,_=m===Sr||m===br,S=m===zn||m===ti;if(_||S){let p=t.get(h),f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new ua(i)),p=_?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let M=h.image;return _&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new ua(i)),p=_?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,m){return m===Sr?h.mapping=zn:m===br&&(h.mapping=ti),h}function l(h){let m=0,_=6;for(let S=0;S<_;S++)h[S]!==void 0&&m++;return m===_}function c(h){let m=h.target;m.removeEventListener("dispose",c);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function mf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qs("WebGLRenderer: "+n+" extension not supported."),s}}}function gf(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete s[h.id];let m=r.get(h);m&&(e.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let m in h)e.update(h[m],i.ARRAY_BUFFER)}function c(d){let h=[],m=d.index,_=d.attributes.position,S=0;if(_===void 0)return;if(m!==null){let M=m.array;S=m.version;for(let b=0,T=M.length;b<T;b+=3){let R=M[b+0],A=M[b+1],I=M[b+2];h.push(R,A,A,I,I,R)}}else{let M=_.array;S=_.version;for(let b=0,T=M.length/3-1;b<T;b+=3){let R=b+0,A=b+1,I=b+2;h.push(R,A,A,I,I,R)}}let p=new(_.count>=65535?Zi:Yi)(h,1);p.version=S;let f=r.get(d);f&&e.remove(f),r.set(d,p)}function u(d){let h=r.get(d);if(h){let m=d.index;m!==null&&h.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function _f(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*a,m),t.update(h,n,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let S=0;for(let p=0;p<m;p++)S+=h[p];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function xf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vf(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let w=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;m===!0&&(b=1),_===!0&&(b=2),S===!0&&(b=3);let T=o.attributes.position.count*b,R=1;T>e.maxTextureSize&&(R=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let A=new Float32Array(T*R*4*d),I=new Wi(A,T,R,d);I.type=jt,I.needsUpdate=!0;let x=b*4;for(let U=0;U<d;U++){let E=p[U],F=f[U],H=M[U],X=T*R*4*U;for(let D=0;D<E.count;D++){let V=D*x;m===!0&&(s.fromBufferAttribute(E,D),A[X+V+0]=s.x,A[X+V+1]=s.y,A[X+V+2]=s.z,A[X+V+3]=0),_===!0&&(s.fromBufferAttribute(F,D),A[X+V+4]=s.x,A[X+V+5]=s.y,A[X+V+6]=s.z,A[X+V+7]=0),S===!0&&(s.fromBufferAttribute(H,D),A[X+V+8]=s.x,A[X+V+9]=s.y,A[X+V+10]=s.z,A[X+V+11]=H.itemSize===4?s.w:1)}}h={count:d,texture:I,size:new qe(T,R)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function yf(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Mf={[eo]:"LINEAR_TONE_MAPPING",[to]:"REINHARD_TONE_MAPPING",[no]:"CINEON_TONE_MAPPING",[ss]:"ACES_FILMIC_TONE_MAPPING",[so]:"AGX_TONE_MAPPING",[ro]:"NEUTRAL_TONE_MAPPING",[io]:"CUSTOM_TONE_MAPPING"};function Sf(i,e,t,n,s){let r=new Bt(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new Sn(e,t):void 0}),a=new Bt(e,t,{type:un,depthBuffer:!1,stencilBuffer:!1}),o=new cn;o.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let l=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new Lt(o,l),u=new ns(-1,1,1,-1,0,1),d=null,h=null,m=!1,_,S=null,p=[],f=!1;this.setSize=function(M,b){r.setSize(M,b),a.setSize(M,b);for(let T=0;T<p.length;T++){let R=p[T];R.setSize&&R.setSize(M,b)}},this.setEffects=function(M){p=M,f=p.length>0&&p[0].isRenderPass===!0;let b=r.width,T=r.height;for(let R=0;R<p.length;R++){let A=p[R];A.setSize&&A.setSize(b,T)}},this.begin=function(M,b){if(m||M.toneMapping===Kt&&p.length===0)return!1;if(S=b,b!==null){let T=b.width,R=b.height;(r.width!==T||r.height!==R)&&this.setSize(T,R)}return f===!1&&M.setRenderTarget(r),_=M.toneMapping,M.toneMapping=Kt,!0},this.hasRenderPass=function(){return f},this.end=function(M,b){M.toneMapping=_,m=!0;let T=r,R=a;for(let A=0;A<p.length;A++){let I=p[A];if(I.enabled!==!1&&(I.render(M,R,T,b),I.needsSwap!==!1)){let x=T;T=R,R=x}}if(d!==M.outputColorSpace||h!==M.toneMapping){d=M.outputColorSpace,h=M.toneMapping,l.defines={},ke.getTransfer(d)===Ke&&(l.defines.SRGB_TRANSFER="");let A=Mf[h];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(S),M.render(c,u),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Ac=new Ct,Do=new Sn(1,1),wc=new Wi,Ec=new ir,Cc=new $i,ac=[],oc=[],lc=new Float32Array(16),cc=new Float32Array(9),hc=new Float32Array(4);function Ui(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ac[s];if(r===void 0&&(r=new Float32Array(s),ac[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ma(i,e){let t=oc[e];t===void 0&&(t=new Int32Array(e),oc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function Af(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function wf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function Ef(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;hc.set(n),i.uniformMatrix2fv(this.addr,!1,hc),xt(t,n)}}function Cf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;cc.set(n),i.uniformMatrix3fv(this.addr,!1,cc),xt(t,n)}}function Rf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;lc.set(n),i.uniformMatrix4fv(this.addr,!1,lc),xt(t,n)}}function If(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function Lf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function Df(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function Uf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function Ff(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function Of(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function Bf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Do.compareFunction=t.isReversedDepthBuffer()?la:oa,r=Do):r=Ac,t.setTexture2D(e||r,s)}function zf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ec,s)}function Vf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cc,s)}function kf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wc,s)}function Gf(i){switch(i){case 5126:return bf;case 35664:return Tf;case 35665:return Af;case 35666:return wf;case 35674:return Ef;case 35675:return Cf;case 35676:return Rf;case 5124:case 35670:return If;case 35667:case 35671:return Pf;case 35668:case 35672:return Lf;case 35669:case 35673:return Df;case 5125:return Uf;case 36294:return Nf;case 36295:return Ff;case 36296:return Of;case 35678:case 36198:case 36298:case 36306:case 35682:return Bf;case 35679:case 36299:case 36307:return zf;case 35680:case 36300:case 36308:case 36293:return Vf;case 36289:case 36303:case 36311:case 36292:return kf}}function Hf(i,e){i.uniform1fv(this.addr,e)}function Wf(i,e){let t=Ui(e,this.size,2);i.uniform2fv(this.addr,t)}function Xf(i,e){let t=Ui(e,this.size,3);i.uniform3fv(this.addr,t)}function qf(i,e){let t=Ui(e,this.size,4);i.uniform4fv(this.addr,t)}function Yf(i,e){let t=Ui(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zf(i,e){let t=Ui(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jf(i,e){let t=Ui(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kf(i,e){i.uniform1iv(this.addr,e)}function $f(i,e){i.uniform2iv(this.addr,e)}function jf(i,e){i.uniform3iv(this.addr,e)}function Qf(i,e){i.uniform4iv(this.addr,e)}function ep(i,e){i.uniform1uiv(this.addr,e)}function tp(i,e){i.uniform2uiv(this.addr,e)}function np(i,e){i.uniform3uiv(this.addr,e)}function ip(i,e){i.uniform4uiv(this.addr,e)}function sp(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Do:a=Ac;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function rp(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ec,r[a])}function ap(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Cc,r[a])}function op(i,e,t){let n=this.cache,s=e.length,r=ma(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wc,r[a])}function lp(i){switch(i){case 5126:return Hf;case 35664:return Wf;case 35665:return Xf;case 35666:return qf;case 35674:return Yf;case 35675:return Zf;case 35676:return Jf;case 5124:case 35670:return Kf;case 35667:case 35671:return $f;case 35668:case 35672:return jf;case 35669:case 35673:return Qf;case 5125:return ep;case 36294:return tp;case 36295:return np;case 36296:return ip;case 35678:case 36198:case 36298:case 36306:case 35682:return sp;case 35679:case 36299:case 36307:return rp;case 35680:case 36300:case 36308:case 36293:return ap;case 36289:case 36303:case 36311:case 36292:return op}}var Uo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gf(t.type)}},No=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lp(t.type)}},Fo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Po=/(\w+)(\])?(\[|\.)?/g;function uc(i,e){i.seq.push(e),i.map[e.id]=e}function cp(i,e,t){let n=i.name,s=n.length;for(Po.lastIndex=0;;){let r=Po.exec(n),a=Po.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){uc(t,c===void 0?new Uo(o,i,e):new No(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Fo(o),uc(t,d)),t=d}}}var Di=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);cp(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function dc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hp=37297,up=0;function dp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var fc=new Ue;function fp(i){ke._getMatrix(fc,ke.workingColorSpace,i);let e=`mat3( ${fc.elements.map(t=>t.toFixed(4))} )`;switch(ke.getTransfer(i)){case Gi:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dp(i.getShaderSource(e),o)}else return r}function pp(i,e){let t=fp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var mp={[eo]:"Linear",[to]:"Reinhard",[no]:"Cineon",[ss]:"ACESFilmic",[so]:"AgX",[ro]:"Neutral",[io]:"Custom"};function gp(i,e){let t=mp[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ha=new k;function _p(){ke.getLuminanceCoefficients(ha);let i=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function vp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function gs(i){return i!==""}function mc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oo(i){return i.replace(Mp,bp)}var Sp=new Map;function bp(i,e){let t=Be[e];if(t===void 0){let n=Sp.get(e);if(n!==void 0)t=Be[n],Ce('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Oo(t)}var Tp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _c(i){return i.replace(Tp,Ap)}function Ap(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var wp={[is]:"SHADOWMAP_TYPE_PCF",[Ri]:"SHADOWMAP_TYPE_VSM"};function Ep(i){return wp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cp={[zn]:"ENVMAP_TYPE_CUBE",[ti]:"ENVMAP_TYPE_CUBE",[rs]:"ENVMAP_TYPE_CUBE_UV"};function Rp(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Cp[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ip={[ti]:"ENVMAP_MODE_REFRACTION"};function Pp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ip[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lp={[Qa]:"ENVMAP_BLENDING_MULTIPLY",[Ol]:"ENVMAP_BLENDING_MIX",[Bl]:"ENVMAP_BLENDING_ADD"};function Dp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lp[i.combine]||"ENVMAP_BLENDING_NONE"}function Up(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Np(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ep(t),c=Rp(t),u=Pp(t),d=Dp(t),h=Up(t),m=xp(t),_=vp(r),S=s.createProgram(),p,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(gs).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(gs).join(`
`),f.length>0&&(f+=`
`)):(p=[xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),f=[xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kt?"#define TONE_MAPPING":"",t.toneMapping!==Kt?Be.tonemapping_pars_fragment:"",t.toneMapping!==Kt?gp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,pp("linearToOutputTexel",t.outputColorSpace),_p(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gs).join(`
`)),a=Oo(a),a=mc(a,t),a=gc(a,t),o=Oo(o),o=mc(o,t),o=gc(o,t),a=_c(a),o=_c(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===go?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===go?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=M+p+a,T=M+f+o,R=dc(s,s.VERTEX_SHADER,b),A=dc(s,s.FRAGMENT_SHADER,T);s.attachShader(S,R),s.attachShader(S,A),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function I(E){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(S)||"",H=s.getShaderInfoLog(R)||"",X=s.getShaderInfoLog(A)||"",D=F.trim(),V=H.trim(),z=X.trim(),j=!0,Q=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,R,A);else{let ce=pc(s,R,"vertex"),ve=pc(s,A,"fragment");Ie("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+ce+`
`+ve)}else D!==""?Ce("WebGLProgram: Program Info Log:",D):(V===""||z==="")&&(Q=!1);Q&&(E.diagnostics={runnable:j,programLog:D,vertexShader:{log:V,prefix:p},fragmentShader:{log:z,prefix:f}})}s.deleteShader(R),s.deleteShader(A),x=new Di(s,S),w=yp(s,S)}let x;this.getUniforms=function(){return x===void 0&&I(this),x};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(S,hp)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=up++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=R,this.fragmentShader=A,this}var Fp=0,Bo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zo(e),t.set(e,n)),n}},zo=class{constructor(e){this.id=Fp++,this.code=e,this.usedTimes=0}};function Op(i){return i===Gn||i===us||i===ds}function Bp(i,e,t,n,s,r){let a=new Xi,o=new Bo,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function S(x,w,U,E,F,H){let X=E.fog,D=F.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=e.get(x.envMap||V,z),Q=j&&j.mapping===rs?j.image.height:null,ce=m[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&Ce("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let ve=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Se=ve!==void 0?ve.length:0,Ge=0;D.morphAttributes.position!==void 0&&(Ge=1),D.morphAttributes.normal!==void 0&&(Ge=2),D.morphAttributes.color!==void 0&&(Ge=3);let Je,Re,Y,le;if(ce){let Ne=fn[ce];Je=Ne.vertexShader,Re=Ne.fragmentShader}else Je=x.vertexShader,Re=x.fragmentShader,o.update(x),Y=o.getVertexShaderID(x),le=o.getFragmentShaderID(x);let ie=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Pe=F.isInstancedMesh===!0,Ee=F.isBatchedMesh===!0,se=!!x.map,ye=!!x.matcap,We=!!j,Qe=!!x.aoMap,Le=!!x.lightMap,at=!!x.bumpMap,nt=!!x.normalMap,wt=!!x.displacementMap,P=!!x.emissiveMap,gt=!!x.metalnessMap,Ve=!!x.roughnessMap,it=x.anisotropy>0,he=x.clearcoat>0,ot=x.dispersion>0,y=x.iridescence>0,g=x.sheen>0,N=x.transmission>0,Z=it&&!!x.anisotropyMap,$=he&&!!x.clearcoatMap,ee=he&&!!x.clearcoatNormalMap,oe=he&&!!x.clearcoatRoughnessMap,W=y&&!!x.iridescenceMap,J=y&&!!x.iridescenceThicknessMap,pe=g&&!!x.sheenColorMap,_e=g&&!!x.sheenRoughnessMap,re=!!x.specularMap,te=!!x.specularColorMap,De=!!x.specularIntensityMap,Oe=N&&!!x.transmissionMap,Ye=N&&!!x.thicknessMap,C=!!x.gradientMap,ne=!!x.alphaMap,q=x.alphaTest>0,me=!!x.alphaHash,ae=!!x.extensions,K=Kt;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(K=i.toneMapping);let be={shaderID:ce,shaderType:x.type,shaderName:x.name,vertexShader:Je,fragmentShader:Re,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:Ee,batchingColor:Ee&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:se,matcap:ye,envMap:We,envMapMode:We&&j.mapping,envMapCubeUVHeight:Q,aoMap:Qe,lightMap:Le,bumpMap:at,normalMap:nt,displacementMap:wt,emissiveMap:P,normalMapObjectSpace:nt&&x.normalMapType===kl,normalMapTangentSpace:nt&&x.normalMapType===mo,packedNormalMap:nt&&x.normalMapType===mo&&Op(x.normalMap.format),metalnessMap:gt,roughnessMap:Ve,anisotropy:it,anisotropyMap:Z,clearcoat:he,clearcoatMap:$,clearcoatNormalMap:ee,clearcoatRoughnessMap:oe,dispersion:ot,iridescence:y,iridescenceMap:W,iridescenceThicknessMap:J,sheen:g,sheenColorMap:pe,sheenRoughnessMap:_e,specularMap:re,specularColorMap:te,specularIntensityMap:De,transmission:N,transmissionMap:Oe,thicknessMap:Ye,gradientMap:C,opaque:x.transparent===!1&&x.blending===$n&&x.alphaToCoverage===!1,alphaMap:ne,alphaTest:q,alphaHash:me,combine:x.combine,mapUv:se&&_(x.map.channel),aoMapUv:Qe&&_(x.aoMap.channel),lightMapUv:Le&&_(x.lightMap.channel),bumpMapUv:at&&_(x.bumpMap.channel),normalMapUv:nt&&_(x.normalMap.channel),displacementMapUv:wt&&_(x.displacementMap.channel),emissiveMapUv:P&&_(x.emissiveMap.channel),metalnessMapUv:gt&&_(x.metalnessMap.channel),roughnessMapUv:Ve&&_(x.roughnessMap.channel),anisotropyMapUv:Z&&_(x.anisotropyMap.channel),clearcoatMapUv:$&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:J&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(x.sheenRoughnessMap.channel),specularMapUv:re&&_(x.specularMap.channel),specularColorMapUv:te&&_(x.specularColorMap.channel),specularIntensityMapUv:De&&_(x.specularIntensityMap.channel),transmissionMapUv:Oe&&_(x.transmissionMap.channel),thicknessMapUv:Ye&&_(x.thicknessMap.channel),alphaMapUv:ne&&_(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(nt||it),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(se||ne),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:F.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ge,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:K,decodeVideoTexture:se&&x.map.isVideoTexture===!0&&ke.getTransfer(x.map.colorSpace)===Ke,decodeVideoTextureEmissive:P&&x.emissiveMap.isVideoTexture===!0&&ke.getTransfer(x.emissiveMap.colorSpace)===Ke,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hn,flipSided:x.side===It,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function p(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)w.push(U),w.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(f(w,x),M(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function f(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function M(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),x.push(a.mask)}function b(x){let w=m[x.type],U;if(w){let E=fn[w];U=Ql.clone(E.uniforms)}else U=x.uniforms;return U}function T(x,w){let U=u.get(w);return U!==void 0?++U.usedTimes:(U=new Np(i,w,x,s),c.push(U),u.set(w,U)),U}function R(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function I(){o.dispose()}return{getParameters:S,getProgramCacheKey:p,getUniforms:b,acquireProgram:T,releaseProgram:R,releaseShaderCache:A,programs:c,dispose:I}}function zp(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,_,S,p,f){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:m,material:_,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:p,group:f},i[e]=M):(M.id=h.id,M.object=h,M.geometry=m,M.material=_,M.materialVariant=a(h),M.groupOrder=S,M.renderOrder=h.renderOrder,M.z=p,M.group=f),e++,M}function l(h,m,_,S,p,f){let M=o(h,m,_,S,p,f);_.transmission>0?n.push(M):_.transparent===!0?s.push(M):t.push(M)}function c(h,m,_,S,p,f){let M=o(h,m,_,S,p,f);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,m){t.length>1&&t.sort(h||Vp),n.length>1&&n.sort(m||vc),s.length>1&&s.sort(m||vc)}function d(){for(let h=e,m=i.length;h<m;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function kp(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new yc,i.set(n,[a])):s>=r.length?(a=new yc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ze};break;case"SpotLight":t={position:new k,direction:new k,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Hp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wp=0;function Xp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qp(i){let e=new Gp,t=Hp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new pt,a=new pt;function o(c){let u=0,d=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,_=0,S=0,p=0,f=0,M=0,b=0,T=0,R=0,A=0,I=0;c.sort(Xp);for(let w=0,U=c.length;w<U;w++){let E=c[w],F=E.color,H=E.intensity,X=E.distance,D=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Gn?D=E.shadow.map.texture:D=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=F.r*H,d+=F.g*H,h+=F.b*H;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],H);I++}else if(E.isDirectionalLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,j=t.get(E);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=D,n.directionalShadowMatrix[m]=E.shadow.matrix,M++}n.directional[m]=V,m++}else if(E.isSpotLight){let V=e.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(F).multiplyScalar(H),V.distance=X,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[S]=V;let z=E.shadow;if(E.map&&(n.spotLightMap[R]=E.map,R++,z.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[S]=z.matrix,E.castShadow){let j=t.get(E);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=D,T++}S++}else if(E.isRectAreaLight){let V=e.get(E);V.color.copy(F).multiplyScalar(H),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=V,p++}else if(E.isPointLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let z=E.shadow,j=t.get(E);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,j.shadowCameraNear=z.camera.near,j.shadowCameraFar=z.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=D,n.pointShadowMatrix[_]=E.shadow.matrix,b++}n.point[_]=V,_++}else if(E.isHemisphereLight){let V=e.get(E);V.skyColor.copy(E.color).multiplyScalar(H),V.groundColor.copy(E.groundColor).multiplyScalar(H),n.hemi[f]=V,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let x=n.hash;(x.directionalLength!==m||x.pointLength!==_||x.spotLength!==S||x.rectAreaLength!==p||x.hemiLength!==f||x.numDirectionalShadows!==M||x.numPointShadows!==b||x.numSpotShadows!==T||x.numSpotMaps!==R||x.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=S,n.rectArea.length=p,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=T+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,x.directionalLength=m,x.pointLength=_,x.spotLength=S,x.rectAreaLength=p,x.hemiLength=f,x.numDirectionalShadows=M,x.numPointShadows=b,x.numSpotShadows=T,x.numSpotMaps=R,x.numLightProbes=I,n.version=Wp++)}function l(c,u){let d=0,h=0,m=0,_=0,S=0,p=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){let b=c[f];if(b.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(b.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),h++}else if(b.isHemisphereLight){let T=n.hemi[S];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),S++}}}return{setup:o,setupView:l,state:n}}function Mc(i){let e=new qp(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Yp(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Mc(i),e.set(s,[o])):r>=a.length?(o=new Mc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Kp=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],$p=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Sc=new pt,ms=new k,Lo=new k;function jp(i,e,t){let n=new Ki,s=new qe,r=new qe,a=new ct,o=new or,l=new lr,c={},u=t.maxTextureSize,d={[Mn]:It,[It]:Mn,[hn]:hn},h=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Zp,fragmentShader:Jp}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let _=new cn;_.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Lt(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let f=this.type;this.render=function(A,I,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===xl&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=is);let w=i.getRenderTarget(),U=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Xt),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=f!==this.type;H&&I.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(D=>D.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,D=A.length;X<D;X++){let V=A[X],z=V.shadow;if(z===void 0){Ce("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Q,z.map===null||H===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ri){if(V.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Bt(s.x,s.y,{format:Gn,type:un,minFilter:mt,magFilter:mt,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new Sn(s.x,s.y,jt),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=an,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt}else V.isPointLight?(z.map=new da(s.x),z.map.depthTexture=new rr(s.x,$t)):(z.map=new Bt(s.x,s.y),z.map.depthTexture=new Sn(s.x,s.y,$t)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=an,this.type===is?(z.map.depthTexture.compareFunction=Q?la:oa,z.map.depthTexture.minFilter=mt,z.map.depthTexture.magFilter=mt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt);z.camera.updateProjectionMatrix()}let ce=z.map.isWebGLCubeRenderTarget?6:1;for(let ve=0;ve<ce;ve++){if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(z.map),i.clear());let Se=z.getViewport(ve);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),F.viewport(a)}if(V.isPointLight){let Se=z.camera,Ge=z.matrix,Je=V.distance||Se.far;Je!==Se.far&&(Se.far=Je,Se.updateProjectionMatrix()),ms.setFromMatrixPosition(V.matrixWorld),Se.position.copy(ms),Lo.copy(Se.position),Lo.add(Kp[ve]),Se.up.copy($p[ve]),Se.lookAt(Lo),Se.updateMatrixWorld(),Ge.makeTranslation(-ms.x,-ms.y,-ms.z),Sc.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Sc,Se.coordinateSystem,Se.reversedDepth)}else z.updateMatrices(V);n=z.getFrustum(),T(I,x,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===Ri&&M(z,x),z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(w,U,E)};function M(A,I){let x=e.update(S);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Bt(s.x,s.y,{format:Gn,type:un})),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,x,h,S,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,x,m,S,null)}function b(A,I,x,w){let U=null,E=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)U=E;else if(U=x.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let F=U.uuid,H=I.uuid,X=c[F];X===void 0&&(X={},c[F]=X);let D=X[H];D===void 0&&(D=U.clone(),X[H]=D,I.addEventListener("dispose",R)),U=D}if(U.visible=I.visible,U.wireframe=I.wireframe,w===Ri?U.side=I.shadowSide!==null?I.shadowSide:I.side:U.side=I.shadowSide!==null?I.shadowSide:d[I.side],U.alphaMap=I.alphaMap,U.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,U.map=I.map,U.clipShadows=I.clipShadows,U.clippingPlanes=I.clippingPlanes,U.clipIntersection=I.clipIntersection,U.displacementMap=I.displacementMap,U.displacementScale=I.displacementScale,U.displacementBias=I.displacementBias,U.wireframeLinewidth=I.wireframeLinewidth,U.linewidth=I.linewidth,x.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let F=i.properties.get(U);F.light=x}return U}function T(A,I,x,w,U){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===Ri)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let H=e.update(A),X=A.material;if(Array.isArray(X)){let D=H.groups;for(let V=0,z=D.length;V<z;V++){let j=D[V],Q=X[j.materialIndex];if(Q&&Q.visible){let ce=b(A,Q,w,U);A.onBeforeShadow(i,A,I,x,H,ce,j),i.renderBufferDirect(x,null,H,ce,A,j),A.onAfterShadow(i,A,I,x,H,ce,j)}}}else if(X.visible){let D=b(A,X,w,U);A.onBeforeShadow(i,A,I,x,H,D,null),i.renderBufferDirect(x,null,H,D,A,null),A.onAfterShadow(i,A,I,x,H,D,null)}}let F=A.children;for(let H=0,X=F.length;H<X;H++)T(F[H],I,x,w,U)}function R(A){A.target.removeEventListener("dispose",R);for(let x in c){let w=c[x],U=A.target.uuid;U in w&&(w[U].dispose(),delete w[U])}}}function Qp(i,e){function t(){let C=!1,ne=new ct,q=null,me=new ct(0,0,0,0);return{setMask:function(ae){q!==ae&&!C&&(i.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){C=ae},setClear:function(ae,K,be,Ne,ht){ht===!0&&(ae*=Ne,K*=Ne,be*=Ne),ne.set(ae,K,be,Ne),me.equals(ne)===!1&&(i.clearColor(ae,K,be,Ne),me.copy(ne))},reset:function(){C=!1,q=null,me.set(-1,0,0,0)}}}function n(){let C=!1,ne=!1,q=null,me=null,ae=null;return{setReversed:function(K){if(ne!==K){let be=e.get("EXT_clip_control");K?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ne=K;let Ne=ae;ae=null,this.setClear(Ne)}},getReversed:function(){return ne},setTest:function(K){K?ie(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(K){q!==K&&!C&&(i.depthMask(K),q=K)},setFunc:function(K){if(ne&&(K=$l[K]),me!==K){switch(K){case Ws:i.depthFunc(i.NEVER);break;case Xs:i.depthFunc(i.ALWAYS);break;case qs:i.depthFunc(i.LESS);break;case jn:i.depthFunc(i.LEQUAL);break;case Ys:i.depthFunc(i.EQUAL);break;case Zs:i.depthFunc(i.GEQUAL);break;case Js:i.depthFunc(i.GREATER);break;case Ks:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=K}},setLocked:function(K){C=K},setClear:function(K){ae!==K&&(ae=K,ne&&(K=1-K),i.clearDepth(K))},reset:function(){C=!1,q=null,me=null,ae=null,ne=!1}}}function s(){let C=!1,ne=null,q=null,me=null,ae=null,K=null,be=null,Ne=null,ht=null;return{setTest:function($e){C||($e?ie(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function($e){ne!==$e&&!C&&(i.stencilMask($e),ne=$e)},setFunc:function($e,pn,en){(q!==$e||me!==pn||ae!==en)&&(i.stencilFunc($e,pn,en),q=$e,me=pn,ae=en)},setOp:function($e,pn,en){(K!==$e||be!==pn||Ne!==en)&&(i.stencilOp($e,pn,en),K=$e,be=pn,Ne=en)},setLocked:function($e){C=$e},setClear:function($e){ht!==$e&&(i.clearStencil($e),ht=$e)},reset:function(){C=!1,ne=null,q=null,me=null,ae=null,K=null,be=null,Ne=null,ht=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h={},m=new WeakMap,_=[],S=null,p=!1,f=null,M=null,b=null,T=null,R=null,A=null,I=null,x=new Ze(0,0,0),w=0,U=!1,E=null,F=null,H=null,X=null,D=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Q)[1]),z=j>=1):Q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),z=j>=2);let ce=null,ve={},Se=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),Je=new ct().fromArray(Se),Re=new ct().fromArray(Ge);function Y(C,ne,q,me){let ae=new Uint8Array(4),K=i.createTexture();i.bindTexture(C,K),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<q;be++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(ne+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return K}let le={};le[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(jn),at(!1),nt(Ja),ie(i.CULL_FACE),Qe(Xt);function ie(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function we(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Pe(C,ne){return h[C]!==ne?(i.bindFramebuffer(C,ne),h[C]=ne,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ne),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ee(C,ne){let q=_,me=!1;if(C){q=m.get(ne),q===void 0&&(q=[],m.set(ne,q));let ae=C.textures;if(q.length!==ae.length||q[0]!==i.COLOR_ATTACHMENT0){for(let K=0,be=ae.length;K<be;K++)q[K]=i.COLOR_ATTACHMENT0+K;q.length=ae.length,me=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,me=!0);me&&i.drawBuffers(q)}function se(C){return S!==C?(i.useProgram(C),S=C,!0):!1}let ye={[Dn]:i.FUNC_ADD,[yl]:i.FUNC_SUBTRACT,[Ml]:i.FUNC_REVERSE_SUBTRACT};ye[Sl]=i.MIN,ye[bl]=i.MAX;let We={[Tl]:i.ZERO,[Al]:i.ONE,[wl]:i.SRC_COLOR,[Gs]:i.SRC_ALPHA,[Ll]:i.SRC_ALPHA_SATURATE,[Il]:i.DST_COLOR,[Cl]:i.DST_ALPHA,[El]:i.ONE_MINUS_SRC_COLOR,[Hs]:i.ONE_MINUS_SRC_ALPHA,[Pl]:i.ONE_MINUS_DST_COLOR,[Rl]:i.ONE_MINUS_DST_ALPHA,[Dl]:i.CONSTANT_COLOR,[Ul]:i.ONE_MINUS_CONSTANT_COLOR,[Nl]:i.CONSTANT_ALPHA,[Fl]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(C,ne,q,me,ae,K,be,Ne,ht,$e){if(C===Xt){p===!0&&(we(i.BLEND),p=!1);return}if(p===!1&&(ie(i.BLEND),p=!0),C!==vl){if(C!==f||$e!==U){if((M!==Dn||R!==Dn)&&(i.blendEquation(i.FUNC_ADD),M=Dn,R=Dn),$e)switch(C){case $n:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFunc(i.ONE,i.ONE);break;case $a:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ja:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",C);break}else switch(C){case $n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $a:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ja:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",C);break}b=null,T=null,A=null,I=null,x.set(0,0,0),w=0,f=C,U=$e}return}ae=ae||ne,K=K||q,be=be||me,(ne!==M||ae!==R)&&(i.blendEquationSeparate(ye[ne],ye[ae]),M=ne,R=ae),(q!==b||me!==T||K!==A||be!==I)&&(i.blendFuncSeparate(We[q],We[me],We[K],We[be]),b=q,T=me,A=K,I=be),(Ne.equals(x)===!1||ht!==w)&&(i.blendColor(Ne.r,Ne.g,Ne.b,ht),x.copy(Ne),w=ht),f=C,U=!1}function Le(C,ne){C.side===hn?we(i.CULL_FACE):ie(i.CULL_FACE);let q=C.side===It;ne&&(q=!q),at(q),C.blending===$n&&C.transparent===!1?Qe(Xt):Qe(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let me=C.stencilWrite;o.setTest(me),me&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),P(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(C){E!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),E=C)}function nt(C){C!==gl?(ie(i.CULL_FACE),C!==F&&(C===Ja?i.cullFace(i.BACK):C===_l?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),F=C}function wt(C){C!==H&&(z&&i.lineWidth(C),H=C)}function P(C,ne,q){C?(ie(i.POLYGON_OFFSET_FILL),(X!==ne||D!==q)&&(X=ne,D=q,a.getReversed()&&(ne=-ne),i.polygonOffset(ne,q))):we(i.POLYGON_OFFSET_FILL)}function gt(C){C?ie(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Ve(C){C===void 0&&(C=i.TEXTURE0+V-1),ce!==C&&(i.activeTexture(C),ce=C)}function it(C,ne,q){q===void 0&&(ce===null?q=i.TEXTURE0+V-1:q=ce);let me=ve[q];me===void 0&&(me={type:void 0,texture:void 0},ve[q]=me),(me.type!==C||me.texture!==ne)&&(ce!==q&&(i.activeTexture(q),ce=q),i.bindTexture(C,ne||le[C]),me.type=C,me.texture=ne)}function he(){let C=ve[ce];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function g(){try{i.texSubImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function N(){try{i.texSubImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function $(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function ee(){try{i.texStorage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function oe(){try{i.texStorage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function W(){try{i.texImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function J(){try{i.texImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function pe(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function _e(C,ne){d[C]!==ne&&(i.pixelStorei(C,ne),d[C]=ne)}function re(C){Je.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Je.copy(C))}function te(C){Re.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Re.copy(C))}function De(C,ne){let q=c.get(ne);q===void 0&&(q=new WeakMap,c.set(ne,q));let me=q.get(C);me===void 0&&(me=i.getUniformBlockIndex(ne,C.name),q.set(C,me))}function Oe(C,ne){let me=c.get(ne).get(C);l.get(ne)!==me&&(i.uniformBlockBinding(ne,me,C.__bindingPointIndex),l.set(ne,me))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ce=null,ve={},h={},m=new WeakMap,_=[],S=null,p=!1,f=null,M=null,b=null,T=null,R=null,A=null,I=null,x=new Ze(0,0,0),w=0,U=!1,E=null,F=null,H=null,X=null,D=null,Je.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:we,bindFramebuffer:Pe,drawBuffers:Ee,useProgram:se,setBlending:Qe,setMaterial:Le,setFlipSided:at,setCullFace:nt,setLineWidth:wt,setPolygonOffset:P,setScissorTest:gt,activeTexture:Ve,bindTexture:it,unbindTexture:he,compressedTexImage2D:ot,compressedTexImage3D:y,texImage2D:W,texImage3D:J,pixelStorei:_e,getParameter:pe,updateUBOMapping:De,uniformBlockBinding:Oe,texStorage2D:ee,texStorage3D:oe,texSubImage2D:g,texSubImage3D:N,compressedTexSubImage2D:Z,compressedTexSubImage3D:$,scissor:re,viewport:te,reset:Ye}}function em(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,d=new Set,h,m=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(y,g){return _?new OffscreenCanvas(y,g):Mi("canvas")}function p(y,g,N){let Z=1,$=ot(y);if(($.width>N||$.height>N)&&(Z=N/Math.max($.width,$.height)),Z<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ee=Math.floor(Z*$.width),oe=Math.floor(Z*$.height);h===void 0&&(h=S(ee,oe));let W=g?S(ee,oe):h;return W.width=ee,W.height=oe,W.getContext("2d").drawImage(y,0,0,ee,oe),Ce("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ee+"x"+oe+")."),W}else return"data"in y&&Ce("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function f(y){return y.generateMipmaps}function M(y){i.generateMipmap(y)}function b(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(y,g,N,Z,$,ee=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let oe;Z&&(oe=e.get("EXT_texture_norm16"),oe||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=g;if(g===i.RED&&(N===i.FLOAT&&(W=i.R32F),N===i.HALF_FLOAT&&(W=i.R16F),N===i.UNSIGNED_BYTE&&(W=i.R8),N===i.UNSIGNED_SHORT&&oe&&(W=oe.R16_EXT),N===i.SHORT&&oe&&(W=oe.R16_SNORM_EXT)),g===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.R8UI),N===i.UNSIGNED_SHORT&&(W=i.R16UI),N===i.UNSIGNED_INT&&(W=i.R32UI),N===i.BYTE&&(W=i.R8I),N===i.SHORT&&(W=i.R16I),N===i.INT&&(W=i.R32I)),g===i.RG&&(N===i.FLOAT&&(W=i.RG32F),N===i.HALF_FLOAT&&(W=i.RG16F),N===i.UNSIGNED_BYTE&&(W=i.RG8),N===i.UNSIGNED_SHORT&&oe&&(W=oe.RG16_EXT),N===i.SHORT&&oe&&(W=oe.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RG8UI),N===i.UNSIGNED_SHORT&&(W=i.RG16UI),N===i.UNSIGNED_INT&&(W=i.RG32UI),N===i.BYTE&&(W=i.RG8I),N===i.SHORT&&(W=i.RG16I),N===i.INT&&(W=i.RG32I)),g===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RGB8UI),N===i.UNSIGNED_SHORT&&(W=i.RGB16UI),N===i.UNSIGNED_INT&&(W=i.RGB32UI),N===i.BYTE&&(W=i.RGB8I),N===i.SHORT&&(W=i.RGB16I),N===i.INT&&(W=i.RGB32I)),g===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),N===i.UNSIGNED_INT&&(W=i.RGBA32UI),N===i.BYTE&&(W=i.RGBA8I),N===i.SHORT&&(W=i.RGBA16I),N===i.INT&&(W=i.RGBA32I)),g===i.RGB&&(N===i.UNSIGNED_SHORT&&oe&&(W=oe.RGB16_EXT),N===i.SHORT&&oe&&(W=oe.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),g===i.RGBA){let J=ee?Gi:ke.getTransfer($);N===i.FLOAT&&(W=i.RGBA32F),N===i.HALF_FLOAT&&(W=i.RGBA16F),N===i.UNSIGNED_BYTE&&(W=J===Ke?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&oe&&(W=oe.RGBA16_EXT),N===i.SHORT&&oe&&(W=oe.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function R(y,g){let N;return y?g===null||g===$t||g===Pi?N=i.DEPTH24_STENCIL8:g===jt?N=i.DEPTH32F_STENCIL8:g===Ii&&(N=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===$t||g===Pi?N=i.DEPTH_COMPONENT24:g===jt?N=i.DEPTH_COMPONENT32F:g===Ii&&(N=i.DEPTH_COMPONENT16),N}function A(y,g){return f(y)===!0||y.isFramebufferTexture&&y.minFilter!==yt&&y.minFilter!==mt?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function I(y){let g=y.target;g.removeEventListener("dispose",I),w(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&d.delete(g)}function x(y){let g=y.target;g.removeEventListener("dispose",x),E(g)}function w(y){let g=n.get(y);if(g.__webglInit===void 0)return;let N=y.source,Z=m.get(N);if(Z){let $=Z[g.__cacheKey];$.usedTimes--,$.usedTimes===0&&U(y),Object.keys(Z).length===0&&m.delete(N)}n.remove(y)}function U(y){let g=n.get(y);i.deleteTexture(g.__webglTexture);let N=y.source,Z=m.get(N);delete Z[g.__cacheKey],a.memory.textures--}function E(y){let g=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(g.__webglFramebuffer[Z]))for(let $=0;$<g.__webglFramebuffer[Z].length;$++)i.deleteFramebuffer(g.__webglFramebuffer[Z][$]);else i.deleteFramebuffer(g.__webglFramebuffer[Z]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Z])}else{if(Array.isArray(g.__webglFramebuffer))for(let Z=0;Z<g.__webglFramebuffer.length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[Z]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Z=0;Z<g.__webglColorRenderbuffer.length;Z++)g.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Z]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let N=y.textures;for(let Z=0,$=N.length;Z<$;Z++){let ee=n.get(N[Z]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(N[Z])}n.remove(y)}let F=0;function H(){F=0}function X(){return F}function D(y){F=y}function V(){let y=F;return y>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),F+=1,y}function z(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function j(y,g){let N=n.get(y);if(y.isVideoTexture&&it(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&N.__version!==y.version){let Z=y.image;if(Z===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{we(N,y,g);return}}else y.isExternalTexture&&(N.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+g)}function Q(y,g){let N=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&N.__version!==y.version){we(N,y,g);return}else y.isExternalTexture&&(N.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+g)}function ce(y,g){let N=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&N.__version!==y.version){we(N,y,g);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+g)}function ve(y,g){let N=n.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&N.__version!==y.version){Pe(N,y,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+g)}let Se={[yi]:i.REPEAT,[rn]:i.CLAMP_TO_EDGE,[$s]:i.MIRRORED_REPEAT},Ge={[yt]:i.NEAREST,[zl]:i.NEAREST_MIPMAP_NEAREST,[as]:i.NEAREST_MIPMAP_LINEAR,[mt]:i.LINEAR,[Tr]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},Je={[Gl]:i.NEVER,[Yl]:i.ALWAYS,[Hl]:i.LESS,[oa]:i.LEQUAL,[Wl]:i.EQUAL,[la]:i.GEQUAL,[Xl]:i.GREATER,[ql]:i.NOTEQUAL};function Re(y,g){if(g.type===jt&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===mt||g.magFilter===Tr||g.magFilter===as||g.magFilter===Vn||g.minFilter===mt||g.minFilter===Tr||g.minFilter===as||g.minFilter===Vn)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Se[g.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Se[g.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Se[g.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Ge[g.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Ge[g.minFilter]),g.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Je[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===yt||g.minFilter!==as&&g.minFilter!==Vn||g.type===jt&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Y(y,g){let N=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",I));let Z=g.source,$=m.get(Z);$===void 0&&($={},m.set(Z,$));let ee=z(g);if(ee!==y.__cacheKey){$[ee]===void 0&&($[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),$[ee].usedTimes++;let oe=$[y.__cacheKey];oe!==void 0&&($[y.__cacheKey].usedTimes--,oe.usedTimes===0&&U(g)),y.__cacheKey=ee,y.__webglTexture=$[ee].texture}return N}function le(y,g,N){return Math.floor(Math.floor(y/N)/g)}function ie(y,g,N,Z){let ee=y.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,N,Z,g.data);else{ee.sort((_e,re)=>_e.start-re.start);let oe=0;for(let _e=1;_e<ee.length;_e++){let re=ee[oe],te=ee[_e],De=re.start+re.count,Oe=le(te.start,g.width,4),Ye=le(re.start,g.width,4);te.start<=De+1&&Oe===Ye&&le(te.start+te.count-1,g.width,4)===Oe?re.count=Math.max(re.count,te.start+te.count-re.start):(++oe,ee[oe]=te)}ee.length=oe+1;let W=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let _e=0,re=ee.length;_e<re;_e++){let te=ee[_e],De=Math.floor(te.start/4),Oe=Math.ceil(te.count/4),Ye=De%g.width,C=Math.floor(De/g.width),ne=Oe,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,C),t.texSubImage2D(i.TEXTURE_2D,0,Ye,C,ne,q,N,Z,g.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,W),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function we(y,g,N){let Z=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Z=i.TEXTURE_3D);let $=Y(y,g),ee=g.source;t.bindTexture(Z,y.__webglTexture,i.TEXTURE0+N);let oe=n.get(ee);if(ee.version!==oe.__version||$===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let q=ke.getPrimaries(ke.workingColorSpace),me=g.colorSpace===Qt?null:ke.getPrimaries(g.colorSpace),ae=g.colorSpace===Qt||q===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let J=p(g.image,!1,s.maxTextureSize);J=he(g,J);let pe=r.convert(g.format,g.colorSpace),_e=r.convert(g.type),re=T(g.internalFormat,pe,_e,g.normalized,g.colorSpace,g.isVideoTexture);Re(Z,g);let te,De=g.mipmaps,Oe=g.isVideoTexture!==!0,Ye=oe.__version===void 0||$===!0,C=ee.dataReady,ne=A(g,J);if(g.isDepthTexture)re=R(g.format===kn,g.type),Ye&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,re,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,re,J.width,J.height,0,pe,_e,null));else if(g.isDataTexture)if(De.length>0){Oe&&Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,De[0].width,De[0].height);for(let q=0,me=De.length;q<me;q++)te=De[q],Oe?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,_e,te.data):t.texImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,pe,_e,te.data);g.generateMipmaps=!1}else Oe?(Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,J.width,J.height),C&&ie(g,J,pe,_e)):t.texImage2D(i.TEXTURE_2D,0,re,J.width,J.height,0,pe,_e,J.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Oe&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,re,De[0].width,De[0].height,J.depth);for(let q=0,me=De.length;q<me;q++)if(te=De[q],g.format!==Dt)if(pe!==null)if(Oe){if(C)if(g.layerUpdates.size>0){let ae=Mo(te.width,te.height,g.format,g.type);for(let K of g.layerUpdates){let be=te.data.subarray(K*ae/te.data.BYTES_PER_ELEMENT,(K+1)*ae/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,K,te.width,te.height,1,pe,be)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,J.depth,pe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,re,te.width,te.height,J.depth,0,te.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?C&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,J.depth,pe,_e,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,re,te.width,te.height,J.depth,0,pe,_e,te.data)}else{Oe&&Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,De[0].width,De[0].height);for(let q=0,me=De.length;q<me;q++)te=De[q],g.format!==Dt?pe!==null?Oe?C&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,te.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,_e,te.data):t.texImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,pe,_e,te.data)}else if(g.isDataArrayTexture)if(Oe){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,re,J.width,J.height,J.depth),C)if(g.layerUpdates.size>0){let q=Mo(J.width,J.height,g.format,g.type);for(let me of g.layerUpdates){let ae=J.data.subarray(me*q/J.data.BYTES_PER_ELEMENT,(me+1)*q/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,J.width,J.height,1,pe,_e,ae)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,_e,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,J.width,J.height,J.depth,0,pe,_e,J.data);else if(g.isData3DTexture)Oe?(Ye&&t.texStorage3D(i.TEXTURE_3D,ne,re,J.width,J.height,J.depth),C&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,_e,J.data)):t.texImage3D(i.TEXTURE_3D,0,re,J.width,J.height,J.depth,0,pe,_e,J.data);else if(g.isFramebufferTexture){if(Ye)if(Oe)t.texStorage2D(i.TEXTURE_2D,ne,re,J.width,J.height);else{let q=J.width,me=J.height;for(let ae=0;ae<ne;ae++)t.texImage2D(i.TEXTURE_2D,ae,re,q,me,0,pe,_e,null),q>>=1,me>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let q=i.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),J.parentNode!==q){q.appendChild(J),d.add(g),q.onpaint=Ne=>{let ht=Ne.changedElements;for(let $e of d)ht.includes($e.image)&&($e.needsUpdate=!0)},q.requestPaint();return}let me=0,ae=i.RGBA,K=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,me,ae,K,be,J),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Oe&&Ye){let q=ot(De[0]);t.texStorage2D(i.TEXTURE_2D,ne,re,q.width,q.height)}for(let q=0,me=De.length;q<me;q++)te=De[q],Oe?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,pe,_e,te):t.texImage2D(i.TEXTURE_2D,q,re,pe,_e,te);g.generateMipmaps=!1}else if(Oe){if(Ye){let q=ot(J);t.texStorage2D(i.TEXTURE_2D,ne,re,q.width,q.height)}C&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,_e,J)}else t.texImage2D(i.TEXTURE_2D,0,re,pe,_e,J);f(g)&&M(Z),oe.__version=ee.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Pe(y,g,N){if(g.image.length!==6)return;let Z=Y(y,g),$=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+N);let ee=n.get($);if($.version!==ee.__version||Z===!0){t.activeTexture(i.TEXTURE0+N);let oe=ke.getPrimaries(ke.workingColorSpace),W=g.colorSpace===Qt?null:ke.getPrimaries(g.colorSpace),J=g.colorSpace===Qt||oe===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pe=g.isCompressedTexture||g.image[0].isCompressedTexture,_e=g.image[0]&&g.image[0].isDataTexture,re=[];for(let K=0;K<6;K++)!pe&&!_e?re[K]=p(g.image[K],!0,s.maxCubemapSize):re[K]=_e?g.image[K].image:g.image[K],re[K]=he(g,re[K]);let te=re[0],De=r.convert(g.format,g.colorSpace),Oe=r.convert(g.type),Ye=T(g.internalFormat,De,Oe,g.normalized,g.colorSpace),C=g.isVideoTexture!==!0,ne=ee.__version===void 0||Z===!0,q=$.dataReady,me=A(g,te);Re(i.TEXTURE_CUBE_MAP,g);let ae;if(pe){C&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,te.width,te.height);for(let K=0;K<6;K++){ae=re[K].mipmaps;for(let be=0;be<ae.length;be++){let Ne=ae[be];g.format!==Dt?De!==null?C?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Ne.width,Ne.height,De,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,Ye,Ne.width,Ne.height,0,Ne.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Ne.width,Ne.height,De,Oe,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,Ye,Ne.width,Ne.height,0,De,Oe,Ne.data)}}}else{if(ae=g.mipmaps,C&&ne){ae.length>0&&me++;let K=ot(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,K.width,K.height)}for(let K=0;K<6;K++)if(_e){C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,re[K].width,re[K].height,De,Oe,re[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,re[K].width,re[K].height,0,De,Oe,re[K].data);for(let be=0;be<ae.length;be++){let ht=ae[be].image[K].image;C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,ht.width,ht.height,De,Oe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,Ye,ht.width,ht.height,0,De,Oe,ht.data)}}else{C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,De,Oe,re[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,De,Oe,re[K]);for(let be=0;be<ae.length;be++){let Ne=ae[be];C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,De,Oe,Ne.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,Ye,De,Oe,Ne.image[K])}}}f(g)&&M(i.TEXTURE_CUBE_MAP),ee.__version=$.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Ee(y,g,N,Z,$,ee){let oe=r.convert(N.format,N.colorSpace),W=r.convert(N.type),J=T(N.internalFormat,oe,W,N.normalized,N.colorSpace),pe=n.get(g),_e=n.get(N);if(_e.__renderTarget=g,!pe.__hasExternalTextures){let re=Math.max(1,g.width>>ee),te=Math.max(1,g.height>>ee);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ee,J,re,te,g.depth,0,oe,W,null):t.texImage2D($,ee,J,re,te,0,oe,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,$,_e.__webglTexture,0,gt(g)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,$,_e.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(y,g,N){if(i.bindRenderbuffer(i.RENDERBUFFER,y),g.depthBuffer){let Z=g.depthTexture,$=Z&&Z.isDepthTexture?Z.type:null,ee=R(g.stencilBuffer,$),oe=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(g),ee,g.width,g.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(g),ee,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ee,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,y)}else{let Z=g.textures;for(let $=0;$<Z.length;$++){let ee=Z[$],oe=r.convert(ee.format,ee.colorSpace),W=r.convert(ee.type),J=T(ee.internalFormat,oe,W,ee.normalized,ee.colorSpace);Ve(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(g),J,g.width,g.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(g),J,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,J,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(y,g,N){let Z=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(g.depthTexture);if($.__renderTarget=g,(!$.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Z){if($.__webglInit===void 0&&($.__webglInit=!0,g.depthTexture.addEventListener("dispose",I)),$.__webglTexture===void 0){$.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Re(i.TEXTURE_CUBE_MAP,g.depthTexture);let pe=r.convert(g.depthTexture.format),_e=r.convert(g.depthTexture.type),re;g.depthTexture.format===an?re=i.DEPTH_COMPONENT24:g.depthTexture.format===kn&&(re=i.DEPTH24_STENCIL8);for(let te=0;te<6;te++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,re,g.width,g.height,0,pe,_e,null)}}else j(g.depthTexture,0);let ee=$.__webglTexture,oe=gt(g),W=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,J=g.depthTexture.format===kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===an)Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,W,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,J,W,ee,0);else if(g.depthTexture.format===kn)Ve(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,W,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,J,W,ee,0);else throw new Error("Unknown depthTexture format")}function We(y){let g=n.get(y),N=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let Z=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Z){let $=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Z.removeEventListener("dispose",$)};Z.addEventListener("dispose",$),g.__depthDisposeCallback=$}g.__boundDepthTexture=Z}if(y.depthTexture&&!g.__autoAllocateDepthBuffer)if(N)for(let Z=0;Z<6;Z++)ye(g.__webglFramebuffer[Z],y,Z);else{let Z=y.texture.mipmaps;Z&&Z.length>0?ye(g.__webglFramebuffer[0],y,0):ye(g.__webglFramebuffer,y,0)}else if(N){g.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Z]),g.__webglDepthbuffer[Z]===void 0)g.__webglDepthbuffer[Z]=i.createRenderbuffer(),se(g.__webglDepthbuffer[Z],y,!1);else{let $=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=g.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ee)}}else{let Z=y.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),se(g.__webglDepthbuffer,y,!1);else{let $=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(y,g,N){let Z=n.get(y);g!==void 0&&Ee(Z.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&We(y)}function Le(y){let g=y.texture,N=n.get(y),Z=n.get(g);y.addEventListener("dispose",x);let $=y.textures,ee=y.isWebGLCubeRenderTarget===!0,oe=$.length>1;if(oe||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=g.version,a.memory.textures++),ee){N.__webglFramebuffer=[];for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer[W]=[];for(let J=0;J<g.mipmaps.length;J++)N.__webglFramebuffer[W][J]=i.createFramebuffer()}else N.__webglFramebuffer[W]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer=[];for(let W=0;W<g.mipmaps.length;W++)N.__webglFramebuffer[W]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(oe)for(let W=0,J=$.length;W<J;W++){let pe=n.get($[W]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&Ve(y)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let W=0;W<$.length;W++){let J=$[W];N.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[W]);let pe=r.convert(J.format,J.colorSpace),_e=r.convert(J.type),re=T(J.internalFormat,pe,_e,J.normalized,J.colorSpace,y.isXRRenderTarget===!0),te=gt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,N.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),se(N.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Re(i.TEXTURE_CUBE_MAP,g);for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0)for(let J=0;J<g.mipmaps.length;J++)Ee(N.__webglFramebuffer[W][J],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,J);else Ee(N.__webglFramebuffer[W],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);f(g)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let W=0,J=$.length;W<J;W++){let pe=$[W],_e=n.get(pe),re=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(re=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,_e.__webglTexture),Re(re,pe),Ee(N.__webglFramebuffer,y,pe,i.COLOR_ATTACHMENT0+W,re,0),f(pe)&&M(re)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(W=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,Z.__webglTexture),Re(W,g),g.mipmaps&&g.mipmaps.length>0)for(let J=0;J<g.mipmaps.length;J++)Ee(N.__webglFramebuffer[J],y,g,i.COLOR_ATTACHMENT0,W,J);else Ee(N.__webglFramebuffer,y,g,i.COLOR_ATTACHMENT0,W,0);f(g)&&M(W),t.unbindTexture()}y.depthBuffer&&We(y)}function at(y){let g=y.textures;for(let N=0,Z=g.length;N<Z;N++){let $=g[N];if(f($)){let ee=b(y),oe=n.get($).__webglTexture;t.bindTexture(ee,oe),M(ee),t.unbindTexture()}}}let nt=[],wt=[];function P(y){if(y.samples>0){if(Ve(y)===!1){let g=y.textures,N=y.width,Z=y.height,$=i.COLOR_BUFFER_BIT,ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(y),W=g.length>1;if(W)for(let pe=0;pe<g.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let J=y.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let pe=0;pe<g.length;pe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let _e=n.get(g[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,N,Z,0,0,N,Z,$,i.NEAREST),l===!0&&(nt.length=0,wt.length=0,nt.push(i.COLOR_ATTACHMENT0+pe),y.depthBuffer&&y.resolveDepthBuffer===!1&&(nt.push(ee),wt.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let pe=0;pe<g.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let _e=n.get(g[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){let g=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function gt(y){return Math.min(s.maxSamples,y.samples)}function Ve(y){let g=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function it(y){let g=a.render.frame;u.get(y)!==g&&(u.set(y,g),y.update())}function he(y,g){let N=y.colorSpace,Z=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||N!==ki&&N!==Qt&&(ke.getTransfer(N)===Ke?(Z!==Dt||$!==Vt)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",N)),g}function ot(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.getTextureUnits=X,this.setTextureUnits=D,this.setTexture2D=j,this.setTexture2DArray=Q,this.setTexture3D=ce,this.setTextureCube=ve,this.rebindTextures=Qe,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=P,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function tm(i,e){function t(n,s=Qt){let r,a=ke.getTransfer(s);if(n===Vt)return i.UNSIGNED_BYTE;if(n===wr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Er)return i.UNSIGNED_SHORT_5_5_5_1;if(n===co)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ho)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oo)return i.BYTE;if(n===lo)return i.SHORT;if(n===Ii)return i.UNSIGNED_SHORT;if(n===Ar)return i.INT;if(n===$t)return i.UNSIGNED_INT;if(n===jt)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===uo)return i.ALPHA;if(n===fo)return i.RGB;if(n===Dt)return i.RGBA;if(n===an)return i.DEPTH_COMPONENT;if(n===kn)return i.DEPTH_STENCIL;if(n===po)return i.RED;if(n===Cr)return i.RED_INTEGER;if(n===Gn)return i.RG;if(n===Rr)return i.RG_INTEGER;if(n===Ir)return i.RGBA_INTEGER;if(n===os||n===ls||n===cs||n===hs)if(a===Ke)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===os)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===os)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ls)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pr||n===Lr||n===Dr||n===Ur)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ur)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nr||n===Fr||n===Or||n===Br||n===zr||n===us||n===Vr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nr||n===Fr)return a===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Or)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Br)return r.COMPRESSED_R11_EAC;if(n===zr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===us)return r.COMPRESSED_RG11_EAC;if(n===Vr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kr||n===Gr||n===Hr||n===Wr||n===Xr||n===qr||n===Yr||n===Zr||n===Jr||n===Kr||n===$r||n===jr||n===Qr||n===ea)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$r)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ea)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===na||n===ia)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ta)return a===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sa||n===ra||n===ds||n===aa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ds)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===aa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,im=`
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

}`,Vo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ji(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:nm,fragmentShader:im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ko=class extends on{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,_=null,S=typeof XRWebGLBinding<"u",p=new Vo,f={},M=t.getContextAttributes(),b=null,T=null,R=[],A=[],I=new qe,x=null,w=new Tt;w.viewport=new ct;let U=new Tt;U.viewport=new ct;let E=[w,U],F=new yr,H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let le=R[Y];return le===void 0&&(le=new Ti,R[Y]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Y){let le=R[Y];return le===void 0&&(le=new Ti,R[Y]=le),le.getGripSpace()},this.getHand=function(Y){let le=R[Y];return le===void 0&&(le=new Ti,R[Y]=le),le.getHandSpace()};function D(Y){let le=A.indexOf(Y.inputSource);if(le===-1)return;let ie=R[le];ie!==void 0&&(ie.update(Y.inputSource,Y.frame,c||a),ie.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<R.length;Y++){let le=A[Y];le!==null&&(A[Y]=null,R[Y].disconnect(le))}H=null,X=null,p.reset();for(let Y in f)delete f[Y];e.setRenderTarget(b),m=null,h=null,d=null,s=null,T=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",V),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(I),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,we=null,Pe=null;M.depth&&(Pe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=M.stencil?kn:an,we=M.stencil?Pi:$t);let Ee={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ee),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new Bt(h.textureWidth,h.textureHeight,{format:Dt,type:Vt,depthTexture:new Sn(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new Bt(m.framebufferWidth,m.framebufferHeight,{format:Dt,type:Vt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(Y){for(let le=0;le<Y.removed.length;le++){let ie=Y.removed[le],we=A.indexOf(ie);we>=0&&(A[we]=null,R[we].disconnect(ie))}for(let le=0;le<Y.added.length;le++){let ie=Y.added[le],we=A.indexOf(ie);if(we===-1){for(let Ee=0;Ee<R.length;Ee++)if(Ee>=A.length){A.push(ie),we=Ee;break}else if(A[Ee]===null){A[Ee]=ie,we=Ee;break}if(we===-1)break}let Pe=R[we];Pe&&Pe.connect(ie)}}let j=new k,Q=new k;function ce(Y,le,ie){j.setFromMatrixPosition(le.matrixWorld),Q.setFromMatrixPosition(ie.matrixWorld);let we=j.distanceTo(Q),Pe=le.projectionMatrix.elements,Ee=ie.projectionMatrix.elements,se=Pe[14]/(Pe[10]-1),ye=Pe[14]/(Pe[10]+1),We=(Pe[9]+1)/Pe[5],Qe=(Pe[9]-1)/Pe[5],Le=(Pe[8]-1)/Pe[0],at=(Ee[8]+1)/Ee[0],nt=se*Le,wt=se*at,P=we/(-Le+at),gt=P*-Le;if(le.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(gt),Y.translateZ(P),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Pe[10]===-1)Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Ve=se+P,it=ye+P,he=nt-gt,ot=wt+(we-gt),y=We*ye/it*Ve,g=Qe*ye/it*Ve;Y.projectionMatrix.makePerspective(he,ot,y,g,Ve,it),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ve(Y,le){le===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(le.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let le=Y.near,ie=Y.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(ie=p.depthFar)),F.near=U.near=w.near=le,F.far=U.far=w.far=ie,(H!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,X=F.far),F.layers.mask=Y.layers.mask|6,w.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let we=Y.parent,Pe=F.cameras;ve(F,we);for(let Ee=0;Ee<Pe.length;Ee++)ve(Pe[Ee],we);Pe.length===2?ce(F,w,U):F.projectionMatrix.copy(w.projectionMatrix),Se(Y,F,we)};function Se(Y,le,ie){ie===null?Y.matrix.copy(le.matrixWorld):(Y.matrix.copy(ie.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(le.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=er*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Y){return f[Y]};let Ge=null;function Je(Y,le){if(u=le.getViewerPose(c||a),_=le,u!==null){let ie=u.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let we=!1;ie.length!==F.cameras.length&&(F.cameras.length=0,we=!0);for(let ye=0;ye<ie.length;ye++){let We=ie[ye],Qe=null;if(m!==null)Qe=m.getViewport(We);else{let at=d.getViewSubImage(h,We);Qe=at.viewport,ye===0&&(e.setRenderTargetTextures(T,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(T))}let Le=E[ye];Le===void 0&&(Le=new Tt,Le.layers.enable(ye),Le.viewport=new ct,E[ye]=Le),Le.matrix.fromArray(We.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(We.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),ye===0&&(F.matrix.copy(Le.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),we===!0&&F.cameras.push(Le)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let ye=d.getDepthInformation(ie[0]);ye&&ye.isValid&&ye.texture&&p.init(ye,s.renderState)}if(Pe&&Pe.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let ye=0;ye<ie.length;ye++){let We=ie[ye].camera;if(We){let Qe=f[We];Qe||(Qe=new ji,f[We]=Qe);let Le=d.getCameraImage(We);Qe.sourceTexture=Le}}}}for(let ie=0;ie<R.length;ie++){let we=A[ie],Pe=R[ie];we!==null&&Pe!==void 0&&Pe.update(we,le,c||a)}Ge&&Ge(Y,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),_=null}let Re=new bc;Re.setAnimationLoop(Je),this.setAnimationLoop=function(Y){Ge=Y},this.dispose=function(){}}},sm=new pt,Rc=new Ue;Rc.set(-1,0,0,0,1,0,0,0,1);function rm(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,xo(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,M,b,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),h(p,f),f.isMeshPhysicalMaterial&&m(p,f,T)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),S(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,M,b):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===It&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===It&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let M=e.get(f),b=M.envMap,T=M.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(sm.makeRotationFromEuler(T)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rc),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,M,b){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=b*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,M){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===It&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function S(p,f){let M=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function am(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let T=b.program;n.uniformBlockBinding(M,T)}function c(M,b){let T=s[M.id];T===void 0&&(_(M),T=u(M),s[M.id]=T,M.addEventListener("dispose",p));let R=b.program;n.updateUBOMapping(M,R);let A=e.render.frame;r[M.id]!==A&&(h(M),r[M.id]=A)}function u(M){let b=d();M.__bindingPointIndex=b;let T=i.createBuffer(),R=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,T),T}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let b=s[M.id],T=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,I=T.length;A<I;A++){let x=Array.isArray(T[A])?T[A]:[T[A]];for(let w=0,U=x.length;w<U;w++){let E=x[w];if(m(E,A,w,R)===!0){let F=E.__offset,H=Array.isArray(E.value)?E.value:[E.value],X=0;for(let D=0;D<H.length;D++){let V=H[D],z=S(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,F+X,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):ArrayBuffer.isView(V)?E.__data.set(new V.constructor(V.buffer,V.byteOffset,E.__data.length)):(V.toArray(E.__data,X),X+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,b,T,R){let A=M.value,I=b+"_"+T;if(R[I]===void 0)return typeof A=="number"||typeof A=="boolean"?R[I]=A:ArrayBuffer.isView(A)?R[I]=A.slice():R[I]=A.clone(),!0;{let x=R[I];if(typeof A=="number"||typeof A=="boolean"){if(x!==A)return R[I]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(x.equals(A)===!1)return x.copy(A),!0}}return!1}function _(M){let b=M.uniforms,T=0,R=16;for(let I=0,x=b.length;I<x;I++){let w=Array.isArray(b[I])?b[I]:[b[I]];for(let U=0,E=w.length;U<E;U++){let F=w[U],H=Array.isArray(F.value)?F.value:[F.value];for(let X=0,D=H.length;X<D;X++){let V=H[X],z=S(V),j=T%R,Q=j%z.boundary,ce=j+Q;T+=Q,ce!==0&&R-ce<z.storage&&(T+=R-ce),F.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=T,T+=z.storage}}}let A=T%R;return A>0&&(T+=R-A),M.__size=T,M.__cache={},this}function S(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",M),b}function p(M){let b=M.target;b.removeEventListener("dispose",p);let T=a.indexOf(b.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var om=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dn=null;function lm(){return dn===null&&(dn=new wi(om,16,16,Gn,un),dn.name="DFG_LUT",dn.minFilter=mt,dn.magFilter=mt,dn.wrapS=rn,dn.wrapT=rn,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}var fa=class{constructor(e={}){let{canvas:t=Zl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Vt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let S=m,p=new Set([Ir,Rr,Cr]),f=new Set([Vt,$t,Ii,Pi,wr,Er]),M=new Uint32Array(4),b=new Int32Array(4),T=new k,R=null,A=null,I=[],x=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,E=!1,F=null;this._outputColorSpace=Et;let H=0,X=0,D=null,V=-1,z=null,j=new ct,Q=new ct,ce=null,ve=new Ze(0),Se=0,Ge=t.width,Je=t.height,Re=1,Y=null,le=null,ie=new ct(0,0,Ge,Je),we=new ct(0,0,Ge,Je),Pe=!1,Ee=new Ki,se=!1,ye=!1,We=new pt,Qe=new k,Le=new ct,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function wt(){return D===null?Re:1}let P=n;function gt(v,L){return t.getContext(v,L)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),P===null){let L="webgl2";if(P=gt(L,v),P===null)throw gt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw Ie("WebGLRenderer: "+v.message),v}let Ve,it,he,ot,y,g,N,Z,$,ee,oe,W,J,pe,_e,re,te,De,Oe,Ye,C,ne,q;function me(){Ve=new mf(P),Ve.init(),C=new tm(P,Ve),it=new of(P,Ve,e,C),he=new Qp(P,Ve),it.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),ot=new xf(P),y=new zp,g=new em(P,Ve,he,y,it,C,ot),N=new pf(U),Z=new Mh(P),ne=new rf(P,Z),$=new gf(P,Z,ot,ne),ee=new yf(P,$,Z,ne,ot),De=new vf(P,it,g),_e=new lf(y),oe=new Bp(U,N,Ve,it,ne,_e),W=new rm(U,y),J=new kp,pe=new Yp(Ve),te=new sf(U,N,he,ee,_,l),re=new jp(U,ee,it),q=new am(P,ot,it,he),Oe=new af(P,Ve,ot),Ye=new _f(P,Ve,ot),ot.programs=oe.programs,U.capabilities=it,U.extensions=Ve,U.properties=y,U.renderLists=J,U.shadowMap=re,U.state=he,U.info=ot}me(),S!==Vt&&(w=new Sf(S,t.width,t.height,s,r));let ae=new ko(U,P);this.xr=ae,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=Ve.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ve.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(v){v!==void 0&&(Re=v,this.setSize(Ge,Je,!1))},this.getSize=function(v){return v.set(Ge,Je)},this.setSize=function(v,L,G=!0){if(ae.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=v,Je=L,t.width=Math.floor(v*Re),t.height=Math.floor(L*Re),G===!0&&(t.style.width=v+"px",t.style.height=L+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(Ge*Re,Je*Re).floor()},this.setDrawingBufferSize=function(v,L,G){Ge=v,Je=L,Re=G,t.width=Math.floor(v*G),t.height=Math.floor(L*G),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(S===Vt){Ie("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){Ce("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(ie)},this.setViewport=function(v,L,G,O){v.isVector4?ie.set(v.x,v.y,v.z,v.w):ie.set(v,L,G,O),he.viewport(j.copy(ie).multiplyScalar(Re).round())},this.getScissor=function(v){return v.copy(we)},this.setScissor=function(v,L,G,O){v.isVector4?we.set(v.x,v.y,v.z,v.w):we.set(v,L,G,O),he.scissor(Q.copy(we).multiplyScalar(Re).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(v){he.setScissorTest(Pe=v)},this.setOpaqueSort=function(v){Y=v},this.setTransparentSort=function(v){le=v},this.getClearColor=function(v){return v.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,G=!0){let O=0;if(v){let B=!1;if(D!==null){let fe=D.texture.format;B=p.has(fe)}if(B){let fe=D.texture.type,xe=f.has(fe),de=te.getClearColor(),Me=te.getClearAlpha(),Te=de.r,Fe=de.g,ze=de.b;xe?(M[0]=Te,M[1]=Fe,M[2]=ze,M[3]=Me,P.clearBufferuiv(P.COLOR,0,M)):(b[0]=Te,b[1]=Fe,b[2]=ze,b[3]=Me,P.clearBufferiv(P.COLOR,0,b))}else O|=P.COLOR_BUFFER_BIT}L&&(O|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&P.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),te.dispose(),J.dispose(),pe.dispose(),y.dispose(),N.dispose(),ee.dispose(),ne.dispose(),q.dispose(),oe.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ho),ae.removeEventListener("sessionend",Wo),Wn.stop()};function K(v){v.preventDefault(),_o("WebGLRenderer: Context Lost."),E=!0}function be(){_o("WebGLRenderer: Context Restored."),E=!1;let v=ot.autoReset,L=re.enabled,G=re.autoUpdate,O=re.needsUpdate,B=re.type;me(),ot.autoReset=v,re.enabled=L,re.autoUpdate=G,re.needsUpdate=O,re.type=B}function Ne(v){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ht(v){let L=v.target;L.removeEventListener("dispose",ht),$e(L)}function $e(v){pn(v),y.remove(v)}function pn(v){let L=y.get(v).programs;L!==void 0&&(L.forEach(function(G){oe.releaseProgram(G)}),v.isShaderMaterial&&oe.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,G,O,B,fe){L===null&&(L=at);let xe=B.isMesh&&B.matrixWorld.determinant()<0,de=Nc(v,L,G,O,B);he.setMaterial(O,xe);let Me=G.index,Te=1;if(O.wireframe===!0){if(Me=$.getWireframeAttribute(G),Me===void 0)return;Te=2}let Fe=G.drawRange,ze=G.attributes.position,Ae=Fe.start*Te,je=(Fe.start+Fe.count)*Te;fe!==null&&(Ae=Math.max(Ae,fe.start*Te),je=Math.min(je,(fe.start+fe.count)*Te)),Me!==null?(Ae=Math.max(Ae,0),je=Math.min(je,Me.count)):ze!=null&&(Ae=Math.max(Ae,0),je=Math.min(je,ze.count));let ut=je-Ae;if(ut<0||ut===1/0)return;ne.setup(B,O,de,G,Me);let lt,et=Oe;if(Me!==null&&(lt=Z.get(Me),et=Ye,et.setIndex(lt)),B.isMesh)O.wireframe===!0?(he.setLineWidth(O.wireframeLinewidth*wt()),et.setMode(P.LINES)):et.setMode(P.TRIANGLES);else if(B.isLine){let Mt=O.linewidth;Mt===void 0&&(Mt=1),he.setLineWidth(Mt*wt()),B.isLineSegments?et.setMode(P.LINES):B.isLineLoop?et.setMode(P.LINE_LOOP):et.setMode(P.LINE_STRIP)}else B.isPoints?et.setMode(P.POINTS):B.isSprite&&et.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))et.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Mt=B._multiDrawStarts,ge=B._multiDrawCounts,Ut=B._multiDrawCount,Xe=Me?Z.get(Me).bytesPerElement:1,kt=y.get(O).currentProgram.getUniforms();for(let tn=0;tn<Ut;tn++)kt.setValue(P,"_gl_DrawID",tn),et.render(Mt[tn]/Xe,ge[tn])}else if(B.isInstancedMesh)et.renderInstances(Ae,ut,B.count);else if(G.isInstancedBufferGeometry){let Mt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ge=Math.min(G.instanceCount,Mt);et.renderInstances(Ae,ut,ge)}else et.render(Ae,ut)};function en(v,L,G){v.transparent===!0&&v.side===hn&&v.forceSinglePass===!1?(v.side=It,v.needsUpdate=!0,vs(v,L,G),v.side=Mn,v.needsUpdate=!0,vs(v,L,G),v.side=hn):vs(v,L,G)}this.compile=function(v,L,G=null){G===null&&(G=v),A=pe.get(G),A.init(L),x.push(A),G.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),v!==G&&v.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),A.setupLights();let O=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let fe=B.material;if(fe)if(Array.isArray(fe))for(let xe=0;xe<fe.length;xe++){let de=fe[xe];en(de,G,B),O.add(de)}else en(fe,G,B),O.add(fe)}),A=x.pop(),O},this.compileAsync=function(v,L,G=null){let O=this.compile(v,L,G);return new Promise(B=>{function fe(){if(O.forEach(function(xe){y.get(xe).currentProgram.isReady()&&O.delete(xe)}),O.size===0){B(v);return}setTimeout(fe,10)}Ve.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let ga=null;function Dc(v){ga&&ga(v)}function Ho(){Wn.stop()}function Wo(){Wn.start()}let Wn=new bc;Wn.setAnimationLoop(Dc),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(v){ga=v,ae.setAnimationLoop(v),v===null?Wn.stop():Wn.start()},ae.addEventListener("sessionstart",Ho),ae.addEventListener("sessionend",Wo),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;F!==null&&F.renderStart(v,L);let G=ae.enabled===!0&&ae.isPresenting===!0,O=w!==null&&(D===null||G)&&w.begin(U,D);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(L),L=ae.getCamera()),v.isScene===!0&&v.onBeforeRender(U,v,L,D),A=pe.get(v,x.length),A.init(L),A.state.textureUnits=g.getTextureUnits(),x.push(A),We.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Ee.setFromProjectionMatrix(We,Jt,L.reversedDepth),ye=this.localClippingEnabled,se=_e.init(this.clippingPlanes,ye),R=J.get(v,I.length),R.init(),I.push(R),ae.enabled===!0&&ae.isPresenting===!0){let xe=U.xr.getDepthSensingMesh();xe!==null&&_a(xe,L,-1/0,U.sortObjects)}_a(v,L,0,U.sortObjects),R.finish(),U.sortObjects===!0&&R.sort(Y,le),nt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,nt&&te.addToRenderList(R,v),this.info.render.frame++,se===!0&&_e.beginShadows();let B=A.state.shadowsArray;if(re.render(B,v,L),se===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(O&&w.hasRenderPass())===!1){let xe=R.opaque,de=R.transmissive;if(A.setupLights(),L.isArrayCamera){let Me=L.cameras;if(de.length>0)for(let Te=0,Fe=Me.length;Te<Fe;Te++){let ze=Me[Te];qo(xe,de,v,ze)}nt&&te.render(v);for(let Te=0,Fe=Me.length;Te<Fe;Te++){let ze=Me[Te];Xo(R,v,ze,ze.viewport)}}else de.length>0&&qo(xe,de,v,L),nt&&te.render(v),Xo(R,v,L)}D!==null&&X===0&&(g.updateMultisampleRenderTarget(D),g.updateRenderTargetMipmap(D)),O&&w.end(U),v.isScene===!0&&v.onAfterRender(U,v,L),ne.resetDefaultState(),V=-1,z=null,x.pop(),x.length>0?(A=x[x.length-1],g.setTextureUnits(A.state.textureUnits),se===!0&&_e.setGlobalState(U.clippingPlanes,A.state.camera)):A=null,I.pop(),I.length>0?R=I[I.length-1]:R=null,F!==null&&F.renderEnd()};function _a(v,L,G,O){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLightProbeGrid)A.pushLightProbeGrid(v);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Ee.intersectsSprite(v)){O&&Le.setFromMatrixPosition(v.matrixWorld).applyMatrix4(We);let xe=ee.update(v),de=v.material;de.visible&&R.push(v,xe,de,G,Le.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Ee.intersectsObject(v))){let xe=ee.update(v),de=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Le.copy(v.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Le.copy(xe.boundingSphere.center)),Le.applyMatrix4(v.matrixWorld).applyMatrix4(We)),Array.isArray(de)){let Me=xe.groups;for(let Te=0,Fe=Me.length;Te<Fe;Te++){let ze=Me[Te],Ae=de[ze.materialIndex];Ae&&Ae.visible&&R.push(v,xe,Ae,G,Le.z,ze)}}else de.visible&&R.push(v,xe,de,G,Le.z,null)}}let fe=v.children;for(let xe=0,de=fe.length;xe<de;xe++)_a(fe[xe],L,G,O)}function Xo(v,L,G,O){let{opaque:B,transmissive:fe,transparent:xe}=v;A.setupLightsView(G),se===!0&&_e.setGlobalState(U.clippingPlanes,G),O&&he.viewport(j.copy(O)),B.length>0&&xs(B,L,G),fe.length>0&&xs(fe,L,G),xe.length>0&&xs(xe,L,G),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function qo(v,L,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[O.id]===void 0){let Ae=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[O.id]=new Bt(1,1,{generateMipmaps:!0,type:Ae?un:Vt,minFilter:Vn,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let fe=A.state.transmissionRenderTarget[O.id],xe=O.viewport||j;fe.setSize(xe.z*U.transmissionResolutionScale,xe.w*U.transmissionResolutionScale);let de=U.getRenderTarget(),Me=U.getActiveCubeFace(),Te=U.getActiveMipmapLevel();U.setRenderTarget(fe),U.getClearColor(ve),Se=U.getClearAlpha(),Se<1&&U.setClearColor(16777215,.5),U.clear(),nt&&te.render(G);let Fe=U.toneMapping;U.toneMapping=Kt;let ze=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),A.setupLightsView(O),se===!0&&_e.setGlobalState(U.clippingPlanes,O),xs(v,G,O),g.updateMultisampleRenderTarget(fe),g.updateRenderTargetMipmap(fe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let je=0,ut=L.length;je<ut;je++){let lt=L[je],{object:et,geometry:Mt,material:ge,group:Ut}=lt;if(ge.side===hn&&et.layers.test(O.layers)){let Xe=ge.side;ge.side=It,ge.needsUpdate=!0,Yo(et,G,O,Mt,ge,Ut),ge.side=Xe,ge.needsUpdate=!0,Ae=!0}}Ae===!0&&(g.updateMultisampleRenderTarget(fe),g.updateRenderTargetMipmap(fe))}U.setRenderTarget(de,Me,Te),U.setClearColor(ve,Se),ze!==void 0&&(O.viewport=ze),U.toneMapping=Fe}function xs(v,L,G){let O=L.isScene===!0?L.overrideMaterial:null;for(let B=0,fe=v.length;B<fe;B++){let xe=v[B],{object:de,geometry:Me,group:Te}=xe,Fe=xe.material;Fe.allowOverride===!0&&O!==null&&(Fe=O),de.layers.test(G.layers)&&Yo(de,L,G,Me,Fe,Te)}}function Yo(v,L,G,O,B,fe){v.onBeforeRender(U,L,G,O,B,fe),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(U,L,G,O,v,fe),B.transparent===!0&&B.side===hn&&B.forceSinglePass===!1?(B.side=It,B.needsUpdate=!0,U.renderBufferDirect(G,L,O,B,v,fe),B.side=Mn,B.needsUpdate=!0,U.renderBufferDirect(G,L,O,B,v,fe),B.side=hn):U.renderBufferDirect(G,L,O,B,v,fe),v.onAfterRender(U,L,G,O,B,fe)}function vs(v,L,G){L.isScene!==!0&&(L=at);let O=y.get(v),B=A.state.lights,fe=A.state.shadowsArray,xe=B.state.version,de=oe.getParameters(v,B.state,fe,L,G,A.state.lightProbeGridArray),Me=oe.getProgramCacheKey(de),Te=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,O.fog=L.fog;let Fe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=N.get(v.envMap||O.environment,Fe),O.envMapRotation=O.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Te===void 0&&(v.addEventListener("dispose",ht),Te=new Map,O.programs=Te);let ze=Te.get(Me);if(ze!==void 0){if(O.currentProgram===ze&&O.lightsStateVersion===xe)return Jo(v,de),ze}else de.uniforms=oe.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,G,de),v.onBeforeCompile(de,U),ze=oe.acquireProgram(de,Me),Te.set(Me,ze),O.uniforms=de.uniforms;let Ae=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ae.clippingPlanes=_e.uniform),Jo(v,de),O.needsLights=Oc(v),O.lightsStateVersion=xe,O.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.lightProbe.value=B.state.probe,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),O.lightProbeGrid=A.state.lightProbeGridArray.length>0,O.currentProgram=ze,O.uniformsList=null,ze}function Zo(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Di.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function Jo(v,L){let G=y.get(v);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function Uc(v,L){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;T.setFromMatrixPosition(L.matrixWorld);for(let G=0,O=v.length;G<O;G++){let B=v[G];if(B.texture!==null&&B.boundingBox.containsPoint(T))return B}return null}function Nc(v,L,G,O,B){L.isScene!==!0&&(L=at),g.resetTextureUnits();let fe=L.fog,xe=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?L.environment:null,de=D===null?U.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ke.workingColorSpace,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Te=N.get(O.envMap||xe,Me),Fe=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ae=!!G.morphAttributes.position,je=!!G.morphAttributes.normal,ut=!!G.morphAttributes.color,lt=Kt;O.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(lt=U.toneMapping);let et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Mt=et!==void 0?et.length:0,ge=y.get(O),Ut=A.state.lights;if(se===!0&&(ye===!0||v!==z)){let st=v===z&&O.id===V;_e.setState(O,v,st)}let Xe=!1;O.version===ge.__version?(ge.needsLights&&ge.lightsStateVersion!==Ut.state.version||ge.outputColorSpace!==de||B.isBatchedMesh&&ge.batching===!1||!B.isBatchedMesh&&ge.batching===!0||B.isBatchedMesh&&ge.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ge.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ge.instancing===!1||!B.isInstancedMesh&&ge.instancing===!0||B.isSkinnedMesh&&ge.skinning===!1||!B.isSkinnedMesh&&ge.skinning===!0||B.isInstancedMesh&&ge.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ge.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ge.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ge.instancingMorph===!1&&B.morphTexture!==null||ge.envMap!==Te||O.fog===!0&&ge.fog!==fe||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==_e.numPlanes||ge.numIntersection!==_e.numIntersection)||ge.vertexAlphas!==Fe||ge.vertexTangents!==ze||ge.morphTargets!==Ae||ge.morphNormals!==je||ge.morphColors!==ut||ge.toneMapping!==lt||ge.morphTargetsCount!==Mt||!!ge.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(Xe=!0):(Xe=!0,ge.__version=O.version);let kt=ge.currentProgram;Xe===!0&&(kt=vs(O,L,B),F&&O.isNodeMaterial&&F.onUpdateProgram(O,kt,ge));let tn=!1,bn=!1,si=!1,tt=kt.getUniforms(),dt=ge.uniforms;if(he.useProgram(kt.program)&&(tn=!0,bn=!0,si=!0),O.id!==V&&(V=O.id,bn=!0),ge.needsLights){let st=Uc(A.state.lightProbeGridArray,B);ge.lightProbeGrid!==st&&(ge.lightProbeGrid=st,bn=!0)}if(tn||z!==v){he.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),tt.setValue(P,"projectionMatrix",v.projectionMatrix),tt.setValue(P,"viewMatrix",v.matrixWorldInverse);let An=tt.map.cameraPosition;An!==void 0&&An.setValue(P,Qe.setFromMatrixPosition(v.matrixWorld)),it.logarithmicDepthBuffer&&tt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&tt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),z!==v&&(z=v,bn=!0,si=!0)}if(ge.needsLights&&(Ut.state.directionalShadowMap.length>0&&tt.setValue(P,"directionalShadowMap",Ut.state.directionalShadowMap,g),Ut.state.spotShadowMap.length>0&&tt.setValue(P,"spotShadowMap",Ut.state.spotShadowMap,g),Ut.state.pointShadowMap.length>0&&tt.setValue(P,"pointShadowMap",Ut.state.pointShadowMap,g)),B.isSkinnedMesh){tt.setOptional(P,B,"bindMatrix"),tt.setOptional(P,B,"bindMatrixInverse");let st=B.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),tt.setValue(P,"boneTexture",st.boneTexture,g))}B.isBatchedMesh&&(tt.setOptional(P,B,"batchingTexture"),tt.setValue(P,"batchingTexture",B._matricesTexture,g),tt.setOptional(P,B,"batchingIdTexture"),tt.setValue(P,"batchingIdTexture",B._indirectTexture,g),tt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&tt.setValue(P,"batchingColorTexture",B._colorsTexture,g));let Tn=G.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&De.update(B,G,kt),(bn||ge.receiveShadow!==B.receiveShadow)&&(ge.receiveShadow=B.receiveShadow,tt.setValue(P,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&L.environment!==null&&(dt.envMapIntensity.value=L.environmentIntensity),dt.dfgLUT!==void 0&&(dt.dfgLUT.value=lm()),bn){if(tt.setValue(P,"toneMappingExposure",U.toneMappingExposure),ge.needsLights&&Fc(dt,si),fe&&O.fog===!0&&W.refreshFogUniforms(dt,fe),W.refreshMaterialUniforms(dt,O,Re,Je,A.state.transmissionRenderTarget[v.id]),ge.needsLights&&ge.lightProbeGrid){let st=ge.lightProbeGrid;dt.probesSH.value=st.texture,dt.probesMin.value.copy(st.boundingBox.min),dt.probesMax.value.copy(st.boundingBox.max),dt.probesResolution.value.copy(st.resolution)}Di.upload(P,Zo(ge),dt,g)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Di.upload(P,Zo(ge),dt,g),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&tt.setValue(P,"center",B.center),tt.setValue(P,"modelViewMatrix",B.modelViewMatrix),tt.setValue(P,"normalMatrix",B.normalMatrix),tt.setValue(P,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let st=O.uniformsGroups;for(let An=0,ri=st.length;An<ri;An++){let Ko=st[An];q.update(Ko,kt),q.bind(Ko,kt)}}return kt}function Fc(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function Oc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,L,G){let O=y.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),y.get(v.texture).__webglTexture=L,y.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let G=y.get(v);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0};let Bc=P.createFramebuffer();this.setRenderTarget=function(v,L=0,G=0){D=v,H=L,X=G;let O=null,B=!1,fe=!1;if(v){let de=y.get(v);if(de.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(P.FRAMEBUFFER,de.__webglFramebuffer),j.copy(v.viewport),Q.copy(v.scissor),ce=v.scissorTest,he.viewport(j),he.scissor(Q),he.setScissorTest(ce),V=-1;return}else if(de.__webglFramebuffer===void 0)g.setupRenderTarget(v);else if(de.__hasExternalTextures)g.rebindTextures(v,y.get(v.texture).__webglTexture,y.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Fe=v.depthTexture;if(de.__boundDepthTexture!==Fe){if(Fe!==null&&y.has(Fe)&&(v.width!==Fe.image.width||v.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(v)}}let Me=v.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(fe=!0);let Te=y.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Te[L])?O=Te[L][G]:O=Te[L],B=!0):v.samples>0&&g.useMultisampledRTT(v)===!1?O=y.get(v).__webglMultisampledFramebuffer:Array.isArray(Te)?O=Te[G]:O=Te,j.copy(v.viewport),Q.copy(v.scissor),ce=v.scissorTest}else j.copy(ie).multiplyScalar(Re).floor(),Q.copy(we).multiplyScalar(Re).floor(),ce=Pe;if(G!==0&&(O=Bc),he.bindFramebuffer(P.FRAMEBUFFER,O)&&he.drawBuffers(v,O),he.viewport(j),he.scissor(Q),he.setScissorTest(ce),B){let de=y.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,G)}else if(fe){let de=L;for(let Me=0;Me<v.textures.length;Me++){let Te=y.get(v.textures[Me]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Me,Te.__webglTexture,G,de)}}else if(v!==null&&G!==0){let de=y.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,de.__webglTexture,G)}V=-1},this.readRenderTargetPixels=function(v,L,G,O,B,fe,xe,de=0){if(!(v&&v.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me){he.bindFramebuffer(P.FRAMEBUFFER,Me);try{let Te=v.textures[de],Fe=Te.format,ze=Te.type;if(v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de),!it.textureFormatReadable(Fe)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(ze)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-O&&G>=0&&G<=v.height-B&&P.readPixels(L,G,O,B,C.convert(Fe),C.convert(ze),fe)}finally{let Te=D!==null?y.get(D).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(v,L,G,O,B,fe,xe,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me)if(L>=0&&L<=v.width-O&&G>=0&&G<=v.height-B){he.bindFramebuffer(P.FRAMEBUFFER,Me);let Te=v.textures[de],Fe=Te.format,ze=Te.type;if(v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de),!it.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.bufferData(P.PIXEL_PACK_BUFFER,fe.byteLength,P.STREAM_READ),P.readPixels(L,G,O,B,C.convert(Fe),C.convert(ze),0);let je=D!==null?y.get(D).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,je);let ut=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Kl(P,ut,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,fe),P.deleteBuffer(Ae),P.deleteSync(ut),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,G=0){let O=Math.pow(2,-G),B=Math.floor(v.image.width*O),fe=Math.floor(v.image.height*O),xe=L!==null?L.x:0,de=L!==null?L.y:0;g.setTexture2D(v,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,xe,de,B,fe),he.unbindTexture()};let zc=P.createFramebuffer(),Vc=P.createFramebuffer();this.copyTextureToTexture=function(v,L,G=null,O=null,B=0,fe=0){let xe,de,Me,Te,Fe,ze,Ae,je,ut,lt=v.isCompressedTexture?v.mipmaps[fe]:v.image;if(G!==null)xe=G.max.x-G.min.x,de=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,Te=G.min.x,Fe=G.min.y,ze=G.isBox3?G.min.z:0;else{let dt=Math.pow(2,-B);xe=Math.floor(lt.width*dt),de=Math.floor(lt.height*dt),v.isDataArrayTexture?Me=lt.depth:v.isData3DTexture?Me=Math.floor(lt.depth*dt):Me=1,Te=0,Fe=0,ze=0}O!==null?(Ae=O.x,je=O.y,ut=O.z):(Ae=0,je=0,ut=0);let et=C.convert(L.format),Mt=C.convert(L.type),ge;L.isData3DTexture?(g.setTexture3D(L,0),ge=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(g.setTexture2DArray(L,0),ge=P.TEXTURE_2D_ARRAY):(g.setTexture2D(L,0),ge=P.TEXTURE_2D),he.activeTexture(P.TEXTURE0),he.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),he.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),he.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);let Ut=he.getParameter(P.UNPACK_ROW_LENGTH),Xe=he.getParameter(P.UNPACK_IMAGE_HEIGHT),kt=he.getParameter(P.UNPACK_SKIP_PIXELS),tn=he.getParameter(P.UNPACK_SKIP_ROWS),bn=he.getParameter(P.UNPACK_SKIP_IMAGES);he.pixelStorei(P.UNPACK_ROW_LENGTH,lt.width),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt.height),he.pixelStorei(P.UNPACK_SKIP_PIXELS,Te),he.pixelStorei(P.UNPACK_SKIP_ROWS,Fe),he.pixelStorei(P.UNPACK_SKIP_IMAGES,ze);let si=v.isDataArrayTexture||v.isData3DTexture,tt=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let dt=y.get(v),Tn=y.get(L),st=y.get(dt.__renderTarget),An=y.get(Tn.__renderTarget);he.bindFramebuffer(P.READ_FRAMEBUFFER,st.__webglFramebuffer),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let ri=0;ri<Me;ri++)si&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,y.get(v).__webglTexture,B,ze+ri),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,y.get(L).__webglTexture,fe,ut+ri)),P.blitFramebuffer(Te,Fe,xe,de,Ae,je,xe,de,P.DEPTH_BUFFER_BIT,P.NEAREST);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||y.has(v)){let dt=y.get(v),Tn=y.get(L);he.bindFramebuffer(P.READ_FRAMEBUFFER,zc),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,Vc);for(let st=0;st<Me;st++)si?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.__webglTexture,B,ze+st):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dt.__webglTexture,B),tt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tn.__webglTexture,fe,ut+st):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Tn.__webglTexture,fe),B!==0?P.blitFramebuffer(Te,Fe,xe,de,Ae,je,xe,de,P.COLOR_BUFFER_BIT,P.NEAREST):tt?P.copyTexSubImage3D(ge,fe,Ae,je,ut+st,Te,Fe,xe,de):P.copyTexSubImage2D(ge,fe,Ae,je,Te,Fe,xe,de);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else tt?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(ge,fe,Ae,je,ut,xe,de,Me,et,Mt,lt.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(ge,fe,Ae,je,ut,xe,de,Me,et,lt.data):P.texSubImage3D(ge,fe,Ae,je,ut,xe,de,Me,et,Mt,lt):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,fe,Ae,je,xe,de,et,Mt,lt.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,fe,Ae,je,lt.width,lt.height,et,lt.data):P.texSubImage2D(P.TEXTURE_2D,fe,Ae,je,xe,de,et,Mt,lt);he.pixelStorei(P.UNPACK_ROW_LENGTH,Ut),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Xe),he.pixelStorei(P.UNPACK_SKIP_PIXELS,kt),he.pixelStorei(P.UNPACK_SKIP_ROWS,tn),he.pixelStorei(P.UNPACK_SKIP_IMAGES,bn),fe===0&&L.generateMipmaps&&P.generateMipmap(ge),he.unbindTexture()},this.initRenderTarget=function(v){y.get(v).__webglFramebuffer===void 0&&g.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?g.setTextureCube(v,0):v.isData3DTexture?g.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?g.setTexture2DArray(v,0):g.setTexture2D(v,0),he.unbindTexture()},this.resetState=function(){H=0,X=0,D=null,he.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}};var tx=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});var _s=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Ic=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function Pc(i,e,t={}){let n=t.box||i.parentElement,s=t.track||n,r=matchMedia("(prefers-reduced-motion: reduce)"),a={t:t.still??0,dt:0,px:0,py:0,drag:0,p:0,w:1,h:1},o={frames:0,ms:0,ok:!1,running:!1,state:a};(window.__stage??(window.__stage=[])).push(o);let l,c,u,d,h=0,m=0,_=!1,S=!0,p,f=0,M=0,b=0,T=0,R=0,A=0,I=1,x=0,w=!1,U=!1,E=!1,F=!1,H=()=>innerWidth<769,X=!!navigator.connection?.saveData||(navigator.deviceMemory??8)<=2,D=t.idle??(X?2500:7e3),V=(se,ye)=>Math.min(se,Math.sqrt(ye/Math.max(1,a.w*a.h))),z=(se=900)=>{let ye=performance.now();R=Math.max(R,ye+se),A=Math.max(A,ye+se+D),Re()},j=()=>{A=Math.max(A,performance.now()+D),Re()};function Q(se){o.error=String(se&&se.message||se),Y(),i.style.opacity=0,i.style.pointerEvents="none",n.classList.add("no-webgl")}function ce(){let se=n.clientWidth,ye=n.clientHeight;!se||!ye||(a.w=se,a.h=ye,ve(V(p,H()?9e5:22e5)),u.aspect=se/ye,u.updateProjectionMatrix(),d?.resize?.(se,ye),S=!0,Re())}function ve(se){l.setPixelRatio(se),l.setSize(a.w,a.h,!1),o.px=l.domElement.width*l.domElement.height}function Se(){let se=s.getBoundingClientRect(),ye=se.height-innerHeight;a.p=ye>40?Ic(-se.top/ye):Ic((innerHeight-se.top)/(innerHeight+se.height))}function Ge(){let se=performance.now();d.update(a),l.render(c,u),o.ms=o.ms*.9+(performance.now()-se)*.1,o.frames++,o.calls=l.info.render.calls,o.tris=l.info.render.triangles,F||(F=!0,i.style.opacity=1,n.classList.add("scene-on"),z(600))}function Je(se){if(h=0,!_||E)return;let ye=x?se-x:16;if(x=se,!(se<R||S||r.matches)&&m&&se-m<30)return Re();w&&(w=!1,ve(V(p,H()?9e5:22e5)));let Qe=m?se-m:16;m=se;let Le=Math.min(Qe/1e3,.05);I=se<A?Math.min(1,I+Le*3):Math.max(0,I-Le/1.2),a.dt=r.matches?Le:Le*Math.max(I,.001);let at=r.matches?1e3:5;a.px=_s(a.px,f,at,Le),a.py=_s(a.py,M,at,Le),a.drag=_s(a.drag,b,at,Le),Se(),r.matches||(a.t+=a.dt,ye>26&&ye<200?++T>45&&p>.75&&(p=Math.max(.75,p-.25),T=0,ce()):T=Math.max(0,T-1));let nt=!r.matches&&I<=0;try{nt&&(w=!0,ve(X?V(p,9e5):V(Math.min(devicePixelRatio||1,2),H()?16e5:52e5))),Ge()}catch(wt){return Q(wt)}S=!1,nt?Y():r.matches||Re()}function Re(){!h&&_&&!E&&U&&(h=requestAnimationFrame(Je)),o.running=!!h}function Y(){cancelAnimationFrame(h),h=0,m=0,x=0,o.running=!1}let le=()=>{S=!0,z(2500)};async function ie(){if(!(d||o.error))try{l=new fa({canvas:i,antialias:t.antialias??!0,alpha:t.alpha??!0,powerPreference:"low-power"}),l.outputColorSpace=Et,t.tone!==!1&&(l.toneMapping=ss,l.toneMappingExposure=t.exposure??1),p=Math.min(devicePixelRatio||1,t.maxDpr??1.5),c=new qi,u=new Tt(t.fov??35,1,.1,200),d=await e({renderer:l,scene:c,camera:u,canvas:i,state:a,invalidate:le,reduced:r.matches,small:H()}),o.ok=!0,o.renderer=l,o.snap=()=>(d.update(a),l.render(c,u),i.toDataURL("image/webp",.9)),o.set=(ye,We)=>{a[ye]=We,ye==="px"&&(f=We),ye==="py"&&(M=We),ye==="drag"&&(b=We)},ce(),Se(),d.update(a),l.compileAsync&&await Promise.race([l.compileAsync(c,u),new Promise(ye=>setTimeout(ye,4e3))]),U=!0,z(600)}catch(se){Q(se)}}addEventListener("pointermove",se=>{if(se.pointerType==="touch"&&!we||(f=se.clientX/innerWidth*2-1,M=se.clientY/innerHeight*2-1,r.matches||!_||!d))return;let ye=n.getBoundingClientRect();se.clientY>ye.top&&se.clientY<ye.bottom&&j()},{passive:!0});let we=0,Pe=0,Ee=0;if(t.drag){i.style.touchAction="pan-y",i.style.cursor="grab",i.addEventListener("pointerdown",se=>{we=1,Pe=se.clientX,Ee=b,i.setPointerCapture(se.pointerId),i.style.cursor="grabbing"}),i.addEventListener("pointermove",se=>{we&&(b=Ee+(se.clientX-Pe)*.008,le())});for(let se of["pointerup","pointercancel"])i.addEventListener(se,()=>{we=0,i.style.cursor="grab"})}i.addEventListener("webglcontextlost",se=>{se.preventDefault(),E=!0,Y(),i.style.opacity=0,n.classList.remove("scene-on")}),i.addEventListener("webglcontextrestored",()=>{E=!1,F=!1,S=!0,z()}),r.addEventListener("change",()=>{m=0,le()}),addEventListener("scroll",()=>{!_||!d||(r.matches?t.scrollWhenReduced&&le():z())},{passive:!0});for(let se of["input","change","click","pointerdown","keydown"])addEventListener(se,()=>{_&&d&&!r.matches&&z(2500)},{passive:!0,capture:!0});return new ResizeObserver(()=>d&&ce()).observe(n),new IntersectionObserver(se=>{_=se[se.length-1].isIntersecting&&!document.hidden,_?(ie(),d&&(r.matches?Re():z(300))):Y()},{rootMargin:"80px"}).observe(n),document.addEventListener("visibilitychange",()=>{let se=n.getBoundingClientRect();_=!document.hidden&&se.bottom>-80&&se.top<innerHeight+80,_?d&&!r.matches?z(300):Re():Y()}),{state:a,invalidate:le,get stats(){return o},setDrag:se=>{b=se,le()}}}var Lc="data:image/webp;base64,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";var Go={heat:.6};function um(i=256){let e=7,t=()=>(e=e*16807%2147483647)/2147483647,n=new Uint8Array(i*i*4);for(let r=0;r<4;r++){let a=new Float32Array(i*i),o=1;for(let u=r<2?4:6;u<=128;u*=2){let d=Array.from({length:u*u},t),h=i/u;for(let m=0;m<i;m++)for(let _=0;_<i;_++){let S=_/h,p=m/h,f=S|0,M=p|0,b=S-f,T=p-M;b=b*b*b*(b*(b*6-15)+10),T=T*T*T*(T*(T*6-15)+10);let R=(f+1)%u,A=(M+1)%u;a[m*i+_]+=o*((d[M*u+f]*(1-b)+d[M*u+R]*b)*(1-T)+(d[A*u+f]*(1-b)+d[A*u+R]*b)*T)}o*=.52}let l=1e9,c=-1e9;for(let u of a)l=Math.min(l,u),c=Math.max(c,u);for(let u=0;u<i*i;u++)n[u*4+r]=(a[u]-l)/(c-l)*255}let s=new wi(n,i,i,Dt);return s.wrapS=s.wrapT=yi,s.minFilter=s.magFilter=mt,s.needsUpdate=!0,s}var dm=`precision highp float;varying vec2 v;uniform sampler2D I,N;uniform vec2 R,P,F;uniform float t,heat,top,z,al;
float h(float n){return fract(sin(n*127.1)*43758.5453);}
void main(){
 vec2 px=v*R;float ph=R.y-top;                       // photo sits at the bottom of the stage, 'top' px of open page above it
 float s=max(R.x/1600.,ph/900.)*z;vec2 half_=vec2(R.x,ph)/(2.*s*vec2(1600.,900.));
 vec2 c=clamp(vec2(F.x,1.-F.y),half_,1.-half_);
 vec2 u=c+(px-vec2(R.x,ph)*.5)/(s*vec2(1600.,900.)); // photo uv, 0 at the bottom, runs past 1 above the photo
 vec2 q=vec2((u.x-.305)*1.7778,u.y-.36);             // origin at the middle of the skillet, unit = photo height
 // ---- steam ----
 float up=max(q.y+.12,0.),sway=(texture2D(N,vec2(t*.013,up*.16)).b-.5)*up*.9-P.x*up*.22;
 float x=q.x-sway,w=.36+up*.2;
 vec2 a=vec2(x*.75,q.y*.42-t*.055);vec2 k=(texture2D(N,a).rg-.5);vec2 k2=(texture2D(N,a*1.9+k*.32+vec2(.3,-t*.035)).ba-.5);
 float d1=texture2D(N,vec2(x*1.05,q.y*.36-t*.085)+k*.34+k2*.16).r;
 float d2=texture2D(N,vec2(x*2.1+.4,q.y*.62-t*.13)+k*.4+k2*.24).g;
 float fil=1.-abs(d1*2.-1.);fil=smoothstep(.55,1.,fil);   // thin bright folds, like real vapor
 float body=smoothstep(.42,.86,d1*.6+d2*.4);
 float src=smoothstep(-.18,.1,q.y+.05*k.x),reach=mix(.3,1.45,heat*heat);
 float env=exp(-pow(x/w,2.)*1.5)*src*exp(-pow(max(q.y-.05,0.)/reach,1.6)*1.5);
 float st=clamp((body*.95+fil*.34*(.35+d2))*env*mix(.08,1.75,heat*heat*.75+heat*.25),0.,.9);
 if(u.y>1.||px.y>ph){float e=smoothstep(R.y,R.y-top*.55,px.y);st*=e*.95;vec3 w3=vec3(1.,.985,.94);gl_FragColor=vec4(w3*st,st)*al;return;}
 // ---- photo: the table plane leans a touch with the pointer, nearest edge moves most ----
 float near=1.-u.y;vec2 o=vec2(-P.x*.009*(near-.35),P.y*.005*(near-.35));
 float over=exp(-pow(q.x/.45,2.))*smoothstep(-.1,.1,q.y)*smoothstep(.6,.1,q.y);
 o+=(texture2D(N,vec2(u.x*3.,u.y*2.2-t*.35)).rg-.5)*.0045*over*heat; // heat shimmer right above the iron
 vec3 g=texture2D(I,clamp(u+o,.001,.999)).rgb;float l=dot(g,vec3(.3,.59,.11));
 float dish=smoothstep(1.,.82,length(vec2(q.x/.52,(q.y+.03)/.27)));
 float tw=texture2D(N,u*vec2(5.3,3.1)+vec2(t*.09,-t*.05)).r*texture2D(N,u*vec2(7.1,4.6)-vec2(t*.07,t*.11)).g;
 g+=vec3(1.,.86,.6)*smoothstep(.5,.95,l)*dish*smoothstep(.24,.5,tw)*.75*heat;           // hot oil glinting
 g=mix(g,g*vec3(1.07,1.01,.93),dish*.8);
 // spits of oil, only when it is really going
 float sp=0.;for(int i=0;i<9;i++){float f=float(i),T1=t*(.9+.5*h(f))+h(f+4.)*9.,n=floor(T1),b=fract(T1)*1.9;if(b>1.)continue;vec2 p0=vec2((h(n+f*3.1)-.5)*.7,(h(n*1.7+f)-.5)*.2-.02),vel=vec2((h(n+f*7.)-.5)*.34,.26+.2*h(n+f*5.));vec2 e=q-(p0+vel*b-vec2(0.,.42)*b*b);sp+=smoothstep(.0042,.0008,length(e))*(1.-b);}
 g+=vec3(1.,.8,.45)*sp*smoothstep(.55,1.,heat)*1.2;
 g=mix(g,vec3(.955,.955,.95),st*.82);
 gl_FragColor=vec4(g,1.);}`;async function fm({scene:i,canvas:e}){let n={I:{value:await new Promise((r,a)=>new es().load(Lc,o=>{o.colorSpace=Qt,o.generateMipmaps=!1,o.minFilter=mt,r(o)},void 0,a))},N:{value:um()},R:{value:new qe(1,1)},P:{value:new qe},F:{value:new qe(.5,.6)},t:{value:0},heat:{value:.6},top:{value:0},z:{value:1},al:{value:1}},s=new Lt(new ei(2,2),new Rt({uniforms:n,depthTest:!1,depthWrite:!1,transparent:!0,blending:Xt,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:dm}));return s.frustumCulled=!1,i.add(s),{resize(r,a){n.R.value.set(r,a),n.top.value=parseFloat(getComputedStyle(e.parentElement).getPropertyValue("--lift"))||0,n.F.value.set(r/(a-n.top.value)<1.45?.27:.5,.78)},update(r){n.heat.value=matchMedia("(prefers-reduced-motion: reduce)").matches?Go.heat:_s(n.heat.value,Go.heat,2.2,r.dt||.016),n.t.value=r.t+20,n.P.value.set(r.px,r.py)}}}var pm=Pc(document.querySelector("canvas[data-scene]"),fm,{tone:!1,antialias:!1,still:6});window.__fuego={heat(i){Go.heat=i,pm.invalidate()}};document.dispatchEvent(new Event("scene-ready"));})();
