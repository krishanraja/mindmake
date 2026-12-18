(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Yu=0,Nl=1,Ju=2;var Gh=1,$u=2,Hn=3,Tn=0,Ne=1,Ee=2,ai=0,hs=1,Fl=2,Vl=3,Ol=4,Ku=5,Ai=100,ju=101,tf=102,ef=103,nf=104,sf=200,rf=201,of=202,af=203,Ma=204,Sa=205,cf=206,lf=207,hf=208,uf=209,ff=210,df=211,pf=212,mf=213,gf=214,ba=0,wa=1,Ta=2,ps=3,Ea=4,Aa=5,Ca=6,Ra=7,Qh=0,Lf=1,xf=2,ci=0,_f=1,yf=2,vf=3,Mf=4,Sf=5,bf=6,wf=7;var Wh=300,ms=301,gs=302,Ia=303,Pa=304,To=306,Da=1e3,Ii=1001,Ua=1002,pn=1003,Tf=1004;var Ar=1005;var wn=1006,zo=1007;var Pi=1008;var Wn=1009,Xh=1010,Zh=1011,ir=1012,Zc=1013,Di=1014,kn=1015,lr=1016,qc=1017,Yc=1018,Ls=1020,qh=35902,Yh=1021,Jh=1022,dn=1023,$h=1024,Kh=1025,us=1026,xs=1027,jh=1028,Jc=1029,tu=1030,$c=1031;var Kc=1033,jr=33776,to=33777,eo=33778,no=33779,Na=35840,Fa=35841,Va=35842,Oa=35843,Ba=36196,Ha=37492,za=37496,ka=37808,Ga=37809,Qa=37810,Wa=37811,Xa=37812,Za=37813,qa=37814,Ya=37815,Ja=37816,$a=37817,Ka=37818,ja=37819,tc=37820,ec=37821,io=36492,nc=36494,ic=36495,eu=36283,sc=36284,rc=36285,oc=36286;var so=2300,ac=2301,ko=2302,Bl=2400,Hl=2401,zl=2402;var Ef=3200,Af=3201;var nu=0,Cf=1,oi="",nn="srgb",Ts="srgb-linear",Eo="linear",oe="srgb";var qi=7680;var kl=519,Rf=512,If=513,Pf=514,iu=515,Df=516,Uf=517,Nf=518,Ff=519,Gl=35044,rn=35048;var Ql="300 es",Gn=2e3,ro=2001,li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Go=Math.PI/180,cc=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Vf(i,t){return(i%t+t)%t}function Qo(i,t,e){return(1-e)*i+e*t}function Xs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],L=s[0],m=s[3],p=s[6],M=s[1],_=s[4],x=s[7],I=s[2],w=s[5],A=s[8];return r[0]=o*L+a*M+c*I,r[3]=o*m+a*_+c*w,r[6]=o*p+a*x+c*A,r[1]=l*L+h*M+f*I,r[4]=l*m+h*_+f*w,r[7]=l*p+h*x+f*A,r[2]=u*L+d*M+g*I,r[5]=u*m+d*_+g*w,r[8]=u*p+d*x+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/g;return t[0]=f*L,t[1]=(s*l-h*n)*L,t[2]=(a*n-s*o)*L,t[3]=u*L,t[4]=(h*e-s*c)*L,t[5]=(s*r-a*e)*L,t[6]=d*L,t[7]=(n*c-l*e)*L,t[8]=(o*e-n*r)*L,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wo.makeScale(t,e)),this}rotate(t){return this.premultiply(Wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new Zt;function su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=oo("canvas");return i.style.display="block",i}var Wl={};function Ks(i){i in Wl||(Wl[i]=!0,console.warn(i))}function Bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Hf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?Eo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xl=[.64,.33,.3,.6,.15,.06],Zl=[.2126,.7152,.0722],ql=[.3127,.329],Yl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Ts]:{primaries:Xl,whitePoint:ql,transfer:Eo,toXYZ:Yl,fromXYZ:Jl,luminanceCoefficients:Zl,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:Xl,whitePoint:ql,transfer:oe,toXYZ:Yl,fromXYZ:Jl,luminanceCoefficients:Zl,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var Yi,lc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=oo("canvas")),Yi.width=t.width,Yi.height=t.height;let n=Yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kf=0,ao=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xo(s[o].image)):r.push(Xo(s[o]))}else r=Xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gf=0,sn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=wn,o=Pi,a=dn,c=Wn,l=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=hr(),this.name="",this.source=new ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Da:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Da:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Wh;sn.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],L=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-L)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+L)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,x=(d+1)/2,I=(p+1)/2,w=(h+u)/4,A=(f+L)/4,E=(g+m)/4;return _>x&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=A/n):x>I?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=E/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=A/r,s=E/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-L)*(f-L)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-L)/M,this.z=(u-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hc=class extends li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ao(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},co=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uc=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],L=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=L;return}if(f!==L||c!==u||l!==d||h!==g){let m=1-a,p=c*u+l*d+h*g+f*L,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let I=Math.sqrt(_),w=Math.atan2(I,p*M);m=Math.sin(m*w)/I,a=Math.sin(a*w)/I}let x=a*M;if(c=c*m+u*x,l=l*m+d*x,h=h*m+g*x,f=f*m+L*x,m===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=I,l*=I,h*=I,f*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($l.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zo=new U,$l=new qe,En=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),Rr.subVectors(this.max,Zs),Ji.subVectors(t.a,Zs),$i.subVectors(t.b,Zs),Ki.subVectors(t.c,Zs),ti.subVectors($i,Ji),ei.subVectors(Ki,$i),vi.subVectors(Ji,Ki);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-vi.z,vi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,vi.z,0,-vi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-vi.y,vi.x,0];return!qo(e,Ji,$i,Ki,Rr)||(e=[1,0,0,0,1,0,0,0,1],!qo(e,Ji,$i,Ki,Rr))?!1:(Ir.crossVectors(ti,ei),e=[Ir.x,Ir.y,Ir.z],qo(e,Ji,$i,Ki,Rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Nn=[new U,new U,new U,new U,new U,new U,new U,new U],hn=new U,Cr=new En,Ji=new U,$i=new U,Ki=new U,ti=new U,ei=new U,vi=new U,Zs=new U,Rr=new U,Ir=new U,Mi=new U;function qo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mi.fromArray(i,r);let a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),c=t.dot(Mi),l=e.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Qf=new En,qs=new U,Yo=new U,Ui=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(Yo)),this.expandByPoint(qs.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fn=new U,Jo=new U,Pr=new U,ni=new U,$o=new U,Dr=new U,Ko=new U,fc=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jo.copy(t).add(e).multiplyScalar(.5),Pr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(Jo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pr),a=ni.dot(this.direction),c=-ni.dot(Pr),l=ni.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let L=1/h;f*=L,u*=L,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jo).addScaledVector(Pr,u),d}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,s,r){$o.subVectors(e,t),Dr.subVectors(n,t),Ko.crossVectors($o,Dr);let o=this.direction.dot(Ko),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);let c=a*this.direction.dot(Dr.crossVectors(ni,Dr));if(c<0)return null;let l=a*this.direction.dot($o.cross(ni));if(l<0||c+l>o)return null;let h=-a*ni.dot(Ko);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,g,L,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,L,m)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,L,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=L,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,L=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-L*l,e[9]=-a*c,e[2]=L-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,g=l*h,L=l*f;e[0]=u+L*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=L+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,g=l*h,L=l*f;e[0]=u-L*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=L-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,L=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+L,e[1]=c*f,e[5]=L*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,g=a*c,L=a*l;e[0]=c*h,e[4]=L-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-L*f}else if(t.order==="XZY"){let u=o*c,d=o*l,g=a*c,L=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+L,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=L*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,Xf)}lookAt(t,e,n){let s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),ii.crossVectors(n,$e),ii.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),ii.crossVectors(n,$e)),ii.normalize(),Ur.crossVectors($e,ii),s[0]=ii.x,s[4]=Ur.x,s[8]=$e.x,s[1]=ii.y,s[5]=Ur.y,s[9]=$e.y,s[2]=ii.z,s[6]=Ur.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],L=n[6],m=n[10],p=n[14],M=n[3],_=n[7],x=n[11],I=n[15],w=s[0],A=s[4],E=s[8],v=s[12],y=s[1],R=s[5],O=s[9],N=s[13],k=s[2],V=s[6],X=s[10],ot=s[14],J=s[3],et=s[7],dt=s[11],gt=s[15];return r[0]=o*w+a*y+c*k+l*J,r[4]=o*A+a*R+c*V+l*et,r[8]=o*E+a*O+c*X+l*dt,r[12]=o*v+a*N+c*ot+l*gt,r[1]=h*w+f*y+u*k+d*J,r[5]=h*A+f*R+u*V+d*et,r[9]=h*E+f*O+u*X+d*dt,r[13]=h*v+f*N+u*ot+d*gt,r[2]=g*w+L*y+m*k+p*J,r[6]=g*A+L*R+m*V+p*et,r[10]=g*E+L*O+m*X+p*dt,r[14]=g*v+L*N+m*ot+p*gt,r[3]=M*w+_*y+x*k+I*J,r[7]=M*A+_*R+x*V+I*et,r[11]=M*E+_*O+x*X+I*dt,r[15]=M*v+_*N+x*ot+I*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],L=t[7],m=t[11],p=t[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+L*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],L=t[13],m=t[14],p=t[15],M=f*m*l-L*u*l+L*c*d-a*m*d-f*c*p+a*u*p,_=g*u*l-h*m*l-g*c*d+o*m*d+h*c*p-o*u*p,x=h*L*l-g*f*l+g*a*d-o*L*d-h*a*p+o*f*p,I=g*f*c-h*L*c-g*a*u+o*L*u+h*a*m-o*f*m,w=e*M+n*_+s*x+r*I;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=M*A,t[1]=(L*u*r-f*m*r-L*s*d+n*m*d+f*s*p-n*u*p)*A,t[2]=(a*m*r-L*c*r+L*s*l-n*m*l-a*s*p+n*c*p)*A,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*A,t[4]=_*A,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*A,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*A,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*A,t[8]=x*A,t[9]=(g*f*r-h*L*r-g*n*d+e*L*d+h*n*p-e*f*p)*A,t[10]=(o*L*r-g*a*r+g*n*l-e*L*l-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*A,t[12]=I*A,t[13]=(h*L*s-g*f*s+g*n*u-e*L*u-h*n*m+e*f*m)*A,t[14]=(g*a*s-o*L*s-g*n*c+e*L*c+o*n*m-e*a*m)*A,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,L=o*h,m=o*f,p=a*f,M=c*l,_=c*h,x=c*f,I=n.x,w=n.y,A=n.z;return s[0]=(1-(L+p))*I,s[1]=(d+x)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+_)*A,s[9]=(m-M)*A,s[10]=(1-(u+L))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],un.copy(this);let l=1/r,h=1/o,f=1/a;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=f,un.elements[9]*=f,un.elements[10]*=f,e.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Gn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(a===Gn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ro)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gn){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,d=(n+s)*h,g,L;if(a===Gn)g=(o+r)*f,L=-2*f;else if(a===ro)g=r*f,L=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=L,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new U,un=new ue,Wf=new U(0,0,0),Xf=new U(1,1,1),ii=new U,Ur=new U,$e=new U,Kl=new ue,jl=new qe,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jl.setFromEuler(this),this.setFromQuaternion(jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zf=0,th=new U,ts=new qe,Vn=new ue,Nr=new U,Ys=new U,qf=new U,Yf=new qe,eh=new U(1,0,0),nh=new U(0,1,0),ih=new U(0,0,1),sh={type:"added"},Jf={type:"removed"},es={type:"childadded",child:null},jo={type:"childremoved",child:null},ze=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new An,n=new qe,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Zt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return th.copy(t).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Ys,Nr,this.up):Vn.lookAt(Nr,Ys,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Vn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sh),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jf),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sh),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ze.DEFAULT_UP=new U(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new U,On=new U,ta=new U,Bn=new U,ns=new U,is=new U,rh=new U,ea=new U,na=new U,ia=new U,sa=new ae,ra=new ae,oa=new ae,Ci=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),On.subVectors(n,e),ta.subVectors(t,e);let o=fn.dot(fn),a=fn.dot(On),c=fn.dot(ta),l=On.dot(On),h=On.dot(ta),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(o,Bn.y),c.addScaledVector(a,Bn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return sa.setScalar(0),ra.setScalar(0),oa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,n),oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sa,r.x),o.addScaledVector(ra,r.y),o.addScaledVector(oa,r.z),o}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),On.subVectors(t,e),fn.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),fn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ns.subVectors(s,n),is.subVectors(r,n),ea.subVectors(t,n);let c=ns.dot(ea),l=is.dot(ea);if(c<=0&&l<=0)return e.copy(n);na.subVectors(t,s);let h=ns.dot(na),f=is.dot(na);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ns,o);ia.subVectors(t,r);let d=ns.dot(ia),g=is.dot(ia);if(g>=0&&d<=g)return e.copy(r);let L=d*l-c*g;if(L<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(is,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return rh.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(rh,a);let p=1/(m+L+u);return o=L*p,a=u*p,e.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Vf(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=aa(o,r,t+1/3),this.g=aa(o,r,t),this.b=aa(o,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Kt.fromWorkingColorSpace(De.copy(this),t),Math.round(Te(De.r*255,0,255))*65536+Math.round(Te(De.g*255,0,255))*256+Math.round(Te(De.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=nn){Kt.fromWorkingColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Fr);let n=Qo(si.h,Fr.h,e),s=Qo(si.s,Fr.s,e),r=Qo(si.l,Fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Gt;Gt.NAMES=ru;var $f=0,Ni=class extends li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=hr(),this.name="",this.blending=hs,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=Sa,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ma&&(n.blendSrc=this.blendSrc),this.blendDst!==Sa&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ye=class extends Ni{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ye=new U,Vr=new Rt,Fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gl,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vr.fromBufferAttribute(this,e),Vr.applyMatrix3(t),this.setXY(e,Vr.x,Vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gl&&(t.usage=this.usage),t}};var ho=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var uo=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kf=0,en=new ue,ca=new ze,ss=new U,Ke=new En,Js=new En,be=new U,Le=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(su(t)?uo:ho)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(Ke.min,Js.min),Ke.expandByPoint(be),be.addVectors(Ke.max,Js.max),Ke.expandByPoint(be)):(Ke.expandByPoint(Js.min),Ke.expandByPoint(Js.max))}Ke.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)be.fromBufferAttribute(a,l),c&&(ss.fromBufferAttribute(t,l),be.add(ss)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new U,c[E]=new U;let l=new U,h=new U,f=new U,u=new Rt,d=new Rt,g=new Rt,L=new U,m=new U;function p(E,v,y){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,v),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(L.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[E].add(L),a[v].add(L),a[y].add(L),c[E].add(m),c[v].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,v=M.length;E<v;++E){let y=M[E],R=y.start,O=y.count;for(let N=R,k=R+O;N<k;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new U,x=new U,I=new U,w=new U;function A(E){I.fromBufferAttribute(s,E),w.copy(I);let v=a[E];_.copy(v),_.sub(I.multiplyScalar(I.dot(v))).normalize(),x.crossVectors(w,v);let R=x.dot(c[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,R)}for(let E=0,v=M.length;E<v;++E){let y=M[E],R=y.start,O=y.count;for(let N=R,k=R+O;N<k;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),L=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,L),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,L),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(L,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let L=0,m=c.length;L<m;L++){a.isInterleavedBufferAttribute?d=c[L]*a.data.stride+a.offset:d=c[L]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new Fe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oh=new ue,Si=new fc,Or=new Ui,ah=new U,Br=new U,Hr=new U,zr=new U,la=new U,kr=new U,ch=new U,Gr=new U,$t=class extends ze{constructor(t=new Le,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){kr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(la.fromBufferAttribute(f,t),o?kr.addScaledVector(la,h):kr.addScaledVector(la.sub(e),h))}e.add(kr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Or.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Or,ah)===null||Si.origin.distanceToSquared(ah)>(t.far-t.near)**2))&&(oh.copy(r).invert(),Si.copy(t.ray).applyMatrix4(oh),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,L=u.length;g<L;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,I=_;x<I;x+=3){let w=a.getX(x),A=a.getX(x+1),E=a.getX(x+2);s=Qr(this,p,t,n,l,h,f,w,A,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),L=Math.min(a.count,d.start+d.count);for(let m=g,p=L;m<p;m+=3){let M=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);s=Qr(this,o,t,n,l,h,f,M,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,L=u.length;g<L;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,I=_;x<I;x+=3){let w=x,A=x+1,E=x+2;s=Qr(this,p,t,n,l,h,f,w,A,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),L=Math.min(c.count,d.start+d.count);for(let m=g,p=L;m<p;m+=3){let M=m,_=m+1,x=m+2;s=Qr(this,o,t,n,l,h,f,M,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jf(i,t,e,n,s,r,o,a){let c;if(t.side===Ne?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Tn,a),c===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Gr);return l<e.near||l>e.far?null:{distance:l,point:Gr.clone(),object:i}}function Qr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Br),i.getVertexPosition(c,Hr),i.getVertexPosition(l,zr);let h=jf(i,t,e,n,Br,Hr,zr,ch);if(h){let f=new U;Ci.getBarycoord(ch,Br,Hr,zr,f),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,c,l,f,new Rt)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,c,l,f,new Rt)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,c,l,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new U,materialIndex:0};Ci.getNormal(Br,Hr,zr,u.normal),h.face=u,h.barycoord=f}return h}var mn=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function g(L,m,p,M,_,x,I,w,A,E,v){let y=x/A,R=I/E,O=x/2,N=I/2,k=w/2,V=A+1,X=E+1,ot=0,J=0,et=new U;for(let dt=0;dt<X;dt++){let gt=dt*R-N;for(let bt=0;bt<V;bt++){let Ft=bt*y-O;et[L]=Ft*M,et[m]=gt*_,et[p]=k,l.push(et.x,et.y,et.z),et[L]=0,et[m]=0,et[p]=w>0?1:-1,h.push(et.x,et.y,et.z),f.push(bt/A),f.push(1-dt/E),ot+=1}}for(let dt=0;dt<E;dt++)for(let gt=0;gt<A;gt++){let bt=u+gt+V*dt,Ft=u+gt+V*(dt+1),st=u+(gt+1)+V*(dt+1),ht=u+(gt+1)+V*dt;c.push(bt,Ft,ht),c.push(Ft,st,ht),J+=6}a.addGroup(d,J,v),d+=J,u+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function td(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ou(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var ed={clone:_s,merge:He},nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Ni{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fo=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new U,lh=new Rt,hh=new Rt,Ue=class extends fo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cc*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,lh,hh),e.subVectors(hh,lh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=-90,os=1,dc=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(rs,os,t,e);s.layers=this.layers,this.add(s);let r=new Ue(rs,os,t,e);r.layers=this.layers,this.add(r);let o=new Ue(rs,os,t,e);o.layers=this.layers,this.add(o);let a=new Ue(rs,os,t,e);a.layers=this.layers,this.add(a);let c=new Ue(rs,os,t,e);c.layers=this.layers,this.add(c);let l=new Ue(rs,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let L=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=L,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},po=class extends sn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pc=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:ai});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=wn),new dc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ha=new U,sd=new U,rd=new Zt,zn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ha.subVectors(n,e).cross(sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ha),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rd.getNormalMatrix(t),s=this.coplanarPoint(ha).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new Ui,Wr=new U,sr=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],L=s[10],m=s[11],p=s[12],M=s[13],_=s[14],x=s[15];if(n[0].setComponents(c-r,u-l,m-d,x-p).normalize(),n[1].setComponents(c+r,u+l,m+d,x+p).normalize(),n[2].setComponents(c+o,u+h,m+g,x+M).normalize(),n[3].setComponents(c-o,u-h,m-g,x-M).normalize(),n[4].setComponents(c-a,u-f,m-L,x-_).normalize(),e===Gn)n[5].setComponents(c+a,u+f,m+L,x+_).normalize();else if(e===ro)n[5].setComponents(a,f,L,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function au(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function od(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],L=f[d];L.start<=g.start+g.count+1?g.count=Math.max(g.count,L.start+L.count-g.start):(++u,f[u]=L)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let L=f[d];i.bufferSubData(l,L.start*h.BYTES_PER_ELEMENT,h,L.start,L.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var mo=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],L=[],m=[];for(let p=0;p<h;p++){let M=p*u-o;for(let _=0;_<l;_++){let x=_*f-r;g.push(x,-M,0),L.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let _=M+l*p,x=M+l*(p+1),I=M+1+l*(p+1),w=M+1+l*p;d.push(_,x,w),d.push(x,I,w)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(L,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cd=`#ifdef USE_ALPHAHASH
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
#endif`,ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rd=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pd=`vec3 transformedNormal = objectNormal;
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
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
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
}`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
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
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`struct PhysicalMaterial {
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
}`,op=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t3=`#ifdef USE_TRANSMISSION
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
#endif`,e3=`#ifdef USE_TRANSMISSION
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
#endif`,n3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a3=`uniform sampler2D t2D;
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
}`,c3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f3=`#include <common>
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
}`,d3=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,p3=`#define DISTANCE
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
}`,m3=`#define DISTANCE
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
}`,g3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x3=`uniform float scale;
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
}`,_3=`uniform vec3 diffuse;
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
}`,y3=`#include <common>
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
}`,v3=`uniform vec3 diffuse;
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
}`,M3=`#define LAMBERT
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
}`,S3=`#define LAMBERT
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
}`,b3=`#define MATCAP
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
}`,w3=`#define MATCAP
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
}`,T3=`#define NORMAL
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
}`,E3=`#define NORMAL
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
}`,A3=`#define PHONG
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
}`,C3=`#define PHONG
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
}`,R3=`#define STANDARD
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
}`,I3=`#define STANDARD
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
}`,P3=`#define TOON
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
}`,D3=`#define TOON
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
}`,U3=`uniform float size;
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
}`,N3=`uniform vec3 diffuse;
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
}`,F3=`#include <common>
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
}`,V3=`uniform vec3 color;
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
}`,O3=`uniform float rotation;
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
}`,B3=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:ad,alphahash_pars_fragment:cd,alphamap_fragment:ld,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:fd,aomap_fragment:dd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:Ld,beginnormal_vertex:xd,bsdfs:_d,iridescence_fragment:yd,bumpmap_pars_fragment:vd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:bd,clipping_planes_vertex:wd,color_fragment:Td,color_pars_fragment:Ed,color_pars_vertex:Ad,color_vertex:Cd,common:Rd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Pd,displacementmap_pars_vertex:Dd,displacementmap_vertex:Ud,emissivemap_fragment:Nd,emissivemap_pars_fragment:Fd,colorspace_fragment:Vd,colorspace_pars_fragment:Od,envmap_fragment:Bd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:zd,envmap_pars_vertex:kd,envmap_physical_pars_fragment:jd,envmap_vertex:Gd,fog_vertex:Qd,fog_pars_vertex:Wd,fog_fragment:Xd,fog_pars_fragment:Zd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Yd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:$d,lights_pars_begin:Kd,lights_toon_fragment:tp,lights_toon_pars_fragment:ep,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:op,lights_fragment_maps:ap,lights_fragment_end:cp,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:fp,map_fragment:dp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:xp,morphinstance_vertex:_p,morphcolor_vertex:yp,morphnormal_vertex:vp,morphtarget_pars_vertex:Mp,morphtarget_vertex:Sp,normal_fragment_begin:bp,normal_fragment_maps:wp,normal_pars_fragment:Tp,normal_pars_vertex:Ep,normal_vertex:Ap,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Rp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Pp,iridescence_pars_fragment:Dp,opaque_fragment:Up,packing:Np,premultiplied_alpha_fragment:Fp,project_vertex:Vp,dithering_fragment:Op,dithering_pars_fragment:Bp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:Gp,shadowmap_vertex:Qp,shadowmask_pars_fragment:Wp,skinbase_vertex:Xp,skinning_pars_vertex:Zp,skinning_vertex:qp,skinnormal_vertex:Yp,specularmap_fragment:Jp,specularmap_pars_fragment:$p,tonemapping_fragment:Kp,tonemapping_pars_fragment:jp,transmission_fragment:t3,transmission_pars_fragment:e3,uv_pars_fragment:n3,uv_pars_vertex:i3,uv_vertex:s3,worldpos_vertex:r3,background_vert:o3,background_frag:a3,backgroundCube_vert:c3,backgroundCube_frag:l3,cube_vert:h3,cube_frag:u3,depth_vert:f3,depth_frag:d3,distanceRGBA_vert:p3,distanceRGBA_frag:m3,equirect_vert:g3,equirect_frag:L3,linedashed_vert:x3,linedashed_frag:_3,meshbasic_vert:y3,meshbasic_frag:v3,meshlambert_vert:M3,meshlambert_frag:S3,meshmatcap_vert:b3,meshmatcap_frag:w3,meshnormal_vert:T3,meshnormal_frag:E3,meshphong_vert:A3,meshphong_frag:C3,meshphysical_vert:R3,meshphysical_frag:I3,meshtoon_vert:P3,meshtoon_frag:D3,points_vert:U3,points_frag:N3,shadow_vert:F3,shadow_frag:V3,sprite_vert:O3,sprite_frag:B3},_t={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},bn={basic:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:He([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:He([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:He([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:He([_t.points,_t.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:He([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:He([_t.common,_t.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:He([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:He([_t.sprite,_t.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:He([_t.common,_t.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:He([_t.lights,_t.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};bn.physical={uniforms:He([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Xr={r:0,b:0,g:0},wi=new An,H3=new ue;function z3(i,t,e,n,s,r,o){let a=new Gt(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function L(M){let _=!1,x=g(M);x===null?p(a,c):x&&x.isColor&&(p(x,1),_=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){let x=g(_);x&&(x.isCubeTexture||x.mapping===To)?(h===void 0&&(h=new $t(new mn(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:_s(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wi.copy(_.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(H3.makeRotationFromEuler(wi)),h.material.toneMapped=Kt.getTransfer(x.colorSpace)!==oe,(f!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new $t(new mo(2,2),new Cn({name:"BackgroundMaterial",uniforms:_s(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(x.colorSpace)!==oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(Xr,ou(i)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:L,addToRenderList:m}}function k3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,R,O,N,k){let V=!1,X=f(N,O,R);r!==X&&(r=X,l(r.object)),V=d(y,N,O,k),V&&g(y,N,O,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(y,R,O,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,R,O){let N=O.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let V=k[R.id];V===void 0&&(V={},k[R.id]=V);let X=V[N];return X===void 0&&(X=u(c()),V[N]=X),X}function u(y){let R=[],O=[],N=[];for(let k=0;k<e;k++)R[k]=0,O[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:N,object:y,attributes:{},index:null}}function d(y,R,O,N){let k=r.attributes,V=R.attributes,X=0,ot=O.getAttributes();for(let J in ot)if(ot[J].location>=0){let dt=k[J],gt=V[J];if(gt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),dt===void 0||dt.attribute!==gt||gt&&dt.data!==gt.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(y,R,O,N){let k={},V=R.attributes,X=0,ot=O.getAttributes();for(let J in ot)if(ot[J].location>=0){let dt=V[J];dt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor));let gt={};gt.attribute=dt,dt&&dt.data&&(gt.data=dt.data),k[J]=gt,X++}r.attributes=k,r.attributesNum=X,r.index=N}function L(){let y=r.newAttributes;for(let R=0,O=y.length;R<O;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){let O=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;O[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),k[y]!==R&&(i.vertexAttribDivisor(y,R),k[y]=R)}function M(){let y=r.newAttributes,R=r.enabledAttributes;for(let O=0,N=R.length;O<N;O++)R[O]!==y[O]&&(i.disableVertexAttribArray(O),R[O]=0)}function _(y,R,O,N,k,V,X){X===!0?i.vertexAttribIPointer(y,R,O,k,V):i.vertexAttribPointer(y,R,O,N,k,V)}function x(y,R,O,N){L();let k=N.attributes,V=O.getAttributes(),X=R.defaultAttributeValues;for(let ot in V){let J=V[ot];if(J.location>=0){let et=k[ot];if(et===void 0&&(ot==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),ot==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){let dt=et.normalized,gt=et.itemSize,bt=t.get(et);if(bt===void 0)continue;let Ft=bt.buffer,st=bt.type,ht=bt.bytesPerElement,yt=st===i.INT||st===i.UNSIGNED_INT||et.gpuType===Zc;if(et.isInterleavedBufferAttribute){let mt=et.data,Ct=mt.stride,It=et.offset;if(mt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<J.locationSize;Ot++)p(J.location+Ot,mt.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ot=0;Ot<J.locationSize;Ot++)m(J.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let Ot=0;Ot<J.locationSize;Ot++)_(J.location+Ot,gt/J.locationSize,st,dt,Ct*ht,(It+gt/J.locationSize*Ot)*ht,yt)}else{if(et.isInstancedBufferAttribute){for(let mt=0;mt<J.locationSize;mt++)p(J.location+mt,et.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let mt=0;mt<J.locationSize;mt++)m(J.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let mt=0;mt<J.locationSize;mt++)_(J.location+mt,gt/J.locationSize,st,dt,gt*ht,gt/J.locationSize*mt*ht,yt)}}else if(X!==void 0){let dt=X[ot];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(J.location,dt);break;case 3:i.vertexAttrib3fv(J.location,dt);break;case 4:i.vertexAttrib4fv(J.location,dt);break;default:i.vertexAttrib1fv(J.location,dt)}}}}M()}function I(){E();for(let y in n){let R=n[y];for(let O in R){let N=R[O];for(let k in N)h(N[k].object),delete N[k];delete R[O]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let O in R){let N=R[O];for(let k in N)h(N[k].object),delete N[k];delete R[O]}delete n[y.id]}function A(y){for(let R in n){let O=n[R];if(O[y.id]===void 0)continue;let N=O[y.id];for(let k in N)h(N[k].object),delete N[k];delete O[y.id]}}function E(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:v,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:L,enableAttribute:m,disableUnusedAttributes:M}}function G3(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let L=0;L<f;L++)g+=h[L]*u[L];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Q3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!E)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:L,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:I,maxSamples:w}}function W3(i){let t=this,e=null,n=0,s=!1,r=!1,o=new zn,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,L=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,_=M*4,x=p.clippingState||null;c.value=x,x=h(g,u,_,d);for(let I=0;I!==_;++I)x[I]=e[I];p.clippingState=x,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let L=f!==null?f.length:0,m=null;if(L!==0){if(m=c.value,g!==!0||m===null){let p=d+L*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==L;++_,x+=4)o.copy(f[_]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=L,t.numIntersection=0,m}}function X3(i){let t=new WeakMap;function e(o,a){return a===Ia?o.mapping=ms:a===Pa&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ia||a===Pa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new pc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var go=class extends fo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cs=4,uh=[.125,.215,.35,.446,.526,.582],Ri=20,ua=new go,fh=new Gt,fa=null,da=0,pa=0,ma=!1,Ei=(1+Math.sqrt(5))/2,as=1/Ei,dh=[new U(-Ei,as,0),new U(Ei,as,0),new U(-as,0,Ei),new U(as,0,Ei),new U(0,Ei,-as),new U(0,Ei,as),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ys=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,da,pa),this._renderer.xr.enabled=ma,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:lr,format:dn,colorSpace:Ts,depthBuffer:!1},s=ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z3(r)),this._blurMaterial=q3(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,n,s){let a=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(fh),h.toneMapping=ci,h.autoClear=!1;let d=new Ye({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new $t(new mn,d),L=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,L=!0):(d.color.copy(fh),L=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Zr(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),L&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Zr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ua)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dh[(s-r-1)%dh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new $t(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ri-1),L=r/g,m=isFinite(r)?1+Math.floor(h*L):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);let p=[],M=0;for(let A=0;A<Ri;++A){let E=A/L,v=Math.exp(-E*E/2);p.push(v),A===0?M+=v:A<m&&(M+=2*v)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;let x=this._sizeLods[s],I=3*x*(s>_-cs?s-_+cs:0),w=4*(this._cubeSize-x);Zr(e,I,w,3*x,2*x),c.setRenderTarget(e),c.render(f,ua)}};function Z3(i){let t=[],e=[],n=[],s=i,r=i-cs+1+uh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-cs?c=uh[o-i+cs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,L=3,m=2,p=1,M=new Float32Array(L*g*d),_=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,E=w>2?0:-1,v=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];M.set(v,L*g*w),_.set(u,m*g*w);let y=[w,w,w,w,w,w];x.set(y,p*g*w)}let I=new Le;I.setAttribute("position",new Fe(M,L)),I.setAttribute("uv",new Fe(_,m)),I.setAttribute("faceIndex",new Fe(x,p)),t.push(I),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ph(i,t,e){let n=new Xn(i,t,e);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function q3(i,t,e){let n=new Float32Array(Ri),s=new U(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function mh(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function gh(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function Y3(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ia||c===Pa,h=c===ms||c===gs;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ys(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ys(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function J3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ks("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $3(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let L=u.morphAttributes[g];for(let m=0,p=L.length;m<p;m++)t.remove(L[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let L=d[g];for(let m=0,p=L.length;m<p;m++)t.update(L[m],i.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,g=f.attributes.position,L=0;if(d!==null){let M=d.array;L=d.version;for(let _=0,x=M.length;_<x;_+=3){let I=M[_+0],w=M[_+1],A=M[_+2];u.push(I,w,w,A,A,I)}}else if(g!==void 0){let M=g.array;L=g.version;for(let _=0,x=M.length/3-1;_<x;_+=3){let I=_+0,w=_+1,A=_+2;u.push(I,w,w,A,A,I)}}else return;let m=new(su(u)?uo:ho)(u,1);m.version=L;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function K3(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,L){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],L[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,L,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*L[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function j3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t2(i,t,e){let n=new WeakMap,s=new ae;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let v=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,L=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),L===!0&&(_=3);let x=a.attributes.position.count*_,I=1;x>t.maxTextureSize&&(I=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*I*4*f),A=new co(w,x,I,f);A.type=kn,A.needsUpdate=!0;let E=_*4;for(let y=0;y<f;y++){let R=m[y],O=p[y],N=M[y],k=x*I*4*y;for(let V=0;V<R.count;V++){let X=V*E;d===!0&&(s.fromBufferAttribute(R,V),w[k+X+0]=s.x,w[k+X+1]=s.y,w[k+X+2]=s.z,w[k+X+3]=0),g===!0&&(s.fromBufferAttribute(O,V),w[k+X+4]=s.x,w[k+X+5]=s.y,w[k+X+6]=s.z,w[k+X+7]=0),L===!0&&(s.fromBufferAttribute(N,V),w[k+X+8]=s.x,w[k+X+9]=s.y,w[k+X+10]=s.z,w[k+X+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new Rt(x,I)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let L=0;L<l.length;L++)d+=l[L];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function e2(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Lo=class extends sn{constructor(t,e,n,s,r,o,a,c,l,h=us){if(h!==us&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=Di),n===void 0&&h===xs&&(n=Ls),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cu=new sn,Lh=new Lo(1,1),lu=new co,hu=new uc,uu=new po,xh=[],_h=[],yh=new Float32Array(16),vh=new Float32Array(9),Mh=new Float32Array(4);function Es(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ao(i,t){let e=_h[t];e===void 0&&(e=new Int32Array(t),_h[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function s2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function r2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function o2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;Mh.set(n),i.uniformMatrix2fv(this.addr,!1,Mh),Me(e,n)}}function a2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;vh.set(n),i.uniformMatrix3fv(this.addr,!1,vh),Me(e,n)}}function c2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;yh.set(n),i.uniformMatrix4fv(this.addr,!1,yh),Me(e,n)}}function l2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function u2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function f2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function d2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function m2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function g2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function L2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lh.compareFunction=iu,r=Lh):r=cu,e.setTexture2D(t||r,s)}function x2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hu,s)}function _2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||uu,s)}function y2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lu,s)}function v2(i){switch(i){case 5126:return n2;case 35664:return i2;case 35665:return s2;case 35666:return r2;case 35674:return o2;case 35675:return a2;case 35676:return c2;case 5124:case 35670:return l2;case 35667:case 35671:return h2;case 35668:case 35672:return u2;case 35669:case 35673:return f2;case 5125:return d2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return x2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return y2}}function M2(i,t){i.uniform1fv(this.addr,t)}function S2(i,t){let e=Es(t,this.size,2);i.uniform2fv(this.addr,e)}function b2(i,t){let e=Es(t,this.size,3);i.uniform3fv(this.addr,e)}function w2(i,t){let e=Es(t,this.size,4);i.uniform4fv(this.addr,e)}function T2(i,t){let e=Es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function E2(i,t){let e=Es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function A2(i,t){let e=Es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C2(i,t){i.uniform1iv(this.addr,t)}function R2(i,t){i.uniform2iv(this.addr,t)}function I2(i,t){i.uniform3iv(this.addr,t)}function P2(i,t){i.uniform4iv(this.addr,t)}function D2(i,t){i.uniform1uiv(this.addr,t)}function U2(i,t){i.uniform2uiv(this.addr,t)}function N2(i,t){i.uniform3uiv(this.addr,t)}function F2(i,t){i.uniform4uiv(this.addr,t)}function V2(i,t,e){let n=this.cache,s=t.length,r=Ao(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||cu,r[o])}function O2(i,t,e){let n=this.cache,s=t.length,r=Ao(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hu,r[o])}function B2(i,t,e){let n=this.cache,s=t.length,r=Ao(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||uu,r[o])}function H2(i,t,e){let n=this.cache,s=t.length,r=Ao(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lu,r[o])}function z2(i){switch(i){case 5126:return M2;case 35664:return S2;case 35665:return b2;case 35666:return w2;case 35674:return T2;case 35675:return E2;case 35676:return A2;case 5124:case 35670:return C2;case 35667:case 35671:return R2;case 35668:case 35672:return I2;case 35669:case 35673:return P2;case 5125:return D2;case 36294:return U2;case 36295:return N2;case 36296:return F2;case 35678:case 36198:case 36298:case 36306:case 35682:return V2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return B2;case 36289:case 36303:case 36311:case 36292:return H2}}var mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v2(e.type)}},gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z2(e.type)}},Lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ga=/(\w+)(\])?(\[|\.)?/g;function Sh(i,t){i.seq.push(t),i.map[t.id]=t}function k2(i,t,e){let n=i.name,s=n.length;for(ga.lastIndex=0;;){let r=ga.exec(n),o=ga.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sh(e,l===void 0?new mc(a,i,t):new gc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Lc(a),Sh(e,f)),e=f}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);k2(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function bh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G2=37297,Q2=0;function W2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wh=new Zt;function X2(i){Kt._getMatrix(wh,Kt.workingColorSpace,i);let t=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Th(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+W2(i.getShaderSource(t),o)}else return s}function Z2(i,t){let e=X2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function q2(i,t){let e;switch(t){case _f:e="Linear";break;case yf:e="Reinhard";break;case vf:e="Cineon";break;case Mf:e="ACESFilmic";break;case bf:e="AgX";break;case wf:e="Neutral";break;case Sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qr=new U;function Y2(){Kt.getLuminanceCoefficients(qr);let i=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function $2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function K2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function js(i){return i!==""}function Eh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ah(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j2=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(i){return i.replace(j2,e1)}var t1=new Map;function e1(i,t){let e=Yt[t];if(e===void 0){let n=t1.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xc(e)}var n1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(i){return i.replace(n1,i1)}function i1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function s1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$u?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function r1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case To:t="ENVMAP_TYPE_CUBE_UV";break}return t}function o1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function a1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qh:t="ENVMAP_BLENDING_MULTIPLY";break;case Lf:t="ENVMAP_BLENDING_MIX";break;case xf:t="ENVMAP_BLENDING_ADD";break}return t}function c1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function l1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=s1(e),l=r1(e),h=o1(e),f=a1(e),u=c1(e),d=J2(e),g=$2(r),L=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),p.length>0&&(p+=`
`)):(m=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Yt.tonemapping_pars_fragment:"",e.toneMapping!==ci?q2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Z2("linearToOutputTexel",e.outputColorSpace),Y2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=xc(o),o=Eh(o,e),o=Ah(o,e),a=xc(a),a=Eh(a,e),a=Ah(a,e),o=Ch(o),a=Ch(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+m+o,x=M+p+a,I=bh(s,s.VERTEX_SHADER,_),w=bh(s,s.FRAGMENT_SHADER,x);s.attachShader(L,I),s.attachShader(L,w),e.index0AttributeName!==void 0?s.bindAttribLocation(L,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(L,0,"position"),s.linkProgram(L);function A(R){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(L).trim(),N=s.getShaderInfoLog(I).trim(),k=s.getShaderInfoLog(w).trim(),V=!0,X=!0;if(s.getProgramParameter(L,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,L,I,w);else{let ot=Th(s,I,"vertex"),J=Th(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(L,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+ot+`
`+J)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||k==="")&&(X=!1);X&&(R.diagnostics={runnable:V,programLog:O,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(I),s.deleteShader(w),E=new ds(s,L),v=K2(s,L)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(L,G2)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(L),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q2++,this.cacheKey=t,this.usedTimes=1,this.program=L,this.vertexShader=I,this.fragmentShader=w,this}var h1=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yc(t),e.set(t,n)),n}},yc=class{constructor(t){this.id=h1++,this.code=t,this.usedTimes=0}};function u1(i,t,e,n,s,r,o){let a=new lo,c=new _c,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function L(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,y,R,O,N){let k=O.fog,V=N.geometry,X=v.isMeshStandardMaterial?O.environment:null,ot=(v.isMeshStandardMaterial?e:t).get(v.envMap||X),J=ot&&ot.mapping===To?ot.image.height:null,et=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,gt=dt!==void 0?dt.length:0,bt=0;V.morphAttributes.position!==void 0&&(bt=1),V.morphAttributes.normal!==void 0&&(bt=2),V.morphAttributes.color!==void 0&&(bt=3);let Ft,st,ht,yt;if(et){let Et=bn[et];Ft=Et.vertexShader,st=Et.fragmentShader}else Ft=v.vertexShader,st=v.fragmentShader,c.update(v),ht=c.getVertexShaderID(v),yt=c.getFragmentShaderID(v);let mt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),It=N.isInstancedMesh===!0,Ot=N.isBatchedMesh===!0,Wt=!!v.map,Nt=!!v.matcap,kt=!!ot,F=!!v.aoMap,re=!!v.lightMap,Bt=!!v.bumpMap,zt=!!v.normalMap,wt=!!v.displacementMap,Ht=!!v.emissiveMap,vt=!!v.metalnessMap,T=!!v.roughnessMap,S=v.anisotropy>0,$=v.clearcoat>0,ct=v.dispersion>0,ut=v.iridescence>0,at=v.sheen>0,At=v.transmission>0,xt=S&&!!v.anisotropyMap,W=$&&!!v.clearcoatMap,D=$&&!!v.clearcoatNormalMap,P=$&&!!v.clearcoatRoughnessMap,z=ut&&!!v.iridescenceMap,q=ut&&!!v.iridescenceThicknessMap,j=at&&!!v.sheenColorMap,K=at&&!!v.sheenRoughnessMap,Y=!!v.specularMap,tt=!!v.specularColorMap,lt=!!v.specularIntensityMap,C=At&&!!v.transmissionMap,Z=At&&!!v.thicknessMap,B=!!v.gradientMap,H=!!v.alphaMap,ft=v.alphaTest>0,rt=!!v.alphaHash,pt=!!v.extensions,Mt=ci;v.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Tt={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Ft,fragmentShader:st,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:yt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ot,batchingColor:Ot&&N._colorsTexture!==null,instancing:It,instancingColor:It&&N.instanceColor!==null,instancingMorph:It&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Ts,alphaToCoverage:!!v.alphaToCoverage,map:Wt,matcap:Nt,envMap:kt,envMapMode:kt&&ot.mapping,envMapCubeUVHeight:J,aoMap:F,lightMap:re,bumpMap:Bt,normalMap:zt,displacementMap:u&&wt,emissiveMap:Ht,normalMapObjectSpace:zt&&v.normalMapType===Cf,normalMapTangentSpace:zt&&v.normalMapType===nu,metalnessMap:vt,roughnessMap:T,anisotropy:S,anisotropyMap:xt,clearcoat:$,clearcoatMap:W,clearcoatNormalMap:D,clearcoatRoughnessMap:P,dispersion:ct,iridescence:ut,iridescenceMap:z,iridescenceThicknessMap:q,sheen:at,sheenColorMap:j,sheenRoughnessMap:K,specularMap:Y,specularColorMap:tt,specularIntensityMap:lt,transmission:At,transmissionMap:C,thicknessMap:Z,gradientMap:B,opaque:v.transparent===!1&&v.blending===hs&&v.alphaToCoverage===!1,alphaMap:H,alphaTest:ft,alphaHash:rt,combine:v.combine,mapUv:Wt&&L(v.map.channel),aoMapUv:F&&L(v.aoMap.channel),lightMapUv:re&&L(v.lightMap.channel),bumpMapUv:Bt&&L(v.bumpMap.channel),normalMapUv:zt&&L(v.normalMap.channel),displacementMapUv:wt&&L(v.displacementMap.channel),emissiveMapUv:Ht&&L(v.emissiveMap.channel),metalnessMapUv:vt&&L(v.metalnessMap.channel),roughnessMapUv:T&&L(v.roughnessMap.channel),anisotropyMapUv:xt&&L(v.anisotropyMap.channel),clearcoatMapUv:W&&L(v.clearcoatMap.channel),clearcoatNormalMapUv:D&&L(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&L(v.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&L(v.iridescenceMap.channel),iridescenceThicknessMapUv:q&&L(v.iridescenceThicknessMap.channel),sheenColorMapUv:j&&L(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&L(v.sheenRoughnessMap.channel),specularMapUv:Y&&L(v.specularMap.channel),specularColorMapUv:tt&&L(v.specularColorMap.channel),specularIntensityMapUv:lt&&L(v.specularIntensityMap.channel),transmissionMapUv:C&&L(v.transmissionMap.channel),thicknessMapUv:Z&&L(v.thicknessMap.channel),alphaMapUv:H&&L(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(zt||S),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Wt||H),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ct,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:bt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Wt&&v.map.isVideoTexture===!0&&Kt.getTransfer(v.map.colorSpace)===oe,decodeVideoTextureEmissive:Ht&&v.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(v.emissiveMap.colorSpace)===oe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ee,flipSided:v.side===Ne,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:pt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&v.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)y.push(R),y.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(M(y,v),_(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function M(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function _(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){let y=g[v.type],R;if(y){let O=bn[y];R=ed.clone(O.uniforms)}else R=v.uniforms;return R}function I(v,y){let R;for(let O=0,N=h.length;O<N;O++){let k=h[O];if(k.cacheKey===y){R=k,++R.usedTimes;break}}return R===void 0&&(R=new l1(i,y,v,r),h.push(R)),R}function w(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function A(v){c.remove(v)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:I,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:E}}function f1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function d1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ph(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,L,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:L,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=L,p.group=m),t++,p}function a(f,u,d,g,L,m){let p=o(f,u,d,g,L,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,u,d,g,L,m){let p=o(f,u,d,g,L,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||d1),n.length>1&&n.sort(u||Ih),s.length>1&&s.sort(u||Ih)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function p1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ph,i.set(n,[o])):s>=r.length?(o=new Ph,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function m1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Gt};break;case"SpotLight":e={position:new U,direction:new U,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function g1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var L1=0;function x1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _1(i){let t=new m1,e=g1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new ue,o=new ue;function a(l){let h=0,f=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,L=0,m=0,p=0,M=0,_=0,x=0,I=0,w=0,A=0;l.sort(x1);for(let v=0,y=l.length;v<y;v++){let R=l[v],O=R.color,N=R.intensity,k=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*N,f+=O.g*N,u+=O.b*N;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],N);A++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ot=R.shadow,J=e.get(R);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=X,d++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(O).multiplyScalar(N),X.distance=k,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[L]=X;let ot=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,ot.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[L]=ot.matrix,R.castShadow){let J=e.get(R);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,n.spotShadow[L]=J,n.spotShadowMap[L]=V,x++}L++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(O).multiplyScalar(N),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=X,m++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let ot=R.shadow,J=e.get(R);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,J.shadowCameraNear=ot.camera.near,J.shadowCameraFar=ot.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=X,g++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(N),X.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==L||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==M||E.numPointShadows!==_||E.numSpotShadows!==x||E.numSpotMaps!==I||E.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=L,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+I-w,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,E.directionalLength=d,E.pointLength=g,E.spotLength=L,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=M,E.numPointShadows=_,E.numSpotShadows=x,E.numSpotMaps=I,E.numLightProbes=A,n.version=L1++)}function c(l,h){let f=0,u=0,d=0,g=0,L=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let _=l[p];if(_.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(_.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let x=n.hemi[L];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),L++}}}return{setup:a,setupView:c,state:n}}function Dh(i){let t=new _1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function y1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dh(i),t.set(s,[a])):r>=o.length?(a=new Dh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var vc=class extends Ni{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mc=class extends Ni{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`;function S1(i,t,e){let n=new sr,s=new Rt,r=new Rt,o=new ae,a=new vc({depthPacking:Af}),c=new Mc,l={},h=e.maxTextureSize,f={[Tn]:Ne,[Ne]:Tn,[Ee]:Ee},u=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:v1,fragmentShader:M1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Le;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let L=new $t(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let p=this.type;this.render=function(w,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ai),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=p!==Hn&&this.type===Hn,k=p===Hn&&this.type!==Hn;for(let V=0,X=w.length;V<X;V++){let ot=w[V],J=ot.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let et=J.getFrameExtents();if(s.multiply(et),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,J.mapSize.y=r.y)),J.map===null||N===!0||k===!0){let gt=this.type!==Hn?{minFilter:pn,magFilter:pn}:{};J.map!==null&&J.map.dispose(),J.map=new Xn(s.x,s.y,gt),J.map.texture.name=ot.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let dt=J.getViewportCount();for(let gt=0;gt<dt;gt++){let bt=J.getViewport(gt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),O.viewport(o),J.updateMatrices(ot,gt),n=J.getFrustum(),x(A,E,J.camera,ot,this.type)}J.isPointLightShadow!==!0&&this.type===Hn&&M(J,E),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,y,R)};function M(w,A){let E=t.update(L);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Xn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,E,u,L,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,E,d,L,null)}function _(w,A,E,v){let y=null,R=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)y=R;else if(y=E.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=y.uuid,N=A.uuid,k=l[O];k===void 0&&(k={},l[O]=k);let V=k[N];V===void 0&&(V=y.clone(),k[N]=V,A.addEventListener("dispose",I)),y=V}if(y.visible=A.visible,y.wireframe=A.wireframe,v===Hn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:f[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=i.properties.get(y);O.light=E}return y}function x(w,A,E,v,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Hn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let N=t.update(w),k=w.material;if(Array.isArray(k)){let V=N.groups;for(let X=0,ot=V.length;X<ot;X++){let J=V[X],et=k[J.materialIndex];if(et&&et.visible){let dt=_(w,et,v,y);w.onBeforeShadow(i,w,A,E,N,dt,J),i.renderBufferDirect(E,null,N,dt,w,J),w.onAfterShadow(i,w,A,E,N,dt,J)}}}else if(k.visible){let V=_(w,k,v,y);w.onBeforeShadow(i,w,A,E,N,V,null),i.renderBufferDirect(E,null,N,V,w,null),w.onAfterShadow(i,w,A,E,N,V,null)}}let O=w.children;for(let N=0,k=O.length;N<k;N++)x(O[N],A,E,v,y)}function I(w){w.target.removeEventListener("dispose",I);for(let E in l){let v=l[E],y=w.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var b1={[ba]:wa,[Ta]:Ca,[Ea]:Ra,[ps]:Aa,[wa]:ba,[Ca]:Ta,[Ra]:Ea,[Aa]:ps};function w1(i,t){function e(){let C=!1,Z=new ae,B=null,H=new ae(0,0,0,0);return{setMask:function(ft){B!==ft&&!C&&(i.colorMask(ft,ft,ft,ft),B=ft)},setLocked:function(ft){C=ft},setClear:function(ft,rt,pt,Mt,Tt){Tt===!0&&(ft*=Mt,rt*=Mt,pt*=Mt),Z.set(ft,rt,pt,Mt),H.equals(Z)===!1&&(i.clearColor(ft,rt,pt,Mt),H.copy(Z))},reset:function(){C=!1,B=null,H.set(-1,0,0,0)}}}function n(){let C=!1,Z=!1,B=null,H=null,ft=null;return{setReversed:function(rt){if(Z!==rt){let pt=t.get("EXT_clip_control");Z?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT);let Mt=ft;ft=null,this.setClear(Mt)}Z=rt},getReversed:function(){return Z},setTest:function(rt){rt?mt(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(rt){B!==rt&&!C&&(i.depthMask(rt),B=rt)},setFunc:function(rt){if(Z&&(rt=b1[rt]),H!==rt){switch(rt){case ba:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}H=rt}},setLocked:function(rt){C=rt},setClear:function(rt){ft!==rt&&(Z&&(rt=1-rt),i.clearDepth(rt),ft=rt)},reset:function(){C=!1,B=null,H=null,ft=null,Z=!1}}}function s(){let C=!1,Z=null,B=null,H=null,ft=null,rt=null,pt=null,Mt=null,Tt=null;return{setTest:function(Et){C||(Et?mt(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(Et){Z!==Et&&!C&&(i.stencilMask(Et),Z=Et)},setFunc:function(Et,Qt,ee){(B!==Et||H!==Qt||ft!==ee)&&(i.stencilFunc(Et,Qt,ee),B=Et,H=Qt,ft=ee)},setOp:function(Et,Qt,ee){(rt!==Et||pt!==Qt||Mt!==ee)&&(i.stencilOp(Et,Qt,ee),rt=Et,pt=Qt,Mt=ee)},setLocked:function(Et){C=Et},setClear:function(Et){Tt!==Et&&(i.clearStencil(Et),Tt=Et)},reset:function(){C=!1,Z=null,B=null,H=null,ft=null,rt=null,pt=null,Mt=null,Tt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,L=!1,m=null,p=null,M=null,_=null,x=null,I=null,w=null,A=new Gt(0,0,0),E=0,v=!1,y=null,R=null,O=null,N=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ot=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=ot>=2);let et=null,dt={},gt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Ft=new ae().fromArray(gt),st=new ae().fromArray(bt);function ht(C,Z,B,H){let ft=new Uint8Array(4),rt=i.createTexture();i.bindTexture(C,rt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<B;pt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,H,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(Z+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return rt}let yt={};yt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(ps),Bt(!1),zt(Nl),mt(i.CULL_FACE),F(ai);function mt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Ct(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function It(C,Z){return f[C]!==Z?(i.bindFramebuffer(C,Z),f[C]=Z,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Z),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ot(C,Z){let B=d,H=!1;if(C){B=u.get(Z),B===void 0&&(B=[],u.set(Z,B));let ft=C.textures;if(B.length!==ft.length||B[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,pt=ft.length;rt<pt;rt++)B[rt]=i.COLOR_ATTACHMENT0+rt;B.length=ft.length,H=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,H=!0);H&&i.drawBuffers(B)}function Wt(C){return g!==C?(i.useProgram(C),g=C,!0):!1}let Nt={[Ai]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};Nt[ef]=i.MIN,Nt[nf]=i.MAX;let kt={[sf]:i.ZERO,[rf]:i.ONE,[of]:i.SRC_COLOR,[Ma]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[Sa]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[df]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function F(C,Z,B,H,ft,rt,pt,Mt,Tt,Et){if(C===ai){L===!0&&(Ct(i.BLEND),L=!1);return}if(L===!1&&(mt(i.BLEND),L=!0),C!==Ku){if(C!==m||Et!==v){if((p!==Ai||x!==Ai)&&(i.blendEquation(i.FUNC_ADD),p=Ai,x=Ai),Et)switch(C){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}M=null,_=null,I=null,w=null,A.set(0,0,0),E=0,m=C,v=Et}return}ft=ft||Z,rt=rt||B,pt=pt||H,(Z!==p||ft!==x)&&(i.blendEquationSeparate(Nt[Z],Nt[ft]),p=Z,x=ft),(B!==M||H!==_||rt!==I||pt!==w)&&(i.blendFuncSeparate(kt[B],kt[H],kt[rt],kt[pt]),M=B,_=H,I=rt,w=pt),(Mt.equals(A)===!1||Tt!==E)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Tt),A.copy(Mt),E=Tt),m=C,v=!1}function re(C,Z){C.side===Ee?Ct(i.CULL_FACE):mt(i.CULL_FACE);let B=C.side===Ne;Z&&(B=!B),Bt(B),C.blending===hs&&C.transparent===!1?F(ai):F(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let H=C.stencilWrite;a.setTest(H),H&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ht(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(C){y!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),y=C)}function zt(C){C!==Yu?(mt(i.CULL_FACE),C!==R&&(C===Nl?i.cullFace(i.BACK):C===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),R=C}function wt(C){C!==O&&(X&&i.lineWidth(C),O=C)}function Ht(C,Z,B){C?(mt(i.POLYGON_OFFSET_FILL),(N!==Z||k!==B)&&(i.polygonOffset(Z,B),N=Z,k=B)):Ct(i.POLYGON_OFFSET_FILL)}function vt(C){C?mt(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function T(C){C===void 0&&(C=i.TEXTURE0+V-1),et!==C&&(i.activeTexture(C),et=C)}function S(C,Z,B){B===void 0&&(et===null?B=i.TEXTURE0+V-1:B=et);let H=dt[B];H===void 0&&(H={type:void 0,texture:void 0},dt[B]=H),(H.type!==C||H.texture!==Z)&&(et!==B&&(i.activeTexture(B),et=B),i.bindTexture(C,Z||yt[C]),H.type=C,H.texture=Z)}function $(){let C=dt[et];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function W(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function D(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function P(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function z(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function q(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function j(C){Ft.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Ft.copy(C))}function K(C){st.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),st.copy(C))}function Y(C,Z){let B=l.get(Z);B===void 0&&(B=new WeakMap,l.set(Z,B));let H=B.get(C);H===void 0&&(H=i.getUniformBlockIndex(Z,C.name),B.set(C,H))}function tt(C,Z){let H=l.get(Z).get(C);c.get(Z)!==H&&(i.uniformBlockBinding(Z,H,C.__bindingPointIndex),c.set(Z,H))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,dt={},f={},u=new WeakMap,d=[],g=null,L=!1,m=null,p=null,M=null,_=null,x=null,I=null,w=null,A=new Gt(0,0,0),E=0,v=!1,y=null,R=null,O=null,N=null,k=null,Ft.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ct,bindFramebuffer:It,drawBuffers:Ot,useProgram:Wt,setBlending:F,setMaterial:re,setFlipSided:Bt,setCullFace:zt,setLineWidth:wt,setPolygonOffset:Ht,setScissorTest:vt,activeTexture:T,bindTexture:S,unbindTexture:$,compressedTexImage2D:ct,compressedTexImage3D:ut,texImage2D:z,texImage3D:q,updateUBOMapping:Y,uniformBlockBinding:tt,texStorage2D:D,texStorage3D:P,texSubImage2D:at,texSubImage3D:At,compressedTexSubImage2D:xt,compressedTexSubImage3D:W,scissor:j,viewport:K,reset:lt}}function Uh(i,t,e,n){let s=T1(n);switch(e){case Yh:return i*t;case $h:return i*t;case Kh:return i*t*2;case jh:return i*t/s.components*s.byteLength;case Jc:return i*t/s.components*s.byteLength;case tu:return i*t*2/s.components*s.byteLength;case $c:return i*t*2/s.components*s.byteLength;case Jh:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case Kc:return i*t*4/s.components*s.byteLength;case jr:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:case Oa:return Math.max(i,16)*Math.max(t,8)/4;case Na:case Va:return Math.max(i,8)*Math.max(t,8)/2;case Ba:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case io:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case eu:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rc:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T1(i){switch(i){case Wn:case Xh:return{byteLength:1,components:1};case ir:case Zh:case lr:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Di:case Zc:case kn:return{byteLength:4,components:1};case qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function E1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return d?new OffscreenCanvas(T,S):oo("canvas")}function L(T,S,$){let ct=1,ut=vt(T);if((ut.width>$||ut.height>$)&&(ct=$/Math.max(ut.width,ut.height)),ct<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let at=Math.floor(ct*ut.width),At=Math.floor(ct*ut.height);f===void 0&&(f=g(at,At));let xt=S?g(at,At):f;return xt.width=at,xt.height=At,xt.getContext("2d").drawImage(T,0,0,at,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+at+"x"+At+")."),xt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(T,S,$,ct,ut=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let at=S;if(S===i.RED&&($===i.FLOAT&&(at=i.R32F),$===i.HALF_FLOAT&&(at=i.R16F),$===i.UNSIGNED_BYTE&&(at=i.R8)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.R8UI),$===i.UNSIGNED_SHORT&&(at=i.R16UI),$===i.UNSIGNED_INT&&(at=i.R32UI),$===i.BYTE&&(at=i.R8I),$===i.SHORT&&(at=i.R16I),$===i.INT&&(at=i.R32I)),S===i.RG&&($===i.FLOAT&&(at=i.RG32F),$===i.HALF_FLOAT&&(at=i.RG16F),$===i.UNSIGNED_BYTE&&(at=i.RG8)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RG8UI),$===i.UNSIGNED_SHORT&&(at=i.RG16UI),$===i.UNSIGNED_INT&&(at=i.RG32UI),$===i.BYTE&&(at=i.RG8I),$===i.SHORT&&(at=i.RG16I),$===i.INT&&(at=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RGB8UI),$===i.UNSIGNED_SHORT&&(at=i.RGB16UI),$===i.UNSIGNED_INT&&(at=i.RGB32UI),$===i.BYTE&&(at=i.RGB8I),$===i.SHORT&&(at=i.RGB16I),$===i.INT&&(at=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),$===i.UNSIGNED_INT&&(at=i.RGBA32UI),$===i.BYTE&&(at=i.RGBA8I),$===i.SHORT&&(at=i.RGBA16I),$===i.INT&&(at=i.RGBA32I)),S===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),S===i.RGBA){let At=ut?Eo:Kt.getTransfer(ct);$===i.FLOAT&&(at=i.RGBA32F),$===i.HALF_FLOAT&&(at=i.RGBA16F),$===i.UNSIGNED_BYTE&&(at=At===oe?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(T,S){let $;return T?S===null||S===Di||S===Ls?$=i.DEPTH24_STENCIL8:S===kn?$=i.DEPTH32F_STENCIL8:S===ir&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Di||S===Ls?$=i.DEPTH_COMPONENT24:S===kn?$=i.DEPTH_COMPONENT32F:S===ir&&($=i.DEPTH_COMPONENT16),$}function I(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==pn&&T.minFilter!==wn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function w(T){let S=T.target;S.removeEventListener("dispose",w),E(S),S.isVideoTexture&&h.delete(S)}function A(T){let S=T.target;S.removeEventListener("dispose",A),y(S)}function E(T){let S=n.get(T);if(S.__webglInit===void 0)return;let $=T.source,ct=u.get($);if(ct){let ut=ct[S.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&v(T),Object.keys(ct).length===0&&u.delete($)}n.remove(T)}function v(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let $=T.source,ct=u.get($);delete ct[S.__cacheKey],o.memory.textures--}function y(T){let S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(S.__webglFramebuffer[ct]))for(let ut=0;ut<S.__webglFramebuffer[ct].length;ut++)i.deleteFramebuffer(S.__webglFramebuffer[ct][ut]);else i.deleteFramebuffer(S.__webglFramebuffer[ct]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ct])}else{if(Array.isArray(S.__webglFramebuffer))for(let ct=0;ct<S.__webglFramebuffer.length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[ct]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ct=0;ct<S.__webglColorRenderbuffer.length;ct++)S.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ct]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let $=T.textures;for(let ct=0,ut=$.length;ct<ut;ct++){let at=n.get($[ct]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove($[ct])}n.remove(T)}let R=0;function O(){R=0}function N(){let T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function k(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function V(T,S){let $=n.get(T);if(T.isVideoTexture&&wt(T),T.isRenderTargetTexture===!1&&T.version>0&&$.__version!==T.version){let ct=T.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st($,T,S);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function X(T,S){let $=n.get(T);if(T.version>0&&$.__version!==T.version){st($,T,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function ot(T,S){let $=n.get(T);if(T.version>0&&$.__version!==T.version){st($,T,S);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function J(T,S){let $=n.get(T);if(T.version>0&&$.__version!==T.version){ht($,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}let et={[Da]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},dt={[pn]:i.NEAREST,[Tf]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},gt={[Rf]:i.NEVER,[Ff]:i.ALWAYS,[If]:i.LESS,[iu]:i.LEQUAL,[Pf]:i.EQUAL,[Nf]:i.GEQUAL,[Df]:i.GREATER,[Uf]:i.NOTEQUAL};function bt(T,S){if(S.type===kn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===wn||S.magFilter===zo||S.magFilter===Ar||S.magFilter===Pi||S.minFilter===wn||S.minFilter===zo||S.minFilter===Ar||S.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,et[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,et[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,et[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,dt[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,dt[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,gt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==Ar&&S.minFilter!==Pi||S.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ft(T,S){let $=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",w));let ct=S.source,ut=u.get(ct);ut===void 0&&(ut={},u.set(ct,ut));let at=k(S);if(at!==T.__cacheKey){ut[at]===void 0&&(ut[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ut[at].usedTimes++;let At=ut[T.__cacheKey];At!==void 0&&(ut[T.__cacheKey].usedTimes--,At.usedTimes===0&&v(S)),T.__cacheKey=at,T.__webglTexture=ut[at].texture}return $}function st(T,S,$){let ct=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ct=i.TEXTURE_3D);let ut=Ft(T,S),at=S.source;e.bindTexture(ct,T.__webglTexture,i.TEXTURE0+$);let At=n.get(at);if(at.version!==At.__version||ut===!0){e.activeTexture(i.TEXTURE0+$);let xt=Kt.getPrimaries(Kt.workingColorSpace),W=S.colorSpace===oi?null:Kt.getPrimaries(S.colorSpace),D=S.colorSpace===oi||xt===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let P=L(S.image,!1,s.maxTextureSize);P=Ht(S,P);let z=r.convert(S.format,S.colorSpace),q=r.convert(S.type),j=_(S.internalFormat,z,q,S.colorSpace,S.isVideoTexture);bt(ct,S);let K,Y=S.mipmaps,tt=S.isVideoTexture!==!0,lt=At.__version===void 0||ut===!0,C=at.dataReady,Z=I(S,P);if(S.isDepthTexture)j=x(S.format===xs,S.type),lt&&(tt?e.texStorage2D(i.TEXTURE_2D,1,j,P.width,P.height):e.texImage2D(i.TEXTURE_2D,0,j,P.width,P.height,0,z,q,null));else if(S.isDataTexture)if(Y.length>0){tt&&lt&&e.texStorage2D(i.TEXTURE_2D,Z,j,Y[0].width,Y[0].height);for(let B=0,H=Y.length;B<H;B++)K=Y[B],tt?C&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,K.width,K.height,z,q,K.data):e.texImage2D(i.TEXTURE_2D,B,j,K.width,K.height,0,z,q,K.data);S.generateMipmaps=!1}else tt?(lt&&e.texStorage2D(i.TEXTURE_2D,Z,j,P.width,P.height),C&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,z,q,P.data)):e.texImage2D(i.TEXTURE_2D,0,j,P.width,P.height,0,z,q,P.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){tt&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,j,Y[0].width,Y[0].height,P.depth);for(let B=0,H=Y.length;B<H;B++)if(K=Y[B],S.format!==dn)if(z!==null)if(tt){if(C)if(S.layerUpdates.size>0){let ft=Uh(K.width,K.height,S.format,S.type);for(let rt of S.layerUpdates){let pt=K.data.subarray(rt*ft/K.data.BYTES_PER_ELEMENT,(rt+1)*ft/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,rt,K.width,K.height,1,z,pt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,K.width,K.height,P.depth,z,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,B,j,K.width,K.height,P.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?C&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,K.width,K.height,P.depth,z,q,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,B,j,K.width,K.height,P.depth,0,z,q,K.data)}else{tt&&lt&&e.texStorage2D(i.TEXTURE_2D,Z,j,Y[0].width,Y[0].height);for(let B=0,H=Y.length;B<H;B++)K=Y[B],S.format!==dn?z!==null?tt?C&&e.compressedTexSubImage2D(i.TEXTURE_2D,B,0,0,K.width,K.height,z,K.data):e.compressedTexImage2D(i.TEXTURE_2D,B,j,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?C&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,K.width,K.height,z,q,K.data):e.texImage2D(i.TEXTURE_2D,B,j,K.width,K.height,0,z,q,K.data)}else if(S.isDataArrayTexture)if(tt){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,j,P.width,P.height,P.depth),C)if(S.layerUpdates.size>0){let B=Uh(P.width,P.height,S.format,S.type);for(let H of S.layerUpdates){let ft=P.data.subarray(H*B/P.data.BYTES_PER_ELEMENT,(H+1)*B/P.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,H,P.width,P.height,1,z,q,ft)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,z,q,P.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,P.width,P.height,P.depth,0,z,q,P.data);else if(S.isData3DTexture)tt?(lt&&e.texStorage3D(i.TEXTURE_3D,Z,j,P.width,P.height,P.depth),C&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,z,q,P.data)):e.texImage3D(i.TEXTURE_3D,0,j,P.width,P.height,P.depth,0,z,q,P.data);else if(S.isFramebufferTexture){if(lt)if(tt)e.texStorage2D(i.TEXTURE_2D,Z,j,P.width,P.height);else{let B=P.width,H=P.height;for(let ft=0;ft<Z;ft++)e.texImage2D(i.TEXTURE_2D,ft,j,B,H,0,z,q,null),B>>=1,H>>=1}}else if(Y.length>0){if(tt&&lt){let B=vt(Y[0]);e.texStorage2D(i.TEXTURE_2D,Z,j,B.width,B.height)}for(let B=0,H=Y.length;B<H;B++)K=Y[B],tt?C&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,z,q,K):e.texImage2D(i.TEXTURE_2D,B,j,z,q,K);S.generateMipmaps=!1}else if(tt){if(lt){let B=vt(P);e.texStorage2D(i.TEXTURE_2D,Z,j,B.width,B.height)}C&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z,q,P)}else e.texImage2D(i.TEXTURE_2D,0,j,z,q,P);m(S)&&p(ct),At.__version=at.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ht(T,S,$){if(S.image.length!==6)return;let ct=Ft(T,S),ut=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+$);let at=n.get(ut);if(ut.version!==at.__version||ct===!0){e.activeTexture(i.TEXTURE0+$);let At=Kt.getPrimaries(Kt.workingColorSpace),xt=S.colorSpace===oi?null:Kt.getPrimaries(S.colorSpace),W=S.colorSpace===oi||At===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let D=S.isCompressedTexture||S.image[0].isCompressedTexture,P=S.image[0]&&S.image[0].isDataTexture,z=[];for(let H=0;H<6;H++)!D&&!P?z[H]=L(S.image[H],!0,s.maxCubemapSize):z[H]=P?S.image[H].image:S.image[H],z[H]=Ht(S,z[H]);let q=z[0],j=r.convert(S.format,S.colorSpace),K=r.convert(S.type),Y=_(S.internalFormat,j,K,S.colorSpace),tt=S.isVideoTexture!==!0,lt=at.__version===void 0||ct===!0,C=ut.dataReady,Z=I(S,q);bt(i.TEXTURE_CUBE_MAP,S);let B;if(D){tt&&lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Z,Y,q.width,q.height);for(let H=0;H<6;H++){B=z[H].mipmaps;for(let ft=0;ft<B.length;ft++){let rt=B[ft];S.format!==dn?j!==null?tt?C&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ft,0,0,rt.width,rt.height,j,rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ft,Y,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ft,0,0,rt.width,rt.height,j,K,rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ft,Y,rt.width,rt.height,0,j,K,rt.data)}}}else{if(B=S.mipmaps,tt&&lt){B.length>0&&Z++;let H=vt(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Z,Y,H.width,H.height)}for(let H=0;H<6;H++)if(P){tt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,z[H].width,z[H].height,j,K,z[H].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Y,z[H].width,z[H].height,0,j,K,z[H].data);for(let ft=0;ft<B.length;ft++){let pt=B[ft].image[H].image;tt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ft+1,0,0,pt.width,pt.height,j,K,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ft+1,Y,pt.width,pt.height,0,j,K,pt.data)}}else{tt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,j,K,z[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Y,j,K,z[H]);for(let ft=0;ft<B.length;ft++){let rt=B[ft];tt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ft+1,0,0,j,K,rt.image[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ft+1,Y,j,K,rt.image[H])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),at.__version=ut.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function yt(T,S,$,ct,ut,at){let At=r.convert($.format,$.colorSpace),xt=r.convert($.type),W=_($.internalFormat,At,xt,$.colorSpace),D=n.get(S),P=n.get($);if(P.__renderTarget=S,!D.__hasExternalTextures){let z=Math.max(1,S.width>>at),q=Math.max(1,S.height>>at);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,at,W,z,q,S.depth,0,At,xt,null):e.texImage2D(ut,at,W,z,q,0,At,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),zt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ut,P.__webglTexture,0,Bt(S)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ut,P.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(T,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){let ct=S.depthTexture,ut=ct&&ct.isDepthTexture?ct.type:null,at=x(S.stencilBuffer,ut),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=Bt(S);zt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,at,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,at,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,at,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,T)}else{let ct=S.textures;for(let ut=0;ut<ct.length;ut++){let at=ct[ut],At=r.convert(at.format,at.colorSpace),xt=r.convert(at.type),W=_(at.internalFormat,At,xt,at.colorSpace),D=Bt(S);$&&zt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,D,W,S.width,S.height):zt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D,W,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,W,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(S.depthTexture);ct.__renderTarget=S,(!ct.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let ut=ct.__webglTexture,at=Bt(S);if(S.depthTexture.format===us)zt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(S.depthTexture.format===xs)zt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function It(T){let S=n.get(T),$=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let ct=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ct){let ut=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ct.removeEventListener("dispose",ut)};ct.addEventListener("dispose",ut),S.__depthDisposeCallback=ut}S.__boundDepthTexture=ct}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Ct(S.__webglFramebuffer,T)}else if($){S.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ct]),S.__webglDepthbuffer[ct]===void 0)S.__webglDepthbuffer[ct]=i.createRenderbuffer(),mt(S.__webglDepthbuffer[ct],T,!1);else{let ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),mt(S.__webglDepthbuffer,T,!1);else{let ct=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(T,S,$){let ct=n.get(T);S!==void 0&&yt(ct.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&It(T)}function Wt(T){let S=T.texture,$=n.get(T),ct=n.get(S);T.addEventListener("dispose",A);let ut=T.textures,at=T.isWebGLCubeRenderTarget===!0,At=ut.length>1;if(At||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=S.version,o.memory.textures++),at){$.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[xt]=[];for(let W=0;W<S.mipmaps.length;W++)$.__webglFramebuffer[xt][W]=i.createFramebuffer()}else $.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let xt=0;xt<S.mipmaps.length;xt++)$.__webglFramebuffer[xt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(At)for(let xt=0,W=ut.length;xt<W;xt++){let D=n.get(ut[xt]);D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&zt(T)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let xt=0;xt<ut.length;xt++){let W=ut[xt];$.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[xt]);let D=r.convert(W.format,W.colorSpace),P=r.convert(W.type),z=_(W.internalFormat,D,P,W.colorSpace,T.isXRRenderTarget===!0),q=Bt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,z,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,$.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),mt($.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),bt(i.TEXTURE_CUBE_MAP,S);for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0)for(let W=0;W<S.mipmaps.length;W++)yt($.__webglFramebuffer[xt][W],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,W);else yt($.__webglFramebuffer[xt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let xt=0,W=ut.length;xt<W;xt++){let D=ut[xt],P=n.get(D);e.bindTexture(i.TEXTURE_2D,P.__webglTexture),bt(i.TEXTURE_2D,D),yt($.__webglFramebuffer,T,D,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(D)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,ct.__webglTexture),bt(xt,S),S.mipmaps&&S.mipmaps.length>0)for(let W=0;W<S.mipmaps.length;W++)yt($.__webglFramebuffer[W],T,S,i.COLOR_ATTACHMENT0,xt,W);else yt($.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,xt,0);m(S)&&p(xt),e.unbindTexture()}T.depthBuffer&&It(T)}function Nt(T){let S=T.textures;for(let $=0,ct=S.length;$<ct;$++){let ut=S[$];if(m(ut)){let at=M(T),At=n.get(ut).__webglTexture;e.bindTexture(at,At),p(at),e.unbindTexture()}}}let kt=[],F=[];function re(T){if(T.samples>0){if(zt(T)===!1){let S=T.textures,$=T.width,ct=T.height,ut=i.COLOR_BUFFER_BIT,at=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(T),xt=S.length>1;if(xt)for(let W=0;W<S.length;W++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let W=0;W<S.length;W++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[W]);let D=n.get(S[W]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,$,ct,0,0,$,ct,ut,i.NEAREST),c===!0&&(kt.length=0,F.length=0,kt.push(i.COLOR_ATTACHMENT0+W),T.depthBuffer&&T.resolveDepthBuffer===!1&&(kt.push(at),F.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let W=0;W<S.length;W++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,At.__webglColorRenderbuffer[W]);let D=n.get(S[W]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Bt(T){return Math.min(s.maxSamples,T.samples)}function zt(T){let S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function wt(T){let S=o.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function Ht(T,S){let $=T.colorSpace,ct=T.format,ut=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||$!==Ts&&$!==oi&&(Kt.getTransfer($)===oe?(ct!==dn||ut!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),S}function vt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=X,this.setTexture3D=ot,this.setTextureCube=J,this.rebindTextures=Ot,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=zt}function A1(i,t){function e(n,s=oi){let r,o=Kt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return i.BYTE;if(n===Zh)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===dn)return i.RGBA;if(n===$h)return i.LUMINANCE;if(n===Kh)return i.LUMINANCE_ALPHA;if(n===us)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===jh)return i.RED;if(n===Jc)return i.RED_INTEGER;if(n===tu)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===Kc)return i.RGBA_INTEGER;if(n===jr||n===to||n===eo||n===no)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Fa||n===Va||n===Oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===Ha||n===za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ba||n===Ha)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===Ga||n===Qa||n===Wa||n===Xa||n===Za||n===qa||n===Ya||n===Ja||n===$a||n===Ka||n===ja||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===io||n===nc||n===ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===io)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eu||n===sc||n===rc||n===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sc=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},C1={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let L of t.hand.values()){let m=e.getJointPose(L,n),p=this._getHandJoint(l,L);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I1=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cn({vertexShader:R1,fragmentShader:I1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new mo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,L=new bc,m=e.getContextAttributes(),p=null,M=null,_=[],x=[],I=new Rt,w=null,A=new Ue;A.viewport=new ae;let E=new Ue;E.viewport=new ae;let v=[A,E],y=new Sc,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let ht=_[st];return ht===void 0&&(ht=new tr,_[st]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(st){let ht=_[st];return ht===void 0&&(ht=new tr,_[st]=ht),ht.getGripSpace()},this.getHand=function(st){let ht=_[st];return ht===void 0&&(ht=new tr,_[st]=ht),ht.getHandSpace()};function N(st){let ht=x.indexOf(st.inputSource);if(ht===-1)return;let yt=_[ht];yt!==void 0&&(yt.update(st.inputSource,st.frame,l||o),yt.dispatchEvent({type:st.type,data:st.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let st=0;st<_.length;st++){let ht=x[st];ht!==null&&(x[st]=null,_[st].disconnect(ht))}R=null,O=null,L.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,M=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Xn(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,yt=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?xs:us,yt=m.stencil?Ls:Di);let Ct={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Xn(u.textureWidth,u.textureHeight,{format:dn,type:Wn,depthTexture:new Lo(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function V(st){for(let ht=0;ht<st.removed.length;ht++){let yt=st.removed[ht],mt=x.indexOf(yt);mt>=0&&(x[mt]=null,_[mt].disconnect(yt))}for(let ht=0;ht<st.added.length;ht++){let yt=st.added[ht],mt=x.indexOf(yt);if(mt===-1){for(let It=0;It<_.length;It++)if(It>=x.length){x.push(yt),mt=It;break}else if(x[It]===null){x[It]=yt,mt=It;break}if(mt===-1)break}let Ct=_[mt];Ct&&Ct.connect(yt)}}let X=new U,ot=new U;function J(st,ht,yt){X.setFromMatrixPosition(ht.matrixWorld),ot.setFromMatrixPosition(yt.matrixWorld);let mt=X.distanceTo(ot),Ct=ht.projectionMatrix.elements,It=yt.projectionMatrix.elements,Ot=Ct[14]/(Ct[10]-1),Wt=Ct[14]/(Ct[10]+1),Nt=(Ct[9]+1)/Ct[5],kt=(Ct[9]-1)/Ct[5],F=(Ct[8]-1)/Ct[0],re=(It[8]+1)/It[0],Bt=Ot*F,zt=Ot*re,wt=mt/(-F+re),Ht=wt*-F;if(ht.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Ht),st.translateZ(wt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Ct[10]===-1)st.projectionMatrix.copy(ht.projectionMatrix),st.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let vt=Ot+wt,T=Wt+wt,S=Bt-Ht,$=zt+(mt-Ht),ct=Nt*Wt/T*vt,ut=kt*Wt/T*vt;st.projectionMatrix.makePerspective(S,$,ct,ut,vt,T),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function et(st,ht){ht===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(ht.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let ht=st.near,yt=st.far;L.texture!==null&&(L.depthNear>0&&(ht=L.depthNear),L.depthFar>0&&(yt=L.depthFar)),y.near=E.near=A.near=ht,y.far=E.far=A.far=yt,(R!==y.near||O!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,O=y.far),A.layers.mask=st.layers.mask|2,E.layers.mask=st.layers.mask|4,y.layers.mask=A.layers.mask|E.layers.mask;let mt=st.parent,Ct=y.cameras;et(y,mt);for(let It=0;It<Ct.length;It++)et(Ct[It],mt);Ct.length===2?J(y,A,E):y.projectionMatrix.copy(A.projectionMatrix),dt(st,y,mt)};function dt(st,ht,yt){yt===null?st.matrix.copy(ht.matrixWorld):(st.matrix.copy(yt.matrixWorld),st.matrix.invert(),st.matrix.multiply(ht.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(ht.projectionMatrix),st.projectionMatrixInverse.copy(ht.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=cc*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(st){c=st,u!==null&&(u.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(y)};let gt=null;function bt(st,ht){if(h=ht.getViewerPose(l||o),g=ht,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let mt=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,mt=!0);for(let It=0;It<yt.length;It++){let Ot=yt[It],Wt=null;if(d!==null)Wt=d.getViewport(Ot);else{let kt=f.getViewSubImage(u,Ot);Wt=kt.viewport,It===0&&(t.setRenderTargetTextures(M,kt.colorTexture,u.ignoreDepthValues?void 0:kt.depthStencilTexture),t.setRenderTarget(M))}let Nt=v[It];Nt===void 0&&(Nt=new Ue,Nt.layers.enable(It),Nt.viewport=new ae,v[It]=Nt),Nt.matrix.fromArray(Ot.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Ot.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),It===0&&(y.matrix.copy(Nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),mt===!0&&y.cameras.push(Nt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let It=f.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&L.init(t,It,s.renderState)}}for(let yt=0;yt<_.length;yt++){let mt=x[yt],Ct=_[yt];mt!==null&&Ct!==void 0&&Ct.update(mt,ht,l||o)}gt&&gt(st,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Ft=new au;Ft.setAnimationLoop(bt),this.setAnimationLoop=function(st){gt=st},this.dispose=function(){}}},Ti=new An,P1=new ue;function D1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ou(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),L(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ne&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ne&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),_=M.envMap,x=M.envMapRotation;_&&(m.envMap.value=_,Ti.copy(x),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(Ti)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function L(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){let x=_.program;n.uniformBlockBinding(M,x)}function l(M,_){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));let I=_.program;n.updateUBOMapping(M,I);let w=t.render.frame;r[M.id]!==w&&(u(M),r[M.id]=w)}function h(M){let _=f();M.__bindingPointIndex=_;let x=i.createBuffer(),I=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,I,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let _=s[M.id],x=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=x.length;w<A;w++){let E=Array.isArray(x[w])?x[w]:[x[w]];for(let v=0,y=E.length;v<y;v++){let R=E[v];if(d(R,w,v,I)===!0){let O=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],k=0;for(let V=0;V<N.length;V++){let X=N[V],ot=L(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+k,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,k),k+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,_,x,I){let w=M.value,A=_+"_"+x;if(I[A]===void 0)return typeof w=="number"||typeof w=="boolean"?I[A]=w:I[A]=w.clone(),!0;{let E=I[A];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return I[A]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(M){let _=M.uniforms,x=0,I=16;for(let A=0,E=_.length;A<E;A++){let v=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,R=v.length;y<R;y++){let O=v[y],N=Array.isArray(O.value)?O.value:[O.value];for(let k=0,V=N.length;k<V;k++){let X=N[k],ot=L(X),J=x%I,et=J%ot.boundary,dt=J+et;x+=et,dt!==0&&I-dt<ot.storage&&(x+=I-dt),O.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=ot.storage}}}let w=x%I;return w>0&&(x+=I-w),M.__size=x,M.__cache={},this}function L(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var xo=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),L=new Int32Array(4),m=null,p=null,M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=ci,this.toneMappingExposure=1;let x=this,I=!1,w=0,A=0,E=null,v=-1,y=null,R=new ae,O=new ae,N=null,k=new Gt(0),V=0,X=e.width,ot=e.height,J=1,et=null,dt=null,gt=new ae(0,0,X,ot),bt=new ae(0,0,X,ot),Ft=!1,st=new sr,ht=!1,yt=!1,mt=new ue,Ct=new ue,It=new U,Ot=new ae,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function kt(){return E===null?J:1}let F=n;function re(b,G){return e.getContext(b,G)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",H,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",rt,!1),F===null){let G="webgl2";if(F=re(G,b),F===null)throw re(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Bt,zt,wt,Ht,vt,T,S,$,ct,ut,at,At,xt,W,D,P,z,q,j,K,Y,tt,lt,C;function Z(){Bt=new J3(F),Bt.init(),tt=new A1(F,Bt),zt=new Q3(F,Bt,t,tt),wt=new w1(F,Bt),zt.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),Ht=new j3(F),vt=new f1,T=new E1(F,Bt,wt,vt,zt,tt,Ht),S=new X3(x),$=new Y3(x),ct=new od(F),lt=new k3(F,ct),ut=new $3(F,ct,Ht,lt),at=new e2(F,ut,ct,Ht),j=new t2(F,zt,T),P=new W3(vt),At=new u1(x,S,$,Bt,zt,lt,P),xt=new D1(x,vt),W=new p1,D=new y1(Bt),q=new z3(x,S,$,wt,at,d,c),z=new S1(x,at,zt),C=new U1(F,Ht,zt,wt),K=new G3(F,Bt,Ht),Y=new K3(F,Bt,Ht),Ht.programs=At.programs,x.capabilities=zt,x.extensions=Bt,x.properties=vt,x.renderLists=W,x.shadowMap=z,x.state=wt,x.info=Ht}Z();let B=new wc(x,F);this.xr=B,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=Bt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Bt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(b){b!==void 0&&(J=b,this.setSize(X,ot,!1))},this.getSize=function(b){return b.set(X,ot)},this.setSize=function(b,G,nt=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,ot=G,e.width=Math.floor(b*J),e.height=Math.floor(G*J),nt===!0&&(e.style.width=b+"px",e.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(X*J,ot*J).floor()},this.setDrawingBufferSize=function(b,G,nt){X=b,ot=G,J=nt,e.width=Math.floor(b*nt),e.height=Math.floor(G*nt),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(gt)},this.setViewport=function(b,G,nt,it){b.isVector4?gt.set(b.x,b.y,b.z,b.w):gt.set(b,G,nt,it),wt.viewport(R.copy(gt).multiplyScalar(J).round())},this.getScissor=function(b){return b.copy(bt)},this.setScissor=function(b,G,nt,it){b.isVector4?bt.set(b.x,b.y,b.z,b.w):bt.set(b,G,nt,it),wt.scissor(O.copy(bt).multiplyScalar(J).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(b){wt.setScissorTest(Ft=b)},this.setOpaqueSort=function(b){et=b},this.setTransparentSort=function(b){dt=b},this.getClearColor=function(b){return b.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor.apply(q,arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha.apply(q,arguments)},this.clear=function(b=!0,G=!0,nt=!0){let it=0;if(b){let Q=!1;if(E!==null){let Lt=E.texture.format;Q=Lt===Kc||Lt===$c||Lt===Jc}if(Q){let Lt=E.texture.type,St=Lt===Wn||Lt===Di||Lt===ir||Lt===Ls||Lt===qc||Lt===Yc,Pt=q.getClearColor(),Dt=q.getClearAlpha(),Xt=Pt.r,qt=Pt.g,Ut=Pt.b;St?(g[0]=Xt,g[1]=qt,g[2]=Ut,g[3]=Dt,F.clearBufferuiv(F.COLOR,0,g)):(L[0]=Xt,L[1]=qt,L[2]=Ut,L[3]=Dt,F.clearBufferiv(F.COLOR,0,L))}else it|=F.COLOR_BUFFER_BIT}G&&(it|=F.DEPTH_BUFFER_BIT),nt&&(it|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),W.dispose(),D.dispose(),vt.dispose(),S.dispose(),$.dispose(),at.dispose(),lt.dispose(),C.dispose(),At.dispose(),B.dispose(),B.removeEventListener("sessionstart",_e),B.removeEventListener("sessionend",fe),ne.stop()};function H(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let b=Ht.autoReset,G=z.enabled,nt=z.autoUpdate,it=z.needsUpdate,Q=z.type;Z(),Ht.autoReset=b,z.enabled=G,z.autoUpdate=nt,z.needsUpdate=it,z.type=Q}function rt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function pt(b){let G=b.target;G.removeEventListener("dispose",pt),Mt(G)}function Mt(b){Tt(b),vt.remove(b)}function Tt(b){let G=vt.get(b).programs;G!==void 0&&(G.forEach(function(nt){At.releaseProgram(nt)}),b.isShaderMaterial&&At.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,nt,it,Q,Lt){G===null&&(G=Wt);let St=Q.isMesh&&Q.matrixWorld.determinant()<0,Pt=Dn(b,G,nt,it,Q);wt.setMaterial(it,St);let Dt=nt.index,Xt=1;if(it.wireframe===!0){if(Dt=ut.getWireframeAttribute(nt),Dt===void 0)return;Xt=2}let qt=nt.drawRange,Ut=nt.attributes.position,jt=qt.start*Xt,ce=(qt.start+qt.count)*Xt;Lt!==null&&(jt=Math.max(jt,Lt.start*Xt),ce=Math.min(ce,(Lt.start+Lt.count)*Xt)),Dt!==null?(jt=Math.max(jt,0),ce=Math.min(ce,Dt.count)):Ut!=null&&(jt=Math.max(jt,0),ce=Math.min(ce,Ut.count));let le=ce-jt;if(le<0||le===1/0)return;lt.setup(Q,it,Pt,nt,Dt);let Xe,ie=K;if(Dt!==null&&(Xe=ct.get(Dt),ie=Y,ie.setIndex(Xe)),Q.isMesh)it.wireframe===!0?(wt.setLineWidth(it.wireframeLinewidth*kt()),ie.setMode(F.LINES)):ie.setMode(F.TRIANGLES);else if(Q.isLine){let Vt=it.linewidth;Vt===void 0&&(Vt=1),wt.setLineWidth(Vt*kt()),Q.isLineSegments?ie.setMode(F.LINES):Q.isLineLoop?ie.setMode(F.LINE_LOOP):ie.setMode(F.LINE_STRIP)}else Q.isPoints?ie.setMode(F.POINTS):Q.isSprite&&ie.setMode(F.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)ie.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ie.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Vt=Q._multiDrawStarts,Un=Q._multiDrawCounts,se=Q._multiDrawCount,ln=Dt?ct.get(Dt).bytesPerElement:1,Zi=vt.get(it).currentProgram.getUniforms();for(let Je=0;Je<se;Je++)Zi.setValue(F,"_gl_DrawID",Je),ie.render(Vt[Je]/ln,Un[Je])}else if(Q.isInstancedMesh)ie.renderInstances(jt,le,Q.count);else if(nt.isInstancedBufferGeometry){let Vt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Un=Math.min(nt.instanceCount,Vt);ie.renderInstances(jt,le,Un)}else ie.render(jt,le)};function Et(b,G,nt){b.transparent===!0&&b.side===Ee&&b.forceSinglePass===!1?(b.side=Ne,b.needsUpdate=!0,Mn(b,G,nt),b.side=Tn,b.needsUpdate=!0,Mn(b,G,nt),b.side=Ee):Mn(b,G,nt)}this.compile=function(b,G,nt=null){nt===null&&(nt=b),p=D.get(nt),p.init(G),_.push(p),nt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),b!==nt&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();let it=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Lt=Q.material;if(Lt)if(Array.isArray(Lt))for(let St=0;St<Lt.length;St++){let Pt=Lt[St];Et(Pt,nt,Q),it.add(Pt)}else Et(Lt,nt,Q),it.add(Lt)}),_.pop(),p=null,it},this.compileAsync=function(b,G,nt=null){let it=this.compile(b,G,nt);return new Promise(Q=>{function Lt(){if(it.forEach(function(St){vt.get(St).currentProgram.isReady()&&it.delete(St)}),it.size===0){Q(b);return}setTimeout(Lt,10)}Bt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Qt=null;function ee(b){Qt&&Qt(b)}function _e(){ne.stop()}function fe(){ne.start()}let ne=new au;ne.setAnimationLoop(ee),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(b){Qt=b,B.setAnimationLoop(b),b===null?ne.stop():ne.start()},B.addEventListener("sessionstart",_e),B.addEventListener("sessionend",fe),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(G),G=B.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,G,E),p=D.get(b,_.length),p.init(G),_.push(p),Ct.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),st.setFromProjectionMatrix(Ct),yt=this.localClippingEnabled,ht=P.init(this.clippingPlanes,yt),m=W.get(b,M.length),m.init(),M.push(m),B.enabled===!0&&B.isPresenting===!0){let Lt=x.xr.getDepthSensingMesh();Lt!==null&&Oe(Lt,G,-1/0,x.sortObjects)}Oe(b,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(et,dt),Nt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Nt&&q.addToRenderList(m,b),this.info.render.frame++,ht===!0&&P.beginShadows();let nt=p.state.shadowsArray;z.render(nt,b,G),ht===!0&&P.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=m.opaque,Q=m.transmissive;if(p.setupLights(),G.isArrayCamera){let Lt=G.cameras;if(Q.length>0)for(let St=0,Pt=Lt.length;St<Pt;St++){let Dt=Lt[St];Se(it,Q,b,Dt)}Nt&&q.render(b);for(let St=0,Pt=Lt.length;St<Pt;St++){let Dt=Lt[St];Be(m,b,Dt,Dt.viewport)}}else Q.length>0&&Se(it,Q,b,G),Nt&&q.render(b),Be(m,b,G);E!==null&&(T.updateMultisampleRenderTarget(E),T.updateRenderTargetMipmap(E)),b.isScene===!0&&b.onAfterRender(x,b,G),lt.resetDefaultState(),v=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],ht===!0&&P.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Oe(b,G,nt,it){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)nt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||st.intersectsSprite(b)){it&&Ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ct);let St=at.update(b),Pt=b.material;Pt.visible&&m.push(b,St,Pt,nt,Ot.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||st.intersectsObject(b))){let St=at.update(b),Pt=b.material;if(it&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ot.copy(b.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ot.copy(St.boundingSphere.center)),Ot.applyMatrix4(b.matrixWorld).applyMatrix4(Ct)),Array.isArray(Pt)){let Dt=St.groups;for(let Xt=0,qt=Dt.length;Xt<qt;Xt++){let Ut=Dt[Xt],jt=Pt[Ut.materialIndex];jt&&jt.visible&&m.push(b,St,jt,nt,Ot.z,Ut)}}else Pt.visible&&m.push(b,St,Pt,nt,Ot.z,null)}}let Lt=b.children;for(let St=0,Pt=Lt.length;St<Pt;St++)Oe(Lt[St],G,nt,it)}function Be(b,G,nt,it){let Q=b.opaque,Lt=b.transmissive,St=b.transparent;p.setupLightsView(nt),ht===!0&&P.setGlobalState(x.clippingPlanes,nt),it&&wt.viewport(R.copy(it)),Q.length>0&&vn(Q,G,nt),Lt.length>0&&vn(Lt,G,nt),St.length>0&&vn(St,G,nt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Se(b,G,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new Xn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?lr:Wn,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let Lt=p.state.transmissionRenderTarget[it.id],St=it.viewport||R;Lt.setSize(St.z,St.w);let Pt=x.getRenderTarget();x.setRenderTarget(Lt),x.getClearColor(k),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Nt&&q.render(nt);let Dt=x.toneMapping;x.toneMapping=ci;let Xt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),ht===!0&&P.setGlobalState(x.clippingPlanes,it),vn(b,nt,it),T.updateMultisampleRenderTarget(Lt),T.updateRenderTargetMipmap(Lt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ut=0,jt=G.length;Ut<jt;Ut++){let ce=G[Ut],le=ce.object,Xe=ce.geometry,ie=ce.material,Vt=ce.group;if(ie.side===Ee&&le.layers.test(it.layers)){let Un=ie.side;ie.side=Ne,ie.needsUpdate=!0,yi(le,nt,it,Xe,ie,Vt),ie.side=Un,ie.needsUpdate=!0,qt=!0}}qt===!0&&(T.updateMultisampleRenderTarget(Lt),T.updateRenderTargetMipmap(Lt))}x.setRenderTarget(Pt),x.setClearColor(k,V),Xt!==void 0&&(it.viewport=Xt),x.toneMapping=Dt}function vn(b,G,nt){let it=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Lt=b.length;Q<Lt;Q++){let St=b[Q],Pt=St.object,Dt=St.geometry,Xt=it===null?St.material:it,qt=St.group;Pt.layers.test(nt.layers)&&yi(Pt,G,nt,Dt,Xt,qt)}}function yi(b,G,nt,it,Q,Lt){b.onBeforeRender(x,G,nt,it,Q,Lt),b.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(x,G,nt,it,b,Lt),Q.transparent===!0&&Q.side===Ee&&Q.forceSinglePass===!1?(Q.side=Ne,Q.needsUpdate=!0,x.renderBufferDirect(nt,G,it,Q,b,Lt),Q.side=Tn,Q.needsUpdate=!0,x.renderBufferDirect(nt,G,it,Q,b,Lt),Q.side=Ee):x.renderBufferDirect(nt,G,it,Q,b,Lt),b.onAfterRender(x,G,nt,it,Q,Lt)}function Mn(b,G,nt){G.isScene!==!0&&(G=Wt);let it=vt.get(b),Q=p.state.lights,Lt=p.state.shadowsArray,St=Q.state.version,Pt=At.getParameters(b,Q.state,Lt,G,nt),Dt=At.getProgramCacheKey(Pt),Xt=it.programs;it.environment=b.isMeshStandardMaterial?G.environment:null,it.fog=G.fog,it.envMap=(b.isMeshStandardMaterial?$:S).get(b.envMap||it.environment),it.envMapRotation=it.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Xt===void 0&&(b.addEventListener("dispose",pt),Xt=new Map,it.programs=Xt);let qt=Xt.get(Dt);if(qt!==void 0){if(it.currentProgram===qt&&it.lightsStateVersion===St)return Ie(b,Pt),qt}else Pt.uniforms=At.getUniforms(b),b.onBeforeCompile(Pt,x),qt=At.acquireProgram(Pt,Dt),Xt.set(Dt,qt),it.uniforms=Pt.uniforms;let Ut=it.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ut.clippingPlanes=P.uniform),Ie(b,Pt),it.needsLights=Ho(b),it.lightsStateVersion=St,it.needsLights&&(Ut.ambientLightColor.value=Q.state.ambient,Ut.lightProbe.value=Q.state.probe,Ut.directionalLights.value=Q.state.directional,Ut.directionalLightShadows.value=Q.state.directionalShadow,Ut.spotLights.value=Q.state.spot,Ut.spotLightShadows.value=Q.state.spotShadow,Ut.rectAreaLights.value=Q.state.rectArea,Ut.ltc_1.value=Q.state.rectAreaLTC1,Ut.ltc_2.value=Q.state.rectAreaLTC2,Ut.pointLights.value=Q.state.point,Ut.pointLightShadows.value=Q.state.pointShadow,Ut.hemisphereLights.value=Q.state.hemi,Ut.directionalShadowMap.value=Q.state.directionalShadowMap,Ut.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ut.spotShadowMap.value=Q.state.spotShadowMap,Ut.spotLightMatrix.value=Q.state.spotLightMatrix,Ut.spotLightMap.value=Q.state.spotLightMap,Ut.pointShadowMap.value=Q.state.pointShadowMap,Ut.pointShadowMatrix.value=Q.state.pointShadowMatrix),it.currentProgram=qt,it.uniformsList=null,qt}function me(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=ds.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Ie(b,G){let nt=vt.get(b);nt.outputColorSpace=G.outputColorSpace,nt.batching=G.batching,nt.batchingColor=G.batchingColor,nt.instancing=G.instancing,nt.instancingColor=G.instancingColor,nt.instancingMorph=G.instancingMorph,nt.skinning=G.skinning,nt.morphTargets=G.morphTargets,nt.morphNormals=G.morphNormals,nt.morphColors=G.morphColors,nt.morphTargetsCount=G.morphTargetsCount,nt.numClippingPlanes=G.numClippingPlanes,nt.numIntersection=G.numClipIntersection,nt.vertexAlphas=G.vertexAlphas,nt.vertexTangents=G.vertexTangents,nt.toneMapping=G.toneMapping}function Dn(b,G,nt,it,Q){G.isScene!==!0&&(G=Wt),T.resetTextureUnits();let Lt=G.fog,St=it.isMeshStandardMaterial?G.environment:null,Pt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ts,Dt=(it.isMeshStandardMaterial?$:S).get(it.envMap||St),Xt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,qt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Ut=!!nt.morphAttributes.position,jt=!!nt.morphAttributes.normal,ce=!!nt.morphAttributes.color,le=ci;it.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(le=x.toneMapping);let Xe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ie=Xe!==void 0?Xe.length:0,Vt=vt.get(it),Un=p.state.lights;if(ht===!0&&(yt===!0||b!==y)){let tn=b===y&&it.id===v;P.setState(it,b,tn)}let se=!1;it.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Un.state.version||Vt.outputColorSpace!==Pt||Q.isBatchedMesh&&Vt.batching===!1||!Q.isBatchedMesh&&Vt.batching===!0||Q.isBatchedMesh&&Vt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Vt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Vt.instancing===!1||!Q.isInstancedMesh&&Vt.instancing===!0||Q.isSkinnedMesh&&Vt.skinning===!1||!Q.isSkinnedMesh&&Vt.skinning===!0||Q.isInstancedMesh&&Vt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Vt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Vt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Vt.instancingMorph===!1&&Q.morphTexture!==null||Vt.envMap!==Dt||it.fog===!0&&Vt.fog!==Lt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==P.numPlanes||Vt.numIntersection!==P.numIntersection)||Vt.vertexAlphas!==Xt||Vt.vertexTangents!==qt||Vt.morphTargets!==Ut||Vt.morphNormals!==jt||Vt.morphColors!==ce||Vt.toneMapping!==le||Vt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Vt.__version=it.version);let ln=Vt.currentProgram;se===!0&&(ln=Mn(it,G,Q));let Zi=!1,Je=!1,Qs=!1,he=ln.getUniforms(),Sn=Vt.uniforms;if(wt.useProgram(ln.program)&&(Zi=!0,Je=!0,Qs=!0),it.id!==v&&(v=it.id,Je=!0),Zi||y!==b){wt.buffers.depth.getReversed()?(mt.copy(b.projectionMatrix),Hf(mt),zf(mt),he.setValue(F,"projectionMatrix",mt)):he.setValue(F,"projectionMatrix",b.projectionMatrix),he.setValue(F,"viewMatrix",b.matrixWorldInverse);let Kn=he.map.cameraPosition;Kn!==void 0&&Kn.setValue(F,It.setFromMatrixPosition(b.matrixWorld)),zt.logarithmicDepthBuffer&&he.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&he.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Je=!0,Qs=!0)}if(Q.isSkinnedMesh){he.setOptional(F,Q,"bindMatrix"),he.setOptional(F,Q,"bindMatrixInverse");let tn=Q.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),he.setValue(F,"boneTexture",tn.boneTexture,T))}Q.isBatchedMesh&&(he.setOptional(F,Q,"batchingTexture"),he.setValue(F,"batchingTexture",Q._matricesTexture,T),he.setOptional(F,Q,"batchingIdTexture"),he.setValue(F,"batchingIdTexture",Q._indirectTexture,T),he.setOptional(F,Q,"batchingColorTexture"),Q._colorsTexture!==null&&he.setValue(F,"batchingColorTexture",Q._colorsTexture,T));let Ws=nt.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0)&&j.update(Q,nt,ln),(Je||Vt.receiveShadow!==Q.receiveShadow)&&(Vt.receiveShadow=Q.receiveShadow,he.setValue(F,"receiveShadow",Q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Sn.envMap.value=Dt,Sn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&G.environment!==null&&(Sn.envMapIntensity.value=G.environmentIntensity),Je&&(he.setValue(F,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&Er(Sn,Qs),Lt&&it.fog===!0&&xt.refreshFogUniforms(Sn,Lt),xt.refreshMaterialUniforms(Sn,it,J,ot,p.state.transmissionRenderTarget[b.id]),ds.upload(F,me(Vt),Sn,T)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ds.upload(F,me(Vt),Sn,T),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&he.setValue(F,"center",Q.center),he.setValue(F,"modelViewMatrix",Q.modelViewMatrix),he.setValue(F,"normalMatrix",Q.normalMatrix),he.setValue(F,"modelMatrix",Q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let tn=it.uniformsGroups;for(let Kn=0,jn=tn.length;Kn<jn;Kn++){let Ul=tn[Kn];C.update(Ul,ln),C.bind(Ul,ln)}}return ln}function Er(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Ho(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(b,G,nt){vt.get(b.texture).__webglTexture=G,vt.get(b.depthTexture).__webglTexture=nt;let it=vt.get(b);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,G){let nt=vt.get(b);nt.__webglFramebuffer=G,nt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,nt=0){E=b,w=G,A=nt;let it=!0,Q=null,Lt=!1,St=!1;if(b){let Dt=vt.get(b);if(Dt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(F.FRAMEBUFFER,null),it=!1;else if(Dt.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Dt.__hasExternalTextures)T.rebindTextures(b,vt.get(b.texture).__webglTexture,vt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ut=b.depthTexture;if(Dt.__boundDepthTexture!==Ut){if(Ut!==null&&vt.has(Ut)&&(b.width!==Ut.image.width||b.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let Xt=b.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(St=!0);let qt=vt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?Q=qt[G][nt]:Q=qt[G],Lt=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?Q=vt.get(b).__webglMultisampledFramebuffer:Array.isArray(qt)?Q=qt[nt]:Q=qt,R.copy(b.viewport),O.copy(b.scissor),N=b.scissorTest}else R.copy(gt).multiplyScalar(J).floor(),O.copy(bt).multiplyScalar(J).floor(),N=Ft;if(wt.bindFramebuffer(F.FRAMEBUFFER,Q)&&it&&wt.drawBuffers(b,Q),wt.viewport(R),wt.scissor(O),wt.setScissorTest(N),Lt){let Dt=vt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Dt.__webglTexture,nt)}else if(St){let Dt=vt.get(b.texture),Xt=G||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.__webglTexture,nt||0,Xt)}v=-1},this.readRenderTargetPixels=function(b,G,nt,it,Q,Lt,St){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(Pt=Pt[St]),Pt){wt.bindFramebuffer(F.FRAMEBUFFER,Pt);try{let Dt=b.texture,Xt=Dt.format,qt=Dt.type;if(!zt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-it&&nt>=0&&nt<=b.height-Q&&F.readPixels(G,nt,it,Q,tt.convert(Xt),tt.convert(qt),Lt)}finally{let Dt=E!==null?vt.get(E).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(b,G,nt,it,Q,Lt,St){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(Pt=Pt[St]),Pt){let Dt=b.texture,Xt=Dt.format,qt=Dt.type;if(!zt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-it&&nt>=0&&nt<=b.height-Q){wt.bindFramebuffer(F.FRAMEBUFFER,Pt);let Ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.bufferData(F.PIXEL_PACK_BUFFER,Lt.byteLength,F.STREAM_READ),F.readPixels(G,nt,it,Q,tt.convert(Xt),tt.convert(qt),0);let jt=E!==null?vt.get(E).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,jt);let ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Bf(F,ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Lt),F.deleteBuffer(Ut),F.deleteSync(ce),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,G=null,nt=0){b.isTexture!==!0&&(Ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1]);let it=Math.pow(2,-nt),Q=Math.floor(b.image.width*it),Lt=Math.floor(b.image.height*it),St=G!==null?G.x:0,Pt=G!==null?G.y:0;T.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,nt,0,0,St,Pt,Q,Lt),wt.unbindTexture()},this.copyTextureToTexture=function(b,G,nt=null,it=null,Q=0){b.isTexture!==!0&&(Ks("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,b=arguments[1],G=arguments[2],Q=arguments[3]||0,nt=null);let Lt,St,Pt,Dt,Xt,qt,Ut,jt,ce,le=b.isCompressedTexture?b.mipmaps[Q]:b.image;nt!==null?(Lt=nt.max.x-nt.min.x,St=nt.max.y-nt.min.y,Pt=nt.isBox3?nt.max.z-nt.min.z:1,Dt=nt.min.x,Xt=nt.min.y,qt=nt.isBox3?nt.min.z:0):(Lt=le.width,St=le.height,Pt=le.depth||1,Dt=0,Xt=0,qt=0),it!==null?(Ut=it.x,jt=it.y,ce=it.z):(Ut=0,jt=0,ce=0);let Xe=tt.convert(G.format),ie=tt.convert(G.type),Vt;G.isData3DTexture?(T.setTexture3D(G,0),Vt=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(T.setTexture2DArray(G,0),Vt=F.TEXTURE_2D_ARRAY):(T.setTexture2D(G,0),Vt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let Un=F.getParameter(F.UNPACK_ROW_LENGTH),se=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ln=F.getParameter(F.UNPACK_SKIP_PIXELS),Zi=F.getParameter(F.UNPACK_SKIP_ROWS),Je=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,le.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,le.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Dt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,qt);let Qs=b.isDataArrayTexture||b.isData3DTexture,he=G.isDataArrayTexture||G.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Sn=vt.get(b),Ws=vt.get(G),tn=vt.get(Sn.__renderTarget),Kn=vt.get(Ws.__renderTarget);wt.bindFramebuffer(F.READ_FRAMEBUFFER,tn.__webglFramebuffer),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let jn=0;jn<Pt;jn++)Qs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.get(b).__webglTexture,Q,qt+jn),b.isDepthTexture?(he&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.get(G).__webglTexture,Q,ce+jn),F.blitFramebuffer(Dt,Xt,Lt,St,Ut,jt,Lt,St,F.DEPTH_BUFFER_BIT,F.NEAREST)):he?F.copyTexSubImage3D(Vt,Q,Ut,jt,ce+jn,Dt,Xt,Lt,St):F.copyTexSubImage2D(Vt,Q,Ut,jt,ce+jn,Dt,Xt,Lt,St);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else he?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Vt,Q,Ut,jt,ce,Lt,St,Pt,Xe,ie,le.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Vt,Q,Ut,jt,ce,Lt,St,Pt,Xe,le.data):F.texSubImage3D(Vt,Q,Ut,jt,ce,Lt,St,Pt,Xe,ie,le):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Q,Ut,jt,Lt,St,Xe,ie,le.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Q,Ut,jt,le.width,le.height,Xe,le.data):F.texSubImage2D(F.TEXTURE_2D,Q,Ut,jt,Lt,St,Xe,ie,le);F.pixelStorei(F.UNPACK_ROW_LENGTH,Un),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,se),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ln),F.pixelStorei(F.UNPACK_SKIP_ROWS,Zi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Je),Q===0&&G.generateMipmaps&&F.generateMipmap(Vt),wt.unbindTexture()},this.copyTextureToTexture3D=function(b,G,nt=null,it=null,Q=0){return b.isTexture!==!0&&(Ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,b=arguments[2],G=arguments[3],Q=arguments[4]||0),Ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,G,nt,it,Q)},this.initRenderTarget=function(b){vt.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),wt.unbindTexture()},this.resetState=function(){w=0,A=0,E=null,wt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var vs=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],o=[],a=new U,c=new ue;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},_o=class extends gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends _o{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Yr=new U,La=new tl,xa=new tl,_a=new tl,hi=class extends gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),l=Yr);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),L=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);L<1e-4&&(L=1),g<1e-4&&(g=L),m<1e-4&&(m=L),La.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,L,m),xa.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,L,m),_a.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,L,m)}else this.curveType==="catmullrom"&&(La.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),xa.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),_a.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(La.calc(c),xa.calc(c),_a.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function N1(i,t){let e=1-i;return e*e*t}function F1(i,t){return 2*(1-i)*i*t}function V1(i,t){return i*i*t}function er(i,t,e,n){return N1(i,t)+F1(i,e)+V1(i,n)}function O1(i,t){let e=1-i;return e*e*e*t}function B1(i,t){let e=1-i;return 3*e*e*i*t}function H1(i,t){return 3*(1-i)*i*i*t}function z1(i,t){return i*i*i*t}function nr(i,t,e,n,s){return O1(i,t)+B1(i,e)+H1(i,n)+z1(i,s)}var Ec=class extends gn{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ac=class extends gn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,s.x,r.x,o.x,a.x),nr(t,s.y,r.y,o.y,a.y),nr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cc=class extends gn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends gn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ic=class extends gn{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends gn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(er(t,s.x,r.x,o.x),er(t,s.y,r.y,o.y),er(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Nh(a,c.x,l.x,h.x,f.x),Nh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},k1=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:hi,CubicBezierCurve:Ec,CubicBezierCurve3:Ac,EllipseCurve:_o,LineCurve:Cc,LineCurve3:Rc,QuadraticBezierCurve:Ic,QuadraticBezierCurve3:yo,SplineCurve:Pc});var Ms=class i extends Le{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Te(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new U,u=new Rt,d=new U,g=new U,L=new U,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,L.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(L.x,L.y,L.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=L.x,d.y+=L.y,d.z+=L.z,d.normalize(),c.push(d.x,d.y,d.z),L.copy(g)}for(let M=0;M<=e;M++){let _=n+M*h*s,x=Math.sin(_),I=Math.cos(_);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*x,f.y=t[w].y,f.z=t[w].x*I,o.push(f.x,f.y,f.z),u.x=M/e,u.y=w/(t.length-1),a.push(u.x,u.y);let A=c[3*w+0]*x,E=c[3*w+1],v=c[3*w+0]*I;l.push(A,E,v)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){let x=_+M*t.length,I=x,w=x+t.length,A=x+t.length+1,E=x+1;r.push(I,w,E),r.push(A,E,w)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ui=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,L=[],m=n/2,p=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function M(){let x=new U,I=new U,w=0,A=(e-t)/n;for(let E=0;E<=r;E++){let v=[],y=E/r,R=y*(e-t)+t;for(let O=0;O<=s;O++){let N=O/s,k=N*c+a,V=Math.sin(k),X=Math.cos(k);I.x=R*V,I.y=-y*n+m,I.z=R*X,f.push(I.x,I.y,I.z),x.set(V,A,X).normalize(),u.push(x.x,x.y,x.z),d.push(N,1-y),v.push(g++)}L.push(v)}for(let E=0;E<s;E++)for(let v=0;v<r;v++){let y=L[v][E],R=L[v+1][E],O=L[v+1][E+1],N=L[v][E+1];(t>0||v!==0)&&(h.push(y,R,N),w+=3),(e>0||v!==r-1)&&(h.push(R,O,N),w+=3)}l.addGroup(p,w,0),p+=w}function _(x){let I=g,w=new Rt,A=new U,E=0,v=x===!0?t:e,y=x===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*y,0),u.push(0,y,0),d.push(.5,.5),g++;let R=g;for(let O=0;O<=s;O++){let k=O/s*c+a,V=Math.cos(k),X=Math.sin(k);A.x=v*X,A.y=m*y,A.z=v*V,f.push(A.x,A.y,A.z),u.push(0,y,0),w.x=V*.5+.5,w.y=X*.5*y+.5,d.push(w.x,w.y),g++}for(let O=0;O<s;O++){let N=I+O,k=R+O;x===!0?h.push(k,k+1,N):h.push(k+1,k,N),E+=3}l.addGroup(p,E,x===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var G1={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=fu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,d;if(n&&(r=q1(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return rr(r,o,e,a,c,d,0),o}};function fu(i,t,e,n,s){let r,o;if(s===r0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Fh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Fh(r,i[r],i[r+1],o);return o&&Co(o,o.next)&&(ar(o),o=o.next),o}function Fi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Co(e,e.next)||ge(e.prev,e,e.next)===0)){if(ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function rr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&j1(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?W1(i,n,s,r):Q1(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ar(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=X1(Fi(i),t,e),rr(i,t,e,n,s,r,2)):o===2&&Z1(i,t,e,n,s,r):rr(Fi(i),t,e,n,s,r,1);break}}}function Q1(i){let t=i.prev,e=i,n=i.next;if(ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&ls(s,a,r,c,o,l,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function W1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ge(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<f?h<u?h:u:f<u?f:u,L=a>c?a>l?a:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,p=Dc(d,g,t,e,n),M=Dc(L,m,t,e,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=M;){if(_.x>=d&&_.x<=L&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ls(a,h,c,f,l,u,_.x,_.y)&&ge(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=L&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ls(a,h,c,f,l,u,x.x,x.y)&&ge(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=L&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ls(a,h,c,f,l,u,_.x,_.y)&&ge(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=L&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ls(a,h,c,f,l,u,x.x,x.y)&&ge(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function X1(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Co(s,r)&&du(s,n,n.next,r)&&or(s,r)&&or(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ar(n),ar(n.next),n=i=r),n=n.next}while(n!==i);return Fi(n)}function Z1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&n0(o,a)){let c=pu(o,a);o=Fi(o,o.next),c=Fi(c,c.next),rr(o,t,e,n,s,r,0),rr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function q1(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=fu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(e0(l));for(s.sort(Y1),r=0;r<s.length;r++)e=J1(s[r],e);return e}function Y1(i,t){return i.x-t.x}function J1(i,t){let e=$1(i,t);if(!e)return t;let n=pu(e,i);return Fi(n,n.next),Fi(e,e.next)}function $1(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ls(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),or(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&K1(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function K1(i,t){return ge(i.prev,i,t.prev)<0&&ge(t.next,i,i.next)<0}function j1(i,t,e,n){let s=i;do s.z===0&&(s.z=Dc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,t0(s)}function t0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Dc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function e0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ls(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function n0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!i0(i,t)&&(or(i,t)&&or(t,i)&&s0(i,t)&&(ge(i.prev,i,t.prev)||ge(i,t.prev,t))||Co(i,t)&&ge(i.prev,i,i.next)>0&&ge(t.prev,t,t.next)>0)}function ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Co(i,t){return i.x===t.x&&i.y===t.y}function du(i,t,e,n){let s=$r(ge(i,t,e)),r=$r(ge(i,t,n)),o=$r(ge(e,n,i)),a=$r(ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Jr(i,e,t)||r===0&&Jr(i,n,t)||o===0&&Jr(e,i,n)||a===0&&Jr(e,t,n))}function Jr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $r(i){return i>0?1:i<0?-1:0}function i0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&du(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function or(i,t){return ge(i.prev,i,i.next)<0?ge(i,t,i.next)>=0&&ge(i,i.prev,t)>=0:ge(i,t,i.prev)<0||ge(i,i.next,t)<0}function s0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pu(i,t){let e=new Uc(i.i,i.x,i.y),n=new Uc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fh(i,t,e,n){let s=new Uc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function r0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vh(t),Oh(n,t);let o=t.length;e.forEach(Vh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Oh(n,e[c]);let a=G1.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Vh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Oh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ln=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new U,u=new U,d=[],g=[],L=[],m=[];for(let p=0;p<=n;p++){let M=[],_=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let I=0;I<=e;I++){let w=I/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),L.push(u.x,u.y,u.z),m.push(w+x,1-_),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let _=h[p][M+1],x=h[p][M],I=h[p+1][M],w=h[p+1][M+1];(p!==0||o>0)&&d.push(_,x,w),(p!==n-1||c<Math.PI)&&d.push(x,I,w)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(L,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zn=class i extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new U,f=new U,u=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let L=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(L),f.y=(t+e*Math.cos(m))*Math.sin(L),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(L),h.y=t*Math.sin(L),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let L=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(L,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ss=class i extends Le{constructor(t=new yo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new Rt,h=new U,f=[],u=[],d=[],g=[];L(),this.setIndex(g),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function L(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),M(),p()}function m(_){h=t.getPointAt(_/e,h);let x=o.normals[_],I=o.binormals[_];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,E=Math.sin(A),v=-Math.cos(A);c.x=v*x.x+E*I.x,c.y=v*x.y+E*I.y,c.z=v*x.z+E*I.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){let I=(s+1)*(_-1)+(x-1),w=(s+1)*_+(x-1),A=(s+1)*_+x,E=(s+1)*(_-1)+x;g.push(I,w,E),g.push(w,A,E)}}function M(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)l.x=_/e,l.y=x/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new k1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var xn=class extends Ni{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Kr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function o0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nc=class extends bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hl:r=t,a=2*e-n;break;case zl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hl:o=t,c=2*n-e;break;case zl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),L=g*g,m=L*g,p=-u*m+2*u*L-u*g,M=(1+u)*m+(-1.5-2*u)*L+(-.5+u)*g+1,_=(-1-d)*m+(1.5+d)*L+.5*g,x=d*m-d*L;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+M*o[l+I]+_*o[c+I]+x*o[f+I];return r}},Fc=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Vc=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case so:e=this.InterpolantFactoryMethodDiscrete;break;case ac:e=this.InterpolantFactoryMethodLinear;break;case ko:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&o0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let L=e[f+g];if(L!==e[u+g]||L!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=ac;var Oi=class extends _n{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=so;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends _n{};Oc.prototype.ValueTypeName="color";var Bc=class extends _n{};Bc.prototype.ValueTypeName="number";var Hc=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)qe.slerpFlat(r,0,o,l-a,o,l,c);return r}},vo=class extends _n{InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends _n{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=so;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends _n{};zc.prototype.ValueTypeName="vector";var kc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},a0=new kc,Gc=class{constructor(t){this.manager=t!==void 0?t:a0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Mo=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ya=new ue,Bh=new U,Hh=new U,So=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Bh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bh),Hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hh),e.updateMatrixWorld(),ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zh=new ue,$s=new U,va=new U,Qc=class extends So{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$s.setFromMatrixPosition(t.matrixWorld),n.position.copy($s),va.copy(n.position),va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(va),n.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh)}},bo=class extends cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Wc=class extends So{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Wc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var el="\\[\\]\\.:\\/",c0=new RegExp("["+el+"]","g"),nl="[^"+el+"]",l0="[^"+el.replace("\\.","")+"]",h0=/((?:WC+[\/:])*)/.source.replace("WC",nl),u0=/(WCOD+)?/.source.replace("WCOD",l0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nl),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nl),p0=new RegExp("^"+h0+u0+f0+d0+"$"),m0=["material","materials","bones","map"],Xc=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(t){let e=p0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);m0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Xc;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J0=new Float32Array(1);var kh=new Rt,ws=class{constructor(t=new Rt(1/0,1/0),e=new Rt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{abs:g0,min:L0,max:il,cos:x0,exp:mu}=Math,As=(i,t,e)=>il(t,L0(e,i));function _0(i){let t=i.children.map(e=>{let n=e.geometry.attributes.position.setUsage(rn),s=n.array.slice();return e.geometry.boundingSphere=new Ui(new U,1.42),{mesh:e,pos:n,orig:s,changed:!1}});return(e,n,s)=>{for(let r of t){let{mesh:o,pos:a,orig:c}=r,l=il(0,x0(o.rotation.x)),h=(o.position.y-n)/.299,f=s*l**3*(.2+.8*mu(-h*h));if(!o.visible||f<1e-4){r.changed&&(a.array.set(c),a.needsUpdate=!0,r.changed=!1);continue}let u=a.array;for(let d=0;d<u.length;d+=3){let g=c[d],L=c[d+1],m=c[d+2],p=g-e,M=mu(-p*p*7.15)*f,_=As((1.012-g0(g))/.225,0,1);u[d]=g+.31*p*M*_,u[d+1]=L*(1+.211*M),u[d+2]=m+M*(.14+.4*m)*(.44+.56*_)}r.changed=!0,a.needsUpdate=!0}}}function gu({group:i,study:t,title:e,measure:n,spring:s,still:r}){let o=t===9?_0(i):null,a=s(0,242,21),c=s(0,390,32),l=s(0,390,32),h=null,f=!1,u=!1;function d(m){let p=e.getBoundingClientRect(),M=il(1,n());c.set(As((m.clientX-p.left-p.width/2)/M,-.99,.99)),l.set(As((p.top+p.height/2-m.clientY)/M,-.32,.32)),a.x<.015&&(c.snap(),l.snap())}function g(){h=null,f=u=!1,a.set(0)}e.addEventListener("pointerdown",m=>{!m.isPrimary||m.button!==0||h!==null||(h=m.pointerId,u=f=!1,c.v=l.v=a.v=0,d(m),a.set(1))}),e.addEventListener("pointermove",m=>{if(!(!m.isPrimary||h!==null&&m.pointerId!==h)){if(h!==null){d(m);return}m.pointerType==="touch"||r()||(u=!1,f=!0,d(m),a.set(.42))}}),e.addEventListener("pointerleave",()=>{f&&g()});for(let m of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(m,p=>{p.pointerId===h&&g()});e.addEventListener("keydown",m=>{if(m.key==="Escape"||m.key==="Home"){g();return}h!==null||!["ArrowLeft","ArrowRight","ArrowDown","ArrowUp"].includes(m.key)||(u||(c.set(0),l.set(0)),m.preventDefault(),f=!1,u=!0,c.set(As(c.goal+(m.key==="ArrowLeft"?-.21:m.key==="ArrowRight"?.21:0),-.95,.95)),l.set(As(l.goal+(m.key==="ArrowDown"?-.23:m.key==="ArrowUp"?.23:0),-.25,.25)),a.set(1))}),e.addEventListener("blur",()=>{u&&g()}),window.addEventListener("blur",g),document.addEventListener("visibilitychange",()=>{document.hidden&&g()});let L={x:0,y:0,power:0};return{clear:g,holding:()=>h!==null||u||f,pose(m,p,M,_,x){L.x=c.x,L.y=l.x,L.power=As(a.x,0,1.07),i.userData.pose(m,p,M,_,x,L.power>1e-4?L:null),o&&o(L.x,L.y,L.power)}}}function xu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Le,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Lu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let L=0;L<o[h].length;++L)d.push(o[h][L][u]);let g=Lu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Lu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Fe(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let L=h.getComponent(u,g);a.setComponent(u+f,g,L)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var{sin:te,cos:Rn,PI:di,pow:zi,abs:Ro,min:vu,max:Mu,exp:am}=Math,Cs=2*di,sl=(i=0,t=0,e=0)=>new U(i,t,e),In=i=>new Gt(i);var ur=i=>vu(1,Mu(0,i)),Rs=i=>ur(i)**2*(3-2*ur(i));function y0(i,t=.38,e=.27,n={}){return new xn({color:i,metalness:t,roughness:e,...n})}function Ae(i,t,e){let n=new $t(t,e);return i.add(n),n}function rl(i,t,e,n){let s=new Le;return s.setAttribute("position",new Jt(i,3)),t&&s.setAttribute("normal",new Jt(t,3)),e&&s.setAttribute("color",new Jt(e,3)),n&&s.setIndex(n),t||s.computeVertexNormals(),s}function ol(i,t){let e=[];for(let n=0;n<i;n++)for(let s=0;s<t;s++){let r=n*(t+1)+s,o=r+t+1;e.push(r,o,o+1,r,o+1,r+1)}return e}function fi(i,t,e=88){return new Zn(i,t,6,e)}function _u(i,t,e,n,s,r){let o=vu(.007,e*.18,n*.17),a=t-e,c=new Ms([[a,0],[t-o,0],[t,o],[t,n-o],[t-o,n],[a+o,n],[a,n-o],[a,0]].map(([h,f])=>new Rt(h,f)),112);c.rotateX(di/2);let l=Ae(i,c,s);return l.position.z=r,l}function v0(i,t,e,n,s){let r=[];for(let a=0;a<e;a++){let c=a*Cs/e,l=a%5?t:n,h=new mn(s*(a%5?1:1.8),l,.006);h.translate(0,i-.5*l,0),h.rotateZ(c),r.push(h)}let o=xu(r);return r.forEach(a=>a.dispose()),o}function M0(i,t,e,n,s){let o=s?5:12,a=[],c=[],l=[],h=d=>{let g=Rn(d),L=te(d);return sl(t*g,e*L*(.175+.825*zi(Ro(L),.83)),.056*Rn(2*d-.72+i*.83)+.048*Rn(d+.2*i))};for(let d=0;d<=152;d++){let g=Cs*d/152,L=h(g),m=h(g+1e-4).sub(h(g-1e-4)).normalize(),p=sl(m.y,-m.x,0).normalize(),M=p.clone().cross(m).normalize(),_=.68*Rn(g+.41*i)+.32*te(2*g-.4),x=p.clone().applyAxisAngle(m,_),I=M.clone().applyAxisAngle(m,_),w=n*(.34+.66*zi(Ro(te(g)),.66))*(1+.135*te(3*g+i)),A=w*(s?.96:.62);for(let E=0;E<=o;E++){let v=Cs*E/o,y=Rn(v),R=te(v),O=L.clone().addScaledVector(x,w*y).addScaledVector(I,A*R),N=x.clone().multiplyScalar(A*y).addScaledVector(I,w*R).normalize();a.push(O.x,O.y,O.z),c.push(N.x,N.y,N.z);let k=.33+.73*zi(.5+.5*te(3*g-1.3+i*.61),.82),V=In(s?16768941:i===0?15912085:15452315).multiplyScalar(k);s||(V.multiplyScalar([.44,1.72,.42,.68,1.6,.62,.26,.49,.65,1,1,1,.44][E]),E===3&&V.lerp(In(1254696),.77)),l.push(V.r,V.g,V.b)}}let f=rl(a,c,l,ol(152,o)),u=f.attributes.color;return u.setUsage(rn),f.userData.burnish=(d,g,L,m)=>{let p=1.84+.85*te(.5*d+i*.18)-.94*g.x+.69*g.y+1.34*L,M=.035+.023*L;for(let _=0,x=0;_<=152;_++){let I=1-Rn(Cs*_/152-p),w=M/(M+I),A=(.78+m*.61)*w*w;for(let E=0;E<=o;E++,x+=3)u.array[x]=l[x]*(1+A*1.14),u.array[x+1]=l[x+1]*(1+A*1.44),u.array[x+2]=l[x+2]*(1+A*1.94)}u.needsUpdate=!0},f}function S0(){let e=[],n=[],s=[],r=112841;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}for(let g=0;g<480;g++)s.push(o());let a=In(202267),c=In(4492947),l=In(12112304),h=In(15910019),f=In(666420);for(let g=0;g<=480;g++){let L=Cs*g/480,m=g%480,p=s[m],M=s[(m+47)%480],_=te(11*L)+.57*te(24*L+1)+.48*te(43*L)+.32*te(83*L+.5),x=.273+.036*_+.051*(p-.5);for(let I=0;I<=21;I++){let w=I/21,A=.091+w*.244,E=s[(m*29+I*173)%480],v=L+.028*te(L*9-w*4)+.015*te(21*L+w*6)*te(w*di)+.038*te(w*di)+.004*E,y=.103-.4*A*A-.009*Rs((w-.85)/.146)+.002*p+.0015*te(9*w+4*L);e.push(A*Rn(v),A*te(v),y);let R=s[(m*13+I*47)%480],O=w-x,N=ur(.27+.21*te(55*L+w*5)+.13*te(101*L-w*7)+.13*_+.44*p+.17*(R-.5)),k=.035+.37*M+.11*R,X=(.09+1.62*zi(.19+.5*p+.26*E+.24*R,2.75))*(.31+.69*te(di*zi(w,.9))),ot=f.clone().lerp(c,N).lerp(l,.54*ur((N-.55)*2)*zi(R,.53));ot.lerp(h,(.39+.6*M)*ur(1-Ro(O)*10)+.32*Mu(0,1-w*3)),ot.lerp(h,.63*zi(M,18)),Ro(O)<.023&&ot.lerp(h,.54+.35*R),ot.multiplyScalar(X*(.72+1.15*k)*(.88+.31*te(23*L+9*w))),ot.lerp(a,.93*Rs((w-.73)/.25)+.74*(1-Rs(w/.17))),n.push(ot.r,ot.g,ot.b)}}let u=rl(e,null,n,ol(480,21)),d=u.index.array;for(let g=0;g<d.length;g+=3){let L=d[g];d[g]=d[g+1],d[g+1]=L}return u.computeVertexNormals(),u}function b0(){let e=[],n=[];for(let s=0;s<=88;s++)for(let r=0;r<=13;r++){let o=Cs*s/88,a=r/13,c=.126*a;e.push(c*Rn(o),c*te(o),.117-.017*a*a);let l=In(66311).lerp(In(398104),.64*a*a);r===12&&l.lerp(In(9791030),.091),n.push(l.r,l.g,l.b)}return rl(e,null,n,ol(88,13))}function yu(i){let{position:t,color:e}=i.geometry.attributes,n=e.array.slice(),s=t.array,r=e.array;return e.setUsage(rn),(o,a,c,l,h,f)=>{for(let u=0;u<s.length;u+=3){let d=s[u]*l,g=s[u+1]*h,L=d+.072+o,m=g-.069+a,p=14.2*(L-.58*m),M=38*(m+.58*L+2.65*L*L),_=d*d+g*g,x=p*p,I=M*M,w=.34/(1+x*x*x+I*I*I),A=.012/(1+.95*x+.62*I),E=.71/(1+12*x+2.8*I),v=.93/(1+((L+.003)**2+(m+.038)**2)*19500)**2,y=29*(d-.15+o),R=47*(g+.16+a),O=.15/(1+y*y*y*y+R*R*R*R),N=c*(w+A+O+E+v),V=(.42+f/(1+(d-.129+o)**2*53+(g+.14+a)**2*57)+.44*g)*(1-.48*Rs((g-.085)*5)),X=1.03-1.75*_;r[u]=n[u]*V+N*.84*X,r[u+1]=n[u+1]*V+N*.945*X,r[u+2]=n[u+2]*V+N*X}e.needsUpdate=!0}}function Su(){let i=new pe,t=new pe,e=new pe,n=new pe;i.add(t),t.add(e),e.add(n);let s=(E,v=.7,y=.23,R={})=>y0(E,v,y,{side:Ee,...R}),r=s(16777215,.76,.235,{vertexColors:!0}),o=s(15384971,.78,.225),a=s(16768684,.68,.19),c=s(8941650,.72,.28),l=s(1451302,.38,.265),h=s(1581348,.64,.3),f=()=>new Ye({vertexColors:!0,side:Ee}),u=[[.952,.463,.024],[.903,.494,.0065],[.839,.535,.011],[.773,.562,.005]].map(([E,v,y],R)=>Ae(i,M0(R,E,v,y,R%2),r)),d=[];for(let E=0;E<2;E++){let v=new pe;t.add(v);let y=E?.383:.426;_u(v,y,E?.016:.012,E?.038:.025,E?l:c,-.022),Ae(v,fi(y-.004,.004,128),a).position.z=E?.016:.003,Ae(v,fi(y-.008,.003,128),o).position.z=-.022,d.push(v)}_u(e,.361,.037,.13,h,-.074),Ae(e,fi(.358,.0045,128),o).position.z=.057,Ae(e,fi(.33,.0035,128),a).position.z=.06,Ae(e,v0(.351,.006,120,.014,.0017),o).position.z=.057,Ae(e,fi(.358,.004,128),c).position.z=-.053;let g=Ae(e,new ui(.343,.327,.044,112),l);g.rotation.x=di/2,g.position.z=-.05,Ae(e,fi(.307,.005,104),o).position.z=-.076,Ae(e,fi(.295,.0025,96),c).position.z=-.076;let L=Ae(e,new Ln(.274,48,18),h);L.scale.z=.24,L.position.z=-.064;let m=new pe;e.add(m),m.rotation.y=di,Ae(m,fi(.134,.0028,88),c).position.z=.1215;for(let E of[-1,1]){let v=[];for(let R=0;R<=32;R++){let O=.098*(2*R/32-1),N=E*.046*te(di*R/32);v.push(sl(O,N,.065+.06576*Math.sqrt(1-(O*O+N*N)/.274**2)))}let y=new hi(v);Ae(m,new Ss(y,32,.0038,5,!1),o)}let p=Ae(m,new Ln(.0205,20,12),o);p.position.z=.13,p.scale.z=.38;let M=Ae(n,S0(),f()),_=Ae(n,b0(),f()),x=yu(M),I=yu(_),w=new U,A=new qe;return i.userData.pose=(E,v,y,R,O)=>{let N=Rs(O);for(let et=0;et<u.length;et++){let dt=u[et],gt=et/3,bt=gt-.5,Ft=te(.49*E+.69*et),st=N+(.5-gt)*.55*N*(1-N);dt.rotation.set(.064*Ft+st*(bt*.72)+.04*y,.04*v+st*bt*.44+.03*Rn(.56*E+et),.014*Ft+st*(.45*bt-.14)),dt.position.z=(.5-gt)*(.173+.533*st)+.016*Ft,dt.scale.y=1+.012*Ft-.038*R+.03*st}for(let et=0;et<2;et++){let dt=et?-1:1;d[et].rotation.set(.049*Rn(.48*E+et)+N*(.43*dt+.12*te(E*.49)),.05*te(.6*E)+N*(.32*dt),0),d[et].position.z=dt*(.028+.17*N)}t.rotation.set(-.044*y-.125*N,.07*v-.13*N,.014*te(.63*E)),e.rotation.set(-.038*y+.018*te(E*.48),.067*v-.17*N,.026*te(.39*E)),e.position.z=-.023*N,n.rotation.z=.028*te(E*.51)-.072*N,n.position.set(.006*v,-.006*y,-.005);let k=1+.032*te(E*1.08)+.158*R-.081*N;_.scale.set(k,k,1),i.scale.setScalar((.94-.118*N)*(1-.025*R));for(let et of u)et.getWorldQuaternion(A),w.set(0,0,1).applyQuaternion(A.invert()),et.geometry.userData.burnish(E,w,N,R);n.getWorldQuaternion(A),w.set(0,0,1).applyQuaternion(A.invert());let V=-w.x*.154,X=-w.y*.154,ot=Rs(w.z),J=2.06+.42*te(.83*E)+.74*R;x(V,X,ot,1,1,J),I(V,X,ot,k,k,J)},i}var bu={"You see it":["M171.3 242.1 170 240.9 132.5 194.9 142.1 187.2 177.7 230.8H179L214.7 187.2L224.3 194.9L186.8 240.9L185.5 242.1L184.6 242.5V275.7H172.3V242.5ZM256.8 184.9H257H281.2H281.5L284.1 185H284.7L287.3 185.4L287.9 185.5L290.3 186.1L290.9 186.2L293.2 187L293.8 187.3L296 188.3L296.6 188.6L298.6 189.8L299.2 190.2L301.2 191.6L301.7 192L303.5 193.7L303.7 193.9L309.8 200L310.5 200.8L311.8 202.6L312.2 203.4L313.3 205.4L313.5 206.2L314.5 208.4L314.6 209.1L315.3 211.6L315.4 212.2L315.9 215L316 215.5L316.3 218.6V219L316.4 222.2V222.5V250.3V250.5L316.3 253.5V254L315.9 256.8V257.4L315.4 260.1L315.3 260.6L314.6 263.1L314.3 263.6L313.5 265.9L313.3 266.5L312.2 268.7L311.8 269.3L310.5 271.1L310 271.7L308.5 273.4L307.9 274L306.2 275.4L305.6 275.9L303.8 277.2L303.2 277.6L301 278.7L300.4 278.9L298.1 279.8L297.7 280L295.1 280.8L294.6 280.9L292 281.4H291.4L288.6 281.7H288.1L285.1 281.8H284.8H261.9H261.6L259 281.7H258.4L255.8 281.4L255.2 281.2L252.8 280.6L252.2 280.5L249.9 279.7L249.3 279.4L247.1 278.5L246.5 278.1L244.5 276.9L243.9 276.5L241.9 275.1L241.4 274.7L239.6 273L239.4 272.8L233.3 266.7L232.6 265.9L231.3 264.1L230.9 263.3L229.8 261.3L229.6 260.6L228.6 258.3L228.5 257.7L227.8 255.1L227.7 254.5L227.2 251.7L227.1 251.3L226.8 248.1V247.7L226.7 244.5V244.2V216.4V216.2L226.8 213.2V212.8L227.1 209.9L227.2 209.4L227.7 206.8L227.8 206.2L228.4 203.7L228.6 203.1L229.5 200.8L229.7 200.2L230.7 198.2L231 197.6L232.4 195.8L232.7 195.1L234.2 193.5L234.7 192.9L236.4 191.4L237 190.9L238.7 189.6L239.4 189.2L241.3 188.1L241.9 187.8L244.1 186.9L244.7 186.7L247.1 186L247.6 185.8L250.1 185.4H250.7L253.4 185H253.9ZM257.2 197.2 254.5 197.3 252.3 197.6 250.3 197.9 248.5 198.4 247 199.1 245.5 199.9 244.5 200.7 243.4 201.7 242.4 202.8 241.6 204 240.8 205.5 240.2 207.2 239.7 209.2 239.4 211.4 239.1 213.8 239 216.6V244.1L239.1 247.1L239.4 249.8L239.7 252.2L240.3 254.2L241 256L241.7 257.3L242.4 258.4L248 263.9L249.5 265.4L251 266.5L252.6 267.3L254.1 268.2L255.9 268.7L257.8 269.1L259.7 269.4L262 269.5H284.7L287.5 269.4L289.9 269.1L292.1 268.8L294 268.2L295.7 267.6L297.2 266.8L298.4 265.9L299.5 264.9L300.4 263.8L301.4 262.6L302.1 261.2L302.7 259.5L303.3 257.5L303.7 255.4L303.9 252.9L304.1 250.2V222.6L303.9 219.6L303.7 216.9L303.3 214.5L302.7 212.6L302.1 210.7L301.4 209.4L300.7 208.3L295.1 202.8L293.5 201.3L292.1 200.2L290.5 199.4L289 198.5L287.1 198.1L285.3 197.6L283.4 197.3L281.1 197.2ZM322.9 247.9V191H335.3V247.7L335.4 250.5L335.5 252.9L335.9 255.1L336.4 257.2L337 259L337.7 260.6L338.5 262L339.4 263.2L340.5 264.3L341.6 265.4L342.8 266.2L344.2 267.1L345.8 267.8L347.6 268.4L349.7 268.9L351.8 269.3L354.2 269.4L357 269.5H372.5L375.3 269.4L377.7 269.3L379.9 268.9L381.9 268.4L383.7 267.8L385.3 267.1L386.8 266.2L388 265.4L389.1 264.3L390.2 263.2L391 262L391.8 260.6L392.6 259L393.2 257.2L393.7 255.1L394 252.9L394.1 250.5L394.3 247.7V191H406.6V247.9V248L406.5 251V251.4L406.2 254.3V254.6L405.8 257.3L405.6 257.8L405 260.3L404.9 260.8L404.2 263.1L403.9 263.7L403 265.8L402.7 266.4L401.6 268.3L401.3 268.9L399.9 270.7L399.6 271.2L398.1 272.9L397.7 273.4L396 274.8L395.5 275.2L393.7 276.5L393.1 276.9L391.1 278L390.5 278.2L388.5 279.2L387.9 279.4L385.6 280.1L385.1 280.3L382.5 280.9L382.1 281L379.4 281.5H379L376.1 281.7H375.8L372.7 281.8H372.6H356.9H356.8L353.8 281.7H353.4L350.5 281.5H350.1L347.5 281L347 280.9L344.5 280.3L344 280.1L341.7 279.4L341.1 279.2L339 278.2L338.4 278L336.5 276.9L335.9 276.5L334.1 275.2L333.6 274.8L331.9 273.4L331.4 272.9L329.9 271.2L329.6 270.7L328.3 268.9L327.9 268.3L326.8 266.4L326.6 265.8L325.6 263.7L325.3 263.1L324.6 260.8L324.5 260.3L323.9 257.8L323.8 257.3L323.3 254.6V254.3L323.1 251.4V251L322.9 248ZM522.9 190.8 530 195.6 523.3 205.8 516 201H515.9L514.3 199.9L512.9 199.1L511.3 198.4L509.5 197.9L507.4 197.6L505 197.3L502.4 197.2H479.6L477 197.3L474.7 197.6L472.7 198.1L471.2 198.5L469.8 199.3L468.7 200L467.9 200.8L467.2 201.8L466.4 203L466 204.3L465.5 206L465.2 208.1L465.1 210.4L465.2 212.2L465.5 213.8L466 215.1L466.6 216.2L467.4 217.3L468.4 218.4L469.7 219.3L471.3 220.2L473.2 221L475.6 221.9L478.4 222.5L509.9 229.7L510.2 229.8L513.2 230.7L513.7 230.8L516.5 231.9L517 232.1L519.5 233.2L520.1 233.6L522.3 234.9L522.9 235.3L525 236.7L525.5 237.2L527.3 238.8L527.7 239.4L529.2 241.2L529.7 241.8L530.9 243.8L531.4 244.5L532.2 246.7L532.6 247.4L533.2 249.7L533.4 250.4L533.8 252.7L533.9 253.4L534 256V256.6L533.9 259.7L533.8 260.2L533.4 263.1L533.3 263.7L532.7 266.2L532.5 267L531.6 269.3L531.3 270.1L530 272.2L529.6 272.9L528.1 274.7L527.5 275.4L525.8 276.9L525 277.5L523.2 278.7L522.3 279.2L520.1 280.1L519.3 280.4L516.9 281.1L516.1 281.2L513.5 281.6L512.9 281.7L510 281.8H509.7H483.1H482.9L480.1 281.7H479.7L477 281.5L476.5 281.4L473.8 281L473.5 280.9L470.8 280.3L470.4 280.1L467.9 279.3L467.5 279.2L465.1 278.1L464.6 278L462.3 276.8L461.9 276.5L459.7 275.2L459.3 274.9L457.1 273.4L456.8 273.1L454.6 271.4L454.4 271.2L452.3 269.3L460.8 260.3L462.6 262L464.4 263.5L466.2 264.8L468 265.9L470 266.8L471.9 267.6L474.1 268.3L476.1 268.8L478.4 269.1L480.7 269.4L483.3 269.5H509.6L512 269.4L514 269.1L515.5 268.7L516.9 268.1L518 267.5L518.8 266.6L519.5 265.6L520.3 264.4L520.9 263L521.2 261L521.6 258.9L521.7 256.3L521.6 254.5L521.3 252.8L520.9 251.3L520.3 249.9L519.5 248.7L518.6 247.5L517.4 246.4L515.9 245.3L514.1 244.4L512 243.4L509.7 242.5L507 241.7L475.6 234.6L472.5 233.7L472 233.6L469.1 232.8L468.6 232.5L466.1 231.4L465.5 231.1L463.2 229.8L462.6 229.4L460.6 227.9L459.9 227.3L458.3 225.7L457.7 225L456.4 223.2L455.8 222.4L454.8 220.3L454.5 219.5L453.8 217.3L453.5 216.4L453 214.1L452.9 213.3L452.8 210.7V210.1L452.9 207.2V206.6L453.3 204.1L453.4 203.4L454 201L454.2 200.2L455.1 198.1L455.4 197.3L456.7 195.4L457.1 194.5L458.5 192.9L459.1 192.1L460.6 190.7L461.4 190.1L463.2 188.9L463.9 188.4L466.1 187.4L466.8 187L469.1 186.2L469.7 186.1L472.3 185.5L472.9 185.4L475.6 185H476.2L479.3 184.9H479.5H502.5H502.7L505.6 185H506.1L508.9 185.4H509.4L512 185.8L512.6 186L515.1 186.7L515.7 186.9L517.8 187.8L518.4 188L520.5 189.1L521.1 189.6ZM596.3 224.8V237.1H552.9V269.5H613.2V281.8H546.7L544.8 281.6L543.1 280.6L541.8 279.3L540.8 277.6L540.6 275.7V191L540.8 189.1L541.8 187.4L543.1 186.1L544.8 185.1L546.7 184.9H613.2V197.2H552.9V224.8ZM676 224.8V237.1H632.6V269.5H692.9V281.8H626.4L624.5 281.6L622.8 280.6L621.5 279.3L620.5 277.6L620.2 275.7V191L620.5 189.1L621.5 187.4L622.8 186.1L624.5 185.1L626.4 184.9H692.9V197.2H632.6V224.8ZM777.3 184.9V197.2H764.7V269.5H777.3V281.8H739.8V269.5H752.4V197.2H739.8V184.9ZM867.5 184.9V197.2H832.6V275.7H820.2V197.2H785.3V184.9Z","M119.1 343.2 118.3 343.9 119.4 344.3 119.9 344.6 121.3 345.3 121.7 345.7 123 346.6 123.4 347 124.5 348.1 124.9 348.6 125.8 349.8 126.2 350.3 126.9 351.8 127.1 352.3 127.7 353.8 127.9 354.3 128.3 356.1 128.4 356.5 128.6 358.4V358.7L128.7 360.7V360.9V363.5V363.6L128.6 365.8V366.1L128.4 368.1L128.3 368.5L127.9 370.3L127.7 370.8L127.2 372.4L126.9 372.9L126.2 374.4L125.9 374.9L125 376.2L124.6 376.7L123.5 377.8L123.1 378.3L121.8 379.3L121.4 379.6L119.9 380.6L119.4 380.8L117.9 381.5L117.4 381.7L115.7 382.2L115.3 382.4L113.4 382.7L113 382.8L110.9 383H110.6L108.4 383.1H108.2H75.8V378.8H71.5V319.2L71.7 317.8L72.4 316.6L73.3 315.7L74.5 315L75.8 314.8H103.1H103.3L105.6 314.9H105.9L108.1 315.2H108.5L110.5 315.6L110.9 315.7L112.7 316.2L113.2 316.4L114.8 317.1L115.4 317.3L116.7 318.2L117.3 318.5L118.5 319.4L119 319.9L120 321.1L120.5 321.6L121.3 322.8L121.7 323.4L122.3 324.9L122.6 325.5L123 327.1L123.2 327.6L123.4 329.3L123.5 329.8L123.6 331.7V332.2L123.4 334.1L123.4 334.8L123 336.5L122.8 337.1L122.2 338.7L121.9 339.4L121.1 340.8L120.6 341.4L119.6 342.7ZM102.2 350.8H80.2V374.4H108.1L110.1 374.4L111.8 374.2L113.3 373.8L114.6 373.5L115.7 373L116.5 372.4L117.3 371.8L118 371L118.6 370.3L119 369.2L119.4 368.1L119.8 366.8L119.9 365.2L120 363.4V361L119.9 359.3L119.8 357.8L119.4 356.6L119.1 355.6L118.6 354.7L118.1 353.9L117.4 353.3L116.6 352.7L115.8 352.1L114.7 351.7L113.4 351.3L111.9 351L110.2 350.9L108.1 350.8H106.5ZM103 323.5H80.2V342.1H102.2H105.2L110.9 338.5L112.3 337.7L113.1 336.9L113.7 336.1L114.2 335.3L114.6 334.3L114.8 333.2L114.9 332L114.8 330.5L114.7 329.3L114.3 328.3L113.9 327.4L113.5 326.8L112.9 326.1L112.1 325.5L111.2 325L110.1 324.5L108.7 324.1L107.1 323.8L105.2 323.6ZM172.6 342.9V351.6H142V374.4H184.5V383.1H137.7L136.3 383L135.1 382.3L134.2 381.3L133.5 380.1L133.3 378.8V319.2L133.5 317.8L134.2 316.6L135.1 315.7L136.3 315L137.7 314.8H184.5V323.5H142V342.9ZM192.1 315 193.4 314.8H240.3V323.5H197.8V342.9H228.3V351.6H197.8V378.8H189.1V319.2L189.3 317.8L189.9 316.6L190.9 315.7ZM266.1 314.8H266.2H283.3H283.4L285.3 314.9H285.7L287.5 315.2L287.9 315.3L289.6 315.7L290.1 315.8L291.7 316.4L292.1 316.5L293.6 317.2L294.1 317.5L295.5 318.3L295.9 318.6L297.3 319.6L297.6 319.9L298.9 321.1L299.1 321.2L303.4 325.5L303.9 326.1L304.8 327.4L305.1 327.9L305.8 329.3L306 329.8L306.7 331.4L306.8 331.9L307.3 333.7L307.4 334.1L307.7 336L307.8 336.4L308 338.6V338.9L308 341.2V341.3V360.9V361.1L308 363.2V363.5L307.7 365.5V365.9L307.4 367.8L307.3 368.1L306.8 369.9L306.6 370.3L306 371.9L305.8 372.3L305.1 373.8L304.8 374.3L303.9 375.5L303.5 376L302.5 377.2L302.1 377.6L300.9 378.6L300.5 379L299.2 379.9L298.8 380.1L297.2 380.9L296.8 381.1L295.2 381.7L294.8 381.9L293.1 382.4L292.7 382.4L290.8 382.8H290.4L288.5 383H288.1L286 383.1H285.8H269.6H269.5L267.6 383H267.2L265.4 382.8L265 382.7L263.3 382.3L262.8 382.2L261.2 381.6L260.8 381.4L259.2 380.7L258.8 380.5L257.4 379.6L256.9 379.4L255.6 378.4L255.2 378.1L254 376.9L253.8 376.7L249.5 372.5L249 371.9L248.1 370.6L247.8 370.1L247.1 368.7L246.9 368.1L246.2 366.5L246.1 366.1L245.6 364.3L245.5 363.9L245.2 361.9L245.1 361.6L244.9 359.4V359.1L244.9 356.8V356.6V337.1V336.9L244.9 334.8V334.5L245.1 332.5L245.2 332.1L245.5 330.3L245.6 329.8L246.1 328.1L246.2 327.7L246.8 326.1L247 325.7L247.7 324.2L247.9 323.8L248.9 322.5L249.1 322.1L250.1 320.9L250.5 320.5L251.7 319.4L252.1 319.1L253.3 318.2L253.8 317.9L255.2 317.1L255.6 316.9L257.1 316.3L257.5 316.1L259.2 315.6L259.6 315.5L261.4 315.2H261.8L263.7 314.9H264ZM266.3 323.5 264.4 323.6 262.9 323.8 261.5 324 260.2 324.4 259.2 324.9 258.1 325.4 257.4 326 256.6 326.7 255.9 327.4 255.3 328.3 254.8 329.4 254.4 330.6 254.1 332 253.8 333.5 253.6 335.2 253.5 337.1V356.6L253.6 358.7L253.8 360.6L254.1 362.3L254.5 363.6L254.9 364.9L255.4 365.8L255.9 366.6L259.8 370.5L261 371.5L262 372.3L263.1 372.9L264.2 373.5L265.5 373.8L266.7 374.2L268.1 374.4L269.7 374.4H285.7L287.7 374.4L289.4 374.2L290.9 373.9L292.3 373.5L293.5 373.1L294.5 372.6L295.4 371.9L296.1 371.2L296.8 370.4L297.5 369.6L298 368.6L298.4 367.4L298.8 366L299.1 364.5L299.3 362.8L299.4 360.8V341.4L299.3 339.3L299.1 337.4L298.8 335.7L298.4 334.3L298 333.1L297.5 332.1L297 331.4L293.1 327.4L291.9 326.4L290.9 325.7L289.8 325.1L288.7 324.5L287.4 324.1L286.2 323.8L284.8 323.6L283.2 323.5ZM337.2 354.2H321.3V378.8H312.6V319.2L312.8 317.8L313.5 316.6L314.4 315.7L315.6 315L317 314.8H347.6H347.8L349.9 314.9H350.3L352.2 315.2L352.7 315.3L354.5 315.7L355 315.8L356.6 316.4L357.1 316.6L358.5 317.3L359.1 317.7L360.4 318.5L360.9 318.9L362 319.9L362.4 320.5L363.4 321.7L363.7 322.2L364.5 323.6L364.7 324.1L365.3 325.7L365.5 326.2L365.9 327.9L366 328.4L366.4 330.2V330.6L366.4 332.6V332.8V336.2V336.4L366.4 338.4L366.3 338.9L366 340.7L365.9 341.2L365.5 342.9L365.3 343.4L364.7 345L364.4 345.5L363.6 346.9L363.2 347.5L362.2 348.6L361.8 349.2L360.6 350.2L360.1 350.6L358.7 351.5L358.2 351.7L356.6 352.5L356.1 352.6L354.4 353.2L353.9 353.3L352.1 353.8L351.6 353.8L349.6 354.1H349.2H348.9L368.7 375.9L362.3 381.7ZM347.5 323.5H321.3V345.5H346.7L348.7 345.4L350.4 345.2L351.9 344.9L353.2 344.5L354.2 344L355 343.4L355.7 342.9L356.3 342.2L356.7 341.3L357.2 340.4L357.5 339.2L357.7 337.8L357.8 336.1V332.9L357.7 331.2L357.5 329.7L357.2 328.5L356.8 327.6L356.3 326.8L355.8 326.1L355.2 325.5L354.4 325L353.5 324.5L352.3 324.1L351 323.8L349.4 323.6ZM412.6 342.9V351.6H382V374.4H424.5V383.1H377.7L376.3 383L375.1 382.3L374.2 381.3L373.5 380.1L373.3 378.8V319.2L373.5 317.8L374.2 316.6L375.1 315.7L376.3 315L377.7 314.8H424.5V323.5H382V342.9ZM483.9 314.8V323.5H475.1V374.4H483.9V383.1H457.6V374.4H466.4V323.5H457.6V314.8ZM547.5 314.8V323.5H522.9V378.8H514.2V323.5H489.6V314.8ZM619.8 342.9V351.6H589.2V374.4H631.7V383.1H584.8L583.5 383L582.3 382.3L581.4 381.3L580.7 380.1L580.5 378.8V319.2L580.7 317.8L581.4 316.6L582.3 315.7L583.5 315L584.8 314.8H631.7V323.5H589.2V342.9ZM643.7 381.6 637 376 660.1 348.6 636.3 322.1 642.7 316.3 665.7 341.9 687.3 316.4 693.9 322 671.6 348.4 696.4 375.9 689.9 381.7 666 355.1ZM727.4 314.8V323.5H718.5V374.4H727.4V383.1H701V374.4H709.8V323.5H701V314.8ZM781.7 319 786.7 322.4 782 329.6 776.9 326.2H776.8L775.7 325.4L774.6 324.9L773.5 324.4L772.3 324L770.8 323.8L769.1 323.6L767.2 323.5H751.2L749.4 323.6L747.7 323.8L746.4 324.1L745.3 324.5L744.3 325L743.6 325.5L743 326.1L742.5 326.8L741.9 327.6L741.6 328.5L741.3 329.7L741.1 331.2L741 332.8L741.1 334.1L741.3 335.2L741.6 336.1L742 336.9L742.6 337.7L743.3 338.4L744.2 339.1L745.3 339.7L746.7 340.3L748.4 340.9L750.4 341.3L772.5 346.4L772.8 346.5L774.9 347.1L775.2 347.2L777.2 348L777.5 348.1L779.3 348.9L779.7 349.2L781.3 350.1L781.7 350.3L783.2 351.4L783.5 351.7L784.8 352.8L785.1 353.2L786.1 354.5L786.5 354.9L787.3 356.3L787.7 356.8L788.3 358.4L788.5 358.9L788.9 360.5L789.1 361L789.4 362.6L789.5 363.1L789.5 364.9V365.3L789.5 367.5L789.4 367.9L789.1 369.9L789 370.4L788.6 372.1L788.4 372.7L787.8 374.3L787.6 374.9L786.7 376.3L786.4 376.8L785.4 378.1L784.9 378.6L783.8 379.6L783.2 380.1L781.9 380.9L781.3 381.3L779.7 381.9L779.2 382.1L777.5 382.6L776.9 382.7L775.1 383L774.6 383L772.6 383.1H772.4H753.7H753.5L751.6 383H751.3L749.4 382.9L749 382.8L747.1 382.5L746.9 382.4L745 382L744.8 381.9L743 381.3L742.7 381.3L741 380.5L740.7 380.4L739 379.6L738.7 379.4L737.2 378.4L736.9 378.3L735.4 377.2L735.1 377L733.6 375.8L733.4 375.6L732 374.3L737.9 368L739.2 369.2L740.5 370.2L741.8 371.1L743.1 371.9L744.4 372.6L745.8 373.1L747.3 373.6L748.8 373.9L750.4 374.2L752 374.4L753.8 374.4H772.3L774 374.4L775.4 374.2L776.5 373.8L777.5 373.4L778.2 373L778.8 372.4L779.3 371.7L779.8 370.9L780.3 369.8L780.5 368.5L780.8 367L780.9 365.2L780.8 363.9L780.6 362.7L780.3 361.6L779.8 360.6L779.3 359.8L778.6 358.9L777.8 358.2L776.8 357.4L775.5 356.7L774 356.1L772.4 355.5L770.5 354.9L748.4 349.8L746.2 349.2L745.9 349.2L743.8 348.6L743.5 348.4L741.7 347.6L741.3 347.4L739.6 346.5L739.2 346.2L737.9 345.2L737.3 344.7L736.2 343.6L735.8 343.1L734.9 341.8L734.5 341.2L733.8 339.8L733.5 339.2L733 337.7L732.8 337.1L732.5 335.4L732.4 334.8L732.3 333.1V332.6L732.4 330.6V330.2L732.7 328.4L732.7 327.9L733.2 326.2L733.3 325.7L733.9 324.1L734.2 323.6L735 322.2L735.4 321.7L736.3 320.5L736.7 319.9L737.9 318.9L738.4 318.5L739.6 317.7L740.2 317.3L741.7 316.6L742.2 316.4L743.8 315.8L744.2 315.7L746 315.3L746.5 315.2L748.4 314.9H748.8L751 314.8H751.1H767.3H767.5L769.5 314.9H769.9L771.8 315.2H772.2L774 315.5L774.5 315.6L776.2 316.1L776.6 316.3L778.1 316.9L778.6 317.1L780 317.8L780.4 318.2ZM852 314.8V323.5H827.4V378.8H818.7V323.5H794.1V314.8ZM907.4 319 912.4 322.4 907.6 329.6 902.5 326.2H902.4L901.3 325.4L900.3 324.9L899.2 324.4L897.9 324L896.5 323.8L894.8 323.6L892.9 323.5H876.9L875 323.6L873.4 323.8L872 324.1L870.9 324.5L870 325L869.2 325.5L868.6 326.1L868.1 326.8L867.6 327.6L867.3 328.5L866.9 329.7L866.8 331.2L866.7 332.8L866.8 334.1L866.9 335.2L867.3 336.1L867.7 336.9L868.3 337.7L869 338.4L869.9 339.1L871 339.7L872.4 340.3L874.1 340.9L876 341.3L898.2 346.4L898.4 346.5L900.6 347.1L900.9 347.2L902.9 348L903.2 348.1L905 348.9L905.4 349.2L907 350.1L907.4 350.3L908.8 351.4L909.2 351.7L910.4 352.8L910.8 353.2L911.8 354.5L912.2 354.9L913 356.3L913.3 356.8L913.9 358.4L914.2 358.9L914.6 360.5L914.8 361L915 362.6L915.1 363.1L915.2 364.9V365.3L915.1 367.5L915 367.9L914.8 369.9L914.7 370.4L914.3 372.1L914.1 372.7L913.5 374.3L913.3 374.9L912.4 376.3L912.1 376.8L911 378.1L910.6 378.6L909.4 379.6L908.8 380.1L907.6 380.9L907 381.3L905.4 381.9L904.8 382.1L903.1 382.6L902.6 382.7L900.7 383L900.3 383L898.3 383.1H898.1H879.4H879.2L877.2 383H877L875 382.9L874.7 382.8L872.8 382.5L872.6 382.4L870.7 382L870.4 381.9L868.6 381.3L868.4 381.3L866.7 380.5L866.3 380.4L864.7 379.6L864.4 379.4L862.9 378.4L862.6 378.3L861.1 377.2L860.8 377L859.3 375.8L859.1 375.6L857.7 374.3L863.6 368L864.9 369.2L866.2 370.2L867.4 371.1L868.7 371.9L870.1 372.6L871.5 373.1L873 373.6L874.4 373.9L876 374.2L877.7 374.4L879.5 374.4H898L899.7 374.4L901.1 374.2L902.2 373.8L903.1 373.4L903.9 373L904.5 372.4L905 371.7L905.5 370.9L905.9 369.8L906.2 368.5L906.4 367L906.5 365.2L906.4 363.9L906.3 362.7L905.9 361.6L905.5 360.6L905 359.8L904.3 358.9L903.5 358.2L902.4 357.4L901.2 356.7L899.7 356.1L898.1 355.5L896.1 354.9L874.1 349.8L871.9 349.2L871.5 349.2L869.5 348.6L869.2 348.4L867.4 347.6L866.9 347.4L865.3 346.5L864.9 346.2L863.5 345.2L863 344.7L861.9 343.6L861.5 343.1L860.6 341.8L860.1 341.2L859.4 339.8L859.2 339.2L858.7 337.7L858.5 337.1L858.2 335.4L858.1 334.8L858 333.1V332.6L858.1 330.6V330.2L858.3 328.4L858.4 327.9L858.9 326.2L859 325.7L859.6 324.1L859.9 323.6L860.7 322.2L861.1 321.7L862 320.5L862.4 319.9L863.5 318.9L864 318.5L865.3 317.7L865.8 317.3L867.4 316.6L867.9 316.4L869.5 315.8L869.9 315.7L871.7 315.3L872.1 315.2L874.1 314.9H874.5L876.6 314.8H876.8H893H893.2L895.2 314.9H895.5L897.5 315.2H897.8L899.7 315.5L900.1 315.6L901.8 316.1L902.3 316.3L903.8 316.9L904.2 317.1L905.7 317.8L906.1 318.2ZM919.8 378.8V374.5H928.5V378.8Z"],"They see it":["M207.2 189.2V200.4H175.5V271.8H164.3V200.4H132.5V189.2ZM224.4 224.4H275.8V194.8H287V271.8H275.8V235.6H224.4V271.8H213.2V194.8H224.4ZM343.6 225.5V236.7H304.2V266.2H359V277.4H298.6L296.8 277.2L295.3 276.3L294.1 275.1L293.2 273.5L293 271.8V194.8L293.2 193.1L294.1 191.5L295.3 190.3L296.8 189.5L298.6 189.2H359V200.4H304.2V225.5ZM400.2 241.2 399 240.1 364.9 198.4 373.6 191.3 406 231H407.2L439.7 191.3L448.3 198.4L414.3 240.1L413.1 241.2L412.3 241.7V271.8H401.1V241.7ZM554.3 194.6 560.8 199 554.6 208.3 548 203.9H547.9L546.5 202.9L545.2 202.2L543.7 201.5L542.1 201.1L540.2 200.8L538 200.6L535.6 200.4H514.9L512.5 200.6L510.4 200.8L508.7 201.2L507.3 201.7L506 202.3L505.1 203L504.3 203.7L503.6 204.6L503 205.7L502.5 206.9L502.1 208.5L501.9 210.3L501.8 212.4L501.9 214.1L502.1 215.5L502.5 216.7L503.1 217.7L503.8 218.7L504.7 219.7L505.9 220.6L507.4 221.3L509.1 222.1L511.3 222.9L513.8 223.4L542.4 230L542.8 230.1L545.5 230.9L545.9 231L548.5 232L548.9 232.2L551.2 233.2L551.8 233.5L553.7 234.7L554.3 235.1L556.2 236.4L556.6 236.8L558.2 238.3L558.7 238.8L560 240.5L560.4 241L561.5 242.8L562 243.4L562.8 245.4L563.1 246.1L563.6 248.1L563.9 248.8L564.2 250.9L564.3 251.6L564.4 253.9V254.4L564.3 257.3L564.2 257.7L563.9 260.3L563.7 260.9L563.2 263.2L563 263.9L562.2 265.9L561.9 266.7L560.8 268.6L560.3 269.2L559 270.9L558.5 271.6L556.9 272.9L556.2 273.4L554.5 274.5L553.7 275L551.8 275.8L551 276.1L548.8 276.7L548.1 276.8L545.7 277.2L545.2 277.3L542.5 277.4H542.3H518.1H517.9L515.4 277.3H515.1L512.5 277L512.1 276.9L509.7 276.6L509.3 276.5L506.9 275.9L506.6 275.8L504.3 275.1L504 275L501.8 274L501.3 273.9L499.2 272.8L498.8 272.5L496.8 271.3L496.5 271.1L494.5 269.7L494.2 269.5L492.2 267.9L492 267.7L490.1 265.9L497.8 257.8L499.5 259.4L501.1 260.7L502.7 261.9L504.4 262.9L506.2 263.8L507.9 264.4L509.9 265.1L511.8 265.5L513.8 265.8L515.9 266.1L518.2 266.2H542.2L544.4 266.1L546.2 265.8L547.6 265.4L548.8 264.8L549.8 264.3L550.6 263.5L551.2 262.7L551.9 261.6L552.4 260.2L552.8 258.5L553.1 256.5L553.2 254.2L553.1 252.5L552.9 251L552.4 249.6L551.9 248.4L551.2 247.3L550.3 246.2L549.2 245.2L547.9 244.2L546.3 243.3L544.4 242.4L542.3 241.7L539.8 240.9L511.3 234.4L508.5 233.6L508 233.5L505.4 232.8L504.9 232.5L502.6 231.6L502.1 231.2L500 230.1L499.5 229.7L497.7 228.4L497 227.8L495.6 226.4L495.1 225.7L493.8 224.1L493.3 223.3L492.4 221.4L492.1 220.7L491.4 218.7L491.2 217.9L490.8 215.8L490.7 215.1L490.5 212.8V212.2L490.7 209.6V209L491 206.7L491.1 206.1L491.6 203.9L491.9 203.2L492.6 201.2L493 200.6L494.1 198.8L494.5 198L495.7 196.5L496.3 195.8L497.7 194.5L498.4 194L500 192.9L500.7 192.4L502.6 191.5L503.3 191.2L505.4 190.4L505.9 190.3L508.2 189.8L508.8 189.7L511.3 189.3H511.9L514.6 189.2H514.8H535.7H535.9L538.6 189.3H539L541.5 189.7H542L544.4 190.1L544.9 190.2L547.1 190.9L547.7 191.1L549.7 191.9L550.2 192.1L552.1 193.1L552.6 193.5ZM621 225.5V236.7H581.5V266.2H636.4V277.4H575.9L574.2 277.2L572.6 276.3L571.4 275.1L570.6 273.5L570.3 271.8V194.8L570.6 193.1L571.4 191.5L572.6 190.3L574.2 189.5L575.9 189.2H636.4V200.4H581.5V225.5ZM693.4 225.5V236.7H654V266.2H708.8V277.4H648.4L646.6 277.2L645.1 276.3L643.9 275.1L643 273.5L642.8 271.8V194.8L643 193.1L643.9 191.5L645.1 190.3L646.6 189.5L648.4 189.2H708.8V200.4H654V225.5ZM785.5 189.2V200.4H774.1V266.2H785.5V277.4H751.4V266.2H762.9V200.4H751.4V189.2ZM867.5 189.2V200.4H835.7V271.8H824.5V200.4H792.8V189.2Z","M119.2 338.8 118.4 339.5 119.4 339.9 119.9 340.1 121.4 340.9 121.8 341.2 123.1 342.2 123.5 342.6 124.6 343.7 125 344.2 125.9 345.4 126.2 345.9 127 347.4 127.2 347.9 127.8 349.4 127.9 349.9 128.4 351.6 128.5 352.1 128.7 353.9V354.3L128.8 356.3V356.5V359.1V359.2L128.7 361.4V361.7L128.5 363.7L128.4 364.1L127.9 365.9L127.8 366.4L127.3 368L127 368.5L126.2 370L126 370.5L125 371.9L124.7 372.4L123.6 373.5L123.2 373.9L121.9 374.9L121.5 375.3L120 376.2L119.5 376.5L118 377.1L117.5 377.3L115.8 377.8L115.3 378L113.5 378.3L113 378.4L111 378.7H110.6L108.4 378.8H108.2H75.8V374.4H71.5V314.7L71.7 313.4L72.4 312.2L73.3 311.2L74.5 310.5L75.8 310.4H103.1H103.3L105.7 310.5H105.9L108.2 310.7H108.5L110.6 311.1L111 311.2L112.8 311.7L113.3 311.9L114.9 312.6L115.4 312.9L116.8 313.7L117.4 314L118.6 315L119.1 315.5L120.1 316.6L120.5 317.1L121.4 318.4L121.7 319L122.4 320.4L122.7 321L123.1 322.7L123.3 323.2L123.5 324.9L123.6 325.4L123.7 327.3V327.8L123.5 329.6L123.4 330.3L123.1 332L122.9 332.7L122.3 334.3L122 334.9L121.1 336.4L120.7 337L119.7 338.3ZM102.3 346.4H80.2V370.1H108.2L110.1 370L111.8 369.8L113.4 369.5L114.6 369.1L115.8 368.6L116.6 368L117.4 367.4L118.1 366.7L118.7 365.9L119.1 364.9L119.5 363.8L119.8 362.4L120 360.9L120.1 359V356.6L120 354.9L119.8 353.4L119.5 352.2L119.2 351.2L118.7 350.3L118.1 349.5L117.5 348.9L116.7 348.3L115.8 347.7L114.7 347.3L113.5 346.9L111.9 346.6L110.2 346.4L108.2 346.4H106.5ZM103 319.1H80.2V337.7H102.3H105.3L111 334.1L112.3 333.2L113.2 332.5L113.8 331.7L114.3 330.8L114.6 329.9L114.9 328.8L115 327.5L114.9 326.1L114.7 324.9L114.4 323.8L114 323L113.5 322.3L112.9 321.6L112.2 321L111.2 320.5L110.1 320L108.8 319.7L107.1 319.3L105.3 319.2ZM172.7 338.5V347.2H142.1V370.1H184.6V378.8H137.8L136.4 378.6L135.2 377.9L134.3 377L133.6 375.8L133.4 374.4V314.7L133.6 313.4L134.3 312.2L135.2 311.2L136.4 310.5L137.8 310.4H184.6V319.1H142.1V338.5ZM239.9 315.7 245.9 320.8 240.2 327.4 234.4 322.4 233.3 321.6 232.2 321 231 320.4 229.7 319.9 228.1 319.6 226.4 319.3 224.6 319.2 222.5 319.1H210.7L208.9 319.2L207.2 319.3L205.9 319.6L204.6 319.9L203.5 320.4L202.5 320.9L201.7 321.5L200.9 322.1L200.3 322.8L199.7 323.6L199.2 324.6L198.8 325.7L198.5 327L198.2 328.4L198 330L197.9 331.9V357.3L198 359.1L198.2 360.8L198.5 362.1L198.8 363.4L199.2 364.5L199.7 365.5L200.3 366.3L200.9 367.1L201.7 367.7L202.5 368.3L203.5 368.8L204.6 369.2L205.9 369.6L207.2 369.8L208.9 370L210.7 370.1H222.5L224.6 370L226.3 369.8L228 369.5L229.4 369L230.8 368.4L232 367.8L233 367.1L234.2 366.1L234.3 366L240.2 360.9L245.9 367.5L240 372.5L238.6 373.7L238.3 374.1L236.7 375.1L236.3 375.3L234.7 376.2L234.3 376.5L232.6 377.1L232.1 377.3L230.3 377.8L229.8 378L227.9 378.3L227.5 378.4L225.3 378.7H225.1L222.8 378.8H222.6H210.7H210.5L208.4 378.7H208.2L206.2 378.5L205.9 378.4L204.1 378.1L203.7 378L202 377.6L201.6 377.4L200.1 376.8L199.7 376.6L198.2 375.9L197.8 375.6L196.5 374.8L196.2 374.4L195 373.4L194.6 373L193.6 371.9L193.3 371.5L192.4 370.2L192.2 369.8L191.4 368.4L191.2 367.9L190.6 366.4L190.4 366L190 364.4L189.9 363.9L189.6 362.1L189.5 361.8L189.3 359.8V359.6L189.3 357.5V357.4V331.8V331.6L189.3 329.6V329.3L189.5 327.3L189.6 327L189.9 325.2L190 324.8L190.4 323.2L190.6 322.7L191.2 321.2L191.4 320.8L192.2 319.3L192.4 318.9L193.3 317.6L193.6 317.3L194.6 316.1L195 315.7L196.2 314.7L196.5 314.4L197.8 313.5L198.2 313.3L199.7 312.5L200.1 312.3L201.6 311.7L202 311.6L203.7 311.1L204.1 311.1L205.9 310.7L206.2 310.6L208.2 310.5H208.4L210.5 310.4H210.7H222.6H222.7L225 310.5H225.2L227.4 310.6L227.7 310.7L229.8 311.1L230.1 311.1L232 311.6L232.3 311.7L234.1 312.3L234.4 312.4L236.1 313.2L236.5 313.4L237.9 314.2L238.4 314.5L239.6 315.5ZM306.7 375.9 300.7 358.3H264.9L258.7 375.9L250.5 373L269.2 320.1L269.4 319.8L270.3 317.9L270.6 317.3L271.6 315.7L272.1 315.2L273.4 313.9L274.1 313.4L275.5 312.3L276.2 312L277.9 311.2L278.6 311.1L280.6 310.6L281.2 310.5L283.3 310.4H283.6H290.4L291.7 310.5L292.9 311.1L293.9 312.2L294.5 313.3L314.9 373ZM277.9 321.9 277.3 323.2 268 349.6H297.7L287.3 319.1H283.7L282.1 319.2L280.9 319.4L280 319.8L279.2 320.4L278.6 321ZM319.5 354.8V314.7H328.2V354.7L328.3 356.7L328.4 358.4L328.7 359.9L329 361.4L329.4 362.6L329.9 363.8L330.5 364.8L331.1 365.6L331.9 366.4L332.7 367.2L333.5 367.8L334.5 368.4L335.7 368.9L336.9 369.3L338.4 369.6L339.9 369.9L341.6 370L343.6 370.1H354.5L356.5 370L358.2 369.9L359.7 369.6L361.1 369.3L362.4 368.9L363.5 368.4L364.6 367.8L365.4 367.2L366.2 366.4L366.9 365.6L367.5 364.8L368.1 363.8L368.6 362.6L369.1 361.4L369.4 359.9L369.7 358.4L369.8 356.7L369.8 354.7V314.7H378.5V354.8V354.9L378.5 357V357.3L378.3 359.3V359.6L377.9 361.5L377.9 361.8L377.4 363.6L377.3 363.9L376.8 365.5L376.7 366L376 367.4L375.8 367.8L375 369.2L374.8 369.6L373.9 370.9L373.6 371.3L372.6 372.5L372.2 372.8L371 373.8L370.7 374.1L369.4 375L369 375.3L367.6 376L367.2 376.2L365.8 376.9L365.3 377.1L363.7 377.6L363.4 377.7L361.6 378.1L361.2 378.2L359.4 378.5H359.1L357.1 378.7H356.8L354.7 378.8H354.6H343.5H343.4L341.3 378.7H341L339 378.5H338.7L336.8 378.2L336.5 378.1L334.7 377.7L334.4 377.6L332.8 377.1L332.3 376.9L330.9 376.2L330.5 376L329.1 375.3L328.7 375L327.4 374.1L327 373.8L325.8 372.8L325.5 372.5L324.5 371.3L324.2 370.9L323.3 369.6L323 369.2L322.3 367.8L322.1 367.4L321.4 366L321.2 365.5L320.7 363.9L320.6 363.6L320.2 361.8L320.1 361.5L319.8 359.6V359.3L319.6 357.3V357L319.5 354.9ZM432.9 314.6 438 318 433.2 325.1 428.1 321.7H428L426.9 321L425.9 320.4L424.8 319.9L423.5 319.6L422 319.3L420.3 319.2L418.4 319.1H402.4L400.5 319.2L398.9 319.3L397.6 319.7L396.4 320L395.5 320.5L394.7 321L394.1 321.6L393.6 322.3L393.1 323.2L392.8 324.1L392.4 325.3L392.3 326.7L392.2 328.4L392.3 329.6L392.4 330.8L392.8 331.7L393.2 332.5L393.8 333.2L394.5 334L395.4 334.7L396.5 335.3L397.9 335.9L399.6 336.5L401.6 336.9L423.7 342L424 342.1L426.1 342.7L426.5 342.8L428.4 343.5L428.8 343.7L430.6 344.5L431 344.7L432.5 345.7L432.9 345.9L434.4 347L434.7 347.3L436 348.4L436.3 348.8L437.4 350.1L437.7 350.5L438.6 351.9L438.9 352.4L439.5 353.9L439.8 354.5L440.2 356.1L440.4 356.6L440.6 358.2L440.7 358.7L440.8 360.5V360.9L440.7 363.2L440.6 363.5L440.4 365.5L440.3 366L439.8 367.8L439.7 368.3L439.1 369.9L438.8 370.5L438 371.9L437.6 372.5L436.6 373.7L436.2 374.2L435 375.3L434.4 375.7L433.1 376.5L432.5 376.9L431 377.6L430.4 377.7L428.7 378.2L428.2 378.3L426.3 378.6L425.9 378.7L423.8 378.8H423.6H404.9H404.7L402.8 378.7H402.5L400.5 378.5L400.2 378.4L398.3 378.2L398.1 378.1L396.2 377.7L395.9 377.6L394.1 377L393.9 376.9L392.2 376.1L391.8 376L390.2 375.2L389.9 375L388.3 374.1L388.1 373.9L386.6 372.8L386.3 372.6L384.8 371.4L384.6 371.3L383.1 369.9L389.1 363.6L390.4 364.8L391.7 365.8L392.9 366.7L394.2 367.5L395.6 368.2L397 368.7L398.5 369.2L399.9 369.6L401.6 369.8L403.2 370L405 370.1H423.6L425.3 370L426.6 369.8L427.7 369.5L428.7 369L429.4 368.6L430 368L430.6 367.3L431.1 366.5L431.5 365.5L431.7 364.1L432 362.6L432.1 360.8L432 359.5L431.8 358.3L431.5 357.2L431.1 356.3L430.6 355.4L429.9 354.5L429 353.8L428 353L426.7 352.3L425.3 351.6L423.6 351L421.7 350.5L399.6 345.4L397.4 344.8L397 344.7L395 344.1L394.7 344L392.9 343.2L392.4 342.9L390.8 342.1L390.4 341.8L389 340.7L388.5 340.3L387.4 339.2L387 338.7L386 337.4L385.6 336.8L384.9 335.4L384.7 334.8L384.2 333.2L384 332.6L383.7 331L383.6 330.4L383.5 328.6V328.2L383.6 326.2V325.7L383.8 323.9L383.9 323.4L384.3 321.7L384.5 321.2L385.1 319.7L385.4 319.2L386.2 317.8L386.6 317.2L387.5 316L387.9 315.5L389 314.5L389.5 314L390.8 313.2L391.3 312.9L392.9 312.2L393.4 311.9L395 311.3L395.4 311.2L397.2 310.8L397.6 310.7L399.6 310.5H400L402.2 310.4H402.3H418.5H418.7L420.7 310.5H421.1L423 310.7H423.4L425.3 311.1L425.7 311.1L427.4 311.7L427.8 311.8L429.4 312.4L429.8 312.6L431.2 313.4L431.7 313.7ZM484.7 338.5V347.2H454.1V370.1H496.6V378.8H449.7L448.4 378.6L447.2 377.9L446.2 377L445.6 375.8L445.4 374.4V314.7L445.6 313.4L446.2 312.2L447.2 311.2L448.4 310.5L449.7 310.4H496.6V319.1H454.1V338.5ZM557.1 350.7 556.1 349.9 529.7 317.5 536.5 312 561.6 342.8H562.5L587.7 312L594.4 317.5L568 349.9L567.1 350.7L566.5 351V374.4H557.8V351ZM620.3 310.4H620.4H637.5H637.7L639.5 310.5H640L641.8 310.7L642.2 310.8L643.9 311.2L644.3 311.3L645.9 311.9L646.4 312.1L647.9 312.8L648.3 313L649.8 313.9L650.2 314.1L651.6 315.2L651.9 315.4L653.2 316.6L653.3 316.8L657.6 321L658.1 321.6L659.1 322.9L659.3 323.4L660.1 324.9L660.3 325.4L660.9 327L661 327.4L661.5 329.2L661.6 329.6L662 331.6L662 331.9L662.2 334.2V334.4L662.3 336.7V336.9V356.5V356.7L662.2 358.8V359.1L662 361.1V361.5L661.6 363.4L661.5 363.8L661 365.5L660.9 365.9L660.3 367.5L660.1 367.9L659.3 369.5L659.1 369.9L658.1 371.2L657.8 371.6L656.8 372.8L656.3 373.2L655.1 374.2L654.7 374.6L653.4 375.5L653 375.8L651.5 376.5L651 376.7L649.4 377.3L649.1 377.5L647.3 378L647 378.1L645.1 378.4H644.7L642.7 378.7H642.4L640.2 378.8H640H623.8H623.7L621.8 378.7H621.4L619.6 378.4L619.2 378.3L617.5 377.9L617 377.8L615.4 377.2L615 377.1L613.4 376.4L613 376.1L611.6 375.3L611.1 375L609.8 374L609.4 373.7L608.2 372.5L608 372.4L603.7 368.1L603.2 367.5L602.3 366.2L602 365.7L601.3 364.3L601.1 363.8L600.4 362.1L600.3 361.7L599.8 359.9L599.7 359.5L599.4 357.5L599.3 357.2L599.1 355V354.7L599 352.4V352.2V332.6V332.5L599.1 330.3V330.1L599.3 328L599.4 327.7L599.7 325.8L599.8 325.4L600.2 323.7L600.4 323.3L601 321.6L601.2 321.2L601.8 319.8L602.1 319.3L603 318.1L603.3 317.6L604.3 316.4L604.7 316L605.9 315L606.3 314.6L607.5 313.7L608 313.4L609.4 312.7L609.8 312.4L611.3 311.8L611.7 311.7L613.4 311.1L613.8 311.1L615.6 310.7H616L617.9 310.5H618.2ZM620.5 319.1 618.6 319.2 617.1 319.3 615.7 319.6 614.4 319.9 613.4 320.4 612.3 321 611.6 321.5 610.8 322.2 610.1 323 609.5 323.8 609 325 608.6 326.2 608.2 327.5 608 329.1 607.8 330.8 607.7 332.7V352.2L607.8 354.3L608 356.2L608.2 357.9L608.7 359.2L609.1 360.5L609.6 361.5L610.1 362.2L614 366.1L615.2 367.2L616.2 367.9L617.3 368.5L618.4 369.1L619.7 369.5L620.9 369.8L622.3 370L623.9 370.1H640L641.9 370L643.6 369.8L645.2 369.6L646.5 369.1L647.7 368.7L648.7 368.2L649.6 367.5L650.4 366.8L651 366.1L651.7 365.2L652.2 364.2L652.7 363L653.1 361.6L653.3 360.1L653.5 358.4L653.6 356.4V337L653.5 334.8L653.3 333L653.1 331.3L652.7 329.9L652.2 328.6L651.7 327.7L651.2 326.9L647.3 323L646.2 322L645.2 321.2L644.1 320.6L642.9 320L641.7 319.7L640.4 319.3L639 319.2L637.4 319.1ZM666.9 354.8V314.7H675.6V354.7L675.7 356.7L675.8 358.4L676 359.9L676.4 361.4L676.8 362.6L677.3 363.8L677.9 364.8L678.5 365.6L679.3 366.4L680 367.2L680.9 367.8L681.9 368.4L683 368.9L684.3 369.3L685.8 369.6L687.3 369.9L689 370L691 370.1H701.9L703.8 370L705.5 369.9L707.1 369.6L708.5 369.3L709.8 368.9L710.9 368.4L711.9 367.8L712.8 367.2L713.5 366.4L714.3 365.6L714.9 364.8L715.5 363.8L716 362.6L716.4 361.4L716.8 359.9L717 358.4L717.1 356.7L717.2 354.7V314.7H725.9V354.8V354.9L725.8 357V357.3L725.7 359.3V359.6L725.3 361.5L725.2 361.8L724.8 363.6L724.7 363.9L724.2 365.5L724 366L723.4 367.4L723.2 367.8L722.4 369.2L722.2 369.6L721.2 370.9L721 371.3L719.9 372.5L719.6 372.8L718.4 373.8L718.1 374.1L716.8 375L716.4 375.3L715 376L714.6 376.2L713.1 376.9L712.7 377.1L711.1 377.6L710.7 377.7L708.9 378.1L708.6 378.2L706.7 378.5H706.5L704.4 378.7H704.2L702 378.8H702H690.9H690.8L688.6 378.7H688.4L686.3 378.5H686.1L684.2 378.2L683.9 378.1L682.1 377.7L681.7 377.6L680.1 377.1L679.7 376.9L678.2 376.2L677.8 376L676.5 375.3L676 375L674.8 374.1L674.4 373.8L673.2 372.8L672.9 372.5L671.9 371.3L671.6 370.9L670.7 369.6L670.4 369.2L669.6 367.8L669.5 367.4L668.8 366L668.6 365.5L668.1 363.9L668 363.6L667.6 361.8L667.5 361.5L667.2 359.6V359.3L667 357.3V357L666.9 354.9ZM762.5 378.8 761.1 378.6 759.9 377.9 759 377 758.3 375.8 758.1 374.4V314.7L758.3 313.4L759 312.2L759.9 311.2L761.1 310.5L762.5 310.4H789.8H789.9L792 310.5H792.2L794.2 310.6H794.5L796.4 311L796.7 311.1L798.6 311.5L798.9 311.6L800.7 312.1L800.9 312.2L802.6 312.9L803 313L804.6 313.8L805 314L806.5 314.8L806.7 315L808.3 316L808.5 316.3L810 317.4L810.2 317.6L811.6 318.9L811.8 319.1L813.1 320.5L813.2 320.7L814.5 322.2L814.8 322.7L815.6 324.1L815.9 324.4L816.5 325.9L816.6 326.3L817.2 327.9L817.4 328.3L817.8 330L817.9 330.3L818.3 332.2L818.3 332.5L818.6 334.4V334.7L818.8 336.8V337.1L818.8 339.4V339.5V350.5V350.6L818.8 352.8V353.1L818.6 355.2V355.4L818.3 357.4V357.7L817.9 359.6V359.8L817.4 361.6L817.3 362L816.7 363.7L816.6 363.9L816 365.5L815.8 365.9L815 367.3L814.8 367.7L813.9 369L813.6 369.3L812.7 370.6L812.4 370.9L811.3 372L811 372.3L809.8 373.3L809.5 373.6L808.2 374.5L807.8 374.8L806.4 375.5L806.1 375.7L804.6 376.4L804.3 376.5L802.6 377.1L802.3 377.2L800.6 377.7L800.3 377.8L798.5 378.2L798.2 378.2L796.3 378.5H796L794 378.7H793.7L791.6 378.8H791.5ZM766.8 370.1H791.4L793.4 370L795.1 369.9L796.9 369.6L798.4 369.3L799.7 369L801.1 368.4L802.2 367.9L803.3 367.2L804.3 366.6L805.2 365.8L806 365L806.7 364.1L807.4 363.1L808 361.9L808.5 360.7L809 359.3L809.4 357.8L809.7 356.2L810 354.5L810.1 352.6L810.2 350.5V339.5L810.1 337.4L810 335.4L809.7 333.7L809.4 332.1L809 330.8L808.5 329.5L808 328.4L807.5 327.4L806.6 326.3L805.5 325.1L804.4 324.1L803.2 323.1L802 322.3L800.7 321.5L799.3 320.9L798 320.4L796.5 319.9L794.9 319.5L793.3 319.2L791.6 319.2L789.7 319.1H766.8ZM849.9 310.4V319.1H841V370.1H849.9V378.8H823.5V370.1H832.3V319.1H823.5V310.4ZM858.8 378.8 857.5 378.6 856.3 377.9 855.3 377 854.7 375.8 854.5 374.4V314.7L854.7 313.4L855.3 312.2L856.3 311.2L857.5 310.5L858.8 310.4H886.1H886.2L888.3 310.5H888.6L890.6 310.6H890.9L892.8 311L893 311.1L894.9 311.5L895.2 311.6L897 312.1L897.3 312.2L899 312.9L899.3 313L901 313.8L901.3 314L902.8 314.8L903.1 315L904.6 316L904.9 316.3L906.3 317.4L906.6 317.6L908 318.9L908.1 319.1L909.4 320.5L909.6 320.7L910.9 322.2L911.2 322.7L912 324.1L912.2 324.4L912.9 325.9L913 326.3L913.6 327.9L913.7 328.3L914.2 330L914.3 330.3L914.6 332.2L914.7 332.5L914.9 334.4V334.7L915.1 336.8V337.1L915.2 339.4V339.5V350.5V350.6L915.1 352.8V353.1L914.9 355.2V355.4L914.7 357.4V357.7L914.3 359.6V359.8L913.7 361.6L913.7 362L913.1 363.7L913 363.9L912.3 365.5L912.1 365.9L911.4 367.3L911.1 367.7L910.3 369L910 369.3L909.1 370.6L908.7 370.9L907.7 372L907.4 372.3L906.2 373.3L905.8 373.6L904.5 374.5L904.2 374.8L902.7 375.5L902.4 375.7L901 376.4L900.6 376.5L899 377.1L898.7 377.2L897 377.7L896.6 377.8L894.8 378.2L894.6 378.2L892.6 378.5H892.3L890.3 378.7H890L887.9 378.8H887.8ZM863.2 370.1H887.7L889.7 370L891.5 369.9L893.2 369.6L894.7 369.3L896.1 369L897.5 368.4L898.6 367.9L899.7 367.2L900.6 366.6L901.6 365.8L902.3 365L903.1 364.1L903.8 363.1L904.4 361.9L904.9 360.7L905.4 359.3L905.7 357.8L906.1 356.2L906.3 354.5L906.4 352.6L906.5 350.5V339.5L906.4 337.4L906.3 335.4L906.1 333.7L905.7 332.1L905.4 330.8L904.9 329.5L904.4 328.4L903.9 327.4L902.9 326.3L901.8 325.1L900.7 324.1L899.6 323.1L898.3 322.3L897 321.5L895.7 320.9L894.3 320.4L892.9 319.9L891.2 319.5L889.6 319.2L887.9 319.2L886 319.1H863.2ZM919.8 374.4V370.1H928.5V374.4Z"],"Your taste is":["M107.5 266.7V263.5L127.4 261.2H135.9L155.8 263.5V266.7ZM122.3 266.7Q122.6 259.8 122.7 253.9Q122.8 247.9 122.9 242.1Q123 236.2 123 229.6Q123 223 123 214.6H140.4Q140.4 223 140.4 229.6Q140.4 236.2 140.4 242.1Q140.5 247.9 140.6 253.9Q140.8 259.8 140.9 266.7ZM128.5 230.8 90.2 149.2H109.4L139.2 213.8H137.5L137.9 212.8L166.3 149.2H171.9L134.7 230.8ZM81.5 152.4V149.2H125.5V152.4L106.4 154.7H97.5ZM150 152.4V149.2H181.9V152.4L168.1 154.2H164.4ZM208.9 269Q198 269 189.4 264Q180.7 259.1 175.7 249.7Q170.7 240.3 170.7 226.8Q170.7 213.4 175.9 203.8Q181 194.3 189.7 189.2Q198.3 184.1 208.9 184.1Q219.9 184.1 228.5 189.1Q237 194 242 203.4Q247.1 212.7 247.1 226.3Q247.1 239.6 241.9 249.2Q236.7 258.8 228 263.9Q219.4 269 208.9 269ZM208.9 264.9Q215.2 264.9 219.8 260.8Q224.4 256.7 226.8 248.1Q229.3 239.5 229.3 226.3Q229.3 213 226.8 204.7Q224.4 196.3 219.8 192.2Q215.2 188.2 208.9 188.2Q202.6 188.2 197.9 192.3Q193.3 196.5 190.8 205Q188.4 213.6 188.4 226.8Q188.4 239.9 190.8 248.4Q193.3 256.8 197.9 260.9Q202.6 264.9 208.9 264.9ZM284.9 269Q274.6 269 268.9 262.8Q263.1 256.6 263.2 242.6L263.5 191.3L267.7 196.5L252.3 193.3V190.4L278.5 184.1L280.3 185.6L279.6 208.4V241.6Q279.6 251.7 282.8 255.2Q285.9 258.6 292.6 258.6Q296.3 258.6 300.1 257.3Q303.8 255.9 307.7 253Q311.6 250.2 315.4 246.1L316.5 250.6H315.2Q311.8 255.4 307.1 259.7Q302.4 263.9 296.9 266.5Q291.3 269 284.9 269ZM313.5 268.6V251.4V250.9V195.7L301.8 193.3V190.4L328.7 184.1L330.5 185.6L329.8 208.4V261.9L340.6 263.5V266.7ZM345.6 266.7V263.5L361.8 261.2H368.8L386.8 263.5V266.7ZM356.6 266.7Q357 262.4 357.1 255.8Q357.2 249.2 357.3 242.2Q357.4 235.2 357.4 229.4V222.4Q357.4 217.2 357.3 213.1Q357.3 209.1 357.2 205.5Q357.1 201.9 356.9 198.2L344.9 195.2V192.5L371.9 184.1L373.7 185.7V211V211.6V229.4Q373.7 235.2 373.8 242.2Q373.9 249.2 374.1 255.8Q374.2 262.4 374.5 266.7ZM372.6 220.5 370.3 211.2H372.8Q375.7 202.1 379.6 196.2Q383.5 190.2 388.3 187.2Q393 184.1 398.5 184.1Q402.9 184.1 406.1 186.2Q409.3 188.4 410.3 193.1Q410.1 198 406.9 200.6Q403.8 203.2 399.8 203.2Q396.6 203.2 393.8 201.6Q391.1 200.1 388.7 196.7L384.9 192L391 191.6Q385.8 194.2 380.5 201.9Q375.1 209.5 372.6 220.5ZM470.2 191.1V186.4H498.4V191.1ZM481.1 269Q471.9 269 466.5 264.1Q461.1 259.3 461.1 249.5Q461.1 244.3 461.1 240.1Q461.1 235.8 461.1 229.5L461.5 191.1H449.1V187.9L467.3 184.7L461.1 188.6L472.9 159.6H478.4L477.7 188.6V189.7V248.6Q477.7 255.3 480.4 258Q483.1 260.8 487.4 260.8Q491 260.8 493.7 259.4Q496.5 258 498.9 255.2L501 257Q499.2 260.8 496.5 263.4Q493.9 266.1 490.2 267.5Q486.4 269 481.1 269ZM526.3 269Q517.4 269 511.4 263.8Q505.5 258.7 505.5 249Q505.5 243.6 507.8 239Q510.1 234.3 516.1 230.2Q522.1 226 533.1 222.5Q536 221.6 539.8 220.5Q543.7 219.4 548.5 218.1Q553.4 216.8 558.9 215.5V218.7Q550.8 221.1 545.3 222.8Q539.9 224.5 537.3 225.7Q531 228.4 527.7 231.5Q524.3 234.6 523 238Q521.7 241.3 521.7 245.1Q521.7 252.5 525.3 255.8Q528.8 259 534.1 259Q537.6 259 540.5 258.2Q543.5 257.4 546.9 255.1Q550.3 252.8 554.9 248.2L556.3 255H551Q547.4 260 543.5 263.2Q539.6 266.3 535.3 267.6Q531 269 526.3 269ZM565.2 268.5Q557.8 268.5 554 264.7Q550.2 260.9 549.8 254.1V253.7V211.7Q549.8 203 548.3 198.1Q546.8 193.1 543.5 191Q540.3 188.9 534.8 188.9Q531.7 188.9 528.8 189.7Q525.9 190.4 522.9 191.6L527.9 187.7L525.4 201.3Q524.8 206.6 522.2 209Q519.6 211.4 516.1 211.4Q512.7 211.4 510.9 209.6Q509.1 207.7 508.5 204.3Q510 195.2 518.8 189.7Q527.5 184.1 540.4 184.1Q549.4 184.1 555.1 187.2Q560.8 190.3 563.5 196.7Q566.2 203.1 566.2 213.3V252.7Q566.2 257.2 567.5 258.9Q568.9 260.6 571.1 260.6Q573.2 260.6 574.7 259.7Q576.2 258.7 578.3 256.3L580.3 257.9Q578.4 262.6 574.7 265.5Q570.9 268.5 565.2 268.5ZM610 269Q602.4 269 596.8 267.3Q591.1 265.6 585 262.4L586.1 240.3H588.9L597 263.9H591V260.5Q595.3 262.9 599.5 264.1Q603.8 265.3 609.9 265.3Q615.5 265.3 619.3 263.3Q623 261.4 625 258Q626.9 254.6 626.9 250.5Q626.9 243.5 622 240Q617.1 236.6 610.6 233.8L605.6 231.7Q600.7 229.5 596.1 226.7Q591.5 223.9 588.5 219.5Q585.6 215.1 585.6 208.2Q585.6 201.3 588.7 195.9Q591.9 190.5 598.1 187.3Q604.3 184.1 613.6 184.1Q620.3 184.1 625.5 185.7Q630.8 187.2 636 190.2L635.3 210.7H632.4L624.6 188.9H631.3V193.8Q627.3 190.6 623.1 189.3Q619 188 613.6 188Q606 188 602 191.7Q597.9 195.4 597.9 201.3Q597.9 208.1 602.7 211.7Q607.4 215.2 613.9 218L618.8 220.1Q624.1 222.4 628.9 225.1Q633.8 227.9 636.8 232.4Q639.9 236.9 639.9 244Q639.9 251.5 636.5 257.1Q633.1 262.7 626.4 265.8Q619.7 269 610 269ZM664.7 191.1V186.4H692.9V191.1ZM675.6 269Q666.4 269 661 264.1Q655.6 259.3 655.6 249.5Q655.6 244.3 655.6 240.1Q655.6 235.8 655.6 229.5L656 191.1H643.6V187.9L661.8 184.7L655.6 188.6L667.4 159.6H672.9L672.2 188.6V189.7V248.6Q672.2 255.3 674.9 258Q677.6 260.8 681.9 260.8Q685.5 260.8 688.2 259.4Q691 258 693.4 255.2L695.5 257Q693.7 260.8 691 263.4Q688.4 266.1 684.7 267.5Q680.9 269 675.6 269ZM738.9 269Q728.6 269 720.2 264.1Q711.7 259.3 706.8 250.1Q701.9 241 701.9 228.1Q701.9 214.4 707 204.6Q712.2 194.7 720.5 189.4Q728.8 184.1 738.5 184.1Q747.4 184.1 754.3 187.9Q761.2 191.8 765.1 198.6Q769 205.4 769 214.6Q769 217.4 768.7 219.3Q768.5 221.3 768 223.1H708.3V219H743.9Q749.7 219 752 216.8Q754.2 214.5 754.2 209Q754.2 202.3 752.4 197.7Q750.5 193.1 747 190.7Q743.5 188.3 738.7 188.3Q733.7 188.3 729.1 191.8Q724.6 195.4 721.8 203.3Q719 211.3 719 224.6Q719 235.3 722.4 243Q725.8 250.6 731.6 254.6Q737.5 258.6 745 258.6Q752.2 258.6 757.6 255.6Q763 252.6 767 247.6L769.5 249.3Q766.4 256.2 761.7 260.5Q757 264.8 751.2 266.9Q745.5 269 738.9 269ZM816.9 266.7V263.5L833.1 261.2H840.1L856 263.5V266.7ZM827.9 266.7Q828.3 262.4 828.4 255.8Q828.5 249.2 828.6 242.2Q828.7 235.2 828.7 229.4V222.4Q828.7 214.6 828.7 209.2Q828.6 203.9 828.2 198.2L816.2 195.2V192.5L843.9 184.1L845.7 185.7L845 208.4V229.4Q845 235.2 845.1 242.2Q845.2 249.2 845.4 255.8Q845.6 262.4 845.8 266.7ZM836.6 167.6Q832.2 167.6 829.1 164.8Q826 162 826 157.2Q826 152.5 829.1 149.7Q832.2 146.9 836.6 146.9Q841.1 146.9 844.1 149.7Q847.1 152.5 847.1 157.2Q847.1 162 844.1 164.8Q841.1 167.6 836.6 167.6ZM888.6 269Q881 269 875.4 267.3Q869.7 265.6 863.6 262.4L864.7 240.3H867.5L875.6 263.9H869.6V260.5Q873.9 262.9 878.1 264.1Q882.4 265.3 888.5 265.3Q894.1 265.3 897.8 263.3Q901.6 261.4 903.6 258Q905.5 254.6 905.5 250.5Q905.5 243.5 900.6 240Q895.7 236.6 889.2 233.8L884.2 231.7Q879.3 229.5 874.7 226.7Q870 223.9 867.1 219.5Q864.2 215.1 864.2 208.2Q864.2 201.3 867.3 195.9Q870.5 190.5 876.7 187.3Q882.9 184.1 892.2 184.1Q898.8 184.1 904.1 185.7Q909.4 187.2 914.6 190.2L913.9 210.7H910.9L903.2 188.9H909.9V193.8Q905.9 190.6 901.7 189.3Q897.5 188 892.2 188Q884.6 188 880.6 191.7Q876.5 195.4 876.5 201.3Q876.5 208.1 881.3 211.7Q886 215.2 892.5 218L897.4 220.1Q902.7 222.4 907.5 225.1Q912.4 227.9 915.4 232.4Q918.5 236.9 918.5 244Q918.5 251.5 915.1 257.1Q911.7 262.7 905 265.8Q898.3 269 888.6 269Z","M95.8 377.7Q88 377.7 82.7 373.1Q77.5 368.6 77.5 360.1Q77.5 355.4 79.5 351.2Q81.6 347.1 86.9 343.5Q92.1 339.9 101.9 336.8Q104.4 336 107.8 335Q111.1 334 115.4 332.9Q119.7 331.7 124.5 330.6V333.4Q117.4 335.5 112.6 337Q107.8 338.6 105.5 339.6Q100 342 97.1 344.7Q94.1 347.4 93 350.4Q91.8 353.3 91.8 356.6Q91.8 363.2 94.9 366Q98.1 368.9 102.7 368.9Q105.8 368.9 108.4 368.2Q111 367.4 114 365.4Q117 363.4 121 359.4L122.3 365.4H117.6Q114.4 369.8 111 372.5Q107.5 375.3 103.8 376.5Q100 377.7 95.8 377.7ZM130.1 377.2Q123.6 377.2 120.2 373.9Q116.9 370.5 116.5 364.6V364.2V327.2Q116.5 319.6 115.2 315.3Q113.9 310.9 111 309Q108.1 307.2 103.3 307.2Q100.6 307.2 98.1 307.9Q95.5 308.5 92.8 309.5L97.3 306.1L95 318.1Q94.5 322.8 92.2 324.9Q89.9 327 86.9 327Q83.9 327 82.3 325.4Q80.7 323.7 80.1 320.7Q81.5 312.8 89.2 307.9Q96.9 303 108.3 303Q116.2 303 121.2 305.7Q126.2 308.4 128.6 314Q131 319.7 131 328.7V363.4Q131 367.3 132.2 368.8Q133.3 370.3 135.3 370.3Q137.1 370.3 138.4 369.5Q139.7 368.6 141.6 366.5L143.4 367.9Q141.7 372.1 138.4 374.6Q135.1 377.2 130.1 377.2ZM205.1 377.7Q198.5 377.7 193.5 376.2Q188.5 374.7 183.2 371.9L184.1 352.5H186.6L193.7 373.2H188.4V370.2Q192.2 372.3 195.9 373.4Q199.7 374.4 205 374.4Q210 374.4 213.3 372.7Q216.6 371 218.3 368Q220 365 220 361.4Q220 355.2 215.7 352.2Q211.4 349.2 205.6 346.7L201.3 344.9Q196.9 342.9 192.9 340.5Q188.8 338 186.2 334.1Q183.6 330.2 183.6 324.2Q183.6 318.1 186.4 313.3Q189.2 308.6 194.6 305.8Q200.1 303 208.3 303Q214.2 303 218.8 304.4Q223.5 305.7 228 308.4L227.4 326.3H224.8L218 307.2H223.9V311.5Q220.4 308.7 216.7 307.5Q213 306.4 208.3 306.4Q201.6 306.4 198.1 309.6Q194.5 312.9 194.5 318.1Q194.5 324.1 198.7 327.2Q202.9 330.3 208.5 332.8L212.9 334.7Q217.5 336.6 221.8 339.1Q226.1 341.5 228.8 345.5Q231.5 349.4 231.5 355.7Q231.5 362.3 228.4 367.2Q225.4 372.2 219.5 374.9Q213.6 377.7 205.1 377.7ZM266.3 377.7Q257.3 377.7 252.2 372.2Q247.2 366.8 247.2 354.4L247.5 309.3L251.2 313.9L237.6 311.1V308.5L260.7 303L262.3 304.3L261.7 324.3V353.6Q261.7 362.4 264.5 365.5Q267.3 368.6 273.1 368.6Q276.4 368.6 279.7 367.4Q283 366.1 286.4 363.6Q289.8 361.1 293.2 357.5L294.1 361.5H293Q290 365.7 285.9 369.5Q281.8 373.2 276.9 375.4Q272 377.7 266.3 377.7ZM291.5 377.4V362.2V361.7V313.2L281.2 311.1V308.5L304.9 303L306.5 304.3L305.9 324.3V371.4L315.3 372.8V375.6ZM318.3 415.1V412.3L332.6 410.2H338.6L354.4 412.3V415.1ZM328 415.1Q328.4 411.4 328.5 405.6Q328.6 399.9 328.7 393.6Q328.8 387.4 328.8 382.3V336.6Q328.8 332.1 328.7 328.5Q328.6 324.9 328.6 321.8Q328.5 318.6 328.3 315.4L317.7 312.8V310.3L341.5 303L343.1 304.4V317.3V317.9V363.5L343 364.1V382.3Q343 387.4 343.1 393.6Q343.2 399.9 343.3 405.6Q343.5 411.4 343.7 415.1ZM362.8 377.7Q358.6 377.7 354.6 376.2Q350.7 374.7 347.3 371.3Q343.8 368 341 362.6H339.1L340.2 359.2Q345.1 365.1 349.2 367.6Q353.3 370 358.8 370Q364 370 368 366.7Q372 363.3 374.4 356.5Q376.8 349.7 376.8 339.4Q376.8 324.2 371.6 317.4Q366.4 310.6 358.5 310.6Q354.9 310.6 351.8 312.1Q348.6 313.7 345.8 316.5Q343.1 319.4 340.6 323.1L339.6 319.1H341.5Q343.8 314.3 347.1 310.7Q350.4 307.1 354.7 305.1Q359 303 364.3 303Q372.1 303 378.3 307Q384.6 311 388.3 318.9Q392 326.8 392 338.6Q392 350.9 388.1 359.6Q384.2 368.4 377.6 373Q371.1 377.7 362.8 377.7ZM435 377.7Q426 377.7 418.5 373.4Q411.1 369.1 406.8 361.1Q402.5 353.1 402.5 341.7Q402.5 329.6 407 321Q411.5 312.3 418.8 307.7Q426.2 303 434.7 303Q442.5 303 448.6 306.3Q454.7 309.7 458.1 315.7Q461.5 321.7 461.5 329.8Q461.5 332.2 461.3 334Q461.1 335.7 460.6 337.3H408.1V333.7H439.4Q444.6 333.7 446.6 331.7Q448.6 329.7 448.6 324.9Q448.6 319 446.9 314.9Q445.2 310.9 442.1 308.8Q439.1 306.7 434.9 306.7Q430.5 306.7 426.5 309.8Q422.4 312.9 420 319.9Q417.5 326.9 417.5 338.6Q417.5 348.1 420.5 354.8Q423.5 361.5 428.6 365Q433.8 368.6 440.4 368.6Q446.8 368.6 451.5 365.9Q456.2 363.2 459.7 358.9L462 360.3Q459.2 366.4 455.1 370.2Q450.9 374 445.9 375.8Q440.8 377.7 435 377.7ZM468.7 375.6V372.8L483 370.8H489.2L505 372.8V375.6ZM478.4 375.6Q478.8 371.9 478.9 366.1Q479 360.3 479 354.1Q479.1 347.9 479.1 342.8V336.6Q479.1 332.1 479.1 328.5Q479 324.9 478.9 321.8Q478.8 318.6 478.7 315.4L468.1 312.8V310.3L491.9 303L493.5 304.4V326.7V327.2V342.8Q493.5 347.9 493.5 354.1Q493.6 360.3 493.8 366.1Q493.9 371.9 494.2 375.6ZM492.5 335 490.5 326.8H492.6Q495.2 318.8 498.7 313.6Q502.1 308.3 506.3 305.7Q510.5 303 515.3 303Q519.2 303 522 304.8Q524.8 306.7 525.7 310.8Q525.5 315.2 522.7 317.5Q519.9 319.8 516.4 319.8Q513.6 319.8 511.2 318.4Q508.8 317 506.6 314.1L503.3 309.9L508.7 309.5Q504.1 311.8 499.4 318.6Q494.7 325.3 492.5 335ZM528.1 415.1V412.3L542.4 410.2H548.3L564.2 412.3V415.1ZM537.8 415.1Q538.2 411.4 538.3 405.6Q538.4 399.9 538.4 393.6Q538.5 387.4 538.5 382.3V336.6Q538.5 332.1 538.5 328.5Q538.4 324.9 538.3 321.8Q538.2 318.6 538.1 315.4L527.5 312.8V310.3L551.3 303L552.9 304.4V317.3V317.9V363.5L552.8 364.1V382.3Q552.8 387.4 552.9 393.6Q552.9 399.9 553.1 405.6Q553.2 411.4 553.5 415.1ZM572.6 377.7Q568.3 377.7 564.4 376.2Q560.4 374.7 557 371.3Q553.6 368 550.8 362.6H548.8L549.9 359.2Q554.9 365.1 559 367.6Q563 370 568.6 370Q573.7 370 577.7 366.7Q581.7 363.3 584.1 356.5Q586.6 349.7 586.6 339.4Q586.6 324.2 581.4 317.4Q576.2 310.6 568.3 310.6Q564.7 310.6 561.5 312.1Q558.4 313.7 555.6 316.5Q552.8 319.4 550.4 323.1L549.4 319.1H551.2Q553.5 314.3 556.8 310.7Q560.1 307.1 564.5 305.1Q568.8 303 574 303Q581.9 303 588.1 307Q594.3 311 598 318.9Q601.7 326.8 601.7 338.6Q601.7 350.9 597.8 359.6Q594 368.4 587.4 373Q580.8 377.7 572.6 377.7ZM644.8 377.7Q635.1 377.7 627.6 373.3Q620 369 615.6 360.7Q611.2 352.4 611.2 340.6Q611.2 328.7 615.7 320.3Q620.2 311.9 627.8 307.5Q635.4 303 644.8 303Q654.4 303 662 307.3Q669.5 311.7 673.9 319.9Q678.3 328.2 678.3 340.1Q678.3 351.8 673.8 360.3Q669.2 368.7 661.6 373.2Q654 377.7 644.8 377.7ZM644.8 374.1Q650.3 374.1 654.4 370.5Q658.4 366.8 660.5 359.3Q662.7 351.8 662.7 340.1Q662.7 328.4 660.5 321.1Q658.4 313.7 654.4 310.1Q650.3 306.6 644.8 306.6Q639.2 306.6 635.1 310.2Q631 313.8 628.9 321.4Q626.7 328.9 626.7 340.6Q626.7 352.1 628.9 359.5Q631 367 635.1 370.5Q639.2 374.1 644.8 374.1ZM708.9 376.1 684.2 305H700.5L718.5 362.1H715.7L716.4 360.2L734.6 305H741.9L760.9 362.1H758.1L758.8 360L776.6 305H781.2L757.2 376.1H751.4L732 319.4H734.3L733.8 320.9L714.9 376.1ZM678.5 307.9V305H711.8V307.7L698.5 309.9H691.2ZM722.9 307.7V305H753.7V307.7L741.7 309.4L734.9 309.3ZM764.9 307.7V305H787.6V307.9L778.2 309.3H776.5ZM818 377.7Q808.9 377.7 801.5 373.4Q794.1 369.1 789.8 361.1Q785.4 353.1 785.4 341.7Q785.4 329.6 790 321Q794.5 312.3 801.8 307.7Q809.1 303 817.7 303Q825.5 303 831.6 306.3Q837.6 309.7 841 315.7Q844.5 321.7 844.5 329.8Q844.5 332.2 844.3 334Q844.1 335.7 843.6 337.3H791.1V333.7H822.4Q827.5 333.7 829.5 331.7Q831.5 329.7 831.5 324.9Q831.5 319 829.8 314.9Q828.2 310.9 825.1 308.8Q822 306.7 817.8 306.7Q813.4 306.7 809.4 309.8Q805.4 312.9 802.9 319.9Q800.5 326.9 800.5 338.6Q800.5 348.1 803.4 354.8Q806.4 361.5 811.6 365Q816.8 368.6 823.4 368.6Q829.7 368.6 834.5 365.9Q839.2 363.2 842.7 358.9L844.9 360.3Q842.2 366.4 838 370.2Q833.9 374 828.9 375.8Q823.8 377.7 818 377.7ZM851.7 375.6V372.8L865.9 370.8H872.1L888 372.8V375.6ZM861.4 375.6Q861.7 371.9 861.8 366.1Q861.9 360.3 862 354.1Q862.1 347.9 862.1 342.8V336.6Q862.1 332.1 862 328.5Q862 324.9 861.9 321.8Q861.8 318.6 861.7 315.4L851 312.8V310.3L874.8 303L876.4 304.4V326.7V327.2V342.8Q876.4 347.9 876.5 354.1Q876.6 360.3 876.7 366.1Q876.9 371.9 877.1 375.6ZM875.5 335 873.4 326.8H875.6Q878.2 318.8 881.6 313.6Q885 308.3 889.2 305.7Q893.4 303 898.2 303Q902.1 303 904.9 304.8Q907.7 306.7 908.7 310.8Q908.4 315.2 905.7 317.5Q902.9 319.8 899.4 319.8Q896.5 319.8 894.2 318.4Q891.8 317 889.6 314.1L886.3 309.9L891.6 309.5Q887.1 311.8 882.4 318.6Q877.6 325.3 875.5 335ZM912.9 376.9Q908.9 376.9 906.1 374.3Q903.3 371.6 903.3 367.3Q903.3 363.2 906.1 360.4Q908.9 357.7 912.9 357.7Q917 357.7 919.7 360.4Q922.5 363.2 922.5 367.3Q922.5 371.6 919.7 374.3Q917 376.9 912.9 376.9Z"],mark:["M123.2 253.3V203.6L85.5 128.4H113.8L136.2 177.4H137.2L159.8 128.4H186.6L149.2 203.6V253.3ZM212.3 255.5Q199.4 255.5 190.8 250.3Q182.1 245 177.7 233.9Q173.3 222.8 173.3 205.4Q173.3 187.9 177.7 176.8Q182.1 165.8 190.8 160.6Q199.4 155.3 212.3 155.3Q225.1 155.3 233.8 160.6Q242.5 165.8 246.9 176.8Q251.3 187.9 251.3 205.4Q251.3 222.8 246.9 233.9Q242.5 245 233.8 250.3Q225.1 255.5 212.3 255.5ZM212.3 236.7Q217.7 236.7 221 234.1Q224.3 231.4 225.7 225.7Q227.2 220 227.2 210.7V200.2Q227.2 190.8 225.7 185.1Q224.3 179.4 221 176.7Q217.7 174.1 212.3 174.1Q206.9 174.1 203.6 176.7Q200.3 179.4 198.9 185.1Q197.4 190.8 197.4 200.2V210.7Q197.4 220 198.9 225.7Q200.3 231.4 203.6 234.1Q206.9 236.7 212.3 236.7ZM286.1 255.5Q274.2 255.5 268.1 248.6Q262.1 241.7 262.1 227.2V157.5H285.5V221.6Q285.5 224.8 286.1 227.2Q286.8 229.6 288 231.2Q289.2 232.9 291.2 233.7Q293.2 234.5 295.8 234.5Q300.1 234.5 303.2 232Q306.3 229.4 307.9 224.6Q309.5 219.8 309.5 213.2V157.5H332.9V253.3H313.1L311.6 241H310.6Q308 245.7 304.4 249Q300.8 252.2 296.2 253.8Q291.7 255.5 286.1 255.5ZM347.9 253.3V157.5H367.4L369.1 171.1H370Q371.7 166.3 374.2 162.8Q376.7 159.2 380.1 157.3Q383.6 155.3 387.9 155.3Q390 155.3 391.8 155.6Q393.6 156 394.9 156.6V179.9H387.2Q383.1 179.9 380.1 181.4Q377.1 182.9 375.1 186Q373.1 189 372.2 193.6Q371.3 198.3 371.3 204.5V253.3ZM457.1 255.5Q449.7 255.5 445.1 252.7Q440.5 249.9 438.5 244.8Q436.4 239.7 436.4 233V176.3H427.3V157.5H437.1L441.4 129.6H459.9V157.5H473.2V176.3H459.9V228.3Q459.9 232.4 461.2 234.4Q462.5 236.5 466 236.5H473.2V252.6Q470.7 253.4 467.9 254.1Q465 254.7 462.3 255.1Q459.6 255.5 457.1 255.5ZM503.9 255.5Q498.8 255.5 494.2 254Q489.6 252.6 486.1 249.5Q482.6 246.4 480.6 241.3Q478.6 236.2 478.6 229Q478.6 220.6 481.6 214.4Q484.7 208.1 490.8 204Q496.8 199.8 506 197.8Q515.2 195.8 527.4 195.8V186Q527.4 182.2 526.3 179.5Q525.1 176.8 522.7 175.3Q520.3 173.7 516.3 173.7Q511.9 173.7 509.3 175.3Q506.7 176.8 505.7 179.3Q504.6 181.8 504.6 185V186.7H482.3Q482.2 185.9 482.2 185.2Q482.2 184.4 482.2 183.4Q482.2 174.1 486.5 167.8Q490.8 161.6 498.6 158.4Q506.5 155.3 517.1 155.3Q527.1 155.3 534.7 158.2Q542.3 161.1 546.5 167.7Q550.8 174.3 550.8 185.6V230.5Q550.8 233.4 552.2 235Q553.7 236.6 556.2 236.6H560.9V252.3Q558.3 253.5 554.6 254.4Q550.8 255.4 546.4 255.4Q541.6 255.4 538.1 253.8Q534.6 252.3 532.5 249.5Q530.3 246.7 529.6 243H528.6Q526.3 246.5 522.9 249.3Q519.5 252.2 514.8 253.8Q510.2 255.5 503.9 255.5ZM512.7 236.9Q516 236.9 518.7 235.5Q521.3 234.2 523.3 231.7Q525.2 229.3 526.3 225.8Q527.4 222.3 527.4 218V210Q518.6 210 513.1 211.8Q507.6 213.7 505.1 217.2Q502.6 220.6 502.6 225.5Q502.6 229.2 503.8 231.7Q504.9 234.3 507.2 235.6Q509.4 236.9 512.7 236.9ZM597.3 255.5Q588.2 255.5 581.7 253.4Q575.2 251.4 571 247.6Q566.8 243.7 564.8 238.5Q562.7 233.2 562.7 226.9Q562.7 226 562.8 224.9Q562.9 223.8 563 222.8H584.6Q584.5 223.8 584.5 224.6Q584.5 225.3 584.5 226.1Q584.6 229.9 586.1 232.6Q587.7 235.3 590.6 236.8Q593.5 238.2 597.4 238.2Q601 238.2 603.8 237.1Q606.5 236 608.2 233.6Q609.8 231.3 609.8 227.6Q609.8 223.2 607.1 220.7Q604.3 218.2 600 216.5Q595.6 214.8 590.6 213.1Q585.9 211.6 581.3 209.5Q576.7 207.5 572.8 204.3Q569 201.1 566.6 196.1Q564.3 191.2 564.3 183.7Q564.3 176.4 566.9 171Q569.5 165.7 574.2 162.2Q578.9 158.7 585.1 157Q591.3 155.3 598.4 155.3Q605.4 155.3 611.3 156.9Q617.2 158.6 621.5 161.8Q625.9 165 628.2 169.6Q630.6 174.3 630.6 180.2Q630.6 181.5 630.5 183.1Q630.4 184.6 630.3 185.5H608.9V182.5Q608.9 179.1 607.5 177Q606.1 174.8 603.6 173.7Q601.1 172.6 597.7 172.6Q595.2 172.6 593.2 173.2Q591.1 173.8 589.6 175Q588.2 176.3 587.4 177.9Q586.6 179.5 586.6 181.7Q586.6 185.3 589 187.5Q591.3 189.8 595.2 191.3Q599 192.8 603.5 194.3Q608.4 196 613.6 197.9Q618.8 199.8 623.2 202.9Q627.6 205.9 630.3 210.9Q633 215.9 633 223.9Q633 232.4 630.3 238.4Q627.7 244.4 622.8 248.2Q618 252 611.5 253.7Q605 255.5 597.3 255.5ZM667.2 255.5Q659.7 255.5 655.1 252.7Q650.5 249.9 648.5 244.8Q646.5 239.7 646.5 233V176.3H637.3V157.5H647.1L651.4 129.6H669.9V157.5H683.2V176.3H669.9V228.3Q669.9 232.4 671.2 234.4Q672.5 236.5 676 236.5H683.2V252.6Q680.7 253.4 677.9 254.1Q675.1 254.7 672.3 255.1Q669.6 255.5 667.2 255.5ZM727.8 255.5Q714.7 255.5 706.1 250.3Q697.6 245.2 693.4 234.1Q689.2 223 689.2 205.4Q689.2 187.4 693.5 176.4Q697.9 165.4 706.6 160.3Q715.2 155.3 728.2 155.3Q740.6 155.3 748.7 159.9Q756.9 164.6 760.9 175.1Q764.9 185.6 764.9 203.5V210.2H713.3Q713.4 219.4 714.7 225.5Q716 231.5 719.2 234.5Q722.4 237.4 728 237.4Q731.2 237.4 733.7 236.3Q736.2 235.3 737.9 233.1Q739.7 231 740.5 227.6Q741.4 224.2 741.5 219.5H764.7Q764.6 228.6 762.2 235.4Q759.7 242.2 755 246.6Q750.3 251 743.5 253.3Q736.6 255.5 727.8 255.5ZM713.4 196.5H740.7Q740.7 190.2 740 185.8Q739.3 181.5 737.8 178.7Q736.3 175.9 733.9 174.7Q731.5 173.4 728.1 173.4Q722.9 173.4 719.8 176Q716.6 178.6 715.2 183.7Q713.7 188.7 713.4 196.5ZM810.1 142.9V121.6H833.5V142.9ZM810.1 253.3V157.5H833.5V253.3ZM878.8 255.5Q869.7 255.5 863.2 253.4Q856.7 251.4 852.5 247.6Q848.3 243.7 846.3 238.5Q844.2 233.2 844.2 226.9Q844.2 226 844.3 224.9Q844.4 223.8 844.5 222.8H866.1Q866 223.8 866 224.6Q866 225.3 866 226.1Q866.1 229.9 867.6 232.6Q869.2 235.3 872.1 236.8Q875 238.2 878.9 238.2Q882.5 238.2 885.3 237.1Q888 236 889.7 233.6Q891.3 231.3 891.3 227.6Q891.3 223.2 888.6 220.7Q885.8 218.2 881.5 216.5Q877.1 214.8 872.1 213.1Q867.4 211.6 862.8 209.5Q858.2 207.5 854.3 204.3Q850.5 201.1 848.1 196.1Q845.8 191.2 845.8 183.7Q845.8 176.4 848.4 171Q851 165.7 855.7 162.2Q860.4 158.7 866.6 157Q872.8 155.3 879.9 155.3Q886.9 155.3 892.8 156.9Q898.7 158.6 903 161.8Q907.4 165 909.7 169.6Q912.1 174.3 912.1 180.2Q912.1 181.5 912 183.1Q911.9 184.6 911.8 185.5H890.4V182.5Q890.4 179.1 889 177Q887.6 174.8 885.1 173.7Q882.6 172.6 879.2 172.6Q876.7 172.6 874.7 173.2Q872.6 173.8 871.1 175Q869.7 176.3 868.9 177.9Q868.1 179.5 868.1 181.7Q868.1 185.3 870.5 187.5Q872.8 189.8 876.7 191.3Q880.5 192.8 885 194.3Q889.9 196 895.1 197.9Q900.2 199.8 904.7 202.9Q909.1 205.9 911.8 210.9Q914.5 215.9 914.5 223.9Q914.5 232.4 911.8 238.4Q909.1 244.4 904.3 248.2Q899.5 252 893 253.7Q886.5 255.5 878.8 255.5Z","M100.2 380.2Q95.6 380.2 91.5 378.9Q87.4 377.6 84.2 374.8Q81.1 372 79.3 367.5Q77.5 362.9 77.5 356.5Q77.5 348.9 80.2 343.4Q83 337.8 88.4 334.1Q93.8 330.4 102.1 328.6Q110.3 326.7 121.2 326.7V318Q121.2 314.6 120.2 312.2Q119.2 309.8 117 308.4Q114.9 307 111.3 307Q107.3 307 105 308.4Q102.7 309.8 101.8 312Q100.8 314.3 100.8 317.1V318.6H80.9Q80.7 317.9 80.7 317.2Q80.7 316.5 80.7 315.7Q80.7 307.3 84.6 301.7Q88.4 296.1 95.4 293.3Q102.5 290.5 112 290.5Q121 290.5 127.8 293.1Q134.5 295.7 138.3 301.6Q142.1 307.5 142.1 317.6V357.8Q142.1 360.5 143.4 361.9Q144.7 363.3 147 363.3H151.2V377.3Q148.9 378.4 145.5 379.2Q142.2 380.1 138.2 380.1Q133.9 380.1 130.8 378.7Q127.6 377.3 125.7 374.8Q123.8 372.3 123.2 369.1H122.3Q120.2 372.2 117.2 374.7Q114.1 377.2 110 378.7Q105.8 380.2 100.2 380.2ZM108.1 363.6Q111 363.6 113.4 362.3Q115.8 361.1 117.5 358.9Q119.3 356.7 120.2 353.6Q121.2 350.5 121.2 346.7V339.4Q113.3 339.4 108.4 341.1Q103.5 342.8 101.3 345.9Q99 349 99 353.4Q99 356.6 100.1 358.9Q101.1 361.2 103.1 362.4Q105.1 363.6 108.1 363.6ZM214.9 380.2Q206.7 380.2 200.9 378.3Q195 376.5 191.3 373.1Q187.6 369.7 185.7 365Q183.9 360.3 183.9 354.6Q183.9 353.8 184 352.8Q184.1 351.9 184.2 350.9H203.5Q203.4 351.9 203.4 352.5Q203.4 353.2 203.4 353.9Q203.5 357.3 204.9 359.7Q206.3 362.2 208.9 363.4Q211.5 364.7 215 364.7Q218.2 364.7 220.7 363.7Q223.1 362.7 224.6 360.6Q226.1 358.5 226.1 355.2Q226.1 351.3 223.6 349Q221.2 346.8 217.3 345.3Q213.3 343.8 208.8 342.3Q204.7 340.9 200.6 339.1Q196.4 337.2 193 334.4Q189.5 331.5 187.4 327.1Q185.3 322.6 185.3 316Q185.3 309.4 187.7 304.6Q190 299.8 194.2 296.7Q198.4 293.5 204 292Q209.5 290.5 215.8 290.5Q222.1 290.5 227.4 292Q232.7 293.4 236.6 296.3Q240.5 299.2 242.6 303.3Q244.7 307.5 244.7 312.8Q244.7 314 244.6 315.4Q244.5 316.7 244.4 317.6H225.3V314.9Q225.3 311.8 224 309.9Q222.8 308 220.5 307Q218.3 306 215.2 306Q213 306 211.2 306.5Q209.3 307.1 208 308.2Q206.7 309.3 206 310.7Q205.3 312.2 205.3 314.2Q205.3 317.4 207.4 319.4Q209.5 321.4 213 322.7Q216.4 324 220.4 325.5Q224.8 326.9 229.4 328.6Q234.1 330.4 238 333.1Q242 335.8 244.4 340.3Q246.8 344.8 246.8 351.9Q246.8 359.5 244.4 364.9Q242 370.3 237.7 373.7Q233.4 377 227.6 378.6Q221.8 380.2 214.9 380.2ZM277.3 380.2Q266.7 380.2 261.2 374Q255.8 367.9 255.8 354.8V292.5H276.8V349.9Q276.8 352.7 277.4 354.9Q277.9 357 279 358.5Q280.1 359.9 281.9 360.7Q283.7 361.4 286 361.4Q289.8 361.4 292.6 359.1Q295.4 356.8 296.8 352.5Q298.3 348.2 298.3 342.4V292.5H319.3V378.2H301.5L300.1 367.3H299.3Q296.9 371.5 293.7 374.4Q290.5 377.3 286.4 378.7Q282.3 380.2 277.3 380.2ZM332.6 408.4V292.5H349.9L351.4 303.3H352.3Q355.2 297.4 360.3 294Q365.3 290.5 372.9 290.5Q381.8 290.5 387.6 295.3Q393.5 300.1 396.4 310.1Q399.4 320.1 399.4 335.9Q399.4 351.2 396.4 361.1Q393.5 370.9 387.8 375.5Q382.2 380.2 373.8 380.2Q369.1 380.2 365.4 378.9Q361.7 377.5 359 374.9Q356.3 372.3 354.5 368.7H353.6V408.4ZM365.8 361.4Q370.2 361.4 372.8 359.1Q375.4 356.7 376.6 351.8Q377.8 346.9 377.8 339.2V330.9Q377.8 323.2 376.6 318.2Q375.5 313.3 372.9 310.9Q370.2 308.6 365.7 308.6Q361.3 308.6 358.6 311.1Q355.9 313.7 354.7 318.7Q353.6 323.7 353.6 331V338.9Q353.6 344.5 354.2 348.7Q354.9 353 356.4 355.8Q357.9 358.6 360.2 360Q362.6 361.4 365.8 361.4ZM441.1 380.2Q429.4 380.2 421.7 375.6Q414 371 410.3 361.1Q406.6 351.2 406.6 335.4Q406.6 319.3 410.4 309.4Q414.3 299.6 422.1 295Q429.8 290.5 441.5 290.5Q452.5 290.5 459.8 294.7Q467.1 298.8 470.7 308.2Q474.3 317.7 474.3 333.6V339.7H428.1Q428.2 347.9 429.4 353.3Q430.6 358.8 433.4 361.4Q436.3 364 441.3 364Q444.2 364 446.4 363.1Q448.6 362.1 450.2 360.2Q451.7 358.3 452.5 355.2Q453.3 352.2 453.4 348H474.1Q474 356.1 471.9 362.2Q469.7 368.3 465.4 372.2Q461.2 376.2 455.1 378.2Q449 380.2 441.1 380.2ZM428.2 327.4H452.7Q452.7 321.7 452 317.8Q451.4 313.9 450.1 311.4Q448.7 309 446.6 307.9Q444.4 306.8 441.3 306.8Q436.7 306.8 433.9 309.1Q431.1 311.4 429.8 315.9Q428.5 320.4 428.2 327.4ZM484.5 378.2V292.5H502L503.5 304.7H504.3Q505.8 300.4 508.1 297.2Q510.3 294 513.4 292.3Q516.5 290.5 520.4 290.5Q522.2 290.5 523.8 290.8Q525.4 291.1 526.6 291.7V312.5H519.8Q516.1 312.5 513.4 313.9Q510.6 315.2 508.9 318Q507.1 320.7 506.3 324.8Q505.4 329 505.4 334.6V378.2ZM531.9 408.4V292.5H549.1L550.6 303.3H551.6Q554.4 297.4 559.5 294Q564.6 290.5 572.2 290.5Q581 290.5 586.9 295.3Q592.7 300.1 595.7 310.1Q598.6 320.1 598.6 335.9Q598.6 351.2 595.7 361.1Q592.8 370.9 587.1 375.5Q581.4 380.2 573 380.2Q568.4 380.2 564.7 378.9Q561 377.5 558.3 374.9Q555.5 372.3 553.8 368.7H552.9V408.4ZM565 361.4Q569.4 361.4 572 359.1Q574.7 356.7 575.9 351.8Q577 346.9 577 339.2V330.9Q577 323.2 575.9 318.2Q574.7 313.3 572.1 310.9Q569.5 308.6 565 308.6Q560.6 308.6 557.9 311.1Q555.2 313.7 554 318.7Q552.8 323.7 552.8 331V338.9Q552.8 344.5 553.5 348.7Q554.2 353 555.6 355.8Q557.1 358.6 559.5 360Q561.8 361.4 565 361.4ZM640.7 380.2Q629.2 380.2 621.4 375.5Q613.7 370.8 609.7 360.9Q605.8 351 605.8 335.4Q605.8 319.7 609.7 309.8Q613.7 299.9 621.4 295.2Q629.2 290.5 640.7 290.5Q652.2 290.5 660 295.2Q667.7 299.9 671.7 309.8Q675.6 319.7 675.6 335.4Q675.6 351 671.7 360.9Q667.7 370.8 660 375.5Q652.2 380.2 640.7 380.2ZM640.7 363.4Q645.5 363.4 648.5 361Q651.4 358.7 652.7 353.5Q654.1 348.4 654.1 340.1V330.7Q654.1 322.3 652.7 317.2Q651.4 312.1 648.5 309.7Q645.5 307.3 640.7 307.3Q635.9 307.3 632.9 309.7Q630 312.1 628.7 317.2Q627.4 322.3 627.4 330.7V340.1Q627.4 348.4 628.7 353.5Q630 358.7 632.9 361Q635.9 363.4 640.7 363.4ZM698.6 378.2 678.1 292.5H699.9L707.2 332.5Q707.7 335.2 708.3 338.9Q708.8 342.5 709.3 346Q709.7 349.4 710 351.6H711.1Q711.6 348.5 712.1 344.9Q712.6 341.2 713.1 337.8Q713.6 334.4 713.9 332.4L721 292.5H743.8L750.9 332.4Q751.4 334.8 751.9 338.3Q752.4 341.9 752.9 345.4Q753.4 348.9 753.7 351.6H754.9Q755.2 349 755.7 345.5Q756.2 342 756.8 338.6Q757.3 335.1 757.7 332.6L765.1 292.5H785L764.5 378.2H742.2L735.1 339.5Q734.7 336.7 734.1 333.1Q733.5 329.5 733 325.9Q732.5 322.2 732.1 319.6H731Q730.9 321.9 730.4 325.2Q729.9 328.6 729.3 332.3Q728.7 336 728 339.5L720.9 378.2ZM822 380.2Q810.3 380.2 802.6 375.6Q794.9 371 791.2 361.1Q787.5 351.2 787.5 335.4Q787.5 319.3 791.3 309.4Q795.2 299.6 803 295Q810.8 290.5 822.4 290.5Q833.4 290.5 840.7 294.7Q848 298.8 851.6 308.2Q855.2 317.7 855.2 333.6V339.7H809Q809.1 347.9 810.3 353.3Q811.5 358.8 814.3 361.4Q817.2 364 822.2 364Q825.1 364 827.3 363.1Q829.5 362.1 831.1 360.2Q832.6 358.3 833.4 355.2Q834.2 352.2 834.3 348H855Q855 356.1 852.8 362.2Q850.6 368.3 846.4 372.2Q842.2 376.2 836 378.2Q829.9 380.2 822 380.2ZM809.1 327.4H833.6Q833.6 321.7 832.9 317.8Q832.3 313.9 831 311.4Q829.6 309 827.5 307.9Q825.3 306.8 822.3 306.8Q817.6 306.8 814.8 309.1Q812 311.4 810.7 315.9Q809.4 320.4 809.1 327.4ZM865.4 378.2V292.5H882.9L884.4 304.7H885.2Q886.8 300.4 889 297.2Q891.2 294 894.3 292.3Q897.4 290.5 901.3 290.5Q903.1 290.5 904.7 290.8Q906.4 291.1 907.6 291.7V312.5H900.7Q897 312.5 894.3 313.9Q891.6 315.2 889.8 318Q888 320.7 887.2 324.8Q886.4 329 886.4 334.6V378.2ZM901.8 378.2V354.4H922.5V378.2Z"],Eclipse:["M130.2 243.2 128.7 241.8 86.5 190.1 97.2 181.4 137.4 230.5H138.9L179 181.4L189.8 190.1L147.6 241.8L146.1 243.2L145.1 243.7V281H131.3V243.7ZM226.4 178.8H226.6H253.8H254.1L257.1 178.9H257.8L260.6 179.3L261.3 179.5L264 180.2L264.7 180.3L267.3 181.3L268 181.5L270.4 182.6L271.1 183L273.4 184.4L274.1 184.8L276.3 186.4L276.8 186.8L278.9 188.7L279.1 189L285.9 195.8L286.8 196.8L288.3 198.8L288.7 199.6L289.9 201.9L290.2 202.7L291.2 205.3L291.4 206L292.2 208.9L292.3 209.5L292.9 212.7L293 213.2L293.3 216.8V217.2L293.4 220.8V221.1V252.4V252.7L293.3 256.1V256.6L292.9 259.7V260.4L292.3 263.4L292.2 264L291.4 266.8L291.1 267.4L290.2 270L289.9 270.6L288.7 273.1L288.3 273.8L286.8 275.8L286.2 276.5L284.6 278.4L283.9 279.1L282 280.7L281.3 281.2L279.3 282.7L278.6 283.1L276.1 284.4L275.5 284.6L272.9 285.6L272.3 285.9L269.5 286.7L268.9 286.8L265.9 287.4H265.3L262.1 287.8H261.6L258.2 287.9H257.9H232.1H231.8L228.8 287.8H228.1L225.3 287.4L224.6 287.2L221.9 286.5L221.2 286.4L218.6 285.5L217.9 285.2L215.5 284.1L214.8 283.7L212.5 282.3L211.8 281.9L209.6 280.3L209.1 279.9L207 278L206.8 277.7L200 270.9L199.1 270L197.6 267.9L197.2 267.1L196 264.8L195.7 264L194.7 261.4L194.5 260.7L193.7 257.8L193.6 257.2L193 254L192.9 253.5L192.6 250V249.5L192.5 245.9V245.6V214.3V214L192.6 210.6V210.2L192.9 207L193 206.4L193.6 203.4L193.7 202.7L194.4 200L194.7 199.3L195.6 196.8L195.9 196.1L197 193.8L197.4 193.1L198.9 191L199.3 190.4L200.9 188.5L201.5 187.8L203.4 186.1L204 185.6L205.9 184.1L206.8 183.7L208.9 182.5L209.6 182.1L212.1 181.1L212.7 180.8L215.5 180L216 179.9L218.9 179.3H219.5L222.5 178.9H223.1ZM226.8 192.7 223.8 192.8 221.3 193.1 219 193.5 217 194 215.3 194.9 213.7 195.7 212.5 196.6 211.3 197.7 210.2 198.9 209.2 200.3 208.4 202.1 207.7 204 207.2 206.1 206.8 208.6 206.5 211.3 206.4 214.4V245.5L206.5 248.9L206.8 251.9L207.2 254.6L207.8 256.8L208.5 258.8L209.3 260.3L210.2 261.5L216.4 267.8L218.2 269.4L219.8 270.6L221.6 271.6L223.4 272.5L225.4 273.1L227.4 273.6L229.6 273.9L232.2 274H257.8L260.9 273.9L263.6 273.6L266.1 273.2L268.3 272.5L270.2 271.9L271.8 271L273.1 270L274.4 268.9L275.5 267.6L276.6 266.3L277.4 264.6L278 262.7L278.7 260.6L279.1 258.1L279.4 255.4L279.5 252.3V221.2L279.4 217.8L279.1 214.9L278.7 212.1L278 210L277.4 207.9L276.6 206.4L275.7 205.2L269.5 198.9L267.7 197.3L266.1 196.1L264.3 195.1L262.5 194.2L260.5 193.6L258.5 193.1L256.3 192.8L253.7 192.7ZM300.8 249.7V185.7H314.6V249.5L314.8 252.7L314.9 255.4L315.3 257.8L315.9 260.2L316.5 262.2L317.4 264L318.3 265.6L319.3 267L320.5 268.2L321.7 269.4L323.1 270.4L324.7 271.3L326.5 272.1L328.5 272.8L330.8 273.4L333.3 273.8L336 273.9L339.1 274H356.5L359.7 273.9L362.4 273.8L364.8 273.4L367.2 272.8L369.2 272.1L371 271.3L372.6 270.4L374 269.4L375.2 268.2L376.4 267L377.4 265.6L378.3 264L379.1 262.2L379.8 260.2L380.4 257.8L380.8 255.4L380.9 252.7L381 249.5V185.7H394.9V249.7V249.8L394.8 253.2V253.6L394.5 256.9V257.3L394 260.3L393.8 260.8L393.1 263.7L393 264.2L392.2 266.8L391.9 267.5L390.8 269.8L390.6 270.5L389.3 272.7L388.9 273.4L387.4 275.4L387 275.9L385.4 277.8L384.8 278.4L382.9 280L382.4 280.4L380.4 281.9L379.7 282.3L377.5 283.6L376.8 283.8L374.5 284.9L373.8 285.2L371.2 286L370.7 286.1L367.8 286.8L367.3 287L364.3 287.5H363.9L360.6 287.8H360.2L356.8 287.9H356.7H339H338.9L335.5 287.8H335L331.8 287.5H331.4L328.4 287L327.8 286.8L325 286.1L324.4 286L321.9 285.2L321.2 284.9L318.9 283.8L318.2 283.6L316 282.3L315.3 281.9L313.3 280.4L312.7 280L310.8 278.4L310.3 277.8L308.7 275.9L308.2 275.4L306.8 273.4L306.3 272.7L305.1 270.5L304.8 269.8L303.8 267.5L303.5 266.8L302.7 264.2L302.5 263.7L301.9 260.8L301.7 260.3L301.2 257.3V256.9L300.9 253.6V253.2L300.8 249.8ZM525.8 185.5 533.8 190.9 526.2 202.3 518 196.9H517.9L516.1 195.7L514.5 194.9L512.7 194L510.7 193.5L508.4 193.1L505.6 192.8L502.7 192.7H477.1L474.1 192.8L471.5 193.1L469.3 193.6L467.6 194.2L466.1 195L464.8 195.8L463.9 196.8L463.1 197.8L462.2 199.2L461.7 200.7L461.2 202.6L460.9 204.9L460.8 207.5L460.9 209.5L461.2 211.3L461.7 212.8L462.4 214L463.3 215.3L464.4 216.5L465.9 217.6L467.7 218.5L469.9 219.5L472.6 220.4L475.7 221.1L511.1 229.3L511.5 229.4L514.9 230.4L515.4 230.5L518.6 231.7L519.1 232L522 233.2L522.7 233.6L525.1 235.1L525.8 235.5L528.1 237.2L528.6 237.7L530.7 239.5L531.2 240.2L532.9 242.2L533.4 242.9L534.8 245.1L535.3 245.9L536.3 248.3L536.7 249.1L537.3 251.7L537.6 252.5L538 255.1L538.2 255.9L538.3 258.8V259.5L538.2 263L538 263.6L537.6 266.8L537.5 267.5L536.8 270.4L536.5 271.2L535.6 273.8L535.2 274.7L533.8 277L533.3 277.8L531.6 279.9L530.9 280.7L529 282.3L528.1 283L526.1 284.4L525.1 284.9L522.7 286L521.7 286.3L519 287.1L518.2 287.2L515.2 287.6L514.5 287.8L511.2 287.9H511H481H480.8L477.6 287.8H477.2L474.1 287.5L473.5 287.4L470.5 287L470.1 286.8L467.1 286.1L466.7 286L463.9 285.1L463.5 284.9L460.8 283.7L460.2 283.6L457.6 282.2L457.1 281.9L454.6 280.4L454.2 280.2L451.8 278.4L451.4 278.1L448.9 276.2L448.6 275.9L446.3 273.8L455.9 263.7L457.9 265.6L459.9 267.2L462 268.7L464 270L466.2 271L468.4 271.9L470.8 272.7L473.1 273.2L475.7 273.6L478.3 273.9L481.2 274H510.8L513.5 273.9L515.7 273.6L517.5 273.1L519 272.4L520.2 271.7L521.2 270.8L522 269.7L522.8 268.3L523.5 266.7L523.9 264.5L524.3 262.1L524.4 259.2L524.3 257.2L524 255.3L523.5 253.5L522.8 252L522 250.6L520.9 249.3L519.5 248L517.9 246.8L515.8 245.7L513.5 244.6L511 243.7L507.8 242.7L472.6 234.7L469.1 233.8L468.5 233.6L465.2 232.7L464.7 232.4L461.8 231.2L461.2 230.8L458.6 229.4L457.9 228.9L455.7 227.2L454.9 226.6L453.1 224.8L452.5 224L451 221.9L450.3 221L449.2 218.7L448.8 217.7L448 215.3L447.7 214.3L447.1 211.7L447 210.8L446.9 207.9V207.2L447 204V203.3L447.4 200.4L447.6 199.6L448.2 196.9L448.5 196.1L449.5 193.6L449.9 192.8L451.2 190.6L451.8 189.7L453.3 187.8L453.9 187L455.7 185.3L456.5 184.7L458.6 183.3L459.4 182.7L461.8 181.7L462.7 181.3L465.2 180.3L465.9 180.2L468.8 179.5L469.5 179.3L472.6 178.9H473.3L476.7 178.8H476.9H502.8H503.1L506.3 178.9H506.9L510 179.3H510.5L513.5 179.9L514.2 180L516.9 180.8L517.6 181.1L520.1 182.1L520.7 182.3L523.1 183.6L523.7 184.1ZM608.4 223.7V237.6H559.5V274H627.4V287.9H552.6L550.4 287.6L548.5 286.5L547 285.1L545.9 283.1L545.6 281V185.7L545.9 183.6L547 181.7L548.5 180.2L550.4 179.1L552.6 178.8H627.4V192.7H559.5V223.7ZM698 223.7V237.6H649.2V274H717.1V287.9H642.2L640.1 287.6L638.2 286.5L636.7 285.1L635.6 283.1L635.3 281V185.7L635.6 183.6L636.7 181.7L638.2 180.2L640.1 179.1L642.2 178.8H717.1V192.7H649.2V223.7ZM812 178.8V192.7H797.9V274H812V287.9H769.8V274H784V192.7H769.8V178.8ZM913.5 178.8V192.7H874.2V281H860.3V192.7H821V178.8Z","M119.1 349.3 118.3 349.9 119.4 350.4 119.9 350.6 121.3 351.4 121.7 351.7 123 352.7 123.4 353.1 124.5 354.2 124.9 354.7 125.8 355.9 126.2 356.4 126.9 357.9 127.1 358.4 127.7 359.9 127.9 360.4 128.3 362.1 128.4 362.5 128.6 364.4V364.8L128.7 366.8V367V369.5V369.7L128.6 371.8V372.2L128.4 374.1L128.3 374.6L127.9 376.3L127.7 376.9L127.2 378.5L126.9 379L126.2 380.4L125.9 380.9L125 382.3L124.6 382.8L123.5 383.9L123.1 384.3L121.8 385.4L121.4 385.7L119.9 386.6L119.4 386.9L117.9 387.6L117.4 387.7L115.7 388.3L115.3 388.4L113.4 388.8L113 388.9L110.9 389.1H110.6L108.4 389.2H108.2H75.8V384.9H71.5V325.3L71.7 323.9L72.4 322.7L73.3 321.8L74.5 321.1L75.8 320.9H103.1H103.3L105.6 321H105.9L108.1 321.2H108.5L110.5 321.7L110.9 321.8L112.7 322.3L113.2 322.4L114.8 323.1L115.4 323.4L116.7 324.2L117.3 324.6L118.5 325.5L119 326L120 327.1L120.5 327.6L121.3 328.9L121.7 329.5L122.3 331L122.6 331.6L123 333.2L123.2 333.7L123.4 335.4L123.5 335.9L123.6 337.8V338.3L123.4 340.2L123.4 340.8L123 342.5L122.8 343.2L122.2 344.8L121.9 345.4L121.1 346.9L120.6 347.5L119.6 348.8ZM102.2 356.8H80.2V380.5H108.1L110.1 380.4L111.8 380.3L113.3 379.9L114.6 379.6L115.7 379.1L116.5 378.5L117.3 377.9L118 377.1L118.6 376.3L119 375.3L119.4 374.2L119.8 372.8L119.9 371.3L120 369.4V367.1L119.9 365.4L119.8 363.9L119.4 362.7L119.1 361.7L118.6 360.8L118.1 360L117.4 359.4L116.6 358.8L115.8 358.2L114.7 357.8L113.4 357.4L111.9 357.1L110.2 356.9L108.1 356.8H106.5ZM103 329.6H80.2V348.2H102.2H105.2L110.9 344.6L112.3 343.7L113.1 343L113.7 342.2L114.2 341.3L114.6 340.4L114.8 339.3L114.9 338L114.8 336.6L114.7 335.4L114.3 334.4L113.9 333.5L113.5 332.8L112.9 332.1L112.1 331.6L111.2 331L110.1 330.5L108.7 330.2L107.1 329.8L105.2 329.7ZM172.6 349V357.7H142V380.5H184.5V389.2H137.7L136.3 389L135.1 388.3L134.2 387.4L133.5 386.2L133.3 384.9V325.3L133.5 323.9L134.2 322.7L135.1 321.8L136.3 321.1L137.7 320.9H184.5V329.6H142V349ZM192.1 321.1 193.4 320.9H240.3V329.6H197.8V349H228.3V357.7H197.8V384.9H189.1V325.3L189.3 323.9L189.9 322.7L190.9 321.8ZM266.1 320.9H266.2H283.3H283.4L285.3 321H285.7L287.5 321.2L287.9 321.3L289.6 321.8L290.1 321.8L291.7 322.4L292.1 322.6L293.6 323.3L294.1 323.5L295.5 324.4L295.9 324.7L297.3 325.7L297.6 325.9L298.9 327.1L299.1 327.3L303.4 331.6L303.9 332.1L304.8 333.4L305.1 333.9L305.8 335.4L306 335.9L306.7 337.5L306.8 337.9L307.3 339.7L307.4 340.2L307.7 342.1L307.8 342.5L308 344.7V344.9L308 347.2V347.4V367V367.1L308 369.3V369.6L307.7 371.6V372L307.4 373.9L307.3 374.2L306.8 376L306.6 376.3L306 378L305.8 378.4L305.1 379.9L304.8 380.3L303.9 381.6L303.5 382L302.5 383.2L302.1 383.7L300.9 384.7L300.5 385L299.2 386L298.8 386.2L297.2 387L296.8 387.2L295.2 387.7L294.8 387.9L293.1 388.4L292.7 388.5L290.8 388.9H290.4L288.5 389.1H288.1L286 389.2H285.8H269.6H269.5L267.6 389.1H267.2L265.4 388.9L265 388.8L263.3 388.3L262.8 388.3L261.2 387.7L260.8 387.5L259.2 386.8L258.8 386.6L257.4 385.7L256.9 385.5L255.6 384.4L255.2 384.2L254 383L253.8 382.8L249.5 378.6L249 378L248.1 376.7L247.8 376.2L247.1 374.7L246.9 374.2L246.2 372.6L246.1 372.2L245.6 370.4L245.5 370L245.2 368L245.1 367.7L244.9 365.4V365.2L244.9 362.9V362.7V343.1V343L244.9 340.8V340.6L245.1 338.5L245.2 338.2L245.5 336.3L245.6 335.9L246.1 334.2L246.2 333.8L246.8 332.1L247 331.7L247.7 330.3L247.9 329.8L248.9 328.6L249.1 328.1L250.1 327L250.5 326.5L251.7 325.5L252.1 325.2L253.3 324.2L253.8 324L255.2 323.2L255.6 323L257.1 322.4L257.5 322.2L259.2 321.7L259.6 321.6L261.4 321.2H261.8L263.7 321H264ZM266.3 329.6 264.4 329.7 262.9 329.8 261.5 330.1 260.2 330.4 259.2 331 258.1 331.5 257.4 332.1 256.6 332.7 255.9 333.5 255.3 334.4 254.8 335.5 254.4 336.7 254.1 338 253.8 339.6 253.6 341.3 253.5 343.2V362.6L253.6 364.8L253.8 366.6L254.1 368.3L254.5 369.7L254.9 371L255.4 371.9L255.9 372.7L259.8 376.6L261 377.6L262 378.4L263.1 379L264.2 379.6L265.5 379.9L266.7 380.3L268.1 380.4L269.7 380.5H285.7L287.7 380.4L289.4 380.3L290.9 380L292.3 379.6L293.5 379.1L294.5 378.6L295.4 378L296.1 377.3L296.8 376.5L297.5 375.7L298 374.6L298.4 373.4L298.8 372.1L299.1 370.5L299.3 368.8L299.4 366.9V347.5L299.3 345.3L299.1 343.5L298.8 341.8L298.4 340.4L298 339.1L297.5 338.2L297 337.4L293.1 333.5L291.9 332.5L290.9 331.7L289.8 331.1L288.7 330.5L287.4 330.2L286.2 329.8L284.8 329.7L283.2 329.6ZM337.2 360.2H321.3V384.9H312.6V325.3L312.8 323.9L313.5 322.7L314.4 321.8L315.6 321.1L317 320.9H347.6H347.8L349.9 321H350.3L352.2 321.2L352.7 321.3L354.5 321.8L355 321.8L356.6 322.4L357.1 322.7L358.5 323.4L359.1 323.7L360.4 324.6L360.9 325L362 326L362.4 326.5L363.4 327.7L363.7 328.3L364.5 329.7L364.7 330.2L365.3 331.7L365.5 332.2L365.9 333.9L366 334.4L366.4 336.2V336.7L366.4 338.7V338.9V342.3V342.5L366.4 344.5L366.3 344.9L366 346.8L365.9 347.3L365.5 349L365.3 349.5L364.7 351.1L364.4 351.6L363.6 353L363.2 353.5L362.2 354.7L361.8 355.2L360.6 356.2L360.1 356.7L358.7 357.5L358.2 357.8L356.6 358.5L356.1 358.7L354.4 359.3L353.9 359.4L352.1 359.8L351.6 359.9L349.6 360.2H349.2H348.9L368.7 382L362.3 387.7ZM347.5 329.6H321.3V351.6H346.7L348.7 351.5L350.4 351.3L351.9 351L353.2 350.5L354.2 350.1L355 349.5L355.7 348.9L356.3 348.2L356.7 347.4L357.2 346.5L357.5 345.3L357.7 343.9L357.8 342.2V339L357.7 337.3L357.5 335.8L357.2 334.6L356.8 333.7L356.3 332.8L355.8 332.1L355.2 331.6L354.4 331L353.5 330.5L352.3 330.2L351 329.8L349.4 329.7ZM412.6 349V357.7H382V380.5H424.5V389.2H377.7L376.3 389L375.1 388.3L374.2 387.4L373.5 386.2L373.3 384.9V325.3L373.5 323.9L374.2 322.7L375.1 321.8L376.3 321.1L377.7 320.9H424.5V329.6H382V349ZM483.9 320.9V329.6H475.1V380.5H483.9V389.2H457.6V380.5H466.4V329.6H457.6V320.9ZM547.5 320.9V329.6H522.9V384.9H514.2V329.6H489.6V320.9ZM619.8 349V357.7H589.2V380.5H631.7V389.2H584.8L583.5 389L582.3 388.3L581.4 387.4L580.7 386.2L580.5 384.9V325.3L580.7 323.9L581.4 322.7L582.3 321.8L583.5 321.1L584.8 320.9H631.7V329.6H589.2V349ZM643.7 387.7 637 382 660.1 354.6 636.3 328.1 642.7 322.4 665.7 348 687.3 322.4 693.9 328.1 671.6 354.5 696.4 382 689.9 387.7 666 361.2ZM727.4 320.9V329.6H718.5V380.5H727.4V389.2H701V380.5H709.8V329.6H701V320.9ZM781.7 325.1 786.7 328.5 782 335.6 776.9 332.2H776.8L775.7 331.5L774.6 331L773.5 330.4L772.3 330.1L770.8 329.8L769.1 329.7L767.2 329.6H751.2L749.4 329.7L747.7 329.8L746.4 330.2L745.3 330.5L744.3 331L743.6 331.6L743 332.1L742.5 332.8L741.9 333.7L741.6 334.6L741.3 335.8L741.1 337.3L741 338.9L741.1 340.2L741.3 341.3L741.6 342.2L742 343L742.6 343.7L743.3 344.5L744.2 345.2L745.3 345.8L746.7 346.4L748.4 347L750.4 347.4L772.5 352.5L772.8 352.6L774.9 353.2L775.2 353.3L777.2 354L777.5 354.2L779.3 355L779.7 355.2L781.3 356.2L781.7 356.4L783.2 357.4L783.5 357.8L784.8 358.9L785.1 359.3L786.1 360.6L786.5 361L787.3 362.4L787.7 362.9L788.3 364.4L788.5 364.9L788.9 366.5L789.1 367.1L789.4 368.7L789.5 369.2L789.5 371V371.4L789.5 373.6L789.4 374L789.1 376L789 376.4L788.6 378.2L788.4 378.7L787.8 380.3L787.6 380.9L786.7 382.4L786.4 382.9L785.4 384.2L784.9 384.7L783.8 385.7L783.2 386.1L781.9 387L781.3 387.3L779.7 388L779.2 388.2L777.5 388.7L776.9 388.8L775.1 389L774.6 389.1L772.6 389.2H772.4H753.7H753.5L751.6 389.1H751.3L749.4 388.9L749 388.9L747.1 388.6L746.9 388.5L745 388.1L744.8 388L743 387.4L742.7 387.3L741 386.6L740.7 386.5L739 385.6L738.7 385.5L737.2 384.5L736.9 384.3L735.4 383.2L735.1 383.1L733.6 381.9L733.4 381.7L732 380.3L737.9 374L739.2 375.2L740.5 376.3L741.8 377.2L743.1 378L744.4 378.6L745.8 379.1L747.3 379.7L748.8 380L750.4 380.3L752 380.4L753.8 380.5H772.3L774 380.4L775.4 380.3L776.5 379.9L777.5 379.5L778.2 379.1L778.8 378.5L779.3 377.8L779.8 376.9L780.3 375.9L780.5 374.6L780.8 373L780.9 371.2L780.8 370L780.6 368.8L780.3 367.7L779.8 366.7L779.3 365.9L778.6 365L777.8 364.2L776.8 363.5L775.5 362.8L774 362.1L772.4 361.5L770.5 360.9L748.4 355.9L746.2 355.3L745.9 355.2L743.8 354.6L743.5 354.5L741.7 353.7L741.3 353.4L739.6 352.6L739.2 352.2L737.9 351.2L737.3 350.8L736.2 349.7L735.8 349.2L734.9 347.9L734.5 347.3L733.8 345.9L733.5 345.3L733 343.7L732.8 343.1L732.5 341.5L732.4 340.9L732.3 339.1V338.7L732.4 336.7V336.2L732.7 334.4L732.7 333.9L733.2 332.2L733.3 331.7L733.9 330.2L734.2 329.7L735 328.3L735.4 327.7L736.3 326.5L736.7 326L737.9 325L738.4 324.6L739.6 323.7L740.2 323.4L741.7 322.7L742.2 322.4L743.8 321.8L744.2 321.8L746 321.3L746.5 321.2L748.4 321H748.8L751 320.9H751.1H767.3H767.5L769.5 321H769.9L771.8 321.2H772.2L774 321.6L774.5 321.7L776.2 322.2L776.6 322.4L778.1 323L778.6 323.1L780 323.9L780.4 324.2ZM852 320.9V329.6H827.4V384.9H818.7V329.6H794.1V320.9ZM907.4 325.1 912.4 328.5 907.6 335.6 902.5 332.2H902.4L901.3 331.5L900.3 331L899.2 330.4L897.9 330.1L896.5 329.8L894.8 329.7L892.9 329.6H876.9L875 329.7L873.4 329.8L872 330.2L870.9 330.5L870 331L869.2 331.6L868.6 332.1L868.1 332.8L867.6 333.7L867.3 334.6L866.9 335.8L866.8 337.3L866.7 338.9L866.8 340.2L866.9 341.3L867.3 342.2L867.7 343L868.3 343.7L869 344.5L869.9 345.2L871 345.8L872.4 346.4L874.1 347L876 347.4L898.2 352.5L898.4 352.6L900.6 353.2L900.9 353.3L902.9 354L903.2 354.2L905 355L905.4 355.2L907 356.2L907.4 356.4L908.8 357.4L909.2 357.8L910.4 358.9L910.8 359.3L911.8 360.6L912.2 361L913 362.4L913.3 362.9L913.9 364.4L914.2 364.9L914.6 366.5L914.8 367.1L915 368.7L915.1 369.2L915.2 371V371.4L915.1 373.6L915 374L914.8 376L914.7 376.4L914.3 378.2L914.1 378.7L913.5 380.3L913.3 380.9L912.4 382.4L912.1 382.9L911 384.2L910.6 384.7L909.4 385.7L908.8 386.1L907.6 387L907 387.3L905.4 388L904.8 388.2L903.1 388.7L902.6 388.8L900.7 389L900.3 389.1L898.3 389.2H898.1H879.4H879.2L877.2 389.1H877L875 388.9L874.7 388.9L872.8 388.6L872.6 388.5L870.7 388.1L870.4 388L868.6 387.4L868.4 387.3L866.7 386.6L866.3 386.5L864.7 385.6L864.4 385.5L862.9 384.5L862.6 384.3L861.1 383.2L860.8 383.1L859.3 381.9L859.1 381.7L857.7 380.3L863.6 374L864.9 375.2L866.2 376.3L867.4 377.2L868.7 378L870.1 378.6L871.5 379.1L873 379.7L874.4 380L876 380.3L877.7 380.4L879.5 380.5H898L899.7 380.4L901.1 380.3L902.2 379.9L903.1 379.5L903.9 379.1L904.5 378.5L905 377.8L905.5 376.9L905.9 375.9L906.2 374.6L906.4 373L906.5 371.2L906.4 370L906.3 368.8L905.9 367.7L905.5 366.7L905 365.9L904.3 365L903.5 364.2L902.4 363.5L901.2 362.8L899.7 362.1L898.1 361.5L896.1 360.9L874.1 355.9L871.9 355.3L871.5 355.2L869.5 354.6L869.2 354.5L867.4 353.7L866.9 353.4L865.3 352.6L864.9 352.2L863.5 351.2L863 350.8L861.9 349.7L861.5 349.2L860.6 347.9L860.1 347.3L859.4 345.9L859.2 345.3L858.7 343.7L858.5 343.1L858.2 341.5L858.1 340.9L858 339.1V338.7L858.1 336.7V336.2L858.3 334.4L858.4 333.9L858.9 332.2L859 331.7L859.6 330.2L859.9 329.7L860.7 328.3L861.1 327.7L862 326.5L862.4 326L863.5 325L864 324.6L865.3 323.7L865.8 323.4L867.4 322.7L867.9 322.4L869.5 321.8L869.9 321.8L871.7 321.3L872.1 321.2L874.1 321H874.5L876.6 320.9H876.8H893H893.2L895.2 321H895.5L897.5 321.2H897.8L899.7 321.6L900.1 321.7L901.8 322.2L902.3 322.4L903.8 323L904.2 323.1L905.7 323.9L906.1 324.2ZM919.8 384.9V380.6H928.5V384.9Z"]};var{sin:gi,cos:mi,PI:ki,hypot:T0,sqrt:E0,min:on,max:we,exp:A0,abs:wu}=Math,qn=(i,t)=>new Rt(i,t),Ps=i=>on(1,we(0,i)),C0=i=>Ps(i)**2*(3-2*Ps(i)),pi=i=>A0(-i*i),R0={Eclipse:[[1,2,1,1,1,1,1,1],[3,1,1,2,2,1,1,1,1,1,1,1,1,1,1]],mark:[[1,2,1,1,1,2,1,1,2,2,1],[2,1,1,2,2,1,2,2,1,2,1,1]],"Your taste is":[[5,2,2,3,2,2,1,2,1,3,1],[2,1,2,3,1,3,3,2,4,1,3,1]],"You see it":[[1,2,1,1,1,1,1,1],[3,1,1,2,2,1,1,1,1,1,1,1,1,1,1]],"They see it":[[1,1,1,1,1,1,1,1,1],[3,1,1,2,1,1,1,1,2,1,2,1,2,1]]};function I0(i){let t=i.match(/[A-Z]|-?(?:\d+\.?\d*|\.\d+)/g),e=[],n,s,r=0,o,a=()=>+t[r++],c=()=>qn(a(),a());function l(h){(!s||!s.equals(h))&&n.push(h),s=h}for(;r<t.length;)switch(/[A-Z]/.test(t[r])&&(o=t[r++]),o){case"M":n=[],e.push(n),s=null,l(c()),o="L";break;case"L":l(c());break;case"H":l(qn(a(),s.y));break;case"V":l(qn(s.x,a()));break;case"Q":{let h=s,f=c(),u=c(),d=we(1,Math.ceil(E0(T0(h.x-2*f.x+u.x,h.y-2*f.y+u.y)/.28)));for(let g=1;g<d;g++){let L=g/d,m=1-L;l(qn(m*m*h.x+2*m*L*f.x+L*L*u.x,m*m*h.y+2*m*L*f.y+L*L*u.y))}l(u);break}case"Z":s.equals(n[0])&&n.pop();break;default:throw new Error("Unknown outline command "+o)}return e}function P0(i){let t=[];for(let a of i)for(let c=0;c<a.length;c++){let l=a[c],h=a[(c+1)%a.length];t.push({a:l,b:h,d:h.clone().sub(l),cuts:[0,1]})}let e=(a,c)=>{c>1e-9&&c<1-1e-9&&a.cuts.push(c)};for(let a=0;a<t.length;a++)for(let c=a+1;c<t.length;c++){let l=t[a],h=t[c];if(we(l.a.x,l.b.x)<on(h.a.x,h.b.x)||we(h.a.x,h.b.x)<on(l.a.x,l.b.x)||we(l.a.y,l.b.y)<on(h.a.y,h.b.y)||we(h.a.y,h.b.y)<on(l.a.y,l.b.y))continue;let f=h.a.clone().sub(l.a),u=l.d.cross(h.d);if(wu(u)>1e-10){let d=f.cross(h.d)/u,g=f.cross(l.d)/u;d>=-1e-9&&d<=1+1e-9&&g>=-1e-9&&g<=1+1e-9&&(e(l,d),e(h,g))}else if(wu(f.cross(l.d))<1e-10)for(let[d,g]of[[l,h],[h,l]])for(let L of[d.a,d.b])e(g,L.clone().sub(g.a).dot(g.d)/g.d.lengthSq())}function n(a,c){let l=0;for(let{a:h,b:f,d:u}of t)h.y>c!=f.y>c&&a<h.x+(c-h.y)*u.x/u.y&&(l+=u.y>0?1:-1);return l!==0}let s=a=>Math.round(a.x*1e6)+","+Math.round(a.y*1e6),r=new Map;for(let{a,d:c,cuts:l}of t){l.sort((f,u)=>f-u);let h=1e-6/c.length();for(let f=1;f<l.length;f++){let u=l[f-1],d=l[f];if(d-u<1e-8)continue;let g=a.clone().addScaledVector(c,(u+d)*.5),L=n(g.x-h*c.y,g.y+h*c.x),m=n(g.x+h*c.y,g.y-h*c.x);if(L===m)continue;let p=a.clone().addScaledVector(c,L?u:d),M=a.clone().addScaledVector(c,L?d:u);r.set(s(p),[p,s(M)])}}let o=[];for(;r.size;){let a=r.keys().next().value,c=a,l=[];do{let h=r.get(c);if(!h)throw new Error("Open outline at "+c);l.push(h[0]),r.delete(c),c=h[1]}while(c!==a);l.length>=3&&o.push(l)}return o}function ll(i){let t=[],e=new ws,n=i==="Your taste is";bu[i].forEach((o,a)=>{let c=I0(o);for(let l of R0[i][a]){let h=c.splice(0,l),f=n?P0(h):h,u=new ws().setFromPoints(f.flat());e.union(u),t.push({row:a,loops:f,center:u.getCenter(qn())})}});let s=e.getCenter(qn()),r=2/(e.max.x-e.min.x);for(let o of t){o.center.sub(s).multiply(qn(r,-r));for(let a of o.loops)for(let c of a)c.sub(s).multiply(qn(r,-r));o.shapes=o.loops.filter(Vi.isClockWise).map(a=>[a]);for(let a of o.loops.filter(c=>!Vi.isClockWise(c)))o.shapes.find(([l])=>new ws().setFromPoints(l).containsPoint(a[0])).push(a)}return t}var al=new Map;function Is(i){return al.has(i)||al.set(i,new Gt(i)),al.get(i)}var ke=(i,t,e)=>Is(i).clone().lerp(Is(t),Ps(e));function Ds(){let i=[],t=[],e=[];function n(a,c,l,h){return i.push(a,c,l),t.push(h.r,h.g,h.b),i.length/3-1}function s(a,c,l,h){e.push(a,c,h,c,l,h)}function r(a,c,l){for(let h=0;h<l;h++){let f=(h+1)%l;s(a+h,a+f,c+f,c+h)}}function o(a){let c=new Le;c.setAttribute("position",new Jt(i,3)),c.setAttribute("color",new Jt(t,3)),c.setIndex(e);let l=new $t(c,new Ye({vertexColors:!0}));return l.name=a,l}return{point:n,quad:s,strip:r,mesh:o,ix:e,p:i}}function D0(i,t,e){let n=t.clone().sub(i).normalize(),s=e.clone().sub(t).normalize();return qn(-n.y-s.y,n.x+s.x).divideScalar(we(.001,1+n.dot(s))).clampLength(0,1.65)}function hl(i,t,{depth:e,bevel:n,vision:s,bed:r,mask:o}){for(let a of t.shapes){let c=a.map(L=>L.map((m,p)=>D0(L[(p+L.length-1)%L.length],m,L[(p+1)%L.length]))),l=a.map((L,m)=>L.map((p,M)=>p.clone().addScaledVector(c[m][M],-n))),h=l.flat(),f=a.flat(),u=i.p.length/3;for(let L of h){let m=.47+.26*L.x-.48*L.y;i.point(L.x,L.y,e,s?ke(16776951,15067371,m):ke(4269599,2496278,m))}for(let[L,m,p]of Vi.triangulateShape(l[0],l.slice(1)))i.ix.push(u+L,u+m,u+p);let d=i.p.length/3;for(let L of f)i.point(L.x,L.y,0,Is(s?3228498:4201748));let g=Vi.triangulateShape(a[0],a.slice(1));for(let[L,m,p]of g)i.ix.push(d+p,d+m,d+L),o&&o.push(f[L].x,f[L].y,f[m].x,f[m].y,f[p].x,f[p].y);a.forEach((L,m)=>{let p=L.length,M=c[m],_=M.map(y=>Ps(.5+.43*y.y-.24*y.x)),x=(y,R,O)=>{let N=i.p.length/3;return y.forEach((k,V)=>i.point(k.x,k.y,R,O(_[V],k))),N},I=(y,R)=>s?ke(8621202,16775920,y+.13*mi(7*R.x+1.8*R.y)):ke(4530198,12154178,y*y),w=x(l[m],e,I),A=x(L,e-n,(y,R)=>s?ke(5792880,14998220,y):ke(5976092,15910034,y*y)),E=x(L,e-n,y=>s?ke(7758677,16438176,.84*y+.15):ke(6895138,13207900,y)),v=x(L,0,y=>s?ke(2570052,9143676,y):ke(3611926,7750189,y));if(i.strip(w,A,p),i.strip(E,v,p),r){let y=r.p.length/3;for(let R of L)r.point(R.x,R.y,0,Is(9725e3));L.forEach((R,O)=>{let N=M[O],k=.0022+.0018*_[O];r.point(we(-1,on(1,R.x+N.x*k)),R.y+N.y*k,-.0012,ke(16775916,11172187,_[O]))}),L.forEach((R,O)=>{let N=M[O],k=.0045+.0055*(1-_[O]);r.point(we(-1,on(1,R.x+N.x*k)),R.y+N.y*k,-.0018,Is(16248799))}),r.strip(y,y+p,p),r.strip(y+p,y+2*p,p)}})}}function U0(i,t){let e=Ds(),n=t?.038:.055,s=ll(t?"Your taste is":"mark").map((r,o)=>{let a=Ds();hl(a,r,{depth:n,bevel:t?83e-5:.0019,bed:e});let c=a.mesh("Type "+(o+1));return c.matrixAutoUpdate=!1,i.add(c),{m:c,x:r.center.x,y:r.center.y,row:r.row}});return i.add(e.mesh("Paper shoulder")),(r,o,a,c)=>{let l=gi(.69*r-.53)*1.23+.09*o,h=r*.135%1*3.1-1.47;for(let f of s){let u=pi((f.x-.94*o)/.205)*pi((f.y+.32*a)/.235),d;if(t){let g=f.x-.36*f.y-l;d=.49+.48*pi((g+.32)/.31)-.41*pi(g/.19)}else{let g=h-f.x-f.row*.185;d=.77-.695*pi(g/.124)+.18*pi((g-.21)/.15)}d=Ps(d+.11*u),d+=(.052-d)*Ps(1.4*c*u),f.m.matrix.set(1,0,-.025*f.x*d,0,0,1,(t?.26:.275)*d,0,0,0,d,0,0,0,0,1),f.m.matrixWorldNeedsUpdate=!0}}}function N0(i){let e=["You see it","They see it"].map(n=>{let s=[Ds(),Ds()];for(let r of ll(n))hl(s[r.row],r,{vision:!0,depth:.041,bevel:95e-5});return s.map((r,o)=>{let a=r.mesh(n+" / "+(o+1));a.geometry.computeBoundingBox();let c=a.geometry.boundingBox;return a.position.y=(c.min.y+c.max.y)/2,a.geometry.translate(0,-a.position.y,-.0205),i.add(a),a})});return(n,s,r,o,a)=>{for(let c=0;c<2;c++){let l=C0((a-.315*c)/.685),h=-.068+.013*gi(.65*n+c*.42)+.025*r-.036*o,f=ki*l+h,u=f>ki*.5;e[0][c].visible=!u,e[1][c].visible=u;let d=e[+u][c];d.rotation.x=f-(u?ki:0),d.position.z=-.068*gi(ki*l)}}}var Ve=112,cl=.986;function F0(){let i=Ds(),t=i.point(0,0,0,Is(15249266)),e=(a,c,l)=>{let h=i.p.length/3;for(let f=0;f<Ve;f++){let u=f*2*ki/Ve,d=a*mi(u),g=a*gi(u);i.point(d,g,c,l(d,g,u))}return h},n;for(let a=1;a<=12;a++){let c=e(cl*a/12,0,(l,h,f)=>{let u=-.66*l+.75*h,d=.24*pi((u-.43)/.28)+.12*pi((u+.75)/.15),g=.42+.34*u+d+.046*mi(f*2)*a/12;return ke(12350527,16769441,g)});if(a===1)for(let l=0;l<Ve;l++)i.ix.push(t,c+l,c+(l+1)%Ve);else i.strip(c,n,Ve);n=c}let s=e(cl,0,(a,c,l)=>ke(13076812,16773058,.52+.49*mi(2*l+.4))),r=e(.998,-.0035,(a,c,l)=>ke(8737069,16777185,.37+.59*gi(l-.58)+.26*mi(3*l))),o=e(1,-.014,(a,c,l)=>ke(4533538,8934711,.38+.35*gi(l-.6)));i.strip(r,s,Ve),i.strip(o,r,Ve);for(let a=1;a<Ve-1;a++)i.ix.push(o,o+a+1,o+a);return i.mesh("Brass eclipse")}function V0(i){let t=[];function e(n,s,r,o,a,c){let l=(n-r)**2+(s-o)**2,h=(r-a)**2+(o-c)**2,f=(a-n)**2+(c-s)**2;if(we(l,h,f)<.048**2){t.push(n,s,r,o,a,c);return}h>l&&h>=f?[n,s,r,o,a,c]=[r,o,a,c,n,s]:f>l&&f>h&&([n,s,r,o,a,c]=[a,c,n,s,r,o]);let u=(n+r)*.5,d=(s+o)*.5;e(n,s,u,d,a,c),e(u,d,r,o,a,c)}for(let n=0;n<i.length;n+=6)e(...i.slice(n,n+6));return new Float64Array(t)}function O0(i,t){let e=V0(t),n=new Float64Array((Ve+4)*2),s=new Float64Array(n.length),r=new Float64Array(Ve),o=new Float64Array(Ve);for(let u=0;u<Ve;u++){let d=(u+.5)*2*ki/Ve;r[u]=mi(d),o[u]=gi(d)}let a=new Float32Array((e.length*2+Ve*3)*3),c=new Fe(a,3).setUsage(rn),l=new Le;l.setAttribute("position",c);let h=new $t(l,new Ye({color:1053977}));h.name="Reversed ink",h.frustumCulled=!1,i.add(h);let f=mi(ki/Ve);return(u,d,g,L,m=0)=>{let p=m?e:t,M=0,_=g*f;for(let x=0;x<p.length;x+=6){let I=0;for(let v=0;v<6;v+=2){let y=n[v]=p[x+v]-u,R=n[v+1]=p[x+v+1]-d;I=we(I,y*y+R*R)}let w=6,A=n,E=s;if(I>_*_){let v=on(n[0],n[2],n[4]),y=we(n[0],n[2],n[4]),R=on(n[1],n[3],n[5]),O=we(n[1],n[3],n[5]);if(we(v,-y,0)**2+we(R,-O,0)**2>g*g)continue;for(let N=0;N<Ve&&w>=6;N++){let k=r[N],V=o[N];if(k*(k>0?y:v)+V*(V>0?O:R)<=_)continue;let X=0,ot=A[w-2],J=A[w-1],et=k*ot+V*J-_;for(let gt=0;gt<w;gt+=2){let bt=A[gt],Ft=A[gt+1],st=k*bt+V*Ft-_;if(et<=0!=st<=0){let ht=et/(et-st);E[X++]=ot+ht*(bt-ot),E[X++]=J+ht*(Ft-J)}st<=0&&(E[X++]=bt,E[X++]=Ft),ot=bt,J=Ft,et=st}let dt=A;A=E,E=dt,w=X}}for(let v=2;v<w-2;v+=2)a[M++]=A[0]+u,a[M++]=A[1]+d,a[M++]=L,a[M++]=A[v]+u,a[M++]=A[v+1]+d,a[M++]=L,a[M++]=A[v+2]+u,a[M++]=A[v+3]+d,a[M++]=L}if(m)for(let x=0;x<M;x+=3){let I=a[x]-u,w=a[x+1]-d,A=we(0,1-(I*I+w*w)/(g*g))*m;a[x]+=I*.302*A,a[x+1]+=w*.302*A,a[x+2]+=.045*A}l.setDrawRange(0,M/3),c.clearUpdateRanges(),M&&c.addUpdateRange(0,M),c.needsUpdate=!0}}function B0(i){let t=Ds(),e=[],n=.034;for(let a of ll("Eclipse"))hl(t,a,{vision:!0,depth:n,bevel:95e-5,mask:e});let s=t.mesh("Ivory type"),r=F0();i.add(s,r);let o=O0(i,e);return(a,c,l,h,f,u)=>{let d=.49+.25*h,g=.28+.048*h,L=.985*(1-g)*((1-d)*gi(.43*a-.74)+c*d),m=.034*mi(.54*a)-.035*l,p=n+.021-.004*h,M=u?on(1,u.power):0;if(u){let _=we(-.984+g,on(.984-g,u.x)),x=we(-.414+g,on(.414-g,u.y));L+=(_-L)*M,m+=(x-m)*M,p+=.042*M}r.position.set(L,m,p),r.scale.set(g,g,1),o(L,m,g*cl,p+8e-4,M)}}function Tu(i){let t=new pe,e=i===5?B0(t):i===9?N0(t):U0(t,i===10);return t.userData.pose=(n=0,s=0,r=0,o=0,a=0,c=null)=>e(n,s,r,o,a,c),t.userData.pose(),t}function Eu(){let i=new pe,t=new pe,e=new pe,n=new pe;i.name="Mind / Make \u2022 shortwave portrait",i.add(t),t.add(e),e.add(n),n.position.y=254;let{sin:s,cos:r,PI:o}=Math,a=o*2,c=(W,D,P)=>new U(W,D,P),l=(W,D=.14,P=.34,z=0,q=1)=>new xn({color:W,metalness:D,roughness:P,emissive:z,emissiveIntensity:q}),h=l(1392187,.17,.29),f=l(3166797,.26,.3),u=l(1124135,.28,.42),d=l(12693136,.42,.42),g=l(14533019,.2,.31),L=l(14593910,.62,.3),m=l(8413764,.49,.35),p=l(13024682,.62,.24),M=l(5581599,.06,.54),_=l(12685925,.08,.56),x=l(1515551,.3,.36),I=l(1713187,.04,.56),w=l(3614756,.13,.47),A=l(11420446,.2,.31),E=l(7611925,.29,.38),v=l(463377,.14,.43),y=l(16692020,.1,.27,15626769,.82),R=l(16772017,.08,.29,16758088,1.25),O=l(16770725,.09,.33,16758089,.28),N=new Map;function k(W,D,P,z,q=n){let j=new pe;return j.name=W,j.position.set(D,P,z),q.add(j),j}function V(W,D,P,z,q,j=n){N.has(j)||N.set(j,new Map);let K=N.get(j);K.has(D)||K.set(D,{p:[],n:[],i:[]});let{p:Y,n:tt,i:lt}=K.get(D),C=W.attributes.position,Z=W.attributes.normal,B=Y.length/3;for(let H=0;H<C.count;H++)Y.push(C.getX(H)+P,C.getY(H)+z,C.getZ(H)+q),tt.push(Z.getX(H),Z.getY(H),Z.getZ(H));for(let H of W.index.array)lt.push(H+B);W.dispose()}function X(W,D,P){let z=new Le;return z.setAttribute("position",new Jt(W,3)),z.setIndex(P),D?z.setAttribute("normal",new Jt(D,3)):z.computeVertexNormals(),z}function ot(W,D,P){for(let z=0;z<P;z++){let q=D+z,j=D+(z+1)%P;W.push(q,j,q+P,j,j+P,q+P)}}function J(W,D,P,z,q){for(let j=0;j<4;j++){let K=(W/2-P)*(j===0||j===3?1:-1),Y=(D/2-P)*(j<2?1:-1);for(let tt=0;tt<=z;tt++){let lt=(j+tt/z)*o/2;q(K+P*r(lt),Y+P*s(lt),r(lt),s(lt))}}}function et(W,D,P,z,q,j=7,K=4){let Y=[],tt=[],lt=[],C=4*(j+1);for(let B of[-1,1])for(let H=0;H<=K;H++){let ft=(B<0?H/K-1:H/K)*o/2,rt=q*(1-r(ft)),pt=B*(P/2-q)+q*s(ft);Y.length&&ot(lt,Y.length/3-C,C),J(W,D,z,j,(Mt,Tt,Et,Qt)=>{Y.push(Mt-Et*rt,Tt-Qt*rt,pt),tt.push(Et*r(ft),Qt*r(ft),s(ft))})}let Z=Y.length/3-C;for(let B=1;B<C-1;B++)lt.push(0,B+1,B,Z,Z+B,Z+B+1);return X(Y,tt,lt)}function dt(W,D=72,P=0){let z=[],q=[];for(let[j,K,Y=0]of W){z.length&&ot(q,z.length/3-D,D);for(let tt=0;tt<D;tt++){let lt=a*tt/D,C=j-Y*(.5+.5*r(lt*P));z.push(C*r(lt),C*s(lt),K)}}return X(z,null,q)}let gt=(W,D,P=36)=>new ui(W,W,D,P).rotateX(o/2),bt=(W,D=12)=>new Ln(W,D,Math.max(6,D/2)),Ft=(W,D,P)=>new mn(W,D,P);function st(W,D,P,z,q=10,j=n){let K=D.clone().sub(W),Y=W.clone().lerp(D,.5),tt=new ui(P,P,K.length(),q);tt.applyQuaternion(new qe().setFromUnitVectors(c(0,1,0),K.normalize())),V(tt,z,Y.x,Y.y,Y.z,j)}V(et(854,550,249,60,30,10,5),h,0,0,0),V(et(857,553,21,60,6),u,0,0,8),V(et(858,554,10,60,3),L,0,0,9),V(et(834,530,58,54,23,9,5),f,0,0,105),V(et(771,467,22,40,9),m,0,6,132),V(et(761,458,31,35,14,9,5),d,0,8,141),V(et(738,424,15,37,6),u,0,0,-121),V(et(728,414,19,33,8),h,0,0,-123);for(let W=0;W<11;W++){let D=382-5*Math.abs(5-W);V(et(D,9,6,4,2,3,1),u,-75,123-W*20,-132)}for(let W of[-1,1]){for(let D=0;D<7;D++)V(et(90,9,6,4,2,3,1).rotateY(W*o/2),u,W*427,93-D*22,-46);for(let D of[-1,1]){let P=W*353,z=8+D*201;V(gt(6.4,2,16),m,P,z,157),V(bt(5.4).scale(1,1,.53),L,P,z,158),V(Ft(8,1.35,1.2).rotateZ(W*D*.68),w,P,z,160.4),V(gt(7,3,16),p,W*330,D*173,-133)}V(et(69,65,18,14,6,4,2).rotateX(o/2),m,W*226,278,0),V(et(59,52,11,10,4,4,2).rotateX(o/2),L,W*226,289,0)}let ht=76,yt=ht*o/2,mt=2*(yt+21)+300;function Ct(W){if(W>mt/2){let[D,P,z,q]=Ct(mt-W);return[-D,P,-z,q]}if(W<21)return[-226,286+W,-1,0];if(W<21+yt){let D=(W-21)/ht;return[-150-ht*r(D),307+ht*s(D),-r(D),s(D)]}return[W-mt/2,383,0,1]}{let W=[],D=[],P=[],z=[0],q=5,j=4*(q+1);for(let K=0;K<=24;K++)z.push(21+yt*K/24);for(let K of z.concat(z.map(Y=>mt-Y).reverse())){let[Y,tt,lt,C]=Ct(K);W.length&&ot(P,W.length/3-j,j),J(41,37,10,q,(Z,B,H,ft)=>{W.push(Y+Z*lt,tt+Z*C,B),D.push(lt*H,C*H,ft)})}V(X(W,D,P),M,0,0,0);for(let K=13;K<mt-9;K+=14){let[Y,tt,lt,C]=Ct(K);for(let Z of[-1,1])V(Ft(7,2.2,1.6).rotateZ(Math.atan2(-lt,C)),_,Y+Z*10*lt,tt+Z*10*C,18.6)}}let It=W=>c(322+W*.51,296+W*.86,-54);V(new ui(15,23,22,20),m,322,283,-54),V(bt(15,20),L,322,296,-54);for(let[W,D,P]of[[4,70,6],[70,124,4.5],[124,173,3.2]])st(It(W),It(D),P,p,14),st(It(D-6),It(D),P+1.4,m,14);let Ot=It(173);V(bt(9.6,16),A,Ot.x,Ot.y,Ot.z);let Wt=-117,Nt=16;V(gt(207,9,88),m,Wt,Nt,159),V(dt([[205,159],[205.5,164],[203,171],[198,178],[194,180],[190,180],[186,177],[183,171],[183,165]],92),g,Wt,Nt,0),V(dt([[186,166],[186,173],[184,177],[181,179],[174,179],[170,175],[168,169],[168,164]],92),x,Wt,Nt,0),V(new Zn(184,2.3,7,88),L,Wt,Nt,176),V(new Ln(173,68,30).scale(1,1,24/173),v,Wt,Nt,167);let kt=l(1188128,.13,.37),F=(W,D)=>167+24*Math.sqrt(Math.max(0,1-(W*W+D*D)/29929));for(let W=-4;W<=4;W++)for(let D of[!1,!0]){let P=[],z=[],q=[],j=W*34,K=Math.sqrt(166**2-j**2);for(let Y=0;Y<=28;Y++){let tt=(Y/14-1)*K;for(let C of[-.54,.54]){let Z=D?tt:j-C,B=D?j+C:tt;P.push(Z,B,F(Z,B)+.34),z.push(0,0,1)}let lt=2*Y;Y&&q.push(lt-2,lt,lt+1,lt-2,lt+1,lt-1)}V(X(P,z,q),kt,Wt,Nt,0)}let re=k("Blink",Wt,Nt+6,194),Bt=k("Listener",-55,0,0,re),zt=k("Observer",55,0,0,re),wt=[];for(let W of[Bt,zt]){V(new Zn(20,2.6,8,48).scale(1,1.27,1),y,0,0,0,W);let D=k("Amber gaze",0,0,0,W);wt.push(D),V(bt(6.6,16).scale(.91,1.13,.64),R,0,0,1.3,D)}let vt=[16761458,12875834].map(W=>new Ye({color:W,side:Ee})).map((W,D)=>{let z=[];for(let Y=0;Y<80;Y++){let tt=2*Y;z.push(tt,tt+2,tt+1,tt+1,tt+2,tt+3)}let q=X(new Float32Array(486),null,z),j=new $t(q,W);j.position.set(Wt,Nt,0),j.frustumCulled=!1,n.add(j);let K=q.attributes.position.setUsage(rn);return(Y,tt,lt,C,Z,B,H)=>{let ft=Y*.76-6.72*H,rt=1+.44*C+.23*H+.19*Z;W.color.setHex(D?11891256:16761446).multiplyScalar(rt);for(let pt=0;pt<=80;pt++){let Mt=2*pt/80-1,Tt=104*Mt,Et=Mt-.21*s(ft)-.2*D,Qt=s(9*Et+ft*.74)*Math.exp(-4.4*Et*Et),ee=(D?-1:1)*(s(4.3*Mt+.28*s(Y))*.92-Mt*.23),_e=(s(Mt*16+Y*5.61-D*1.13)+.52*s(Mt*27-Y*4.1))*Math.exp(-Mt*Mt*3.1),fe=tt*Qt+lt*ee+C*_e,ne=17+4*H+4*Z+4*B,Oe=-76+(D?-4:5)+ne*fe,Be=(1-Mt*Mt)*(2.2+.75*C)+.58,Se=F(Tt,Oe)+1.6+D*.42;K.setXYZ(pt*2,Tt,Oe-Be,Se),K.setXYZ(pt*2+1,Tt,Oe+Be,Se)}K.needsUpdate=!0}});V(et(204,82,17,17,7,5,3),w,218,140,158),V(et(192,71,18,15,7,5,3),L,218,141,163),V(et(183,63,13,11,5,5,3),O,218,141,169);for(let W=0;W<=18;W++){let D=W%3?7:15,P=145+8.1*W;V(Ft(2.4,D,1.2).rotateZ(-.13),W>14?E:x,P,136+D/2,176)}let T=k("Signal",168,120,178);V(Ft(3.2,57,1.7),E,0,27,0,T),V(gt(6.4,5.5,16),x,168,120,178.5),V(gt(3.3,1.7,12),L,168,120,181.7);for(let W=0;W<4;W++)V(et(35,7.8,5,3.8,2,3,2),g,309,35-W*15,156),V(et(32,5.7,4,2.7,1.5,3,2),w,309,36-W*15,157.2);function S(W,D,P,z,q,j,K){let Y=k(W,D,P,162),tt=z;V(gt(tt+4,8,72),m,D,P,159),V(gt(tt+1,6,72),K,D,P,164),V(dt([[tt-4,2],[tt,6,2],[tt,22,3],[tt-1,26,3.4],[tt-4,29,2.8],[tt-9,32],[tt-12,32]],q*6,q),j,0,0,0,Y),V(gt(tt-10,4,72),L,0,0,31,Y),V(gt(tt-11.6,4,72),j,0,0,31.8,Y),V(Ft(2.9,.46*tt,1.5),O,0,tt*.77-12,34,Y);for(let lt=-6;lt<=6;lt++){let C=lt*o*.125,Z=lt%3===0,B=tt+14;V(Ft(Z?3.2:3,Z?7.5:3,1.3).rotateZ(-C),w,D+B*s(C),P+B*r(C),157)}return Y}let $=S("Bias",145,15,37,25,x,I),ct=S("Tuning",252,-89,51,31,A,E),ut={A:"0003244340 0242",B:"00043443322202 32413000",D:"00042443412000",E:"44040040 0232",G:"43341403011030414222",I:"0444 2420 0040",K:"0004 440240",L:"040040",M:"0004224440",N:"00044044",S:"4414031232413000",T:"0444 2420",U:"040110304144","/":"0044"};function at(W,D,P,z,q,j,K){let Y=q*.148,tt=q*.161,lt=q/4,C=D-j*(W.length-1)/2;for(let Z of W){if(ut[Z])for(let B of ut[Z].split(" "))for(let H=2;H<B.length;H+=2){let ft=(B[H-2]-2)*tt,rt=(B[H-1]-2)*lt,pt=(B[H]-2)*tt,Mt=(B[H+1]-2)*lt,Tt=Math.hypot(pt-ft,Mt-rt);V(Ft(Tt+Y*.66,Y,.9).rotateZ(Math.atan2(Mt-rt,pt-ft)),K,C+(ft+pt)/2,P+(rt+Mt)/2,z)}C+=j}}let At=new Ye({color:3946797});at("SIGNAL",218,201,157.2,19,20,At),at("BIAS",145,-55,157.2,17,17,At),at("TUNING",252,-178,157.2,19,20,At),V(et(212,29,7,6,3,4,2),L,Wt,-205,157),V(et(206,25,4,4,1.7,4,2),x,Wt,-205,160),at("MIND / MAKE",Wt,-205,162.65,15.3,17.3,g);for(let[W,D]of N)for(let[P,{p:z,n:q,i:j}]of D){let K=new $t(X(z,q,j),P);W.add(K)}N.clear();function xt(W,D,P,z,q=!1){let j=D*4,K=[],Y=[],tt=[],lt=new Gt(P);for(let[H,ft,rt,pt,Mt=0,Tt=1]of W){K.length&&ot(Y,K.length/3-j,j);for(let Et=0;Et<j;Et++){let Qt=a*Et/j,ee=s(Qt),_e=r(Qt),fe=Math.min(1,Math.max(0,(H+700)/250)),ne=Math.abs(Qt-o),Oe=Math.min(ne,o-ne)-(1.01-.09*fe),Be=q?0:Math.exp(-((Oe*26)**2)),Se=q?0:Math.exp(-(((Math.abs(Oe)-.06)*25)**2)),vn=q?0:Math.exp(-(((Oe-.14)*6.2)**2))*(1-fe),yi=s(46*Qt+.094*H)*.044+r(.138*H+52*Qt)*.052,Mn=r(9*Qt+H*.003)*.5+r(6*Qt+H*.0075)*.38+s(18*Qt-H*.009)*.19,me=Et%4===1?.7:Et%4===2?.8:Et%4===3?.13:-.15,Ie=(me+Mn)*z-Be*7+Se*3+vn*9,Dn=Math.max(0,_e),Er=Math.max(0,-_e);K.push((ft+Ie)*ee,H-pt*(Dn*Dn+.72*Er*Er)+3*s(Qt*3+H*.004),Mt+(rt+Ie)*_e);let Ho=.73+.3*me+.1*s(34*Qt+1.22)+.055*s(147*Qt+.038*H)+.115*Mn-.44*Be+.2*Se-.28*vn+yi,b=lt.clone().multiplyScalar(Tt*Ho);tt.push(b.r,b.g,b.b)}}let C=X(K,null,Y);C.setAttribute("color",new Jt(tt,3));let Z=l(16777215,.01,.91);Z.vertexColors=!0,Z.side=Ee;let B=new $t(C,Z);B.name=q?"Rolled collar":"Merino shoulders",t.add(B)}return xt([[-712,1,1,18,4,.3],[-709,330,174,21,4,.45],[-705,544,243,25,4,.53],[-693,572,255,29,5,.86],[-681,575,259,30,5,.89],[-665,573,262,32,5,.95],[-640,569,264,32,5,.94],[-607,564,259,34,6,.95],[-571,556,251,35,6,1],[-534,541,241,38,7,1],[-508,521,232,39,7,.96],[-489,498,224,39,8,1],[-471,467,216,39,8,1],[-458,431,210,43,8,.97],[-445,379,201,41,8,.95],[-432,326,192,38,7,.93],[-421,269,184,35,6,.82],[-410,230,176,27,5,.64],[-399,189,165,24,5,.5],[-355,165,146,12,0,.39],[-240,144,118,0,0,.28]],154,8863529,2.9),xt([[-425,171,151,31,4,.33],[-420,212,171,30,5,.44],[-415,225,179,28,5,.68],[-409,233,182,28,5,1],[-398,238,184,29,5,1],[-387,239,185,28,5,.93],[-373,238,186,26,4,.91],[-348,236,185,22,3,.88],[-330,235,183,18,2,.84],[-318,235,182,13,2,.82],[-305,231,176,10,1,.8],[-296,221,168,6,1,.76],[-292,203,155,2,0,.55],[-295,184,142,1,0,.36],[-285,179,136,1,0,.3],[-242,170,121,0,0,.17]],80,9455918,3.5,!0),t.scale.setScalar(.00153),t.position.y=.226,i.userData.pose=(W=0,D=0,P=0,z=0,q=0,j={})=>{let[K,Y,tt]=j.weights||[+(q===0),+(q===1),+(q===2)],lt=Math.max(0,j.age??10),C=j.reduced,Z=C?0:Math.min(1,lt*6)*Math.exp(-2.7*Math.max(0,lt-.22)),B=C?0:Math.pow(s(o*Math.min(1,lt/1.45)),1.7)*K,H=C?0:Math.pow(s(o*Math.min(1,Math.max(0,lt-.25)/1.49)),2)*K,ft=(W+1.24)%4.93,rt=C?1:Math.min(1,Math.abs(ft-3.23)*8.1),pt=C?0:s(W*1.32);e.position.y=-254+5*tt-7*z+3*pt+Z*15*tt-10*H,e.rotation.set(.028*P+.039*K+.122*H-.073*tt,.048*D+.096*Y,-.015*K+.125*Y-.057*tt+.035*Z*(Y-tt)+.015*pt),re.scale.y=(.074+.926*rt*rt*(3-2*rt))*(1-.21*H),Bt.scale.set(1+.16*tt,1-.38*Y+.23*tt+.19*tt*Z,1),zt.scale.set(1+.16*tt,1+.18*Y+.23*tt+.19*tt*Z,1),Bt.position.y=-6*Y,zt.position.y=9*Y;for(let Tt of wt)Tt.position.set(8*D+pt-6*Y-5*B,-9*P+3*tt+3*B+5*H,0);let Mt=s(W*1.6);for(let Tt of vt)Tt(W,K,Y,tt,Z,z,B);T.rotation.z=-.82-.058*s(W*8)-.032*s(W*13.2)-.19*Y-.46*tt-.19*z-.07*D-.13*Z+.36*B,$.rotation.z=.41+.28*P-.52*Y-.81*tt,ct.rotation.z=-.49-.45*D-.8*z-1.26*Y-2.37*tt+2.52*B,ct.position.z=162-3*z,y.emissiveIntensity=.81+Mt*.055+.42*z+.3*tt,O.emissiveIntensity=.24+.03*Mt+.22*z+.21*Z+.16*B},i.userData.pose(),i}function Au(){let i=new pe,t=new pe;i.name="Mind / Make \u2022 opal cortex",i.add(t);let{sin:e,cos:n,exp:s,sqrt:r,PI:o}=Math,a=o*2,c=U,l=D=>Math.max(0,Math.min(1,D)),h=(D,P=!1)=>{let z=[];for(let q=0;q<D.length;q+=2)z.push(new c(D[q],D[q+1],0));return new hi(z,P)},f=(D,P,z)=>{let q=new $t(P,z);return D.add(q),q},u=(D,P,z,q)=>new xn({color:D,metalness:P,roughness:z,...q}),d=h([57,3,69,4,81,8,93,16,105,25,113,36,118,47,118,55,114,63,108,68,100,71,91,76,83,75,77,74,73,81,63,87,54,88,44,86,36,81,30,76,23,70,14,66,7,63,3,58,2,50,4,40,11,30,19,21,27,15,40,7,48,5],!0).getPoints(360),g=56,L=40,m=new Float32Array(1024);for(let D=0;D<m.length;D++){let P=a*D/m.length,z=n(P),q=e(P);for(let j=1;j<d.length;j++){let K=d[j-1],Y=d[j],tt=K.x-g,lt=K.y-L,C=Y.x-g,Z=Y.y-L,B=z*lt-q*tt,H=z*Z-q*C;if(B<=0&&H>=0){m[D]=(tt*Z-lt*C)/(H-B);break}}}function p(D){let P=(D/a+2)*m.length,z=Math.floor(P),q=P-z;return m[z&1023]*(1-q)+m[z+1&1023]*q}let M=[];function _(D,...P){let z=h(P),q=z.getPoints(Math.ceil(z.getLength()/1.25)),{min:j,max:K}=new En().setFromPoints(q).expandByScalar(8.5);M.push({weight:D,path:q,min:j,max:K})}_(1.65,80,84,79,74,82,69,81,62,84,57,81,53,75,52,71,48,63,47,56,43,50,43,45,39,41,38,35,31),_(1.38,55,-6,56,7,61,13,60,17,65,21,67,26,73,28,76,35,80,39,81,45),_(1.1,67,0,66,8,70,13,70,18,76,22,80,28,84,32,85,39,90,43),_(1.04,44,0,46,9,52,13,52,18,57,22,59,27,64,33,69,35,71,41),_(.7,50,26,55,30,56,35,61,39),_(1.03,70,13,76,15,82,14,88,18,89,24,93,28,100,28,104,31,106,38,113,42,121,42),_(.75,77,5,77,10),_(.86,81,22,83,26,90,31,94,37,99,37),_(.87,97,14,95,19,98,22,103,22),_(1.02,81,46,88,50,93,47,94,43,101,43,107,48,114,49,121,56),_(.9,84,57,90,58,96,54,100,50),_(.72,105,54,107,59,115,61),_(.97,86,76,89,71,88,66,94,63,98,59,102,64,107,68),_(.72,94,76,94,71,99,68),_(1.22,75,62,73,57,67,55,60,56,53,51,47,51,40,46,34,45,29,40,28,35),_(1.05,72,79,68,74,68,67,63,63,56,63,51,59,46,58,39,54,30,55,26,51,22,44),_(.82,76,71,72,69,68,67),_(.71,40,46,38,51),_(.67,55,52,56,56),_(1.04,61,90,62,83,58,78,59,72,55,69,48,68,42,63,35,64,31,62,26,62,21,55),_(.91,49,89,50,82,50,76,45,74,40,70,34,71,29,68),_(.69,40,82,43,78),_(1.1,49,35,43,31,42,25,37,23,31,26,25,25,20,30,19,35,13,40,6,40),_(.92,31,26,32,19,38,15,44,16,48,21),_(.78,37,5,40,10,38,15),_(.86,26,12,25,18,18,21),_(.92,24,32,20,39,15,45,14,50,8,53,1,52),_(.71,8,48,10,45),_(.91,26,67,20,64,14,58,9,60,5,66),_(.64,14,50,17,54);function x(D,P,z){let q=D+.58*e(P*.55+D*.18)+z*.4*e(D*.37-P*.32),j=P+.65*e(D*.47-P*.12)+z*.29*n(P*.53+D*.35),K=0,Y=0;for(let tt=0;tt<M.length;tt++){let{weight:lt,path:C,min:Z,max:B}=M[tt];if(q<Z.x||q>B.x||j<Z.y||j>B.y)continue;let H=72;for(let rt=1;rt<C.length;rt++){let pt=C[rt-1],Mt=C[rt],Tt=Mt.x-pt.x,Et=Mt.y-pt.y,Qt=q-pt.x,ee=j-pt.y,_e=l((Qt*Tt+ee*Et)/(Tt*Tt+Et*Et)),fe=Qt-_e*Tt,ne=ee-_e*Et;H=Math.min(H,fe*fe+ne*ne)}let ft=lt*(3.65*s(-H/11.8)+1.64*s(-H/1.26));K=Math.max(K,ft),Y+=ft}return K*.55+Y*.45}let I=u(16777215,.4,.355,{vertexColors:!0}),w=new Gt(1538953),A=new Gt(664645),E=new Gt(2259889),v=new Gt(2281380),y=new Gt(10153944),R=[];function O(D,P,z,q=0){let j=p(D),K=n(D),Y=e(D),tt=g+j*K*P,lt=L+j*Y*P,C=x(tt,lt,z),Z=n(q),B=e(q),ft=(1.85+(.51*e(.24*tt-.17*lt)+.41*n(.35*lt+.12*tt)+.26*n(.49*tt+.38*lt)+.12*e(.85*tt-.56*lt))-C)*Z*Z,rt=Math.min(P,1),pt=rt*rt*o*.5+q,Tt=(rt+(1-rt)*rt**5-.2*(1-Z))*j+ft*e(pt),Et=14+24*n(rt*o*.5)-13.35*B+ft*n(pt),Qt=.025*e(tt*2.8+n(lt*.46))+.037*n(.43*tt+.23*lt),ee=(.24+.78*s(-Math.pow(C*.325,1.85))+Qt)*(1-.42*B);return{point:new c(g-60+Tt*K,45-L-Tt*Y,z*Et),shade:ee}}function N(D){let P=[],z=[],q=[],j=(Z,B,H)=>D>0?q.push(Z,H,B):q.push(Z,B,H),K=0,Y=1;function tt(Z,B,H=0){let ft=P.length/3;for(let rt=0;rt<Z;rt++){let{point:pt,shade:Mt}=O(a*rt/Z,B,D,H);P.push(pt.x,pt.y,pt.z);let{x:Tt,y:Et,z:Qt}=pt,ee=.48*e(.1*Tt+.135*Et)+.32*n(.14*Et-.055*Tt)+.2*e(.35*Qt+.06*Et),_e=l(.42-.0075*Tt+.4*ee+.005*Et),fe=l(1.03*Mt-.13),ne=A.clone().lerp(E,fe*fe).lerp(v,_e*fe);ne.lerp(y,l(ee*.35+.14)*fe**3),ne.multiplyScalar(.13+.86*fe*fe),z.push(ne.r,ne.g,ne.b)}if(ft){for(let rt=0,pt=0;rt<Y||pt<Z;){let Mt=K+rt%Y,Tt=ft+pt%Z;(rt+1)*Z<(pt+1)*Y?(Y>1&&j(Mt,Tt,K+(rt+1)%Y),rt++):(j(Mt,Tt,ft+(pt+1)%Z),pt++)}K=ft,Y=Z}}tt(1,0);for(let Z=1;Z<=58;Z++)tt(6*Z,Z/58);for(let Z=1;Z<=7;Z++){let B=o*Z/14;tt(294-22*Z,1+.245*B,B)}let lt=P.length/3;P.push(g-60,45-L,.65*D),z.push(.007,.028,.049);for(let Z=0;Z<Y;Z++)j(K+Z,lt,K+(Z+1)%Y);let C=new Le;return C.setAttribute("position",new Jt(P,3)),C.setAttribute("color",new Jt(z,3)),C.setIndex(q),C.computeVertexNormals(),R.push(C),f(t,C,I)}N(1),N(-1);let k=new Ln(1,40,57),V=k.attributes.position,X=[];for(let D=0;D<V.count;D++){let P=V.getX(D),z=V.getY(D),q=V.getZ(D),j=Math.acos(z),K=(.5+.5*n(23*j+.7*P+.9*q*q))**1.55,Y=(1.62*K+.26*e(6*j+P*3))*e(j),tt=1-.14*s(-28*q*q);V.setXYZ(D,(21-Y)*P,(14-Y)*z*tt+1.65*P*P,(26-Y)*q);let lt=.64-.39*K-.12*z;X.push(w.r*lt,w.g*lt,w.b*lt)}k.setAttribute("color",new Jt(X,3)),k.computeVertexNormals();let ot=f(t,k,I);ot.position.set(-32,-25.5,0),ot.rotation.z=-.44;let J=[[0,-13],[4,-13],[4.6,-12.6],[5,-11.6],[5.1,-7],[5.7,-4],[7,-2],[7.8,1],[8,3],[7.1,6],[7.6,10],[8,14],[0,14]],et=f(t,new Ms(J.map(D=>new Rt(...D)),24),u(2119550,.36,.35));et.position.set(-15,-32,0),et.rotation.z=-.47;let dt=u(15845520,.62,.27,{emissive:16751687,emissiveIntensity:.24}),gt=u(16771005,.41,.24,{emissive:16759132,emissiveIntensity:.42}),bt=new Ln(1,10,8),Ft=new Zn(1.56,.27,6,16),st=[];function ht(D,...P){let z=h(P),q=(rt,pt)=>{let Mt=rt-g,Tt=pt-L,Et=Math.atan2(Tt,Mt);return O(Et,r(Mt*Mt+Tt*Tt)/p(Et),D).point},j=z.getSpacedPoints(34),K=[],Y=j.map(({x:rt,y:pt},Mt)=>{let Tt=q(rt,pt),Et=q(rt+.28,pt).sub(q(rt-.28,pt)),Qt=q(rt,pt-.28).sub(q(rt,pt+.28)),ee=Et.cross(Qt).normalize().multiplyScalar(D);return K[Mt]=ee,Tt.addScaledVector(ee,.22)}),tt=new hi(Y),lt=f(t,new Ss(tt,42,.37,6,!1),dt),C,Z=u(16768902,.27,.29,{emissive:16750874,emissiveIntensity:.93}),B=f(t,bt,Z);B.position.copy(Y[0]);let H=[];for(let rt of[0,17,34]){let pt=f(t,bt,rt===17?Z:gt);if(pt.position.copy(Y[rt]),H.push(pt),rt===17){let Mt=C=f(t,Ft,dt);Mt.position.copy(Y[rt]),Mt.quaternion.setFromUnitVectors(new c(0,0,1),K[rt])}}let ft=f(t,bt,Z);st.push({arc:tt,light:Z,pulse:B,contacts:H,ring:C,wire:lt,echo:ft,pts:Y,side:D})}ht(1,16,35,18,29,23,23,29,21,32,15,36,12),ht(1,57,16,57,20,61,24,64,29,71,32,73,37,76,43),ht(1,90,37,93,40,101,40,107,44,113,46),ht(1,45,45,48,47,54,47,61,51,66,51,72,53.5,77,58),ht(-1,35,20,40,19,46,23,47,29,52,32,52,37),ht(-1,59,60,65,59,71,62,75,66,76,71),ht(-1,18,38,22,32,24,28,28,22,33,18,40,17),ht(-1,83,26,93,23,102,29,107,36,109,44,113,47),ht(1,23,23,29,31,35,36,43,34,49,38,53,44,54,47),ht(1,72,53.5,76,49,76,43,82,39,86,35,90,37),ht(-1,40,17,46,14,56,17,64,15,74,17,83,26),ht(-1,60,63,56,52,52,37),t.rotation.set(.2,-.19,.014);let yt=new En().setFromObject(t,!0),mt=yt.getSize(new c),Ct=1.93/Math.max(mt.x,mt.y);t.position.copy(yt.getCenter(new c)).multiplyScalar(-Ct),t.scale.setScalar(Ct);for(let D of[ot,et])D.updateMatrix(),D.geometry.applyMatrix4(D.matrix),D.position.set(0,0,0),D.rotation.set(0,0,0);let It=[...R,k,et.geometry,...st.map(D=>D.wire.geometry)].map(D=>{let P=D.attributes.position.setUsage(rn);return{pos:P,rest:P.array.slice()}}),Ot=new c,Wt=new c,Nt=new c,kt=new qe,F=new c,re=new c,Bt=new c,zt=0,wt=0,Ht=0,vt=!1;function T(D,P,z){let q=D*Ot.x+P*Ot.y+z*Ot.z-zt,j=D*Wt.x+P*Wt.y+z*Wt.z-wt,K=z*Nt.z+D*Nt.x+P*Nt.y,Y=(q*q+j*j)*72e-5,tt=l(1.46-Math.max(Math.abs(q+zt),Math.abs(j+wt))*.023),lt=l(.72+K*.012)*tt/(1+Y*(1.1+Y*.55)),C=(Y-1.18)/(1+Y)*Ht;return Bt.set(D+lt*(F.x+re.x*C),P+lt*(F.y+re.y*C),z+lt*(F.z+re.z*C)),Bt}function S(D,P,z,q){let j=P.pullX||0,K=P.pullY||0,Y=Math.abs(D)+Math.abs(j)+Math.abs(K)>2e-4;if(!Y&&!vt)return!1;if(Y){kt.copy(i.quaternion).multiply(t.quaternion).invert(),Ot.set(1,0,0).applyQuaternion(kt),Wt.set(0,1,0).applyQuaternion(kt),Nt.set(0,0,1).applyQuaternion(kt),zt=(P.touchX??z)*51,wt=-(P.touchY??q)*47,Ht=D;let tt=1/(1+.3*(j*j+K*K));F.copy(Ot).multiplyScalar(14.8*j*tt).addScaledVector(Wt,-13.7*K*tt),re.copy(Nt).multiplyScalar(9).addScaledVector(Wt,4.2)}for(let{pos:tt,rest:lt}of It){let C=tt.array;if(Y)for(let Z=0;Z<C.length;Z+=3)T(lt[Z],lt[Z+1],lt[Z+2]),C[Z]=Bt.x,C[Z+1]=Bt.y,C[Z+2]=Bt.z;else C.set(lt);tt.needsUpdate=!0}return vt=Y,Y}let $=R.map(D=>{let P=D.attributes.color.setUsage(rn),z=D.attributes.position.array,q=P.array.slice(),j=new Uint8Array(z.length),K=new Float32Array(P.count);for(let Y=0;Y<z.length;Y+=3){let tt=z[Y],lt=z[Y+1],C=z[Y+2];j[Y]=Math.round(l(.5+tt/110)*127),j[Y+1]=Math.round(l(1-Math.abs(tt)/60)*127),j[Y+2]=Math.round(l(Math.hypot(tt,lt-4,(Math.abs(C)-38)*.55)/57)*127),K[Y/3]=.24+.76*l(q[Y+1]*4.1)}return{rgb:P,base:q,metric:j,warmth:K}}),ct=new Float32Array(384),ut=[0,0,0],at=new Gt(16765591),At=new Gt(16777183),xt=new Gt(6881259),W=new Gt(16755020);for(let D of st){D.wire.material=D.wire.material.clone(),D.contacts[0].material=D.contacts[2].material=D.wire.material,D.echo.material=D.light.clone();let{x:P,y:z,z:q}=D.pts[17],j=D.pts[34].x>D.pts[0].x;D.origin=[.5+P/110,1-Math.abs(P)/60,Math.hypot(P,z-4,(Math.abs(q)-38)*.55)/57],D.direction=[j,j!==P>0,j!==P<0],D.runs=[0,0,0]}return i.userData.pose=(D=0,P=0,z=0,q=0,j=0,K={})=>{let Y=K.age??D,tt=K.weights?.[0]??+(j===0),lt=K.weights?.[1]??+(j===1),C=K.weights?.[2]??+(j===2),Z=K.reduced||!K.open;(Z||j===0)&&(ut[0]=Z?.31:Y/2.86%1*1.74-.246),(Z||j===1)&&(ut[1]=Z?.76:Y/2.13%1*1.5-.24),(Z||j===2)&&(ut[2]=Z?.57:Y/2.54%1*1.46-.23);for(let H=0;H<128;H++){let ft=H/127,rt=ft-ut[0];ct[H]=tt*(.37*s(-64*rt*rt)+.14*s(-184*(rt+.24)**2)),ct[128+H]=lt*.5*s(-79*(ft-ut[1])**2),ct[256+H]=C*.98*s(-80*(ft-ut[2])**2)}for(let{rgb:H,base:ft,metric:rt,warmth:pt}of $){let Mt=H.array;for(let Tt=0;Tt<Mt.length;Tt+=3){let Et=rt[Tt],Qt=l((69-Et)/11),ee=ct[Et],_e=ct[128+rt[Tt+1]],fe=ct[256+rt[Tt+2]],ne=pt[Tt/3],Oe=ft[Tt],Be=ft[Tt+1],Se=ft[Tt+2];Mt[Tt]=Oe*1.05+lt*(1-Qt)*(.64*Be+.94*Se)+C*Se*.44+ne*(.76*ee+fe+.95*(1-Qt)*_e),Mt[Tt+1]=Be*(1.59-.57*lt-.47*C)+ne*(.34*ee+.52*fe+.58*_e),Mt[Tt+2]=Se*(1.52+lt*(1.5*Qt-1.1)+C*.95)+ne*(.074*ee+.23*fe+_e*Qt)}H.needsUpdate=!0}t.rotation.x=.2+.055*z+.038*q,t.rotation.y=-.19+lt*.19-C*.11,t.rotation.z=.014+lt*.097-C*.052;let B=S(q,K,P,z);for(let H=0;H<st.length;H++){let{arc:ft,light:rt,pulse:pt,contacts:Mt,ring:Tt,wire:Et,echo:Qt,pts:ee,origin:_e,direction:fe,runs:ne}=st[H],Oe=ee[17].x;for(let me=0;me<3;me++){let Ie=l(.5+(ut[me]-_e[me])*2.5);ne[me]=fe[me]?Ie:1-Ie}let Be=l(tt*ne[0]+lt*ne[1]+C*ne[2]),Se=e(Be*o),vn=l(.5+(ut[0]-_e[0]-.19)*2.5),yi=l(tt*(fe[0]?vn:1-vn)+(lt+C)*(1-Be));ft.getPointAt(Be,pt.position),ft.getPointAt(yi,Qt.position);let Mn=Oe>0?at:xt;if(rt.color.copy(At).lerp(Mn,lt),rt.emissive.copy(W).lerp(Mn,lt).lerp(at,C),Et.material.emissive.copy(rt.emissive),Et.material.emissiveIntensity=.08+.44*Se+.24*C,Qt.material.emissive.copy(rt.emissive),Qt.material.emissiveIntensity=.48+.41*Se,pt.scale.setScalar(.01+Se*(1.76+.42*q+.35*C)),Qt.scale.setScalar(.01+e(yi*o)*(.93+.43*lt)),rt.emissiveIntensity=.55+.88*Se+.67*q+.39*C,B){let me=pt.position,Ie=Qt.position;me.copy(T(me.x,me.y,me.z)),Ie.copy(T(Ie.x,Ie.y,Ie.z))}for(let me=0;me<3;me++){let Ie=Mt[me],Dn=ee[me*17];Ie.position.copy(B?T(Dn.x,Dn.y,Dn.z):Dn),Ie.scale.setScalar((me===1?1.13:.75)+.29*Se+.22*q)}Tt.position.copy(Mt[1].position)}},i.userData.pose(0,0,0,0,0),i}function Gi(i,t,e,n=0){return i==="title"?Math.min(t*.474,e*1.11):i==="friend"?Math.min(t*.448,e*.48):i==="creative"?Math.min(t*.501,e*.483):Math.min(t*.494,e*(.662-n*.119))}function Cu(i,t,e,n,s,r,o){if(t)i.userData.pose(e,o.start,o.end,o.mix,r),i.rotation.set(.17+o.pitch+.1*s+.16*Math.sin(e*.61),o.yaw-.3+.19*n+.265*Math.sin(e*.48),-.185+.076*Math.sin(.78*e)+.052*n,"YXZ");else{let a=o.split;i.rotation.set(o.pitch+.095*s+.067*Math.sin(.84*e)+a*.18,o.yaw+.124*n+.098*Math.sin(.68*e)+a*.24,.031*Math.sin(.51*e)+a*.105,"YXZ"),i.userData.pose(e,n,s,r,a)}}function Ru(i){return i?Eu():Au()}function H0(i,t,e,n=Gi("friend",t,e)){i.scale.setScalar(1),i.updateMatrixWorld(!0);let s=n/(.481*Math.min(t,1.25*e)),r=n/(.475*e),o=.5;i.traverseVisible(c=>{if(!c.isMesh||!c.material.visible)return;let l=c.geometry.attributes.position.array,h=c.matrixWorld.elements;for(let f=0;f<l.length;f+=3){let u=l[f],d=l[f+1],g=l[f+2],L=Math.abs(u*h[0]+d*h[4]+g*h[8]+h[12])*s,m=Math.abs(u*h[1]+d*h[5]+g*h[9]+h[13])*r;o=Math.max(o,Math.max(L,m)+(u*h[2]+d*h[6]+g*h[10]+h[14])/5)}});let a=Math.max(0,Math.min(1,(o-.94)/.12));return i.scale.setScalar(1/(o>1.06?o:1+.06*a*a)),n}function Iu({friend:i,model:t,spring:e,wake:n,still:s}){let r={age:10,weights:[1,0,0],touchX:0,touchY:0,pullX:0,pullY:0,reduced:!1,open:!1},o=[1,0,0],a=e(0,174,15),c=e(0,174,15),l=0,h=null,f=m=>Math.min(1,Math.max(-1,m));function u(m){for(let p=0;p<3;p++)o[p]=r.weights[p];r.age=0,l=m,n()}function d(){h=null,l=0,r.age=10;for(let m=0;m<3;m++)o[m]=r.weights[m]=+(m===0);for(let m of[a,c])m.goal=0,m.snap();r.pullX=r.pullY=r.touchX=r.touchY=0}i.addEventListener("pointerdown",m=>{if(!m.isPrimary||m.button!==0||h)return;let p=i.getBoundingClientRect(),M=Math.max(1,Gi("friend",p.width,p.height)*t.scale.x);h={id:m.pointerId,x:m.clientX,y:m.clientY,unit:M},r.touchX=f((m.clientX-p.left-p.width*.5)/M),r.touchY=f((m.clientY-p.top-p.height*.5)/M),a.set(0),c.set(0)}),i.addEventListener("pointermove",m=>{!h||h.id!==m.pointerId||(a.set(Math.tanh(1.7*(m.clientX-h.x)/h.unit)),c.set(Math.tanh(1.7*(m.clientY-h.y)/h.unit)))});function g(m){!h||m.pointerId!=null&&h.id!==m.pointerId||(h=null,a.set(0),c.set(0))}for(let m of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(m,g);window.addEventListener("blur",g);function L(m,p,M,_,x,I,w,A,E,v){r.reduced=s(),r.open=!!p,r.age=p&&!r.reduced?r.age+m:10;let y=Math.min(1,r.age/.41),R=y*y*(3-2*y);for(let O=0;O<3;O++)r.weights[O]=o[O]+(+(O===l)-o[O])*R;return r.pullX=f(a.x),r.pullY=f(c.x),t.rotation.set(w,A,E),t.userData.pose(M,_,x,I,l,r),H0(t,Math.max(1,v.clientWidth),Math.max(1,v.clientHeight))}return{select:u,clear:d,step:L}}var Io=class extends vs{constructor(){super();let t=new mn;t.deleteAttribute("uv");let e=new xn({side:Ne}),n=new xn,s=new bo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new $t(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new $t(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new $t(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new $t(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new $t(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new $t(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new $t(t,Us(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new $t(t,Us(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new $t(t,Us(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let L=new $t(t,Us(43));L.position.set(-.462,8.89,14.52),L.scale.set(4.38,5.441,.088),this.add(L);let m=new $t(t,Us(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new $t(t,Us(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Us(i){let t=new Ye;return t.color.setScalar(i),t}var Pu=new WeakMap,yn,No,Ce,dr=new Float32Array(0),Do=new ue,fl=new Zt,fr=new U,Du=new U,ul=new U,pr=[null],mr=new Uint8ClampedArray(16385),Uo=new Uint8ClampedArray(4097),Uu=i=>255*(i<.0031308?i*12.92:1.055*i**(1/2.4)-.055);for(let i=0;i<mr.length;++i){let t=i/4096;i<=4096&&(Uo[i]=Uu(t));let e=t<=.78?t:1-.0484/(t-.56);mr[i]=Uu(e)}var an=10;function z0(i,t,e,n,s,r,o,a){a*an>dr.length&&(dr=new Float32Array(Math.max(a*an,dr.length*2)));let c=dr,l=Do.elements,h=fl.elements;for(let f=0,u=0;f<a;++f,u+=an){let d=i.getX(f),g=i.getY(f),L=i.getZ(f),m=l[0]*d+l[4]*g+l[8]*L+l[12],p=l[1]*d+l[5]*g+l[9]*L+l[13],M=l[2]*d+l[6]*g+l[10]*L+l[14],_=o?-1/M:1;if(c[u]=s*(1+(n[0]*m+n[8]*M+n[12])*_)-.5,c[u+1]=r*(1-(n[5]*p+n[9]*M+n[13])*_)-.5,c[u+2]=o?_:M,c[u+3]=_,t){d=t.getX(f),g=t.getY(f),L=t.getZ(f);let x=h[0]*d+h[3]*g+h[6]*L,I=h[1]*d+h[4]*g+h[7]*L,w=h[2]*d+h[5]*g+h[8]*L,A=_/(Math.sqrt(x*x+I*I+w*w)||1);c[u+4]=x*A,c[u+5]=I*A,c[u+6]=w*A}e&&(c[u+7]=e.getX(f)*_,c[u+8]=e.getY(f)*_,c[u+9]=e.getZ(f)*_)}}function k0(i,t,e,n,s,r,o,a,c){let l=dr,h=i.index?.array,f=i.attributes.position,u=pr[n],d=u.side,g=u.colored,L=u.ink,m=L?i.attributes.uv.array:null,p=!u.basic&&(u.flat||!i.attributes.normal);for(let M=t;M+2<e;M+=3){let _=(h?h[M]:M)*an,x=(h?h[M+1]:M+1)*an,I=(h?h[M+2]:M+2)*an,w=L?_/an*2:0,A=L?x/an*2:0,E=L?I/an*2:0,v=l[_],y=l[_+1],R=l[x],O=l[x+1],N=l[I],k=l[I+1],V=R-v,X=O-y,ot=N-v,J=k-y,et=V*J-X*ot,dt=et<0!==s;if(!et||d!==Ee&&dt!==(d===Tn))continue;let gt=Math.max(0,Math.ceil(Math.min(v,R,N))),bt=Math.min(r-1,Math.floor(Math.max(v,R,N))),Ft=Math.max(0,Math.ceil(Math.min(y,O,k))),st=Math.min(o-1,Math.floor(Math.max(y,O,k)));if(gt>bt||Ft>st||l[_+3]<=0||l[x+3]<=0||l[I+3]<=0)continue;p&&(ul.fromBufferAttribute(f,_/an),fr.fromBufferAttribute(f,x/an).sub(ul),Du.fromBufferAttribute(f,I/an).sub(ul),fr.cross(Du).applyNormalMatrix(fl));let ht=dt?1:-1,yt=J/et,mt=-X/et,Ct=-yt-mt,It=1/Ct,Ot=1/yt,Wt=1/mt;for(let Nt=Ft;Nt<=st;++Nt){let kt=(gt-v)*yt-(Nt-y)*ot/et,F=(gt-v)*mt+(Nt-y)*V/et,re=gt,Bt=bt;if(bt-gt>8){let wt=1-kt-F,Ht=0,vt=bt-gt;Ct>0?Ht=Math.max(Ht,-wt*It):Ct<0&&(vt=Math.min(vt,-wt*It)),yt>0?Ht=Math.max(Ht,-kt*Ot):yt<0&&(vt=Math.min(vt,-kt*Ot)),mt>0?Ht=Math.max(Ht,-F*Wt):mt<0&&(vt=Math.min(vt,-F*Wt));let T=Math.floor(Ht);re+=T,Bt=gt+Math.ceil(vt),kt+=yt*T,F+=mt*T}let zt=Nt*r+re;for(let wt=re;wt<=Bt;++wt,++zt,kt+=yt,F+=mt){let Ht=1-kt-F;if(Ht<-1e-7||kt<-1e-7||F<-1e-7)continue;let vt=Ht*l[_+2]+kt*l[x+2]+F*l[I+2];if(vt<=yn[zt]||vt>a||vt<c)continue;yn[zt]=vt,No[zt]=n;let T=6*zt;if(p?(Ce[T]=ht*fr.x,Ce[T+1]=ht*fr.y,Ce[T+2]=ht*fr.z):u.basic||(Ce[T]=ht*(Ht*l[_+4]+kt*l[x+4]+F*l[I+4]),Ce[T+1]=ht*(Ht*l[_+5]+kt*l[x+5]+F*l[I+5]),Ce[T+2]=ht*(Ht*l[_+6]+kt*l[x+6]+F*l[I+6])),g){let S=1/(Ht*l[_+3]+kt*l[x+3]+F*l[I+3]);if(Ce[T+3]=S*(Ht*l[_+7]+kt*l[x+7]+F*l[I+7]),Ce[T+4]=S*(Ht*l[_+8]+kt*l[x+8]+F*l[I+8]),Ce[T+5]=S*(Ht*l[_+9]+kt*l[x+9]+F*l[I+9]),L){let $=Ht*l[_+3],ct=kt*l[x+3],ut=F*l[I+3],at=256*S*($*m[w]+ct*m[A]+ut*m[E])-.5,At=256*S*($*m[w+1]+ct*m[A+1]+ut*m[E+1])-.5,xt=Math.floor(at),W=Math.floor(At),D=at-xt,P=At-W,z=(xt&255)*4,q=(xt+1&255)*4,j=(W&255)*1024,K=(W+1&255)*1024;for(let Y=0;Y<3;Y++){let tt=(1-D)*L[j+z+Y]+D*L[j+q+Y],lt=(1-D)*L[K+z+Y]+D*L[K+q+Y];Ce[T+3+Y]*=((1-P)*tt+P*lt)/255}}}}}}}function Po(i,t,e){return i>=-8&&i<=12?Math.max(0,(t+i*e-.055)/(1+.22*i*i)):0}function G0(i,t,e,n,s){let r=i.data,o=t[0]*e*.5,a=t[5]*n*.5,c=(1-t[8])*e*.5,l=(1+t[9])*n*.5,h=Math.max(2,Math.round(n*.009)),f=h*e;for(let u=0,d=0;u<n;++u)for(let g=0;g<e;++g,++d){let L=pr[No[d]];if(!L)continue;let m=d*6,p=d*4,M=L.r,_=L.g,x=L.b;if(L.colored&&(M*=Ce[m+3],_*=Ce[m+4],x*=Ce[m+5]),r[p+3]=255,L.basic){r[p]=Uo[Math.min(4096,Math.round(4096*M))],r[p+1]=Uo[Math.min(4096,Math.round(4096*_))],r[p+2]=Uo[Math.min(4096,Math.round(4096*x))];continue}let I=Ce[m],w=Ce[m+1],A=Ce[m+2],E=1/(Math.sqrt(I*I+w*w+A*A)||1),v=I*E,y=w*E,R=A*E,O=s?(c-g-.5)/o:0,N=s?(u+.5-l)/a:0,k=1/Math.sqrt(O*O+N*N+1),V=Math.max(0,(v*O+y*N+R)*k),X=2*V*v-O*k,ot=2*V*y-N*k,J=2*V*R-k,et=yn[d],dt=a/(h*(s?et:1)),gt=v*O+y*N+R,bt=1-.134*((g>=h?Po((yn[d-h]-et)*dt,-v,gt):0)+(g+h<e?Po((yn[d+h]-et)*dt,v,gt):0)+Po((yn[d-f]-et)*dt,y,gt)+Po((yn[d+f]-et)*dt,-y,gt)),Ft=Math.max(0,-.55*v+.68*y+.49*R),st=Math.max(0,.82*v+.16*y+.55*R),ht=Math.max(0,.2*v+.86*y-.47*R),yt=.225+.08*y+.84*Ft+.24*st+.45*ht,mt=(.66*X+.75*J)*L.u,Ct=(.51*X+.73*ot-.45*J)*L.v,It=(.43*X-.903*J)*L.t,Ot=(ot-.19)*1.33,Wt=L.power*Ft*Ft/(1+mt*mt*mt*mt+Ct*Ct*Ct*Ct),Nt=L.power*st*st/(1+It*It*It*It+Ot*Ot*Ot*Ot),kt=Math.max(0,ot*.86-J*.51),F=kt*kt*kt*kt,re=.115+.22*Math.max(0,ot)+.075*Math.max(0,-ot)+Wt+.73*Nt+1.45*F*F,Bt=1-V,zt=Bt*Bt*Bt*Bt*Bt,wt=(1-L.metal)*yt+L.metal*(1-zt)*re,Ht=(L.spec+zt*L.edge)*re,vt=.027*st*(1-L.metal)+.085*Nt*(L.metal+L.spec),T=(M*(wt+vt)+Ht)*bt+L.er,S=(_*wt+Ht)*bt+L.eg,$=(x*(wt-vt)+Ht)*bt+L.eb;r[p]=mr[Math.min(16384,Math.round(4096*T))],r[p+1]=mr[Math.min(16384,Math.round(4096*S))],r[p+2]=mr[Math.min(16384,Math.round(4096*$))]}}function dl(i,t,e,n,s){if(n<=0||s<=0)return;let r=n*s,o=Pu.get(i);o?.width!==n||o?.height!==s?(o=i.createImageData(n,s),Pu.set(i,o)):o.data.fill(0),(!yn||yn.length<r)&&(yn=new Float32Array(r),No=new Uint32Array(r),Ce=new Float32Array(r*6)),yn.fill(-1/0,0,r),No.fill(0,0,r),e.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!0,!0);let a=e.projectionMatrix.elements,c=!!e.isPerspectiveCamera,l=c?1/e.near:-e.near,h=c?1/e.far:-e.far,f=0;t.traverseVisible(u=>{var I;if(!u.isMesh||!u.layers.test(e.layers))return;let d=u.geometry,{position:g,normal:L,color:m}=d.attributes;if(!g?.count||!d.drawRange.count)return;Do.multiplyMatrices(e.matrixWorldInverse,u.matrixWorld),fl.getNormalMatrix(Do);let p=d.drawRange.start,M=Math.min(d.index?.count??g.count,p+d.drawRange.count);z0(g,L,m,a,n*.5,s*.5,c,d.index?g.count:M);let _=Do.determinant()<0,x=Array.isArray(u.material);for(let w=0;w<(x?d.groups.length:1);++w){let A=x?d.groups[w]:null,E=x?u.material[A.materialIndex]:u.material;if(!E?.visible||E.opacity===0)continue;let v=pr[I=++f]??(pr[I]={});if(v.r=E.color.r,v.g=E.color.g,v.b=E.color.b,v.basic=!!E.isMeshBasicMaterial,v.ink=E.userData.ink?E.map.image.data:null,v.side=E.side,v.colored=!!(E.vertexColors&&m),v.flat=!!E.flatShading,!v.basic){v.er=(E.emissive?.r||0)*E.emissiveIntensity||0,v.eg=(E.emissive?.g||0)*E.emissiveIntensity||0,v.eb=(E.emissive?.b||0)*E.emissiveIntensity||0,v.metal=E.metalness??0;let y=E.roughness??.65;v.u=1/(.49+.52*y),v.v=1/(.135+.63*y),v.t=1/(.085+.48*y),v.power=2.95/(1+4*y*y),v.spec=(1-v.metal)*(.04-.027*y)*(E.specularIntensity??1)+.043*(E.clearcoat||0),v.edge=1-.73*y}k0(d,A?Math.max(p,A.start):p,A?Math.min(M,A.start+A.count):M,f,_,n,s,l,h)}}),G0(o,a,n,s,c),i.putImageData(o,0,0)}function Nu(i,t){let e=null,n=1,s=!1,r=null,o=null,a=new vs,c=new Ue(27,1,.1,40),l=document.createElement("canvas");l.id="studio",l.setAttribute("aria-hidden","true");let h=!0,f=!1,u=()=>{if(!f){f=!0,l.remove(),e=null;for(let M of document.querySelectorAll(".viewport"))(M.classList.contains("gpu")||M.id==="friend")&&M.classList.remove("live"),M.classList.remove("gpu");h=!0,s=!1,t()}};try{let M=l.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"default",premultipliedAlpha:!0});if(!M)throw Error("No GPU");l.addEventListener("webglcontextlost",w=>{w.preventDefault(),u()}),e=new xo({canvas:l,context:M,alpha:!0,antialias:!0}),e.debug.onShaderError=u,e.setClearColor(0,0),e.autoClear=!1;let _=new Io,x=new ys(e);a.environment=x.fromScene(_,.023).texture,a.environmentIntensity=.94,x.dispose(),_.dispose();let I=(w,A,E,v,y)=>{let R=new wo(w,y);R.position.set(A,E,v),a.add(R)};I(16773850,-3,5,4,1.85),I(13887999,4,2,-3,2.5),I(16766143,3,-1.5,1.2,.57),a.add(new Mo(16775662,15129297,.44)),i.append(l)}catch{u()}let d=new WeakMap;function g(M,_){(l.width!==M||l.height!==_)&&e.setSize(M,_,!1)}function L(){e.setScissorTest(!1),e.clear(!0,!0,!0),e.setScissorTest(!0)}function m(){if(e){if(r&&(r.classList.remove("live"),i.append(l),r=null,h=!0,s=!1),h){let M=i.clientWidth,_=i.clientHeight;n=Math.min(devicePixelRatio||1,2.25,Math.sqrt(4e6/(M*_))),g(Math.round(M*n),Math.round(_*n)),h=!1}L()}}function p(M,_,x,I,w=!1){let A=M.getBoundingClientRect(),E=A.width,v=A.height;if(E<2||v<2)return;c.position.z=x,c.aspect=E/v,c.fov=2*Math.atan(v/(2*I*x))*180/Math.PI,c.updateProjectionMatrix();let y=w&&M.id==="friend",R=devicePixelRatio||1;if(e&&(!w||y))try{let X=0,ot=0,J,et;if(y){r||(M.append(l),r=M,s=!1);let dt=Math.min(4.5,Math.max(3,R*1.5),Math.sqrt(26e5/(E*v)));J=Math.round(E*dt),et=Math.round(v*dt),g(J,et),L()}else{let dt=i.getBoundingClientRect();X=Math.round((A.left-dt.left)*n),ot=Math.round((dt.bottom-A.bottom)*n),J=Math.round(E*n),et=Math.round(v*n)}if(e.setViewport(X,ot,J,et),e.setScissor(X,ot,J,et),a.add(_),e.render(a,c),a.remove(_),!e)throw Error("Shader failed");if(!s){let dt=e.getContext();if(dt.isContextLost())throw Error("Lost");let gt=new Uint8Array(J*4);if(dt.readPixels(X,Math.round(ot+et/2),J,1,dt.RGBA,dt.UNSIGNED_BYTE,gt),!gt.some((bt,Ft)=>Ft%4===3&&bt))throw Error("Empty render");s=!0}y||M.classList.add("gpu"),M.classList.add("live");return}catch{a.remove(_),u()}let O=d.get(M);if(!O){let X=document.createElement("canvas");X.setAttribute("aria-hidden","true"),M.append(X),O=X.getContext("2d"),d.set(M,O)}let N=w?Math.min(3,Math.max(2,R),Math.sqrt(14e5/(E*v))):Math.min(Math.max(1.3,R),2,Math.sqrt(32e4/(E*v))),k=Math.round(E*N),V=Math.round(v*N);if((O.canvas.width!==k||O.canvas.height!==V)&&(O.canvas.width=k,O.canvas.height=V),w){o||(o=document.createElement("canvas").getContext("2d"));let X=Math.min(k,Math.ceil(1.25*V)),ot=Math.max(1,Math.min(y?1.6:2,Math.sqrt(78e4/(X*V)))),J=Math.round(X*ot),et=Math.round(V*ot);(o.canvas.width!==J||o.canvas.height!==et)&&(o.canvas.width=J,o.canvas.height=et),c.aspect=J/et,c.updateProjectionMatrix(),dl(o,_,c,J,et),O.imageSmoothingEnabled=!0,O.imageSmoothingQuality="high",O.clearRect(0,0,k,V),O.drawImage(o.canvas,Math.floor((k-X)/2),0,X,V)}else dl(O,_,c,k,V);M.classList.remove("gpu"),M.classList.add("live")}return{begin:m,paint:p,resize(){h=!0},hardware(){return!!e}}}var cn=i=>document.getElementById(i),Mr=document.documentElement,{min:bl,max:Lr,sin:Q0,cos:W0,abs:yr,PI:X0}=Math,Fu=2*X0,je=(i,t=0,e=1)=>bl(e,Lr(t,i)),Z0=i=>je(i)**2*(3-2*je(i)),Ge=cn("object"),Re=cn("title"),wr=cn("friend"),Qe=cn("letter"),zu=matchMedia("(prefers-reduced-motion: reduce)"),xe=zu.matches,Pn=!1,xr=!0,ml=!1,Ns=1.22,Vs=0,_r=0,pl=0,wl=0,$n=Number(Mr.dataset.type)||Number(Mr.dataset.study)||5,gl=Tu($n),Vu=Su(),ku=Ru(!1);Re.dataset.study=$n;var xi=!1,Sr=!1,Jn=!xe,zs=Jn,br=1/0,Li=!1,Tl=[];function We(i=0,t=137,e=17){let n={x:i,v:0,goal:i,set(s){this.goal=s,xe&&this.snap(),ks()},snap(){this.x=this.goal,this.v=0},tick(s){if(xe){this.snap();return}let r=Math.ceil(s*170)||1;for(let o=0;o<r;o++){let a=s/r;this.v+=a*((this.goal-this.x)*t-this.v*e),this.x+=a*this.v}yr(this.goal-this.x)<12e-5&&yr(this.v)<2e-4&&this.snap()}};return Tl.push(n),n}var Bs=We(),Hs=We(),Gu=We(0,254,17),vr=We(0,154,21),Fo=We(0,140,18),Wi=We(),Vo=We(),Ll=We(0,310,20),Qi=We(0,92,19),El=We(),Al=We(),_i=We(0,195,17),Yn=We(+Jn,38,11.1),Ou=Ns,xl=0,_l=0;function gr(i){i.goal=i.x,i.v=0}var Qu=[];function Tr(){for(let i of Qu)i();Sl.clear(),Xi()}var Wu=(i,t)=>t+Math.round((i.x-t)/Fu)*Fu;function Cl(i){cn("announce").textContent=i}function Oo(){$n===9&&(Re.setAttribute("aria-label",xi?"They see it because you did. Hold to focus or tap to turn back.":"You see it before it exists. Hold to focus or tap to turn the words."),Re.setAttribute("aria-pressed",String(xi))),Ge.setAttribute("aria-pressed",String(Jn)),ks()}function Os(i,t=!1){zs=!1,Li=!1,Jn=i,Yn.set(+i);let e=Wu(vr,0);vr.set(e+(i?.55:0)),Fo.set(i?-.135:0),xe||(vr.v*=.29,Fo.v*=.29,Yn.v*=.44),br=i&&!xe?Vs+2.65:1/0,Oo(),t||Cl(i?"The layers of the eye have opened.":"The eye is in focus.")}function q0(){Os(!Jn)}function Rl(i=!0){i&&(Sr=!0),xi=!xi,Qi.set(+xi),Oo()}$n===5&&Re.setAttribute("aria-label","You see it before it exists. Drag or use the arrow keys to focus the lens.");function yl(){!ml&&!document.hidden&&(ml=!0,requestAnimationFrame(Y0))}function ks(){xr=!0,yl()}var Fs=Nu(cn("room"),ks),Gs=()=>{Fs.resize(),ks()};new ResizeObserver(Gs).observe(cn("room"));window.addEventListener("resize",Gs);window.addEventListener("pageshow",Gs);document.addEventListener("visibilitychange",()=>{_r=0,document.hidden||Gs()});function Il(i){if(Tr(),xe=i,Mr.classList.toggle("still",xe),xe){zs&&(zs=Jn=!1,Yn.goal=0),br=1/0;for(let t of Tl)t.snap()}Oo()}zu.addEventListener("change",i=>Il(i.matches));function Xu(){Tr(),Pn=!Pn,Mr.classList.toggle("full",Pn),Cl(Pn?"Artwork expanded. Press Escape to return.":"Returned to page."),Gs()}Ge.addEventListener("keydown",i=>{if(i.repeat||i.ctrlKey||i.metaKey||i.altKey||i.isComposing||Qe.open)return;let t=i.key.toLowerCase();if(t==="p")Il(!xe),Cl(xe?"Motion paused.":"Motion playing.");else if(t==="e")Xu();else return;i.preventDefault()});document.addEventListener("keydown",i=>{i.key==="Escape"&&Pn&&!Qe.open&&Xu()});var Bo=Iu({friend:wr,model:ku,spring:We,wake:ks,still:()=>xe}),Bu,Zu=[...cn("modes").querySelectorAll("button")],vl=[...Qe.querySelectorAll(".responses p")];function Pl(i){wl=i,Bo.select(i),Bu?.cancel(),vl.forEach((t,e)=>{t.setAttribute("aria-hidden",String(i!==e)),Zu[e].setAttribute("aria-pressed",String(e===i))}),xe||(Bu=vl[i].animate([{opacity:.24,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:315,easing:"cubic-bezier(.19,.8,.3,1)"})),ks()}Zu.forEach((i,t)=>{i.onclick=()=>Pl(t)});cn("meet").onclick=()=>{Tr();let i=["We build a private AI around how you make decisions. It can bring back a good idea you set aside when the timing was wrong.","The more people report to you, the harder it is to hear a good objection. Ask your AI to make the strongest case against you.","Two things you noticed years apart could add up to an opportunity. Your AI can put them side by side."];vl.forEach((t,e)=>t.textContent=i[e]),_i.x=_i.goal=_i.v=0,Bo.clear(),Xi(),Qe.showModal(),Pl(0),Qe.scrollTop=0};Qe.addEventListener("close",()=>{Bo.clear(),wl=0;for(let i of[El,Al,_i])i.goal=0,i.snap();Xi(),Gs()});Qe.addEventListener("click",i=>{if(i.target!==Qe)return;let t=Qe.getBoundingClientRect();(i.clientX<t.left||i.clientX>t.right||i.clientY<t.top||i.clientY>t.bottom)&&Qe.close()});var Hu=(i,t)=>i*2/t-1;function Ml(i,t){let e=i.getBoundingClientRect();return!e.width||!e.height?[0,0]:[je(Hu(t.clientX-e.left,e.width),-1,1),je(Hu(t.clientY-e.top,e.height),-1,1)]}function qu(i){if(!i.isPrimary||xe||Li)return;let t=!Pn&&!Qe.open&&Re.contains(i.target);if(!t){let[s,r]=Ml(Qe.open?wr:Ge,i);Bs.set(s),Hs.set(r)}if(Pn||Qe.open||Ge.contains(i.target)&&i.buttons)return;let[e,n]=Ml(Re,i);Wi.set(e*(t?1:.24)),Vo.set(n*(t?1:.14))}document.addEventListener("pointermove",qu,{passive:!0});document.addEventListener("pointerdown",qu,{passive:!0});function Xi(){Bs.set(0),Hs.set(0),Wi.set(0),Vo.set(0)}document.addEventListener("pointerup",i=>{i.pointerType!=="mouse"&&Xi()});document.addEventListener("pointercancel",Xi);document.addEventListener("pointerout",i=>{i.relatedTarget||Xi()});window.addEventListener("blur",Xi);cn("meet").addEventListener("pointerenter",()=>_i.set(1));cn("meet").addEventListener("pointerleave",()=>_i.set(0));function Dl(i,t,e,n,s){let r=null,o=!1;i.addEventListener("pointerdown",c=>{!c.isPrimary||c.button!==0||r||(t&&(gr(t),gr(e)),i===Re&&(Sr=!0,$n===9&&Qi.x>.001&&Qi.x<.999&&(xi=Qi.x>=.5,Qi.set(+xi),Qi.v=0,Oo())),i===Ge&&(Li=!0,zs=!1,br=1/0,Yn.x=je(Yn.x),gr(Yn),gr(Bs),gr(Hs),Bs.x=Bs.goal=xl,Hs.x=Hs.goal=_l),r={id:c.pointerId,split:je(Yn.x),x:c.clientX,y:c.clientY,yaw:t?.x,pit:e?.x,start:performance.now(),last:c.clientX,time:performance.now(),velocity:0},i.setPointerCapture(c.pointerId),n.set(1),o=!1)}),i.addEventListener("pointermove",c=>{if(!r||c.pointerId!==r.id)return;let l=c.clientX-r.x,h=c.clientY-r.y;if(Math.hypot(l,h)>6&&(o=!0),!t||!o)return;if(i===Ge){let d=Math.hypot(l,h)/Lr(95,bl(i.clientWidth,i.clientHeight));Yn.set(r.split+(1-r.split)*Z0(d/.265))}let f=(i===wr?4.4:5.65)/Lr(110,i.clientWidth);t.set(r.yaw+l*f),e.set(je(r.pit+h*3.5/Lr(110,i.clientHeight),-1.43,1.43));let u=performance.now();r.velocity=je((c.clientX-r.last)*f*1e3/Lr(7,u-r.time),-8,8),r.time=u,r.last=c.clientX});function a(c){if(!r||c.pointerId!==r.id)return;let l=c.clientX-r.x,h=performance.now()-r.time;c.type!=="pointerup"&&(o=!0),i===Re&&performance.now()-r.start>370&&!o&&(o=!0),i===Ge?(Li=!1,c.type!=="pointerup"?(o=!0,Os(Jn,!0)):Os(o?!1:Jn,!0)):t&&o&&h<90&&!xe&&t.set(t.goal+r.velocity*.14),!t&&o&&$n===9&&yr(l)>16&&yr(l)>yr(c.clientY-r.y)&&c.type==="pointerup"&&l>0!==xi&&Rl(),n.set(0),r=null}Qu.push(()=>{r&&a({pointerId:r.id,type:"cancel"})}),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("lostpointercapture",a),i.addEventListener("click",c=>{(!o||c.detail===0)&&s(),o=!1}),i.addEventListener("keydown",c=>{if(i===Re&&c.key.startsWith("Arrow")&&(Sr=!0),!(!t||r)){if(i===Ge&&c.key.startsWith("Arrow")&&(zs=!1),i===Ge&&c.key==="Home"){Os(!1),c.preventDefault();return}if(i===Ge&&c.key.startsWith("Arrow")&&Jn&&!xe&&(br=Vs+2.65),c.key==="Home")t.set(Wu(t,0)),e.set(0);else if(c.key.startsWith("Arrow"))c.key==="ArrowRight"||c.key==="ArrowLeft"?t.set(t.goal+(c.key==="ArrowLeft"?-1:1)*.364):e.set(je(e.goal+(c.key==="ArrowUp"?-1:1)*.267,-1.42,1.42));else return;c.preventDefault()}})}Dl(Ge,vr,Fo,Gu,q0);Dl(wr,El,Al,_i,()=>Pl((wl+1)%3));Dl(Re,null,null,Ll,()=>{$n===9?Rl():xe?Wi.set(Wi.goal>0?-.53:.53):Ll.v=6.4});window.addEventListener("blur",Tr);document.addEventListener("visibilitychange",()=>{document.hidden&&Tr()});var Sl=gu({group:gl,study:$n,title:Re,spring:We,still:()=>xe,measure:()=>Gi("title",Re.clientWidth,Re.clientHeight)});function Y0(i){if(ml=!1,document.hidden)return;let t=Fs.hardware()?15:32;if(!xr&&xe)return;if(!xr&&i-_r<t){yl();return}let e=_r?bl((i-_r)/1e3,.064):0;_r=i,xr=!1,xe||(Ns+=e,Qe.open||(Vs+=e,!Li&&(zs&&Vs>.91||Vs>=br)&&Os(!1,!0),Li||(Ou+=e),$n===9&&!Sr&&!Li&&!Sl.holding()&&Vs>4.3&&!Pn&&(Sr=!0,Rl(!1))));for(let a of Tl)a.tick(e);let n=Bs.x,s=Hs.x,r=_i.x,o=Qe.open;if(!o){Fs.begin();let a=je(Yn.x);Li||(xl=n,_l=s),Cu(Vu,!1,Ou,xl,_l,Gu.x,{split:a,yaw:vr.x,pitch:Fo.x}),Fs.paint(Ge,Vu,4.4,Gi("vision",Ge.clientWidth,Ge.clientHeight,a)),Pn||(Sl.pose(Ns,Wi.x,Vo.x,je(Ll.x),je(Qi.x)),gl.rotation.set(.085*Vo.x,.108*Wi.x,.008*Wi.x),Fs.paint(Re,gl,6,Gi("title",Re.clientWidth,Re.clientHeight)))}if(o||!Pn&&(i-pl>64||xe||!pl)){pl=i;let a=o?wr:cn("token"),c=Bo.step(e,o,Ns,n,s,je(r),Al.x+(o?.115:.26)*s+.05*Q0(1.16*Ns),El.x+(o?.25:.44)*n+.095*W0(Ns*.8),-.033*n,a);Fs.paint(a,ku,5,c,!0)}window.mindmakeFirstFrame?.(),(!xe||xr)&&yl()}Mr.classList.add("running");Ge.disabled=Re.disabled=!1;Il(xe);for(let i of document.querySelectorAll(".key")){let t=e=>{if(xe||!e.isPrimary)return;let[n,s]=Ml(i,e);i.style.setProperty("--ax",-s*5.5+"deg"),i.style.setProperty("--ay",n*2.9+"deg")};i.addEventListener("pointermove",t,{passive:!0}),i.addEventListener("pointerdown",t,{passive:!0})}})();
