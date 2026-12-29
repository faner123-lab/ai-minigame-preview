(()=>{var zf=0,Hc=1,kf=2;var mu=1,Hf=2,wi=3,Yi=0,yn=1,Rn=2;var hi=0,er=1,Ht=2,Gc=3,Vc=4,Gf=5,ds=100,Vf=101,Wf=102,Wc=103,Xc=104,Xf=200,qf=201,Yf=202,Zf=203,Sl=204,bl=205,Jf=206,Kf=207,$f=208,jf=209,Qf=210,ed=211,td=212,nd=213,id=214,sd=0,rd=1,od=2,Wo=3,ad=4,ld=5,cd=6,hd=7,gu=0,ud=1,fd=2,Xi=0,oc=1,ac=2,lc=3,Zr=4,dd=5,cc=6;var xu=300,ir=301,sr=302,wl=303,Tl=304,ga=306,Zn=1e3,ni=1001,Al=1002,wn=1003,qc=1004;var Ya=1005;var qn=1006,pd=1007;var kr=1008;var qi=1009,md=1010,gd=1011,hc=1012,vu=1013,Vi=1014,Wi=1015,kn=1016,_u=1017,yu=1018,ms=1020,xd=1021,ii=1023,vd=1024,_d=1025,gs=1026,rr=1027,yd=1028,Mu=1029,Md=1030,Eu=1031,Su=1033,Za=33776,Ja=33777,Ka=33778,$a=33779,Yc=35840,Zc=35841,Jc=35842,Kc=35843,bu=36196,$c=37492,jc=37496,Qc=37808,eh=37809,th=37810,nh=37811,ih=37812,sh=37813,rh=37814,oh=37815,ah=37816,lh=37817,ch=37818,hh=37819,uh=37820,fh=37821,ja=36492,dh=36494,ph=36495,Ed=36283,mh=36284,gh=36285,xh=36286;var Xo=2300,qo=2301,Qa=2302,vh=2400,_h=2401,yh=2402;var wu=3e3,xs=3001,Sd=3200,bd=3201,Tu=0,wd=1,Yn="",qt="srgb",Ri="srgb-linear",uc="display-p3",xa="display-p3-linear",Yo="linear",Pt="srgb",Zo="rec709",Jo="p3";var Us=7680;var Mh=519,Td=512,Ad=513,Rd=514,Au=515,Cd=516,Pd=517,Ld=518,Id=519,Eh=35044,Pi=35048;var Sh="300 es",Rl=1035,Ai=2e3,Ko=2001,Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=1234567,Fr=Math.PI/180,Hr=180/Math.PI;function ur(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function Tn(n,e,t){return Math.max(e,Math.min(t,n))}function fc(n,e){return(n%e+e)%e}function Ud(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Dd(n,e,t){return n!==e?(t-n)/(e-n):0}function Or(n,e,t){return(1-t)*n+t*e}function Nd(n,e,t,i){return Or(n,e,1-Math.exp(-t*i))}function Fd(n,e=1){return e-Math.abs(fc(n,e*2)-e)}function Od(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kd(n,e){return n+Math.random()*(e-n)}function Hd(n){return n*(.5-Math.random())}function Gd(n){n!==void 0&&(bh=n);let e=bh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vd(n){return n*Fr}function Wd(n){return n*Hr}function Cl(n){return(n&n-1)===0&&n!==0}function Xd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $o(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qd(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),p=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ks(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var mn={DEG2RAD:Fr,RAD2DEG:Hr,generateUUID:ur,clamp:Tn,euclideanModulo:fc,mapLinear:Ud,inverseLerp:Dd,lerp:Or,damp:Nd,pingpong:Fd,smoothstep:Od,smootherstep:Bd,randInt:zd,randFloat:kd,randFloatSpread:Hd,seededRandom:Gd,degToRad:Vd,radToDeg:Wd,isPowerOfTwo:Cl,ceilPowerOfTwo:Xd,floorPowerOfTwo:$o,setQuaternionFromProperEuler:qd,normalize:Sn,denormalize:Ks},Xe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],x=i[8],g=s[0],m=s[3],d=s[6],y=s[1],v=s[4],b=s[7],P=s[2],A=s[5],C=s[8];return r[0]=o*g+a*y+l*P,r[3]=o*m+a*v+l*A,r[6]=o*d+a*b+l*C,r[1]=c*g+h*y+u*P,r[4]=c*m+h*v+u*A,r[7]=c*d+h*b+u*C,r[2]=f*g+p*y+x*P,r[5]=f*m+p*v+x*A,r[8]=f*d+p*b+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,x=t*u+i*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*c-h*i)*g,e[2]=(a*i-s*o)*g,e[3]=f*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(el.makeScale(e,t)),this}rotate(e){return this.premultiply(el.makeRotation(-e)),this}translate(e,t){return this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},el=new ct;function Ru(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function jo(n){return document.createElementNS("docs://www.w3.org/1999/xhtml",n)}function Yd(){let n=jo("canvas");return n.style.display="block",n}var wh={};function Br(n){n in wh||(wh[n]=!0,console.warn(n))}var Th=new ct().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ah=new ct().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),vo={[Ri]:{transfer:Yo,primaries:Zo,toReference:n=>n,fromReference:n=>n},[qt]:{transfer:Pt,primaries:Zo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[xa]:{transfer:Yo,primaries:Jo,toReference:n=>n.applyMatrix3(Ah),fromReference:n=>n.applyMatrix3(Th)},[uc]:{transfer:Pt,primaries:Jo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Ah),fromReference:n=>n.applyMatrix3(Th).convertLinearToSRGB()}},Zd=new Set([Ri,xa]),vt={enabled:!0,_workingColorSpace:Ri,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Zd.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=vo[e].toReference,s=vo[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return vo[n].primaries},getTransfer:function(n){return n===Yn?Yo:vo[n].transfer}};function tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ds,Qo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ds===void 0&&(Ds=jo("canvas")),Ds.width=e.width,Ds.height=e.height;let i=Ds.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=tr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tr(t[i]/255)*255):t[i]=tr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jd=0,ea=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ur(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kd=0,Jn=class n extends Zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ni,s=ni,r=qn,o=kr,a=ii,l=qi,c=n.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ur(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===xs?qt:Yn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===qt?xs:wu}set encoding(e){Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===xs?qt:Yn}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=xu;Jn.DEFAULT_ANISOTROPY=1;var hn=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(p+1)/2,P=(d+1)/2,A=(h+f)/4,C=(u+g)/4,k=(x+m)/4;return v>b&&v>P?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=C/i):b>P?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=A/s,r=k/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=C/r,s=k/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(u-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends Zi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new hn(0,0,e,t),this.scissorTest=!1,this.viewport=new hn(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Br("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===xs?qt:Yn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Jn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ea(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Pl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ta=class extends Jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ll=class extends Jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==f||c!==p||h!==x){let m=1-a,d=l*f+c*p+h*x+u*g,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let P=Math.sqrt(v),A=Math.atan2(P,d*y);m=Math.sin(m*A)/P,a=Math.sin(a*A)/P}let b=a*y;if(l=l*m+f*b,c=c*m+p*b,h=h*m+x*b,u=u*m+g*b,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*p-c*f,e[t+1]=l*x+h*f+c*u-a*p,e[t+2]=c*x+h*p+a*f-l*u,e[t+3]=h*x-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new L,Rh=new Yt,Ci=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),yo.subVectors(this.max,Pr),Ns.subVectors(e.a,Pr),Fs.subVectors(e.b,Pr),Os.subVectors(e.c,Pr),Bi.subVectors(Fs,Ns),zi.subVectors(Os,Fs),ls.subVectors(Ns,Os);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ls.z,ls.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ls.z,0,-ls.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ls.y,ls.x,0];return!sl(t,Ns,Fs,Os,yo)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,Ns,Fs,Os,yo))?!1:(Mo.crossVectors(Bi,zi),t=[Mo.x,Mo.y,Mo.z],sl(t,Ns,Fs,Os,yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yi=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,_o=new Ci,Ns=new L,Fs=new L,Os=new L,Bi=new L,zi=new L,ls=new L,Pr=new L,yo=new L,Mo=new L,cs=new L;function sl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cs.fromArray(n,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $d=new Ci,Lr=new L,rl=new L,Ji=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$d.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(rl)),this.expandByPoint(Lr.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new L,ol=new L,Eo=new L,ki=new L,al=new L,So=new L,ll=new L,na=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ol.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(ol);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Eo),a=ki.dot(this.direction),l=-ki.dot(Eo),c=ki.lengthSq(),h=Math.abs(1-o*o),u,f,p,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let g=1/h;u*=g,f*=g,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(Eo,f),p}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,r){al.subVectors(t,e),So.subVectors(i,e),ll.crossVectors(al,So);let o=this.direction.dot(ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);let l=a*this.direction.dot(So.crossVectors(ki,So));if(l<0)return null;let c=a*this.direction.dot(al.cross(ki));if(c<0||l+c>o)return null;let h=-a*ki.dot(ll);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,p,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,p,x,g,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,p,x,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,x=c*h,g=c*u;t[0]=f+g*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-x,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,x=c*h,g=c*u;t[0]=f-g*a,t[4]=-o*u,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=x*c-p,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=g-f*u,t[8]=x*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+x,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=o*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jd,e,Qd)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Hi.crossVectors(i,Bn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Hi.crossVectors(i,Bn)),Hi.normalize(),bo.crossVectors(Bn,Hi),s[0]=Hi.x,s[4]=bo.x,s[8]=Bn.x,s[1]=Hi.y,s[5]=bo.y,s[9]=Bn.y,s[2]=Hi.z,s[6]=bo.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],x=i[2],g=i[6],m=i[10],d=i[14],y=i[3],v=i[7],b=i[11],P=i[15],A=s[0],C=s[4],k=s[8],_=s[12],S=s[1],B=s[5],W=s[9],oe=s[13],U=s[2],R=s[6],F=s[10],H=s[14],z=s[3],Y=s[7],te=s[11],w=s[15];return r[0]=o*A+a*S+l*U+c*z,r[4]=o*C+a*B+l*R+c*Y,r[8]=o*k+a*W+l*F+c*te,r[12]=o*_+a*oe+l*H+c*w,r[1]=h*A+u*S+f*U+p*z,r[5]=h*C+u*B+f*R+p*Y,r[9]=h*k+u*W+f*F+p*te,r[13]=h*_+u*oe+f*H+p*w,r[2]=x*A+g*S+m*U+d*z,r[6]=x*C+g*B+m*R+d*Y,r[10]=x*k+g*W+m*F+d*te,r[14]=x*_+g*oe+m*H+d*w,r[3]=y*A+v*S+b*U+P*z,r[7]=y*C+v*B+b*R+P*Y,r[11]=y*k+v*W+b*F+P*te,r[15]=y*_+v*oe+b*H+P*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],x=e[3],g=e[7],m=e[11],d=e[15];return x*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*p-i*l*p)+g*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],x=e[12],g=e[13],m=e[14],d=e[15],y=u*m*c-g*f*c+g*l*p-a*m*p-u*l*d+a*f*d,v=x*f*c-h*m*c-x*l*p+o*m*p+h*l*d-o*f*d,b=h*g*c-x*u*c+x*a*p-o*g*p-h*a*d+o*u*d,P=x*u*l-h*g*l-x*a*f+o*g*f+h*a*m-o*u*m,A=t*y+i*v+s*b+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=y*C,e[1]=(g*f*r-u*m*r-g*s*p+i*m*p+u*s*d-i*f*d)*C,e[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*d+i*l*d)*C,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*p-i*l*p)*C,e[4]=v*C,e[5]=(h*m*r-x*f*r+x*s*p-t*m*p-h*s*d+t*f*d)*C,e[6]=(x*l*r-o*m*r-x*s*c+t*m*c+o*s*d-t*l*d)*C,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*C,e[8]=b*C,e[9]=(x*u*r-h*g*r-x*i*p+t*g*p+h*i*d-t*u*d)*C,e[10]=(o*g*r-x*a*r+x*i*c-t*g*c-o*i*d+t*a*d)*C,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*p-t*a*p)*C,e[12]=P*C,e[13]=(h*g*s-x*u*s+x*i*f-t*g*f-h*i*m+t*u*m)*C,e[14]=(x*a*s-o*g*s-x*i*l+t*g*l+o*i*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,x=r*u,g=o*h,m=o*u,d=a*u,y=l*c,v=l*h,b=l*u,P=i.x,A=i.y,C=i.z;return s[0]=(1-(g+d))*P,s[1]=(p+b)*P,s[2]=(x-v)*P,s[3]=0,s[4]=(p-b)*A,s[5]=(1-(f+d))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(x+v)*C,s[9]=(m-y)*C,s[10]=(1-(f+g))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let c=1/r,h=1/o,u=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ai){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),p,x;if(a===Ai)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ko)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ai){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),f=(t+e)*c,p=(i+s)*h,x,g;if(a===Ai)x=(o+r)*u,g=-2*u;else if(a===Ko)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new L,ei=new ft,jd=new L(0,0,0),Qd=new L(1,1,1),Hi=new L,bo=new L,Bn=new L,Ch=new ft,Ph=new Yt,si=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ch,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ep=0,Lh=new L,zs=new Yt,Ei=new ft,wo=new L,Ir=new L,tp=new L,np=new Yt,Ih=new L(1,0,0),Uh=new L(0,1,0),Dh=new L(0,0,1),ip={type:"added"},sp={type:"removed"},Mn=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new si,i=new Yt,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new ct}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Lh.copy(e).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wo.copy(e):wo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Ir,wo,this.up):Ei.lookAt(wo,Ir,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Ei),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ip)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new L(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new L,Si=new L,cl=new L,bi=new L,ks=new L,Hs=new L,Nh=new L,hl=new L,ul=new L,fl=new L,To=!1,$s=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ti.subVectors(s,t),Si.subVectors(i,t),cl.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Si),l=ti.dot(cl),c=Si.dot(Si),h=Si.dot(cl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getUV(e,t,i,s,r,o,a,l){return To===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),To=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static isFrontFacing(e,t,i,s){return ti.subVectors(i,t),Si.subVectors(e,t),ti.cross(Si).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ti.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return To===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),To=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,i),Hs.subVectors(r,i),hl.subVectors(e,i);let l=ks.dot(hl),c=Hs.dot(hl);if(l<=0&&c<=0)return t.copy(i);ul.subVectors(e,s);let h=ks.dot(ul),u=Hs.dot(ul);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(ks,o);fl.subVectors(e,r);let p=ks.dot(fl),x=Hs.dot(fl);if(x>=0&&p<=x)return t.copy(r);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Hs,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Nh.subVectors(r,s),a=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector(Nh,a);let d=1/(m+g+f);return o=g*d,a=f*d,t.copy(i).addScaledVector(ks,o).addScaledVector(Hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function dl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=fc(e,1),t=Tn(t,0,1),i=Tn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=dl(o,r,e+1/3),this.g=dl(o,r,e),this.b=dl(o,r,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=Cu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=tl(e.r),this.g=tl(e.g),this.b=tl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return vt.fromWorkingColorSpace(_n.copy(this),e),Math.round(Tn(_n.r*255,0,255))*65536+Math.round(Tn(_n.g*255,0,255))*256+Math.round(Tn(_n.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(_n.copy(this),t);let i=_n.r,s=_n.g,r=_n.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=qt){vt.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,s=_n.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(Ao);let i=Or(Gi.h,Ao.h,t),s=Or(Gi.s,Ao.s,t),r=Or(Gi.l,Ao.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ge;ge.NAMES=Cu;var rp=0,Ki=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=er,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=bl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sl&&(i.blendSrc=this.blendSrc),this.blendDst!==bl&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rt=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new L,Ro=new Xe,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Eh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ks(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Sn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eh&&(e.usage=this.usage),e}};var sa=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var op=0,Xn=new ft,pl=new Mn,Gs=new L,zn=new Ci,Ur=new Ci,cn=new L,Gt=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ru(e)?ra:sa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new gt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(zn.min,Ur.min),zn.expandByPoint(cn),cn.addVectors(zn.max,Ur.max),zn.expandByPoint(cn)):(zn.expandByPoint(Ur.min),zn.expandByPoint(Ur.max))}zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(e,c),cn.add(Gs)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let S=0;S<a;S++)c[S]=new L,h[S]=new L;let u=new L,f=new L,p=new L,x=new Xe,g=new Xe,m=new Xe,d=new L,y=new L;function v(S,B,W){u.fromArray(s,S*3),f.fromArray(s,B*3),p.fromArray(s,W*3),x.fromArray(o,S*2),g.fromArray(o,B*2),m.fromArray(o,W*2),f.sub(u),p.sub(u),g.sub(x),m.sub(x);let oe=1/(g.x*m.y-m.x*g.y);isFinite(oe)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(oe),y.copy(p).multiplyScalar(g.x).addScaledVector(f,-m.x).multiplyScalar(oe),c[S].add(d),c[B].add(d),c[W].add(d),h[S].add(y),h[B].add(y),h[W].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let S=0,B=b.length;S<B;++S){let W=b[S],oe=W.start,U=W.count;for(let R=oe,F=oe+U;R<F;R+=3)v(i[R+0],i[R+1],i[R+2])}let P=new L,A=new L,C=new L,k=new L;function _(S){C.fromArray(r,S*3),k.copy(C);let B=c[S];P.copy(B),P.sub(C.multiplyScalar(C.dot(B))).normalize(),A.crossVectors(k,B);let oe=A.dot(h[S])<0?-1:1;l[S*4]=P.x,l[S*4+1]=P.y,l[S*4+2]=P.z,l[S*4+3]=oe}for(let S=0,B=b.length;S<B;++S){let W=b[S],oe=W.start,U=W.count;for(let R=oe,F=oe+U;R<F;R+=3)_(i[R+0]),_(i[R+1]),_(i[R+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let d=0;d<h;d++)f[x++]=c[p++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fh=new ft,hs=new na,Co=new Ji,Oh=new L,Vs=new L,Ws=new L,Xs=new L,ml=new L,Po=new L,Lo=new Xe,Io=new Xe,Uo=new Xe,Bh=new L,zh=new L,kh=new L,Do=new L,No=new L,Re=class extends Mn{constructor(e=new Gt,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ml.fromBufferAttribute(u,e),o?Po.addScaledVector(ml,h):Po.addScaledVector(ml.sub(t),h))}t.add(Po)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Co.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Co,Oh)===null||hs.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(Fh.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Fh),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],d=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,P=v;b<P;b+=3){let A=a.getX(b),C=a.getX(b+1),k=a.getX(b+2);s=Fo(this,d,e,i,c,h,u,A,C,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let y=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);s=Fo(this,o,e,i,c,h,u,y,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],d=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,P=v;b<P;b+=3){let A=b,C=b+1,k=b+2;s=Fo(this,d,e,i,c,h,u,A,C,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let y=m,v=m+1,b=m+2;s=Fo(this,o,e,i,c,h,u,y,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ap(n,e,t,i,s,r,o,a){let l;if(e.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Yi,a),l===null)return null;No.copy(a),No.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(No);return c<t.near||c>t.far?null:{distance:c,point:No.clone(),object:n}}function Fo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Vs),n.getVertexPosition(l,Ws),n.getVertexPosition(c,Xs);let h=ap(n,e,t,i,Vs,Ws,Xs,Do);if(h){s&&(Lo.fromBufferAttribute(s,a),Io.fromBufferAttribute(s,l),Uo.fromBufferAttribute(s,c),h.uv=$s.getInterpolation(Do,Vs,Ws,Xs,Lo,Io,Uo,new Xe)),r&&(Lo.fromBufferAttribute(r,a),Io.fromBufferAttribute(r,l),Uo.fromBufferAttribute(r,c),h.uv1=$s.getInterpolation(Do,Vs,Ws,Xs,Lo,Io,Uo,new Xe),h.uv2=h.uv1),o&&(Bh.fromBufferAttribute(o,a),zh.fromBufferAttribute(o,l),kh.fromBufferAttribute(o,c),h.normal=$s.getInterpolation(Do,Vs,Ws,Xs,Bh,zh,kh,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};$s.getNormal(Vs,Ws,Xs,u.normal),h.face=u}return h}var It=class n extends Gt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function x(g,m,d,y,v,b,P,A,C,k,_){let S=b/C,B=P/k,W=b/2,oe=P/2,U=A/2,R=C+1,F=k+1,H=0,z=0,Y=new L;for(let te=0;te<F;te++){let w=te*B-oe;for(let Z=0;Z<R;Z++){let I=Z*S-W;Y[g]=I*y,Y[m]=w*v,Y[d]=U,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[m]=0,Y[d]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Z/C),u.push(1-te/k),H+=1}}for(let te=0;te<k;te++)for(let w=0;w<C;w++){let Z=f+w+R*te,I=f+w+R*(te+1),ee=f+(w+1)+R*(te+1),ne=f+(w+1)+R*te;l.push(Z,I,ne),l.push(I,ee,ne),z+=6}a.addGroup(p,z,_),p+=z,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=or(n[t]);for(let s in i)e[s]=i[s]}return e}function lp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pu(n){return n.getRenderTarget()===null?n.outputColorSpace:vt.workingColorSpace}var ui={clone:or,merge:bn},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},oa=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},An=class extends oa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,Ys=1,Il=class extends Mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(qs,Ys,e,t);s.layers=this.layers,this.add(s);let r=new An(qs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new An(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new An(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new An(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new An(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},aa=class extends Jn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ir,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ul=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Br("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===xs?qt:Yn),this.texture=new aa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new It(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:hi});r.uniforms.tEquirect.value=t;let o=new Re(s,r),a=t.minFilter;return t.minFilter===kr&&(t.minFilter=qn),new Il(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},gl=new L,up=new L,fp=new ct,Ti=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=gl.subVectors(i,t).cross(up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(gl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fp.getNormalMatrix(e),s=this.coplanarPoint(gl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new Ji,Oo=new L,Gr=class{constructor(e=new Ti,t=new Ti,i=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],d=s[12],y=s[13],v=s[14],b=s[15];if(i[0].setComponents(l-r,f-c,m-p,b-d).normalize(),i[1].setComponents(l+r,f+c,m+p,b+d).normalize(),i[2].setComponents(l+o,f+h,m+x,b+y).normalize(),i[3].setComponents(l-o,f-h,m-x,b-y).normalize(),i[4].setComponents(l-a,f-u,m-g,b-v).normalize(),t===Ai)i[5].setComponents(l+a,f+u,m+g,b+v).normalize();else if(t===Ko)i[5].setComponents(a,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Oo.x=s.normal.x>0?e.max.x:e.min.x,Oo.y=s.normal.y>0?e.max.y:e.min.y,Oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function dp(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,f=c.usage,p=u.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,u,f),c.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let f=h.array,p=h._updateRange,x=h.updateRanges;if(n.bindBuffer(u,c),p.count===-1&&x.length===0&&n.bufferSubData(u,0,f),x.length!==0){for(let g=0,m=x.length;g<m;g++){let d=x[g];t?n.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):n.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Ft=class n extends Gt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],x=[],g=[],m=[];for(let d=0;d<h;d++){let y=d*f-o;for(let v=0;v<c;v++){let b=v*u-r;x.push(b,-y,0),g.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let v=y+c*d,b=y+c*(d+1),P=y+1+c*(d+1),A=y+1+c*d;p.push(v,b,A),p.push(b,P,A)}this.setIndex(p),this.setAttribute("position",new gt(x,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Op=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,qp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,am=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,dm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,pm=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,M0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,T0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,L0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,U0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,N0=`#define PHONG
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
}`,F0=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,O0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,z0=`#define TOON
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
}`,k0=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,H0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,V0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,W0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,q0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ot={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:xp,alphatest_fragment:vp,alphatest_pars_fragment:_p,aomap_fragment:yp,aomap_pars_fragment:Mp,batching_pars_vertex:Ep,batching_vertex:Sp,begin_vertex:bp,beginnormal_vertex:wp,bsdfs:Tp,iridescence_fragment:Ap,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Ip,color_fragment:Up,color_pars_fragment:Dp,color_pars_vertex:Np,color_vertex:Fp,common:Op,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:zp,displacementmap_pars_vertex:kp,displacementmap_vertex:Hp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Vp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:am,envmap_vertex:Kp,fog_vertex:$p,fog_pars_vertex:jp,fog_fragment:Qp,fog_pars_fragment:em,gradientmap_pars_fragment:tm,lightmap_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:om,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:fm,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:ym,map_fragment:Mm,map_pars_fragment:Em,map_particle_fragment:Sm,map_particle_pars_fragment:bm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Tm,morphcolor_vertex:Am,morphnormal_vertex:Rm,morphtarget_pars_vertex:Cm,morphtarget_vertex:Pm,normal_fragment_begin:Lm,normal_fragment_maps:Im,normal_pars_fragment:Um,normal_pars_vertex:Dm,normal_vertex:Nm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:zm,iridescence_pars_fragment:km,opaque_fragment:Hm,packing:Gm,premultiplied_alpha_fragment:Vm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:Km,shadowmap_vertex:$m,shadowmask_pars_fragment:jm,skinbase_vertex:Qm,skinning_pars_vertex:e0,skinning_vertex:t0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:f0,background_vert:d0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:v0,depth_vert:_0,depth_frag:y0,distanceRGBA_vert:M0,distanceRGBA_frag:E0,equirect_vert:S0,equirect_frag:b0,linedashed_vert:w0,linedashed_frag:T0,meshbasic_vert:A0,meshbasic_frag:R0,meshlambert_vert:C0,meshlambert_frag:P0,meshmatcap_vert:L0,meshmatcap_frag:I0,meshnormal_vert:U0,meshnormal_frag:D0,meshphong_vert:N0,meshphong_frag:F0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:z0,meshtoon_frag:k0,points_vert:H0,points_frag:G0,shadow_vert:V0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0},ve={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},ci={basic:{uniforms:bn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:bn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ge(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:bn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:bn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:bn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new ge(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:bn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:bn([ve.points,ve.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:bn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:bn([ve.common,ve.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:bn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:bn([ve.sprite,ve.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:bn([ve.common,ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:bn([ve.lights,ve.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ci.physical={uniforms:bn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Bo={r:0,b:0,g:0};function Y0(n,e,t,i,s,r,o){let a=new ge(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function x(m,d){let y=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?t:e).get(v)),v===null?g(a,l):v&&v.isColor&&(g(v,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===ga)?(h===void 0&&(h=new Re(new It(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:or(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=vt.getTransfer(v.colorSpace)!==Pt,(u!==v||f!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Re(new Ft(2,2),new wt({name:"BackgroundMaterial",uniforms:or(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=vt.getTransfer(v.colorSpace)!==Pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function g(m,d){m.getRGB(Bo,Pu(n)),i.buffers.color.setClear(Bo.r,Bo.g,Bo.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),l=d,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(a,l)},render:x}}function Z0(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(U,R,F,H,z){let Y=!1;if(o){let te=g(H,F,R);c!==te&&(c=te,p(c.object)),Y=d(U,H,F,z),Y&&y(U,H,F,z)}else{let te=R.wireframe===!0;(c.geometry!==H.id||c.program!==F.id||c.wireframe!==te)&&(c.geometry=H.id,c.program=F.id,c.wireframe=te,Y=!0)}z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,k(U,R,F,H),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function x(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function g(U,R,F){let H=F.wireframe===!0,z=a[U.id];z===void 0&&(z={},a[U.id]=z);let Y=z[R.id];Y===void 0&&(Y={},z[R.id]=Y);let te=Y[H];return te===void 0&&(te=m(f()),Y[H]=te),te}function m(U){let R=[],F=[],H=[];for(let z=0;z<s;z++)R[z]=0,F[z]=0,H[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:H,object:U,attributes:{},index:null}}function d(U,R,F,H){let z=c.attributes,Y=R.attributes,te=0,w=F.getAttributes();for(let Z in w)if(w[Z].location>=0){let ee=z[Z],ne=Y[Z];if(ne===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor)),ee===void 0||ee.attribute!==ne||ne&&ee.data!==ne.data)return!0;te++}return c.attributesNum!==te||c.index!==H}function y(U,R,F,H){let z={},Y=R.attributes,te=0,w=F.getAttributes();for(let Z in w)if(w[Z].location>=0){let ee=Y[Z];ee===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor));let ne={};ne.attribute=ee,ee&&ee.data&&(ne.data=ee.data),z[Z]=ne,te++}c.attributes=z,c.attributesNum=te,c.index=H}function v(){let U=c.newAttributes;for(let R=0,F=U.length;R<F;R++)U[R]=0}function b(U){P(U,0)}function P(U,R){let F=c.newAttributes,H=c.enabledAttributes,z=c.attributeDivisors;F[U]=1,H[U]===0&&(n.enableVertexAttribArray(U),H[U]=1),z[U]!==R&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,R),z[U]=R)}function A(){let U=c.newAttributes,R=c.enabledAttributes;for(let F=0,H=R.length;F<H;F++)R[F]!==U[F]&&(n.disableVertexAttribArray(F),R[F]=0)}function C(U,R,F,H,z,Y,te){te===!0?n.vertexAttribIPointer(U,R,F,z,Y):n.vertexAttribPointer(U,R,F,H,z,Y)}function k(U,R,F,H){if(i.isWebGL2===!1&&(U.isInstancedMesh||H.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let z=H.attributes,Y=F.getAttributes(),te=R.defaultAttributeValues;for(let w in Y){let Z=Y[w];if(Z.location>=0){let I=z[w];if(I===void 0&&(w==="instanceMatrix"&&U.instanceMatrix&&(I=U.instanceMatrix),w==="instanceColor"&&U.instanceColor&&(I=U.instanceColor)),I!==void 0){let ee=I.normalized,ne=I.itemSize,ce=t.get(I);if(ce===void 0)continue;let q=ce.buffer,Me=ce.type,G=ce.bytesPerElement,se=i.isWebGL2===!0&&(Me===n.INT||Me===n.UNSIGNED_INT||I.gpuType===vu);if(I.isInterleavedBufferAttribute){let de=I.data,O=de.stride,$=I.offset;if(de.isInstancedInterleavedBuffer){for(let N=0;N<Z.locationSize;N++)P(Z.location+N,de.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let N=0;N<Z.locationSize;N++)b(Z.location+N);n.bindBuffer(n.ARRAY_BUFFER,q);for(let N=0;N<Z.locationSize;N++)C(Z.location+N,ne/Z.locationSize,Me,ee,O*G,($+ne/Z.locationSize*N)*G,se)}else{if(I.isInstancedBufferAttribute){for(let de=0;de<Z.locationSize;de++)P(Z.location+de,I.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let de=0;de<Z.locationSize;de++)b(Z.location+de);n.bindBuffer(n.ARRAY_BUFFER,q);for(let de=0;de<Z.locationSize;de++)C(Z.location+de,ne/Z.locationSize,Me,ee,ne*G,ne/Z.locationSize*de*G,se)}}else if(te!==void 0){let ee=te[w];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(Z.location,ee);break;case 3:n.vertexAttrib3fv(Z.location,ee);break;case 4:n.vertexAttrib4fv(Z.location,ee);break;default:n.vertexAttrib1fv(Z.location,ee)}}}}A()}function _(){W();for(let U in a){let R=a[U];for(let F in R){let H=R[F];for(let z in H)x(H[z].object),delete H[z];delete R[F]}delete a[U]}}function S(U){if(a[U.id]===void 0)return;let R=a[U.id];for(let F in R){let H=R[F];for(let z in H)x(H[z].object),delete H[z];delete R[F]}delete a[U.id]}function B(U){for(let R in a){let F=a[R];if(F[U.id]===void 0)continue;let H=F[U.id];for(let z in H)x(H[z].object),delete H[z];delete F[U.id]}}function W(){oe(),h=!0,c!==l&&(c=l,p(c.object))}function oe(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:W,resetDefaultState:oe,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfProgram:B,initAttributes:v,enableAttribute:b,disableUnusedAttributes:A}}function J0(n,e,t,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let p,x;if(s)p=n,x="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<f;x++)this.render(h[x],u[x]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];t.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function K0(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,b=o||e.has("OES_texture_float"),P=v&&b,A=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:P,maxSamples:A}}function $0(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ti,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,v=y*4,b=d.clippingState||null;l.value=b,b=h(x,f,v,p);for(let P=0;P!==v;++P)b[P]=t[P];d.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let d=p+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,b=p;v!==g;++v,b+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function j0(n){let e=new WeakMap;function t(o,a){return a===wl?o.mapping=ir:a===Tl&&(o.mapping=sr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===wl||a===Tl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ul(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ar=class extends oa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},js=4,Hh=[.125,.215,.35,.446,.526,.582],ps=20,xl=new ar,Gh=new ge,vl=null,_l=0,yl=0,fs=(1+Math.sqrt(5))/2,Zs=1/fs,Vh=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,fs,Zs),new L(0,fs,-Zs),new L(Zs,0,fs),new L(-Zs,0,fs),new L(fs,Zs,0),new L(-fs,Zs,0)],la=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){vl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vl,_l,yl),e.scissorTest=!1,zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:kn,format:ii,colorSpace:Ri,depthBuffer:!1},s=Wh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q0(r)),this._blurMaterial=eg(r,e,t)}return s}_compileMaterial(e){let t=new Re(this._lodPlanes[0],e);this._renderer.compile(t,xl)}_sceneToCubeUV(e,t,i,s){let a=new An(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Gh),h.toneMapping=Xi,h.autoClear=!1;let p=new rt({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),x=new Re(new It,p),g=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,g=!0):(p.color.copy(Gh),g=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):y===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let v=this._cubeSize;zo(s,y*v,d>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ir||e.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;zo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,xl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Vh[(s-1)%Vh.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Re(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ps-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):ps;m>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ps}`);let d=[],y=0;for(let C=0;C<ps;++C){let k=C/g,_=Math.exp(-k*k/2);d.push(_),C===0?y+=_:C<m&&(y+=2*_)}for(let C=0;C<d.length;C++)d[C]=d[C]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-i;let b=this._sizeLods[s],P=3*b*(s>v-js?s-v+js:0),A=4*(this._cubeSize-b);zo(t,P,A,3*b,2*b),l.setRenderTarget(t),l.render(u,xl)}};function Q0(n){let e=[],t=[],i=[],s=n,r=n-js+1+Hh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-js?l=Hh[o-n+js-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,m=2,d=1,y=new Float32Array(g*x*p),v=new Float32Array(m*x*p),b=new Float32Array(d*x*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,k=A>2?0:-1,_=[C,k,0,C+2/3,k,0,C+2/3,k+1,0,C,k,0,C+2/3,k+1,0,C,k+1,0];y.set(_,g*x*A),v.set(f,m*x*A);let S=[A,A,A,A,A,A];b.set(S,d*x*A)}let P=new Gt;P.setAttribute("position",new Lt(y,g)),P.setAttribute("uv",new Lt(v,m)),P.setAttribute("faceIndex",new Lt(b,d)),e.push(P),s>js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Wh(n,e,t){let i=new pn(n,e,t);return i.texture.mapping=ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function eg(n,e,t){let i=new Float32Array(ps),s=new L(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Xh(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function qh(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function tg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===wl||l===Tl,h=l===ir||l===sr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new la(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new la(n));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ng(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ig(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);for(let x in f.morphAttributes){let g=f.morphAttributes[x];for(let m=0,d=g.length;m<d;m++)e.remove(g[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let x in f)e.update(f[x],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let g=p[x];for(let m=0,d=g.length;m<d;m++)e.update(g[m],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let y=p.array;g=p.version;for(let v=0,b=y.length;v<b;v+=3){let P=y[v+0],A=y[v+1],C=y[v+2];f.push(P,A,A,C,C,P)}}else if(x!==void 0){let y=x.array;g=x.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let P=v+0,A=v+1,C=v+2;f.push(P,A,A,C,C,P)}}else return;let m=new(Ru(f)?ra:sa)(f,1);m.version=g;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function sg(n,e,t,i){let s=i.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,x){n.drawElements(r,x,a,p*l),t.update(x,r,1)}function u(p,x,g){if(g===0)return;let m,d;if(s)m=n,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,x,a,p*l,g),t.update(x,r,g)}function f(p,x,g){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<g;d++)this.render(p[d]/l,x[d]);else{m.multiDrawElementsWEBGL(r,x,0,a,p,0,g);let d=0;for(let y=0;y<g;y++)d+=x[y];t.update(d,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function rg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function og(n,e){return n[0]-e[0]}function ag(n,e){return Math.abs(e[1])-Math.abs(n[1])}function lg(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new hn,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,g=r.get(h);if(g===void 0||g.count!==x){let U=function(){W.dispose(),r.delete(h),h.removeEventListener("dispose",U)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],k=0;y===!0&&(k=1),v===!0&&(k=2),b===!0&&(k=3);let _=h.attributes.position.count*k,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let B=new Float32Array(_*S*4*x),W=new ta(B,_,S,x);W.type=Wi,W.needsUpdate=!0;let oe=k*4;for(let R=0;R<x;R++){let F=P[R],H=A[R],z=C[R],Y=_*S*4*R;for(let te=0;te<F.count;te++){let w=te*oe;y===!0&&(o.fromBufferAttribute(F,te),B[Y+w+0]=o.x,B[Y+w+1]=o.y,B[Y+w+2]=o.z,B[Y+w+3]=0),v===!0&&(o.fromBufferAttribute(H,te),B[Y+w+4]=o.x,B[Y+w+5]=o.y,B[Y+w+6]=o.z,B[Y+w+7]=0),b===!0&&(o.fromBufferAttribute(z,te),B[Y+w+8]=o.x,B[Y+w+9]=o.y,B[Y+w+10]=o.z,B[Y+w+11]=z.itemSize===4?o.w:1)}}g={count:x,texture:W,size:new Xe(_,S)},r.set(h,g),h.addEventListener("dispose",U)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",d),u.getUniforms().setValue(n,"morphTargetInfluences",f),u.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let p=f===void 0?0:f.length,x=i[h.id];if(x===void 0||x.length!==p){x=[];for(let v=0;v<p;v++)x[v]=[v,0];i[h.id]=x}for(let v=0;v<p;v++){let b=x[v];b[0]=v,b[1]=f[v]}x.sort(ag);for(let v=0;v<8;v++)v<p&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(og);let g=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let v=0;v<8;v++){let b=a[v],P=b[0],A=b[1];P!==Number.MAX_SAFE_INTEGER&&A?(g&&h.getAttribute("morphTarget"+v)!==g[P]&&h.setAttribute("morphTarget"+v,g[P]),m&&h.getAttribute("morphNormal"+v)!==m[P]&&h.setAttribute("morphNormal"+v,m[P]),s[v]=A,d+=A):(g&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let y=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function cg(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ca=class extends Jn{constructor(e,t,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:gs,h!==gs&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===gs&&(i=Vi),i===void 0&&h===rr&&(i=ms),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Iu=new Jn,Uu=new ca(1,1);Uu.compareFunction=Au;var Du=new ta,Nu=new Ll,Fu=new aa,Yh=[],Zh=[],Jh=new Float32Array(16),Kh=new Float32Array(9),$h=new Float32Array(4);function fr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function va(n,e){let t=Zh[e];t===void 0&&(t=new Int32Array(e),Zh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function pg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;$h.set(i),n.uniformMatrix2fv(this.addr,!1,$h),en(t,i)}}function mg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Kh.set(i),n.uniformMatrix3fv(this.addr,!1,Kh),en(t,i)}}function gg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Jh.set(i),n.uniformMatrix4fv(this.addr,!1,Jh),en(t,i)}}function xg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function _g(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function yg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Mg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function bg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function wg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Uu:Iu;t.setTexture2D(e||r,s)}function Tg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Nu,s)}function Ag(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Fu,s)}function Rg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Du,s)}function Cg(n){switch(n){case 5126:return hg;case 35664:return ug;case 35665:return fg;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return vg;case 35668:case 35672:return _g;case 35669:case 35673:return yg;case 5125:return Mg;case 36294:return Eg;case 36295:return Sg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(n,e){n.uniform1fv(this.addr,e)}function Lg(n,e){let t=fr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ig(n,e){let t=fr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ug(n,e){let t=fr(e,this.size,4);n.uniform4fv(this.addr,t)}function Dg(n,e){let t=fr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ng(n,e){let t=fr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fg(n,e){let t=fr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Og(n,e){n.uniform1iv(this.addr,e)}function Bg(n,e){n.uniform2iv(this.addr,e)}function zg(n,e){n.uniform3iv(this.addr,e)}function kg(n,e){n.uniform4iv(this.addr,e)}function Hg(n,e){n.uniform1uiv(this.addr,e)}function Gg(n,e){n.uniform2uiv(this.addr,e)}function Vg(n,e){n.uniform3uiv(this.addr,e)}function Wg(n,e){n.uniform4uiv(this.addr,e)}function Xg(n,e,t){let i=this.cache,s=e.length,r=va(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Iu,r[o])}function qg(n,e,t){let i=this.cache,s=e.length,r=va(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Nu,r[o])}function Yg(n,e,t){let i=this.cache,s=e.length,r=va(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Fu,r[o])}function Zg(n,e,t){let i=this.cache,s=e.length,r=va(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Du,r[o])}function Jg(n){switch(n){case 5126:return Pg;case 35664:return Lg;case 35665:return Ig;case 35666:return Ug;case 35674:return Dg;case 35675:return Ng;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return kg;case 5125:return Hg;case 36294:return Gg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}var Dl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}},Nl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jg(t.type)}},Fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ml=/(\w+)(\])?(\[|\.)?/g;function jh(n,e){n.seq.push(e),n.map[e.id]=e}function Kg(n,e,t){let i=n.name,s=i.length;for(Ml.lastIndex=0;;){let r=Ml.exec(i),o=Ml.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jh(t,c===void 0?new Dl(a,n,e):new Nl(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Fl(a),jh(t,u)),t=u}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Kg(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Qh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $g=37297,jg=0;function Qg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function ex(n){let e=vt.getPrimaries(vt.workingColorSpace),t=vt.getPrimaries(n),i;switch(e===t?i="":e===Jo&&t===Zo?i="LinearDisplayP3ToLinearSRGB":e===Zo&&t===Jo&&(i="LinearSRGBToLinearDisplayP3"),n){case Ri:case xa:return[i,"LinearTransferOETF"];case qt:case uc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function eu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Qg(n.getShaderSource(e),o)}else return s}function tx(n,e){let t=ex(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function nx(n,e){let t;switch(e){case oc:t="Linear";break;case ac:t="Reinhard";break;case lc:t="OptimizedCineon";break;case Zr:t="ACESFilmic";break;case cc:t="AgX";break;case dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ix(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Qs).join(`
`)}function sx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Qs).join(`
`)}function rx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ox(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Qs(n){return n!==""}function tu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(n){return n.replace(ax,cx)}var lx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function cx(n,e){let t=ot[e];if(t===void 0){let i=lx.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ol(t)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(n){return n.replace(hx,ux)}function ux(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function su(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===mu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function dx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case sr:e="ENVMAP_TYPE_CUBE";break;case ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function px(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===sr&&(e="ENVMAP_MODE_REFRACTION"),e}function mx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gu:e="ENVMAP_BLENDING_MULTIPLY";break;case ud:e="ENVMAP_BLENDING_MIX";break;case fd:e="ENVMAP_BLENDING_ADD";break}return e}function gx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function xx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=fx(t),c=dx(t),h=px(t),u=mx(t),f=gx(t),p=t.isWebGL2?"":ix(t),x=sx(t),g=rx(r),m=s.createProgram(),d,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),d.length>0&&(d+=`
`),y=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),y.length>0&&(y+=`
`)):(d=[su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),y=[p,su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?ot.tonemapping_pars_fragment:"",t.toneMapping!==Xi?nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,tx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),o=Ol(o),o=tu(o,t),o=nu(o,t),a=Ol(a),a=tu(a,t),a=nu(a,t),o=iu(o),a=iu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=v+d+o,P=v+y+a,A=Qh(s,s.VERTEX_SHADER,b),C=Qh(s,s.FRAGMENT_SHADER,P);s.attachShader(m,A),s.attachShader(m,C),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function k(W){if(n.debug.checkShaderErrors){let oe=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(A).trim(),R=s.getShaderInfoLog(C).trim(),F=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,A,C);else{let z=eu(s,A,"vertex"),Y=eu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+oe+`
`+z+`
`+Y)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(U===""||R==="")&&(H=!1);H&&(W.diagnostics={runnable:F,programLog:oe,vertexShader:{log:U,prefix:d},fragmentShader:{log:R,prefix:y}})}s.deleteShader(A),s.deleteShader(C),_=new nr(s,m),S=ox(s,m)}let _;this.getUniforms=function(){return _===void 0&&k(this),_};let S;this.getAttributes=function(){return S===void 0&&k(this),S};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(m,$g)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=C,this}var vx=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zl(e),t.set(e,i)),i}},zl=class{constructor(e){this.id=vx++,this.code=e,this.usedTimes=0}};function _x(n,e,t,i,s,r,o){let a=new ia,l=new Bl,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return _===0?"uv":`uv${_}`}function m(_,S,B,W,oe){let U=W.fog,R=oe.geometry,F=_.isMeshStandardMaterial?W.environment:null,H=(_.isMeshStandardMaterial?t:e).get(_.envMap||F),z=H&&H.mapping===ga?H.image.height:null,Y=x[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let te=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,w=te!==void 0?te.length:0,Z=0;R.morphAttributes.position!==void 0&&(Z=1),R.morphAttributes.normal!==void 0&&(Z=2),R.morphAttributes.color!==void 0&&(Z=3);let I,ee,ne,ce;if(Y){let Nt=ci[Y];I=Nt.vertexShader,ee=Nt.fragmentShader}else I=_.vertexShader,ee=_.fragmentShader,l.update(_),ne=l.getVertexShaderID(_),ce=l.getFragmentShaderID(_);let q=n.getRenderTarget(),Me=oe.isInstancedMesh===!0,G=oe.isBatchedMesh===!0,se=!!_.map,de=!!_.matcap,O=!!H,$=!!_.aoMap,N=!!_.lightMap,K=!!_.bumpMap,ue=!!_.normalMap,ze=!!_.displacementMap,Se=!!_.emissiveMap,E=!!_.metalnessMap,M=!!_.roughnessMap,V=_.anisotropy>0,he=_.clearcoat>0,le=_.iridescence>0,ae=_.sheen>0,be=_.transmission>0,pe=V&&!!_.anisotropyMap,Pe=he&&!!_.clearcoatMap,Be=he&&!!_.clearcoatNormalMap,re=he&&!!_.clearcoatRoughnessMap,J=le&&!!_.iridescenceMap,Ce=le&&!!_.iridescenceThicknessMap,me=ae&&!!_.sheenColorMap,Ie=ae&&!!_.sheenRoughnessMap,De=!!_.specularMap,Ae=!!_.specularColorMap,Qe=!!_.specularIntensityMap,dt=be&&!!_.transmissionMap,Dt=be&&!!_.thicknessMap,it=!!_.gradientMap,xe=!!_.alphaMap,D=_.alphaTest>0,we=!!_.alphaHash,Te=!!_.extensions,qe=!!R.attributes.uv1,Je=!!R.attributes.uv2,St=!!R.attributes.uv3,Rt=Xi;return _.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Rt=n.toneMapping),{isWebGL2:h,shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:I,fragmentShader:ee,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:G,instancing:Me,instancingColor:Me&&oe.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ri,map:se,matcap:de,envMap:O,envMapMode:O&&H.mapping,envMapCubeUVHeight:z,aoMap:$,lightMap:N,bumpMap:K,normalMap:ue,displacementMap:f&&ze,emissiveMap:Se,normalMapObjectSpace:ue&&_.normalMapType===wd,normalMapTangentSpace:ue&&_.normalMapType===Tu,metalnessMap:E,roughnessMap:M,anisotropy:V,anisotropyMap:pe,clearcoat:he,clearcoatMap:Pe,clearcoatNormalMap:Be,clearcoatRoughnessMap:re,iridescence:le,iridescenceMap:J,iridescenceThicknessMap:Ce,sheen:ae,sheenColorMap:me,sheenRoughnessMap:Ie,specularMap:De,specularColorMap:Ae,specularIntensityMap:Qe,transmission:be,transmissionMap:dt,thicknessMap:Dt,gradientMap:it,opaque:_.transparent===!1&&_.blending===er,alphaMap:xe,alphaTest:D,alphaHash:we,combine:_.combine,mapUv:se&&g(_.map.channel),aoMapUv:$&&g(_.aoMap.channel),lightMapUv:N&&g(_.lightMap.channel),bumpMapUv:K&&g(_.bumpMap.channel),normalMapUv:ue&&g(_.normalMap.channel),displacementMapUv:ze&&g(_.displacementMap.channel),emissiveMapUv:Se&&g(_.emissiveMap.channel),metalnessMapUv:E&&g(_.metalnessMap.channel),roughnessMapUv:M&&g(_.roughnessMap.channel),anisotropyMapUv:pe&&g(_.anisotropyMap.channel),clearcoatMapUv:Pe&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:Be&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&g(_.sheenRoughnessMap.channel),specularMapUv:De&&g(_.specularMap.channel),specularColorMapUv:Ae&&g(_.specularColorMap.channel),specularIntensityMapUv:Qe&&g(_.specularIntensityMap.channel),transmissionMapUv:dt&&g(_.transmissionMap.channel),thicknessMapUv:Dt&&g(_.thicknessMap.channel),alphaMapUv:xe&&g(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ue||V),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,vertexUv1s:qe,vertexUv2s:Je,vertexUv3s:St,pointsUvs:oe.isPoints===!0&&!!R.attributes.uv&&(se||xe),fog:!!U,useFog:_.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:oe.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:Z,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Rt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:se&&_.map.isVideoTexture===!0&&vt.getTransfer(_.map.colorSpace)===Pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Rn,flipSided:_.side===yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:Te&&_.extensions.derivatives===!0,extensionFragDepth:Te&&_.extensions.fragDepth===!0,extensionDrawBuffers:Te&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:Te&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Te&&_.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function d(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)S.push(B),S.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(y(S,_),v(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function y(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function v(_,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),_.push(a.mask)}function b(_){let S=x[_.type],B;if(S){let W=ci[S];B=ui.clone(W.uniforms)}else B=_.uniforms;return B}function P(_,S){let B;for(let W=0,oe=c.length;W<oe;W++){let U=c[W];if(U.cacheKey===S){B=U,++B.usedTimes;break}}return B===void 0&&(B=new xx(n,S,_,r),c.push(B)),B}function A(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),_.destroy()}}function C(_){l.remove(_)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:c,dispose:k}}function yx(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Mx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ru(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ou(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,p,x,g,m){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=g,d.group=m),e++,d}function a(u,f,p,x,g,m){let d=o(u,f,p,x,g,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,x,g,m){let d=o(u,f,p,x,g,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||Mx),i.length>1&&i.sort(f||ru),s.length>1&&s.sort(f||ru)}function h(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ex(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ou,n.set(i,[o])):s>=r.length?(o=new ou,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Sx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ge};break;case"SpotLight":t={position:new L,direction:new L,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function bx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wx=0;function Tx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ax(n,e){let t=new Sx,i=bx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new L);let r=new L,o=new ft,a=new ft;function l(h,u){let f=0,p=0,x=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let g=0,m=0,d=0,y=0,v=0,b=0,P=0,A=0,C=0,k=0,_=0;h.sort(Tx);let S=u===!0?Math.PI:1;for(let W=0,oe=h.length;W<oe;W++){let U=h[W],R=U.color,F=U.intensity,H=U.distance,z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=R.r*F*S,p+=R.g*F*S,x+=R.b*F*S;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(U.sh.coefficients[Y],F);_++}else if(U.isDirectionalLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity*S),U.castShadow){let te=U.shadow,w=i.get(U);w.shadowBias=te.bias,w.shadowNormalBias=te.normalBias,w.shadowRadius=te.radius,w.shadowMapSize=te.mapSize,s.directionalShadow[g]=w,s.directionalShadowMap[g]=z,s.directionalShadowMatrix[g]=U.shadow.matrix,b++}s.directional[g]=Y,g++}else if(U.isSpotLight){let Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(R).multiplyScalar(F*S),Y.distance=H,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,s.spot[d]=Y;let te=U.shadow;if(U.map&&(s.spotLightMap[C]=U.map,C++,te.updateMatrices(U),U.castShadow&&k++),s.spotLightMatrix[d]=te.matrix,U.castShadow){let w=i.get(U);w.shadowBias=te.bias,w.shadowNormalBias=te.normalBias,w.shadowRadius=te.radius,w.shadowMapSize=te.mapSize,s.spotShadow[d]=w,s.spotShadowMap[d]=z,A++}d++}else if(U.isRectAreaLight){let Y=t.get(U);Y.color.copy(R).multiplyScalar(F),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),s.rectArea[y]=Y,y++}else if(U.isPointLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity*S),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let te=U.shadow,w=i.get(U);w.shadowBias=te.bias,w.shadowNormalBias=te.normalBias,w.shadowRadius=te.radius,w.shadowMapSize=te.mapSize,w.shadowCameraNear=te.camera.near,w.shadowCameraFar=te.camera.far,s.pointShadow[m]=w,s.pointShadowMap[m]=z,s.pointShadowMatrix[m]=U.shadow.matrix,P++}s.point[m]=Y,m++}else if(U.isHemisphereLight){let Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(F*S),Y.groundColor.copy(U.groundColor).multiplyScalar(F*S),s.hemi[v]=Y,v++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_FLOAT_1,s.rectAreaLTC2=ve.LTC_FLOAT_2):(s.rectAreaLTC1=ve.LTC_HALF_1,s.rectAreaLTC2=ve.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_FLOAT_1,s.rectAreaLTC2=ve.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_HALF_1,s.rectAreaLTC2=ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=x;let B=s.hash;(B.directionalLength!==g||B.pointLength!==m||B.spotLength!==d||B.rectAreaLength!==y||B.hemiLength!==v||B.numDirectionalShadows!==b||B.numPointShadows!==P||B.numSpotShadows!==A||B.numSpotMaps!==C||B.numLightProbes!==_)&&(s.directional.length=g,s.spot.length=d,s.rectArea.length=y,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=A+C-k,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=_,B.directionalLength=g,B.pointLength=m,B.spotLength=d,B.rectAreaLength=y,B.hemiLength=v,B.numDirectionalShadows=b,B.numPointShadows=P,B.numSpotShadows=A,B.numSpotMaps=C,B.numLightProbes=_,s.version=wx++)}function c(h,u){let f=0,p=0,x=0,g=0,m=0,d=u.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){let b=h[y];if(b.isDirectionalLight){let P=s.directional[f];P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),f++}else if(b.isSpotLight){let P=s.spot[x];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),x++}else if(b.isRectAreaLight){let P=s.rectArea[g];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(d),a.identity(),o.copy(b.matrixWorld),o.premultiply(d),a.extractRotation(o),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let P=s.point[p];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let P=s.hemi[m];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:s}}function au(n,e){let t=new Ax(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){t.setup(i,u)}function c(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Rx(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new au(n,e),t.set(r,[l])):o>=a.length?(l=new au(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var kl=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Px=`uniform sampler2D shadow_pass;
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
}`;function Lx(n,e,t){let i=new Gr,s=new Xe,r=new Xe,o=new hn,a=new kl({depthPacking:bd}),l=new Hl,c={},h=t.maxTextureSize,u={[Yi]:yn,[yn]:Yi,[Rn]:Rn},f=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:Cx,fragmentShader:Px}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Gt;x.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Re(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let d=this.type;this.render=function(A,C,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let _=n.getRenderTarget(),S=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),W=n.state;W.setBlending(hi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let oe=d!==wi&&this.type===wi,U=d===wi&&this.type!==wi;for(let R=0,F=A.length;R<F;R++){let H=A[R],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();if(s.multiply(Y),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y)),z.map===null||oe===!0||U===!0){let w=this.type!==wi?{minFilter:wn,magFilter:wn}:{};z.map!==null&&z.map.dispose(),z.map=new pn(s.x,s.y,w),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let te=z.getViewportCount();for(let w=0;w<te;w++){let Z=z.getViewport(w);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),W.viewport(o),z.updateMatrices(H,w),i=z.getFrustum(),b(C,k,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===wi&&y(z,k),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(_,S,B)};function y(A,C){let k=e.update(g);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new pn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,k,f,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,k,p,g,null)}function v(A,C,k,_){let S=null,B=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(B!==void 0)S=B;else if(S=k.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let W=S.uuid,oe=C.uuid,U=c[W];U===void 0&&(U={},c[W]=U);let R=U[oe];R===void 0&&(R=S.clone(),U[oe]=R,C.addEventListener("dispose",P)),S=R}if(S.visible=C.visible,S.wireframe=C.wireframe,_===wi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,k.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let W=n.properties.get(S);W.light=k}return S}function b(A,C,k,_,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===wi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);let oe=e.update(A),U=A.material;if(Array.isArray(U)){let R=oe.groups;for(let F=0,H=R.length;F<H;F++){let z=R[F],Y=U[z.materialIndex];if(Y&&Y.visible){let te=v(A,Y,_,S);A.onBeforeShadow(n,A,C,k,oe,te,z),n.renderBufferDirect(k,null,oe,te,A,z),A.onAfterShadow(n,A,C,k,oe,te,z)}}}else if(U.visible){let R=v(A,U,_,S);A.onBeforeShadow(n,A,C,k,oe,R,null),n.renderBufferDirect(k,null,oe,R,A,null),A.onAfterShadow(n,A,C,k,oe,R,null)}}let W=A.children;for(let oe=0,U=W.length;oe<U;oe++)b(W[oe],C,k,_,S)}function P(A){A.target.removeEventListener("dispose",P);for(let k in c){let _=c[k],S=A.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}function Ix(n,e,t){let i=t.isWebGL2;function s(){let D=!1,we=new hn,Te=null,qe=new hn(0,0,0,0);return{setMask:function(Je){Te!==Je&&!D&&(n.colorMask(Je,Je,Je,Je),Te=Je)},setLocked:function(Je){D=Je},setClear:function(Je,St,Rt,ht,Nt){Nt===!0&&(Je*=ht,St*=ht,Rt*=ht),we.set(Je,St,Rt,ht),qe.equals(we)===!1&&(n.clearColor(Je,St,Rt,ht),qe.copy(we))},reset:function(){D=!1,Te=null,qe.set(-1,0,0,0)}}}function r(){let D=!1,we=null,Te=null,qe=null;return{setTest:function(Je){Je?G(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(Je){we!==Je&&!D&&(n.depthMask(Je),we=Je)},setFunc:function(Je){if(Te!==Je){switch(Je){case sd:n.depthFunc(n.NEVER);break;case rd:n.depthFunc(n.ALWAYS);break;case od:n.depthFunc(n.LESS);break;case Wo:n.depthFunc(n.LEQUAL);break;case ad:n.depthFunc(n.EQUAL);break;case ld:n.depthFunc(n.GEQUAL);break;case cd:n.depthFunc(n.GREATER);break;case hd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=Je}},setLocked:function(Je){D=Je},setClear:function(Je){qe!==Je&&(n.clearDepth(Je),qe=Je)},reset:function(){D=!1,we=null,Te=null,qe=null}}}function o(){let D=!1,we=null,Te=null,qe=null,Je=null,St=null,Rt=null,ht=null,Nt=null;return{setTest:function(ut){D||(ut?G(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(ut){we!==ut&&!D&&(n.stencilMask(ut),we=ut)},setFunc:function(ut,an,Fn){(Te!==ut||qe!==an||Je!==Fn)&&(n.stencilFunc(ut,an,Fn),Te=ut,qe=an,Je=Fn)},setOp:function(ut,an,Fn){(St!==ut||Rt!==an||ht!==Fn)&&(n.stencilOp(ut,an,Fn),St=ut,Rt=an,ht=Fn)},setLocked:function(ut){D=ut},setClear:function(ut){Nt!==ut&&(n.clearStencil(ut),Nt=ut)},reset:function(){D=!1,we=null,Te=null,qe=null,Je=null,St=null,Rt=null,ht=null,Nt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},p={},x=new WeakMap,g=[],m=null,d=!1,y=null,v=null,b=null,P=null,A=null,C=null,k=null,_=new ge(0,0,0),S=0,B=!1,W=null,oe=null,U=null,R=null,F=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(te)[1]),z=Y>=1):te.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),z=Y>=2);let w=null,Z={},I=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),ne=new hn().fromArray(I),ce=new hn().fromArray(ee);function q(D,we,Te,qe){let Je=new Uint8Array(4),St=n.createTexture();n.bindTexture(D,St),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<Te;Rt++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(we,0,n.RGBA,1,1,qe,0,n.RGBA,n.UNSIGNED_BYTE,Je):n.texImage2D(we+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Je);return St}let Me={};Me[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Me[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),G(n.DEPTH_TEST),l.setFunc(Wo),Se(!1),E(Hc),G(n.CULL_FACE),ue(hi);function G(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function se(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function de(D,we){return p[D]!==we?(n.bindFramebuffer(D,we),p[D]=we,i&&(D===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=we),D===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=we)),!0):!1}function O(D,we){let Te=g,qe=!1;if(D)if(Te=x.get(we),Te===void 0&&(Te=[],x.set(we,Te)),D.isWebGLMultipleRenderTargets){let Je=D.texture;if(Te.length!==Je.length||Te[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Rt=Je.length;St<Rt;St++)Te[St]=n.COLOR_ATTACHMENT0+St;Te.length=Je.length,qe=!0}}else Te[0]!==n.COLOR_ATTACHMENT0&&(Te[0]=n.COLOR_ATTACHMENT0,qe=!0);else Te[0]!==n.BACK&&(Te[0]=n.BACK,qe=!0);qe&&(t.isWebGL2?n.drawBuffers(Te):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Te))}function $(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let N={[ds]:n.FUNC_ADD,[Vf]:n.FUNC_SUBTRACT,[Wf]:n.FUNC_REVERSE_SUBTRACT};if(i)N[Wc]=n.MIN,N[Xc]=n.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(N[Wc]=D.MIN_EXT,N[Xc]=D.MAX_EXT)}let K={[Xf]:n.ZERO,[qf]:n.ONE,[Yf]:n.SRC_COLOR,[Sl]:n.SRC_ALPHA,[Qf]:n.SRC_ALPHA_SATURATE,[$f]:n.DST_COLOR,[Jf]:n.DST_ALPHA,[Zf]:n.ONE_MINUS_SRC_COLOR,[bl]:n.ONE_MINUS_SRC_ALPHA,[jf]:n.ONE_MINUS_DST_COLOR,[Kf]:n.ONE_MINUS_DST_ALPHA,[ed]:n.CONSTANT_COLOR,[td]:n.ONE_MINUS_CONSTANT_COLOR,[nd]:n.CONSTANT_ALPHA,[id]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(D,we,Te,qe,Je,St,Rt,ht,Nt,ut){if(D===hi){d===!0&&(se(n.BLEND),d=!1);return}if(d===!1&&(G(n.BLEND),d=!0),D!==Gf){if(D!==y||ut!==B){if((v!==ds||A!==ds)&&(n.blendEquation(n.FUNC_ADD),v=ds,A=ds),ut)switch(D){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ht:n.blendFunc(n.ONE,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ht:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,P=null,C=null,k=null,_.set(0,0,0),S=0,y=D,B=ut}return}Je=Je||we,St=St||Te,Rt=Rt||qe,(we!==v||Je!==A)&&(n.blendEquationSeparate(N[we],N[Je]),v=we,A=Je),(Te!==b||qe!==P||St!==C||Rt!==k)&&(n.blendFuncSeparate(K[Te],K[qe],K[St],K[Rt]),b=Te,P=qe,C=St,k=Rt),(ht.equals(_)===!1||Nt!==S)&&(n.blendColor(ht.r,ht.g,ht.b,Nt),_.copy(ht),S=Nt),y=D,B=!1}function ze(D,we){D.side===Rn?se(n.CULL_FACE):G(n.CULL_FACE);let Te=D.side===yn;we&&(Te=!Te),Se(Te),D.blending===er&&D.transparent===!1?ue(hi):ue(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),a.setMask(D.colorWrite);let qe=D.stencilWrite;c.setTest(qe),qe&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),V(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(D){W!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),W=D)}function E(D){D!==zf?(G(n.CULL_FACE),D!==oe&&(D===Hc?n.cullFace(n.BACK):D===kf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),oe=D}function M(D){D!==U&&(z&&n.lineWidth(D),U=D)}function V(D,we,Te){D?(G(n.POLYGON_OFFSET_FILL),(R!==we||F!==Te)&&(n.polygonOffset(we,Te),R=we,F=Te)):se(n.POLYGON_OFFSET_FILL)}function he(D){D?G(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function le(D){D===void 0&&(D=n.TEXTURE0+H-1),w!==D&&(n.activeTexture(D),w=D)}function ae(D,we,Te){Te===void 0&&(w===null?Te=n.TEXTURE0+H-1:Te=w);let qe=Z[Te];qe===void 0&&(qe={type:void 0,texture:void 0},Z[Te]=qe),(qe.type!==D||qe.texture!==we)&&(w!==Te&&(n.activeTexture(Te),w=Te),n.bindTexture(D,we||Me[D]),qe.type=D,qe.texture=we)}function be(){let D=Z[w];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Be(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qe(D){ne.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ne.copy(D))}function dt(D){ce.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ce.copy(D))}function Dt(D,we){let Te=u.get(we);Te===void 0&&(Te=new WeakMap,u.set(we,Te));let qe=Te.get(D);qe===void 0&&(qe=n.getUniformBlockIndex(we,D.name),Te.set(D,qe))}function it(D,we){let qe=u.get(we).get(D);h.get(we)!==qe&&(n.uniformBlockBinding(we,qe,D.__bindingPointIndex),h.set(we,qe))}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},w=null,Z={},p={},x=new WeakMap,g=[],m=null,d=!1,y=null,v=null,b=null,P=null,A=null,C=null,k=null,_=new ge(0,0,0),S=0,B=!1,W=null,oe=null,U=null,R=null,F=null,ne.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:G,disable:se,bindFramebuffer:de,drawBuffers:O,useProgram:$,setBlending:ue,setMaterial:ze,setFlipSided:Se,setCullFace:E,setLineWidth:M,setPolygonOffset:V,setScissorTest:he,activeTexture:le,bindTexture:ae,unbindTexture:be,compressedTexImage2D:pe,compressedTexImage3D:Pe,texImage2D:De,texImage3D:Ae,updateUBOMapping:Dt,uniformBlockBinding:it,texStorage2D:me,texStorage3D:Ie,texSubImage2D:Be,texSubImage3D:re,compressedTexSubImage2D:J,compressedTexSubImage3D:Ce,scissor:Qe,viewport:dt,reset:xe}}function Ux(n,e,t,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,M){return p?new OffscreenCanvas(E,M):jo("canvas")}function g(E,M,V,he){let le=1;if((E.width>he||E.height>he)&&(le=he/Math.max(E.width,E.height)),le<1||M===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let ae=M?$o:Math.floor,be=ae(le*E.width),pe=ae(le*E.height);u===void 0&&(u=x(be,pe));let Pe=V?x(be,pe):u;return Pe.width=be,Pe.height=pe,Pe.getContext("2d").drawImage(E,0,0,be,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+be+"x"+pe+")."),Pe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function m(E){return Cl(E.width)&&Cl(E.height)}function d(E){return a?!1:E.wrapS!==ni||E.wrapT!==ni||E.minFilter!==wn&&E.minFilter!==qn}function y(E,M){return E.generateMipmaps&&M&&E.minFilter!==wn&&E.minFilter!==qn}function v(E){n.generateMipmap(E)}function b(E,M,V,he,le=!1){if(a===!1)return M;if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ae=M;if(M===n.RED&&(V===n.FLOAT&&(ae=n.R32F),V===n.HALF_FLOAT&&(ae=n.R16F),V===n.UNSIGNED_BYTE&&(ae=n.R8)),M===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ae=n.R8UI),V===n.UNSIGNED_SHORT&&(ae=n.R16UI),V===n.UNSIGNED_INT&&(ae=n.R32UI),V===n.BYTE&&(ae=n.R8I),V===n.SHORT&&(ae=n.R16I),V===n.INT&&(ae=n.R32I)),M===n.RG&&(V===n.FLOAT&&(ae=n.RG32F),V===n.HALF_FLOAT&&(ae=n.RG16F),V===n.UNSIGNED_BYTE&&(ae=n.RG8)),M===n.RGBA){let be=le?Yo:vt.getTransfer(he);V===n.FLOAT&&(ae=n.RGBA32F),V===n.HALF_FLOAT&&(ae=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ae=be===Pt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function P(E,M,V){return y(E,V)===!0||E.isFramebufferTexture&&E.minFilter!==wn&&E.minFilter!==qn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function A(E){return E===wn||E===qc||E===Ya?n.NEAREST:n.LINEAR}function C(E){let M=E.target;M.removeEventListener("dispose",C),_(M),M.isVideoTexture&&h.delete(M)}function k(E){let M=E.target;M.removeEventListener("dispose",k),B(M)}function _(E){let M=i.get(E);if(M.__webglInit===void 0)return;let V=E.source,he=f.get(V);if(he){let le=he[M.__cacheKey];le.usedTimes--,le.usedTimes===0&&S(E),Object.keys(he).length===0&&f.delete(V)}i.remove(E)}function S(E){let M=i.get(E);n.deleteTexture(M.__webglTexture);let V=E.source,he=f.get(V);delete he[M.__cacheKey],o.memory.textures--}function B(E){let M=E.texture,V=i.get(E),he=i.get(M);if(he.__webglTexture!==void 0&&(n.deleteTexture(he.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(V.__webglFramebuffer[le]))for(let ae=0;ae<V.__webglFramebuffer[le].length;ae++)n.deleteFramebuffer(V.__webglFramebuffer[le][ae]);else n.deleteFramebuffer(V.__webglFramebuffer[le]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[le])}else{if(Array.isArray(V.__webglFramebuffer))for(let le=0;le<V.__webglFramebuffer.length;le++)n.deleteFramebuffer(V.__webglFramebuffer[le]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let le=0;le<V.__webglColorRenderbuffer.length;le++)V.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[le]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let le=0,ae=M.length;le<ae;le++){let be=i.get(M[le]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),o.memory.textures--),i.remove(M[le])}i.remove(M),i.remove(E)}let W=0;function oe(){W=0}function U(){let E=W;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function R(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function F(E,M){let V=i.get(E);if(E.isVideoTexture&&ze(E),E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){let he=E.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(V,E,M);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+M)}function H(E,M){let V=i.get(E);if(E.version>0&&V.__version!==E.version){ne(V,E,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+M)}function z(E,M){let V=i.get(E);if(E.version>0&&V.__version!==E.version){ne(V,E,M);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+M)}function Y(E,M){let V=i.get(E);if(E.version>0&&V.__version!==E.version){ce(V,E,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+M)}let te={[Zn]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[Al]:n.MIRRORED_REPEAT},w={[wn]:n.NEAREST,[qc]:n.NEAREST_MIPMAP_NEAREST,[Ya]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[pd]:n.LINEAR_MIPMAP_NEAREST,[kr]:n.LINEAR_MIPMAP_LINEAR},Z={[Td]:n.NEVER,[Id]:n.ALWAYS,[Ad]:n.LESS,[Au]:n.LEQUAL,[Rd]:n.EQUAL,[Ld]:n.GEQUAL,[Cd]:n.GREATER,[Pd]:n.NOTEQUAL};function I(E,M,V){if(V?(n.texParameteri(E,n.TEXTURE_WRAP_S,te[M.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,te[M.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,te[M.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,w[M.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,w[M.minFilter])):(n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(M.wrapS!==ni||M.wrapT!==ni)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(E,n.TEXTURE_MAG_FILTER,A(M.magFilter)),n.texParameteri(E,n.TEXTURE_MIN_FILTER,A(M.minFilter)),M.minFilter!==wn&&M.minFilter!==qn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Z[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let he=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===wn||M.minFilter!==Ya&&M.minFilter!==kr||M.type===Wi&&e.has("OES_texture_float_linear")===!1||a===!1&&M.type===kn&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||i.get(M).__currentAnisotropy)&&(n.texParameterf(E,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy)}}function ee(E,M){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",C));let he=M.source,le=f.get(he);le===void 0&&(le={},f.set(he,le));let ae=R(M);if(ae!==E.__cacheKey){le[ae]===void 0&&(le[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),le[ae].usedTimes++;let be=le[E.__cacheKey];be!==void 0&&(le[E.__cacheKey].usedTimes--,be.usedTimes===0&&S(M)),E.__cacheKey=ae,E.__webglTexture=le[ae].texture}return V}function ne(E,M,V){let he=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(he=n.TEXTURE_3D);let le=ee(E,M),ae=M.source;t.bindTexture(he,E.__webglTexture,n.TEXTURE0+V);let be=i.get(ae);if(ae.version!==be.__version||le===!0){t.activeTexture(n.TEXTURE0+V);let pe=vt.getPrimaries(vt.workingColorSpace),Pe=M.colorSpace===Yn?null:vt.getPrimaries(M.colorSpace),Be=M.colorSpace===Yn||pe===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let re=d(M)&&m(M.image)===!1,J=g(M.image,re,!1,s.maxTextureSize);J=Se(M,J);let Ce=m(J)||a,me=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type),De=b(M.internalFormat,me,Ie,M.colorSpace,M.isVideoTexture);I(he,M,Ce);let Ae,Qe=M.mipmaps,dt=a&&M.isVideoTexture!==!0&&De!==bu,Dt=be.__version===void 0||le===!0,it=P(M,J,Ce);if(M.isDepthTexture)De=n.DEPTH_COMPONENT,a?M.type===Wi?De=n.DEPTH_COMPONENT32F:M.type===Vi?De=n.DEPTH_COMPONENT24:M.type===ms?De=n.DEPTH24_STENCIL8:De=n.DEPTH_COMPONENT16:M.type===Wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===gs&&De===n.DEPTH_COMPONENT&&M.type!==hc&&M.type!==Vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Vi,Ie=r.convert(M.type)),M.format===rr&&De===n.DEPTH_COMPONENT&&(De=n.DEPTH_STENCIL,M.type!==ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=ms,Ie=r.convert(M.type))),Dt&&(dt?t.texStorage2D(n.TEXTURE_2D,1,De,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,De,J.width,J.height,0,me,Ie,null));else if(M.isDataTexture)if(Qe.length>0&&Ce){dt&&Dt&&t.texStorage2D(n.TEXTURE_2D,it,De,Qe[0].width,Qe[0].height);for(let xe=0,D=Qe.length;xe<D;xe++)Ae=Qe[xe],dt?t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Ae.width,Ae.height,me,Ie,Ae.data):t.texImage2D(n.TEXTURE_2D,xe,De,Ae.width,Ae.height,0,me,Ie,Ae.data);M.generateMipmaps=!1}else dt?(Dt&&t.texStorage2D(n.TEXTURE_2D,it,De,J.width,J.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,J.width,J.height,me,Ie,J.data)):t.texImage2D(n.TEXTURE_2D,0,De,J.width,J.height,0,me,Ie,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){dt&&Dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,De,Qe[0].width,Qe[0].height,J.depth);for(let xe=0,D=Qe.length;xe<D;xe++)Ae=Qe[xe],M.format!==ii?me!==null?dt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Ae.width,Ae.height,J.depth,me,Ae.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,De,Ae.width,Ae.height,J.depth,0,Ae.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Ae.width,Ae.height,J.depth,me,Ie,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,De,Ae.width,Ae.height,J.depth,0,me,Ie,Ae.data)}else{dt&&Dt&&t.texStorage2D(n.TEXTURE_2D,it,De,Qe[0].width,Qe[0].height);for(let xe=0,D=Qe.length;xe<D;xe++)Ae=Qe[xe],M.format!==ii?me!==null?dt?t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,Ae.width,Ae.height,me,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,De,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Ae.width,Ae.height,me,Ie,Ae.data):t.texImage2D(n.TEXTURE_2D,xe,De,Ae.width,Ae.height,0,me,Ie,Ae.data)}else if(M.isDataArrayTexture)dt?(Dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,De,J.width,J.height,J.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,me,Ie,J.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,J.width,J.height,J.depth,0,me,Ie,J.data);else if(M.isData3DTexture)dt?(Dt&&t.texStorage3D(n.TEXTURE_3D,it,De,J.width,J.height,J.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,me,Ie,J.data)):t.texImage3D(n.TEXTURE_3D,0,De,J.width,J.height,J.depth,0,me,Ie,J.data);else if(M.isFramebufferTexture){if(Dt)if(dt)t.texStorage2D(n.TEXTURE_2D,it,De,J.width,J.height);else{let xe=J.width,D=J.height;for(let we=0;we<it;we++)t.texImage2D(n.TEXTURE_2D,we,De,xe,D,0,me,Ie,null),xe>>=1,D>>=1}}else if(Qe.length>0&&Ce){dt&&Dt&&t.texStorage2D(n.TEXTURE_2D,it,De,Qe[0].width,Qe[0].height);for(let xe=0,D=Qe.length;xe<D;xe++)Ae=Qe[xe],dt?t.texSubImage2D(n.TEXTURE_2D,xe,0,0,me,Ie,Ae):t.texImage2D(n.TEXTURE_2D,xe,De,me,Ie,Ae);M.generateMipmaps=!1}else dt?(Dt&&t.texStorage2D(n.TEXTURE_2D,it,De,J.width,J.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ie,J)):t.texImage2D(n.TEXTURE_2D,0,De,me,Ie,J);y(M,Ce)&&v(he),be.__version=ae.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ce(E,M,V){if(M.image.length!==6)return;let he=ee(E,M),le=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+V);let ae=i.get(le);if(le.version!==ae.__version||he===!0){t.activeTexture(n.TEXTURE0+V);let be=vt.getPrimaries(vt.workingColorSpace),pe=M.colorSpace===Yn?null:vt.getPrimaries(M.colorSpace),Pe=M.colorSpace===Yn||be===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Be=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,J=[];for(let xe=0;xe<6;xe++)!Be&&!re?J[xe]=g(M.image[xe],!1,!0,s.maxCubemapSize):J[xe]=re?M.image[xe].image:M.image[xe],J[xe]=Se(M,J[xe]);let Ce=J[0],me=m(Ce)||a,Ie=r.convert(M.format,M.colorSpace),De=r.convert(M.type),Ae=b(M.internalFormat,Ie,De,M.colorSpace),Qe=a&&M.isVideoTexture!==!0,dt=ae.__version===void 0||he===!0,Dt=P(M,Ce,me);I(n.TEXTURE_CUBE_MAP,M,me);let it;if(Be){Qe&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Ae,Ce.width,Ce.height);for(let xe=0;xe<6;xe++){it=J[xe].mipmaps;for(let D=0;D<it.length;D++){let we=it[D];M.format!==ii?Ie!==null?Qe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,D,0,0,we.width,we.height,Ie,we.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,D,Ae,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,D,0,0,we.width,we.height,Ie,De,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,D,Ae,we.width,we.height,0,Ie,De,we.data)}}}else{it=M.mipmaps,Qe&&dt&&(it.length>0&&Dt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Ae,J[0].width,J[0].height));for(let xe=0;xe<6;xe++)if(re){Qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,J[xe].width,J[xe].height,Ie,De,J[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ae,J[xe].width,J[xe].height,0,Ie,De,J[xe].data);for(let D=0;D<it.length;D++){let Te=it[D].image[xe].image;Qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,D+1,0,0,Te.width,Te.height,Ie,De,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,D+1,Ae,Te.width,Te.height,0,Ie,De,Te.data)}}else{Qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ie,De,J[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ae,Ie,De,J[xe]);for(let D=0;D<it.length;D++){let we=it[D];Qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,D+1,0,0,Ie,De,we.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,D+1,Ae,Ie,De,we.image[xe])}}}y(M,me)&&v(n.TEXTURE_CUBE_MAP),ae.__version=le.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function q(E,M,V,he,le,ae){let be=r.convert(V.format,V.colorSpace),pe=r.convert(V.type),Pe=b(V.internalFormat,be,pe,V.colorSpace);if(!i.get(M).__hasExternalTextures){let re=Math.max(1,M.width>>ae),J=Math.max(1,M.height>>ae);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,ae,Pe,re,J,M.depth,0,be,pe,null):t.texImage2D(le,ae,Pe,re,J,0,be,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ue(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,le,i.get(V).__webglTexture,0,K(M)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,le,i.get(V).__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(E,M,V){if(n.bindRenderbuffer(n.RENDERBUFFER,E),M.depthBuffer&&!M.stencilBuffer){let he=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(V||ue(M)){let le=M.depthTexture;le&&le.isDepthTexture&&(le.type===Wi?he=n.DEPTH_COMPONENT32F:le.type===Vi&&(he=n.DEPTH_COMPONENT24));let ae=K(M);ue(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,he,M.width,M.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,he,M.width,M.height)}else n.renderbufferStorage(n.RENDERBUFFER,he,M.width,M.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,E)}else if(M.depthBuffer&&M.stencilBuffer){let he=K(M);V&&ue(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,n.DEPTH24_STENCIL8,M.width,M.height):ue(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,n.DEPTH24_STENCIL8,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,E)}else{let he=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let le=0;le<he.length;le++){let ae=he[le],be=r.convert(ae.format,ae.colorSpace),pe=r.convert(ae.type),Pe=b(ae.internalFormat,be,pe,ae.colorSpace),Be=K(M);V&&ue(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Pe,M.width,M.height):ue(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Pe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function G(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),F(M.depthTexture,0);let he=i.get(M.depthTexture).__webglTexture,le=K(M);if(M.depthTexture.format===gs)ue(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(M.depthTexture.format===rr)ue(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function se(E){let M=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");G(M.__webglFramebuffer,E)}else if(V){M.__webglDepthbuffer=[];for(let he=0;he<6;he++)t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[he]),M.__webglDepthbuffer[he]=n.createRenderbuffer(),Me(M.__webglDepthbuffer[he],E,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=n.createRenderbuffer(),Me(M.__webglDepthbuffer,E,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(E,M,V){let he=i.get(E);M!==void 0&&q(he.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&se(E)}function O(E){let M=E.texture,V=i.get(E),he=i.get(M);E.addEventListener("dispose",k),E.isWebGLMultipleRenderTargets!==!0&&(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=M.version,o.memory.textures++);let le=E.isWebGLCubeRenderTarget===!0,ae=E.isWebGLMultipleRenderTargets===!0,be=m(E)||a;if(le){V.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(a&&M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[pe]=[];for(let Pe=0;Pe<M.mipmaps.length;Pe++)V.__webglFramebuffer[pe][Pe]=n.createFramebuffer()}else V.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)V.__webglFramebuffer[pe]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ae)if(s.drawBuffers){let pe=E.texture;for(let Pe=0,Be=pe.length;Pe<Be;Pe++){let re=i.get(pe[Pe]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&E.samples>0&&ue(E)===!1){let pe=ae?M:[M];V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Pe=0;Pe<pe.length;Pe++){let Be=pe[Pe];V.__webglColorRenderbuffer[Pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Pe]);let re=r.convert(Be.format,Be.colorSpace),J=r.convert(Be.type),Ce=b(Be.internalFormat,re,J,Be.colorSpace,E.isXRRenderTarget===!0),me=K(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,me,Ce,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,V.__webglColorRenderbuffer[Pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),I(n.TEXTURE_CUBE_MAP,M,be);for(let pe=0;pe<6;pe++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let Pe=0;Pe<M.mipmaps.length;Pe++)q(V.__webglFramebuffer[pe][Pe],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Pe);else q(V.__webglFramebuffer[pe],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);y(M,be)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){let pe=E.texture;for(let Pe=0,Be=pe.length;Pe<Be;Pe++){let re=pe[Pe],J=i.get(re);t.bindTexture(n.TEXTURE_2D,J.__webglTexture),I(n.TEXTURE_2D,re,be),q(V.__webglFramebuffer,E,re,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,0),y(re,be)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(a?pe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(pe,he.__webglTexture),I(pe,M,be),a&&M.mipmaps&&M.mipmaps.length>0)for(let Pe=0;Pe<M.mipmaps.length;Pe++)q(V.__webglFramebuffer[Pe],E,M,n.COLOR_ATTACHMENT0,pe,Pe);else q(V.__webglFramebuffer,E,M,n.COLOR_ATTACHMENT0,pe,0);y(M,be)&&v(pe),t.unbindTexture()}E.depthBuffer&&se(E)}function $(E){let M=m(E)||a,V=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let he=0,le=V.length;he<le;he++){let ae=V[he];if(y(ae,M)){let be=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,pe=i.get(ae).__webglTexture;t.bindTexture(be,pe),v(be),t.unbindTexture()}}}function N(E){if(a&&E.samples>0&&ue(E)===!1){let M=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],V=E.width,he=E.height,le=n.COLOR_BUFFER_BIT,ae=[],be=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(E),Pe=E.isWebGLMultipleRenderTargets===!0;if(Pe)for(let Be=0;Be<M.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Be=0;Be<M.length;Be++){ae.push(n.COLOR_ATTACHMENT0+Be),E.depthBuffer&&ae.push(be);let re=pe.__ignoreDepthValues!==void 0?pe.__ignoreDepthValues:!1;if(re===!1&&(E.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),Pe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[Be]),re===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[be]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[be])),Pe){let J=i.get(M[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,V,he,0,0,V,he,le,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pe)for(let Be=0;Be<M.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,pe.__webglColorRenderbuffer[Be]);let re=i.get(M[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}}function K(E){return Math.min(s.maxSamples,E.samples)}function ue(E){let M=i.get(E);return a&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ze(E){let M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Se(E,M){let V=E.colorSpace,he=E.format,le=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===Rl||V!==Ri&&V!==Yn&&(vt.getTransfer(V)===Pt?a===!1?e.has("EXT_sRGB")===!0&&he===ii?(E.format=Rl,E.minFilter=qn,E.generateMipmaps=!1):M=Qo.sRGBToLinear(M):(he!==ii||le!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}this.allocateTextureUnit=U,this.resetTextureUnits=oe,this.setTexture2D=F,this.setTexture2DArray=H,this.setTexture3D=z,this.setTextureCube=Y,this.rebindTextures=de,this.setupRenderTarget=O,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=q,this.useMultisampledRTT=ue}function Dx(n,e,t){let i=t.isWebGL2;function s(r,o=Yn){let a,l=vt.getTransfer(o);if(r===qi)return n.UNSIGNED_BYTE;if(r===_u)return n.UNSIGNED_SHORT_4_4_4_4;if(r===yu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===md)return n.BYTE;if(r===gd)return n.SHORT;if(r===hc)return n.UNSIGNED_SHORT;if(r===vu)return n.INT;if(r===Vi)return n.UNSIGNED_INT;if(r===Wi)return n.FLOAT;if(r===kn)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===xd)return n.ALPHA;if(r===ii)return n.RGBA;if(r===vd)return n.LUMINANCE;if(r===_d)return n.LUMINANCE_ALPHA;if(r===gs)return n.DEPTH_COMPONENT;if(r===rr)return n.DEPTH_STENCIL;if(r===Rl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===yd)return n.RED;if(r===Mu)return n.RED_INTEGER;if(r===Md)return n.RG;if(r===Eu)return n.RG_INTEGER;if(r===Su)return n.RGBA_INTEGER;if(r===Za||r===Ja||r===Ka||r===$a)if(l===Pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Za)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Za)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ja)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ka)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$a)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Yc||r===Zc||r===Jc||r===Kc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Yc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Zc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Jc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Kc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===bu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===$c||r===jc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===$c)return l===Pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===jc)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Qc||r===eh||r===th||r===nh||r===ih||r===sh||r===rh||r===oh||r===ah||r===lh||r===ch||r===hh||r===uh||r===fh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Qc)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===eh)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===th)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===nh)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ih)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===sh)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===rh)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===oh)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ah)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===lh)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ch)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===hh)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===uh)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===fh)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ja||r===dh||r===ph)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===ja)return l===Pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===dh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ph)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ed||r===mh||r===gh||r===xh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===ja)return a.COMPRESSED_RED_RGTC1_EXT;if(r===mh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===gh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===xh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ms?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Gl=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bt=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nx={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vl=class extends Zi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null,g=t.getContextAttributes(),m=null,d=null,y=[],v=[],b=new Xe,P=null,A=new An;A.layers.enable(1),A.viewport=new hn;let C=new An;C.layers.enable(2),C.viewport=new hn;let k=[A,C],_=new Gl;_.layers.enable(1),_.layers.enable(2);let S=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let ee=y[I];return ee===void 0&&(ee=new zr,y[I]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(I){let ee=y[I];return ee===void 0&&(ee=new zr,y[I]=ee),ee.getGripSpace()},this.getHand=function(I){let ee=y[I];return ee===void 0&&(ee=new zr,y[I]=ee),ee.getHandSpace()};function W(I){let ee=v.indexOf(I.inputSource);if(ee===-1)return;let ne=y[ee];ne!==void 0&&(ne.update(I.inputSource,I.frame,c||o),ne.dispatchEvent({type:I.type,data:I.inputSource}))}function oe(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",oe),s.removeEventListener("inputsourceschange",U);for(let I=0;I<y.length;I++){let ee=v[I];ee!==null&&(v[I]=null,y[I].disconnect(ee))}S=null,B=null,e.setRenderTarget(m),p=null,f=null,u=null,s=null,d=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",oe),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new pn(p.framebufferWidth,p.framebufferHeight,{format:ii,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ee=null,ne=null,ce=null;g.depth&&(ce=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?rr:gs,ne=g.stencil?ms:Vi);let q={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(q),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new pn(f.textureWidth,f.textureHeight,{format:ii,type:qi,depthTexture:new ca(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let Me=e.properties.get(d);Me.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(I){for(let ee=0;ee<I.removed.length;ee++){let ne=I.removed[ee],ce=v.indexOf(ne);ce>=0&&(v[ce]=null,y[ce].disconnect(ne))}for(let ee=0;ee<I.added.length;ee++){let ne=I.added[ee],ce=v.indexOf(ne);if(ce===-1){for(let Me=0;Me<y.length;Me++)if(Me>=v.length){v.push(ne),ce=Me;break}else if(v[Me]===null){v[Me]=ne,ce=Me;break}if(ce===-1)break}let q=y[ce];q&&q.connect(ne)}}let R=new L,F=new L;function H(I,ee,ne){R.setFromMatrixPosition(ee.matrixWorld),F.setFromMatrixPosition(ne.matrixWorld);let ce=R.distanceTo(F),q=ee.projectionMatrix.elements,Me=ne.projectionMatrix.elements,G=q[14]/(q[10]-1),se=q[14]/(q[10]+1),de=(q[9]+1)/q[5],O=(q[9]-1)/q[5],$=(q[8]-1)/q[0],N=(Me[8]+1)/Me[0],K=G*$,ue=G*N,ze=ce/(-$+N),Se=ze*-$;ee.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Se),I.translateZ(ze),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();let E=G+ze,M=se+ze,V=K-Se,he=ue+(ce-Se),le=de*se/M*E,ae=O*se/M*E;I.projectionMatrix.makePerspective(V,he,le,ae,E,M),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}function z(I,ee){ee===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(ee.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;_.near=C.near=A.near=I.near,_.far=C.far=A.far=I.far,(S!==_.near||B!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),S=_.near,B=_.far);let ee=I.parent,ne=_.cameras;z(_,ee);for(let ce=0;ce<ne.length;ce++)z(ne[ce],ee);ne.length===2?H(_,A,C):_.projectionMatrix.copy(A.projectionMatrix),Y(I,_,ee)};function Y(I,ee,ne){ne===null?I.matrix.copy(ee.matrixWorld):(I.matrix.copy(ne.matrixWorld),I.matrix.invert(),I.matrix.multiply(ee.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(ee.projectionMatrix),I.projectionMatrixInverse.copy(ee.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Hr*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(I){l=I,f!==null&&(f.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)};let te=null;function w(I,ee){if(h=ee.getViewerPose(c||o),x=ee,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let ce=!1;ne.length!==_.cameras.length&&(_.cameras.length=0,ce=!0);for(let q=0;q<ne.length;q++){let Me=ne[q],G=null;if(p!==null)G=p.getViewport(Me);else{let de=u.getViewSubImage(f,Me);G=de.viewport,q===0&&(e.setRenderTargetTextures(d,de.colorTexture,f.ignoreDepthValues?void 0:de.depthStencilTexture),e.setRenderTarget(d))}let se=k[q];se===void 0&&(se=new An,se.layers.enable(q),se.viewport=new hn,k[q]=se),se.matrix.fromArray(Me.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Me.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(G.x,G.y,G.width,G.height),q===0&&(_.matrix.copy(se.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ce===!0&&_.cameras.push(se)}}for(let ne=0;ne<y.length;ne++){let ce=v[ne],q=y[ne];ce!==null&&q!==void 0&&q.update(ce,ee,c||o)}te&&te(I,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),x=null}let Z=new Lu;Z.setAnimationLoop(w),this.setAnimationLoop=function(I){te=I},this.dispose=function(){}}};function Fx(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Pu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,v,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,y,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===yn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===yn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*v,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===yn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ox(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){let b=v.program;i.uniformBlockBinding(y,b)}function c(y,v){let b=s[y.id];b===void 0&&(x(y),b=h(y),s[y.id]=b,y.addEventListener("dispose",m));let P=v.program;i.updateUBOMapping(y,P);let A=e.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){let v=u();y.__bindingPointIndex=v;let b=n.createBuffer(),P=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],b=y.uniforms,P=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,C=b.length;A<C;A++){let k=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,S=k.length;_<S;_++){let B=k[_];if(p(B,A,_,P)===!0){let W=B.__offset,oe=Array.isArray(B.value)?B.value:[B.value],U=0;for(let R=0;R<oe.length;R++){let F=oe[R],H=g(F);typeof F=="number"||typeof F=="boolean"?(B.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,W+U,B.__data)):F.isMatrix3?(B.__data[0]=F.elements[0],B.__data[1]=F.elements[1],B.__data[2]=F.elements[2],B.__data[3]=0,B.__data[4]=F.elements[3],B.__data[5]=F.elements[4],B.__data[6]=F.elements[5],B.__data[7]=0,B.__data[8]=F.elements[6],B.__data[9]=F.elements[7],B.__data[10]=F.elements[8],B.__data[11]=0):(F.toArray(B.__data,U),U+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,v,b,P){let A=y.value,C=v+"_"+b;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{let k=P[C];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return P[C]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function x(y){let v=y.uniforms,b=0,P=16;for(let C=0,k=v.length;C<k;C++){let _=Array.isArray(v[C])?v[C]:[v[C]];for(let S=0,B=_.length;S<B;S++){let W=_[S],oe=Array.isArray(W.value)?W.value:[W.value];for(let U=0,R=oe.length;U<R;U++){let F=oe[U],H=g(F),z=b%P;z!==0&&P-z<H.boundary&&(b+=P-z),W.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=b,b+=H.storage}}}let A=b%P;return A>0&&(b+=P-A),y.__size=b,y.__cache={},this}function g(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Vr=class{constructor(e={}){let{canvas:t=Yd(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,d=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this._useLegacyLights=!1,this.toneMapping=Xi,this.toneMappingExposure=1;let v=this,b=!1,P=0,A=0,C=null,k=-1,_=null,S=new hn,B=new hn,W=null,oe=new ge(0),U=0,R=t.width,F=t.height,H=1,z=null,Y=null,te=new hn(0,0,R,F),w=new hn(0,0,R,F),Z=!1,I=new Gr,ee=!1,ne=!1,ce=null,q=new ft,Me=new Xe,G=new L,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function de(){return C===null?H:1}let O=i;function $(T,X){for(let Q=0;Q<T.length;Q++){let ie=T[Q],j=t.getContext(ie,X);if(j!==null)return j}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",we,!1),O===null){let X=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&X.shift(),O=$(X,T),O===null)throw $(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&O instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let N,K,ue,ze,Se,E,M,V,he,le,ae,be,pe,Pe,Be,re,J,Ce,me,Ie,De,Ae,Qe,dt;function Dt(){N=new ng(O),K=new K0(O,N,e),N.init(K),Ae=new Dx(O,N,K),ue=new Ix(O,N,K),ze=new rg(O),Se=new yx,E=new Ux(O,N,ue,Se,K,Ae,ze),M=new j0(v),V=new tg(v),he=new dp(O,K),Qe=new Z0(O,N,he,K),le=new ig(O,he,ze,Qe),ae=new cg(O,le,he,ze),me=new lg(O,K,E),re=new $0(Se),be=new _x(v,M,V,N,K,Qe,re),pe=new Fx(v,Se),Pe=new Ex,Be=new Rx(N,K),Ce=new Y0(v,M,V,ue,ae,f,l),J=new Lx(v,ae,K),dt=new Ox(O,ze,K,ue),Ie=new J0(O,N,ze,K),De=new sg(O,N,ze,K),ze.programs=be.programs,v.capabilities=K,v.extensions=N,v.properties=Se,v.renderLists=Pe,v.shadowMap=J,v.state=ue,v.info=ze}Dt();let it=new Vl(v,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=N.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=N.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(R,F,!1))},this.getSize=function(T){return T.set(R,F)},this.setSize=function(T,X,Q=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=T,F=X,t.width=Math.floor(T*H),t.height=Math.floor(X*H),Q===!0&&(t.style.width=T+"px",t.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(R*H,F*H).floor()},this.setDrawingBufferSize=function(T,X,Q){R=T,F=X,H=Q,t.width=Math.floor(T*Q),t.height=Math.floor(X*Q),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(S)},this.getViewport=function(T){return T.copy(te)},this.setViewport=function(T,X,Q,ie){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,X,Q,ie),ue.viewport(S.copy(te).multiplyScalar(H).floor())},this.getScissor=function(T){return T.copy(w)},this.setScissor=function(T,X,Q,ie){T.isVector4?w.set(T.x,T.y,T.z,T.w):w.set(T,X,Q,ie),ue.scissor(B.copy(w).multiplyScalar(H).floor())},this.getScissorTest=function(){return Z},this.setScissorTest=function(T){ue.setScissorTest(Z=T)},this.setOpaqueSort=function(T){z=T},this.setTransparentSort=function(T){Y=T},this.getClearColor=function(T){return T.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(T=!0,X=!0,Q=!0){let ie=0;if(T){let j=!1;if(C!==null){let Ne=C.texture.format;j=Ne===Su||Ne===Eu||Ne===Mu}if(j){let Ne=C.texture.type,He=Ne===qi||Ne===Vi||Ne===hc||Ne===ms||Ne===_u||Ne===yu,Ke=Ce.getClearColor(),je=Ce.getClearAlpha(),at=Ke.r,tt=Ke.g,st=Ke.b;He?(p[0]=at,p[1]=tt,p[2]=st,p[3]=je,O.clearBufferuiv(O.COLOR,0,p)):(x[0]=at,x[1]=tt,x[2]=st,x[3]=je,O.clearBufferiv(O.COLOR,0,x))}else ie|=O.COLOR_BUFFER_BIT}X&&(ie|=O.DEPTH_BUFFER_BIT),Q&&(ie|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Pe.dispose(),Be.dispose(),Se.dispose(),M.dispose(),V.dispose(),ae.dispose(),Qe.dispose(),dt.dispose(),be.dispose(),it.dispose(),it.removeEventListener("sessionstart",Nt),it.removeEventListener("sessionend",ut),ce&&(ce.dispose(),ce=null),an.stop()};function xe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let T=ze.autoReset,X=J.enabled,Q=J.autoUpdate,ie=J.needsUpdate,j=J.type;Dt(),ze.autoReset=T,J.enabled=X,J.autoUpdate=Q,J.needsUpdate=ie,J.type=j}function we(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Te(T){let X=T.target;X.removeEventListener("dispose",Te),qe(X)}function qe(T){Je(T),Se.remove(T)}function Je(T){let X=Se.get(T).programs;X!==void 0&&(X.forEach(function(Q){be.releaseProgram(Q)}),T.isShaderMaterial&&be.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,Q,ie,j,Ne){X===null&&(X=se);let He=j.isMesh&&j.matrixWorld.determinant()<0,Ke=Nf(T,X,Q,ie,j);ue.setMaterial(ie,He);let je=Q.index,at=1;if(ie.wireframe===!0){if(je=le.getWireframeAttribute(Q),je===void 0)return;at=2}let tt=Q.drawRange,st=Q.attributes.position,Xt=tt.start*at,On=(tt.start+tt.count)*at;Ne!==null&&(Xt=Math.max(Xt,Ne.start*at),On=Math.min(On,(Ne.start+Ne.count)*at)),je!==null?(Xt=Math.max(Xt,0),On=Math.min(On,je.count)):st!=null&&(Xt=Math.max(Xt,0),On=Math.min(On,st.count));let ln=On-Xt;if(ln<0||ln===1/0)return;Qe.setup(j,ie,Ke,Q,je);let _i,Bt=Ie;if(je!==null&&(_i=he.get(je),Bt=De,Bt.setIndex(_i)),j.isMesh)ie.wireframe===!0?(ue.setLineWidth(ie.wireframeLinewidth*de()),Bt.setMode(O.LINES)):Bt.setMode(O.TRIANGLES);else if(j.isLine){let lt=ie.linewidth;lt===void 0&&(lt=1),ue.setLineWidth(lt*de()),j.isLineSegments?Bt.setMode(O.LINES):j.isLineLoop?Bt.setMode(O.LINE_LOOP):Bt.setMode(O.LINE_STRIP)}else j.isPoints?Bt.setMode(O.POINTS):j.isSprite&&Bt.setMode(O.TRIANGLES);if(j.isBatchedMesh)Bt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)Bt.renderInstances(Xt,ln,j.count);else if(Q.isInstancedBufferGeometry){let lt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Va=Math.min(Q.instanceCount,lt);Bt.renderInstances(Xt,ln,Va)}else Bt.render(Xt,ln)};function St(T,X,Q){T.transparent===!0&&T.side===Rn&&T.forceSinglePass===!1?(T.side=yn,T.needsUpdate=!0,rs(T,X,Q),T.side=Yi,T.needsUpdate=!0,rs(T,X,Q),T.side=Rn):rs(T,X,Q)}this.compile=function(T,X,Q=null){Q===null&&(Q=T),m=Be.get(Q),m.init(),y.push(m),Q.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),T!==Q&&T.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights(v._useLegacyLights);let ie=new Set;return T.traverse(function(j){let Ne=j.material;if(Ne)if(Array.isArray(Ne))for(let He=0;He<Ne.length;He++){let Ke=Ne[He];St(Ke,Q,j),ie.add(Ke)}else St(Ne,Q,j),ie.add(Ne)}),y.pop(),m=null,ie},this.compileAsync=function(T,X,Q=null){let ie=this.compile(T,X,Q);return new Promise(j=>{function Ne(){if(ie.forEach(function(He){Se.get(He).currentProgram.isReady()&&ie.delete(He)}),ie.size===0){j(T);return}setTimeout(Ne,10)}N.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Rt=null;function ht(T){Rt&&Rt(T)}function Nt(){an.stop()}function ut(){an.start()}let an=new Lu;an.setAnimationLoop(ht),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(T){Rt=T,it.setAnimationLoop(T),T===null?an.stop():an.start()},it.addEventListener("sessionstart",Nt),it.addEventListener("sessionend",ut),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(X),X=it.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,X,C),m=Be.get(T,y.length),m.init(),y.push(m),q.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),I.setFromProjectionMatrix(q),ne=this.localClippingEnabled,ee=re.init(this.clippingPlanes,ne),g=Pe.get(T,d.length),g.init(),d.push(g),Fn(T,X,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(z,Y),this.info.render.frame++,ee===!0&&re.beginShadows();let Q=m.state.shadowsArray;if(J.render(Q,T,X),ee===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ce.render(g,T),m.setupLights(v._useLegacyLights),X.isArrayCamera){let ie=X.cameras;for(let j=0,Ne=ie.length;j<Ne;j++){let He=ie[j];go(g,T,He,He.viewport)}}else go(g,T,X);C!==null&&(E.updateMultisampleRenderTarget(C),E.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,X),Qe.resetDefaultState(),k=-1,_=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,d.pop(),d.length>0?g=d[d.length-1]:g=null};function Fn(T,X,Q,ie){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||I.intersectsSprite(T)){ie&&G.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q);let He=ae.update(T),Ke=T.material;Ke.visible&&g.push(T,He,Ke,Q,G.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||I.intersectsObject(T))){let He=ae.update(T),Ke=T.material;if(ie&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),G.copy(T.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),G.copy(He.boundingSphere.center)),G.applyMatrix4(T.matrixWorld).applyMatrix4(q)),Array.isArray(Ke)){let je=He.groups;for(let at=0,tt=je.length;at<tt;at++){let st=je[at],Xt=Ke[st.materialIndex];Xt&&Xt.visible&&g.push(T,He,Xt,Q,G.z,st)}}else Ke.visible&&g.push(T,He,Ke,Q,G.z,null)}}let Ne=T.children;for(let He=0,Ke=Ne.length;He<Ke;He++)Fn(Ne[He],X,Q,ie)}function go(T,X,Q,ie){let j=T.opaque,Ne=T.transmissive,He=T.transparent;m.setupLightsView(Q),ee===!0&&re.setGlobalState(v.clippingPlanes,Q),Ne.length>0&&xo(j,Ne,X,Q),ie&&ue.viewport(S.copy(ie)),j.length>0&&Ls(j,X,Q),Ne.length>0&&Ls(Ne,X,Q),He.length>0&&Ls(He,X,Q),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function xo(T,X,Q,ie){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;let Ne=K.isWebGL2;ce===null&&(ce=new pn(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")?kn:qi,minFilter:kr,samples:Ne?4:0})),v.getDrawingBufferSize(Me),Ne?ce.setSize(Me.x,Me.y):ce.setSize($o(Me.x),$o(Me.y));let He=v.getRenderTarget();v.setRenderTarget(ce),v.getClearColor(oe),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear();let Ke=v.toneMapping;v.toneMapping=Xi,Ls(T,Q,ie),E.updateMultisampleRenderTarget(ce),E.updateRenderTargetMipmap(ce);let je=!1;for(let at=0,tt=X.length;at<tt;at++){let st=X[at],Xt=st.object,On=st.geometry,ln=st.material,_i=st.group;if(ln.side===Rn&&Xt.layers.test(ie.layers)){let Bt=ln.side;ln.side=yn,ln.needsUpdate=!0,Is(Xt,Q,ie,On,ln,_i),ln.side=Bt,ln.needsUpdate=!0,je=!0}}je===!0&&(E.updateMultisampleRenderTarget(ce),E.updateRenderTargetMipmap(ce)),v.setRenderTarget(He),v.setClearColor(oe,U),v.toneMapping=Ke}function Ls(T,X,Q){let ie=X.isScene===!0?X.overrideMaterial:null;for(let j=0,Ne=T.length;j<Ne;j++){let He=T[j],Ke=He.object,je=He.geometry,at=ie===null?He.material:ie,tt=He.group;Ke.layers.test(Q.layers)&&Is(Ke,X,Q,je,at,tt)}}function Is(T,X,Q,ie,j,Ne){T.onBeforeRender(v,X,Q,ie,j,Ne),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(v,X,Q,ie,T,Ne),j.transparent===!0&&j.side===Rn&&j.forceSinglePass===!1?(j.side=yn,j.needsUpdate=!0,v.renderBufferDirect(Q,X,ie,j,T,Ne),j.side=Yi,j.needsUpdate=!0,v.renderBufferDirect(Q,X,ie,j,T,Ne),j.side=Rn):v.renderBufferDirect(Q,X,ie,j,T,Ne),T.onAfterRender(v,X,Q,ie,j,Ne)}function rs(T,X,Q){X.isScene!==!0&&(X=se);let ie=Se.get(T),j=m.state.lights,Ne=m.state.shadowsArray,He=j.state.version,Ke=be.getParameters(T,j.state,Ne,X,Q),je=be.getProgramCacheKey(Ke),at=ie.programs;ie.environment=T.isMeshStandardMaterial?X.environment:null,ie.fog=X.fog,ie.envMap=(T.isMeshStandardMaterial?V:M).get(T.envMap||ie.environment),at===void 0&&(T.addEventListener("dispose",Te),at=new Map,ie.programs=at);let tt=at.get(je);if(tt!==void 0){if(ie.currentProgram===tt&&ie.lightsStateVersion===He)return Rr(T,Ke),tt}else Ke.uniforms=be.getUniforms(T),T.onBuild(Q,Ke,v),T.onBeforeCompile(Ke,v),tt=be.acquireProgram(Ke,je),at.set(je,tt),ie.uniforms=Ke.uniforms;let st=ie.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(st.clippingPlanes=re.uniform),Rr(T,Ke),ie.needsLights=Of(T),ie.lightsStateVersion=He,ie.needsLights&&(st.ambientLightColor.value=j.state.ambient,st.lightProbe.value=j.state.probe,st.directionalLights.value=j.state.directional,st.directionalLightShadows.value=j.state.directionalShadow,st.spotLights.value=j.state.spot,st.spotLightShadows.value=j.state.spotShadow,st.rectAreaLights.value=j.state.rectArea,st.ltc_1.value=j.state.rectAreaLTC1,st.ltc_2.value=j.state.rectAreaLTC2,st.pointLights.value=j.state.point,st.pointLightShadows.value=j.state.pointShadow,st.hemisphereLights.value=j.state.hemi,st.directionalShadowMap.value=j.state.directionalShadowMap,st.directionalShadowMatrix.value=j.state.directionalShadowMatrix,st.spotShadowMap.value=j.state.spotShadowMap,st.spotLightMatrix.value=j.state.spotLightMatrix,st.spotLightMap.value=j.state.spotLightMap,st.pointShadowMap.value=j.state.pointShadowMap,st.pointShadowMatrix.value=j.state.pointShadowMatrix),ie.currentProgram=tt,ie.uniformsList=null,tt}function Ar(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=nr.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function Rr(T,X){let Q=Se.get(T);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function Nf(T,X,Q,ie,j){X.isScene!==!0&&(X=se),E.resetTextureUnits();let Ne=X.fog,He=ie.isMeshStandardMaterial?X.environment:null,Ke=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ri,je=(ie.isMeshStandardMaterial?V:M).get(ie.envMap||He),at=ie.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,tt=!!Q.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),st=!!Q.morphAttributes.position,Xt=!!Q.morphAttributes.normal,On=!!Q.morphAttributes.color,ln=Xi;ie.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ln=v.toneMapping);let _i=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Bt=_i!==void 0?_i.length:0,lt=Se.get(ie),Va=m.state.lights;if(ee===!0&&(ne===!0||T!==_)){let Wn=T===_&&ie.id===k;re.setState(ie,T,Wn)}let kt=!1;ie.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==Va.state.version||lt.outputColorSpace!==Ke||j.isBatchedMesh&&lt.batching===!1||!j.isBatchedMesh&&lt.batching===!0||j.isInstancedMesh&&lt.instancing===!1||!j.isInstancedMesh&&lt.instancing===!0||j.isSkinnedMesh&&lt.skinning===!1||!j.isSkinnedMesh&&lt.skinning===!0||j.isInstancedMesh&&lt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&lt.instancingColor===!1&&j.instanceColor!==null||lt.envMap!==je||ie.fog===!0&&lt.fog!==Ne||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==re.numPlanes||lt.numIntersection!==re.numIntersection)||lt.vertexAlphas!==at||lt.vertexTangents!==tt||lt.morphTargets!==st||lt.morphNormals!==Xt||lt.morphColors!==On||lt.toneMapping!==ln||K.isWebGL2===!0&&lt.morphTargetsCount!==Bt)&&(kt=!0):(kt=!0,lt.__version=ie.version);let os=lt.currentProgram;kt===!0&&(os=rs(ie,X,j));let zc=!1,Cr=!1,Wa=!1,xn=os.getUniforms(),as=lt.uniforms;if(ue.useProgram(os.program)&&(zc=!0,Cr=!0,Wa=!0),ie.id!==k&&(k=ie.id,Cr=!0),zc||_!==T){xn.setValue(O,"projectionMatrix",T.projectionMatrix),xn.setValue(O,"viewMatrix",T.matrixWorldInverse);let Wn=xn.map.cameraPosition;Wn!==void 0&&Wn.setValue(O,G.setFromMatrixPosition(T.matrixWorld)),K.logarithmicDepthBuffer&&xn.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&xn.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,Cr=!0,Wa=!0)}if(j.isSkinnedMesh){xn.setOptional(O,j,"bindMatrix"),xn.setOptional(O,j,"bindMatrixInverse");let Wn=j.skeleton;Wn&&(K.floatVertexTextures?(Wn.boneTexture===null&&Wn.computeBoneTexture(),xn.setValue(O,"boneTexture",Wn.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(xn.setOptional(O,j,"batchingTexture"),xn.setValue(O,"batchingTexture",j._matricesTexture,E));let Xa=Q.morphAttributes;if((Xa.position!==void 0||Xa.normal!==void 0||Xa.color!==void 0&&K.isWebGL2===!0)&&me.update(j,Q,os),(Cr||lt.receiveShadow!==j.receiveShadow)&&(lt.receiveShadow=j.receiveShadow,xn.setValue(O,"receiveShadow",j.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(as.envMap.value=je,as.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),Cr&&(xn.setValue(O,"toneMappingExposure",v.toneMappingExposure),lt.needsLights&&Ff(as,Wa),Ne&&ie.fog===!0&&pe.refreshFogUniforms(as,Ne),pe.refreshMaterialUniforms(as,ie,H,F,ce),nr.upload(O,Ar(lt),as,E)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(nr.upload(O,Ar(lt),as,E),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&xn.setValue(O,"center",j.center),xn.setValue(O,"modelViewMatrix",j.modelViewMatrix),xn.setValue(O,"normalMatrix",j.normalMatrix),xn.setValue(O,"modelMatrix",j.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let Wn=ie.uniformsGroups;for(let qa=0,Bf=Wn.length;qa<Bf;qa++)if(K.isWebGL2){let kc=Wn[qa];dt.update(kc,os),dt.bind(kc,os)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return os}function Ff(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Of(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,X,Q){Se.get(T.texture).__webglTexture=X,Se.get(T.depthTexture).__webglTexture=Q;let ie=Se.get(T);ie.__hasExternalTextures=!0,ie.__hasExternalTextures&&(ie.__autoAllocateDepthBuffer=Q===void 0,ie.__autoAllocateDepthBuffer||N.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,X){let Q=Se.get(T);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,Q=0){C=T,P=X,A=Q;let ie=!0,j=null,Ne=!1,He=!1;if(T){let je=Se.get(T);je.__useDefaultFramebuffer!==void 0?(ue.bindFramebuffer(O.FRAMEBUFFER,null),ie=!1):je.__webglFramebuffer===void 0?E.setupRenderTarget(T):je.__hasExternalTextures&&E.rebindTextures(T,Se.get(T.texture).__webglTexture,Se.get(T.depthTexture).__webglTexture);let at=T.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(He=!0);let tt=Se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(tt[X])?j=tt[X][Q]:j=tt[X],Ne=!0):K.isWebGL2&&T.samples>0&&E.useMultisampledRTT(T)===!1?j=Se.get(T).__webglMultisampledFramebuffer:Array.isArray(tt)?j=tt[Q]:j=tt,S.copy(T.viewport),B.copy(T.scissor),W=T.scissorTest}else S.copy(te).multiplyScalar(H).floor(),B.copy(w).multiplyScalar(H).floor(),W=Z;if(ue.bindFramebuffer(O.FRAMEBUFFER,j)&&K.drawBuffers&&ie&&ue.drawBuffers(T,j),ue.viewport(S),ue.scissor(B),ue.setScissorTest(W),Ne){let je=Se.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,je.__webglTexture,Q)}else if(He){let je=Se.get(T.texture),at=X||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,je.__webglTexture,Q||0,at)}k=-1},this.readRenderTargetPixels=function(T,X,Q,ie,j,Ne,He){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=Se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(Ke=Ke[He]),Ke){ue.bindFramebuffer(O.FRAMEBUFFER,Ke);try{let je=T.texture,at=je.format,tt=je.type;if(at!==ii&&Ae.convert(at)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let st=tt===kn&&(N.has("EXT_color_buffer_half_float")||K.isWebGL2&&N.has("EXT_color_buffer_float"));if(tt!==qi&&Ae.convert(tt)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(tt===Wi&&(K.isWebGL2||N.has("OES_texture_float")||N.has("WEBGL_color_buffer_float")))&&!st){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-ie&&Q>=0&&Q<=T.height-j&&O.readPixels(X,Q,ie,j,Ae.convert(at),Ae.convert(tt),Ne)}finally{let je=C!==null?Se.get(C).__webglFramebuffer:null;ue.bindFramebuffer(O.FRAMEBUFFER,je)}}},this.copyFramebufferToTexture=function(T,X,Q=0){let ie=Math.pow(2,-Q),j=Math.floor(X.image.width*ie),Ne=Math.floor(X.image.height*ie);E.setTexture2D(X,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,T.x,T.y,j,Ne),ue.unbindTexture()},this.copyTextureToTexture=function(T,X,Q,ie=0){let j=X.image.width,Ne=X.image.height,He=Ae.convert(Q.format),Ke=Ae.convert(Q.type);E.setTexture2D(Q,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Q.unpackAlignment),X.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ie,T.x,T.y,j,Ne,He,Ke,X.image.data):X.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ie,T.x,T.y,X.mipmaps[0].width,X.mipmaps[0].height,He,X.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,ie,T.x,T.y,He,Ke,X.image),ie===0&&Q.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),ue.unbindTexture()},this.copyTextureToTexture3D=function(T,X,Q,ie,j=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ne=T.max.x-T.min.x+1,He=T.max.y-T.min.y+1,Ke=T.max.z-T.min.z+1,je=Ae.convert(ie.format),at=Ae.convert(ie.type),tt;if(ie.isData3DTexture)E.setTexture3D(ie,0),tt=O.TEXTURE_3D;else if(ie.isDataArrayTexture||ie.isCompressedArrayTexture)E.setTexture2DArray(ie,0),tt=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,ie.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,ie.unpackAlignment);let st=O.getParameter(O.UNPACK_ROW_LENGTH),Xt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),On=O.getParameter(O.UNPACK_SKIP_PIXELS),ln=O.getParameter(O.UNPACK_SKIP_ROWS),_i=O.getParameter(O.UNPACK_SKIP_IMAGES),Bt=Q.isCompressedTexture?Q.mipmaps[j]:Q.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,Bt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Bt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,T.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,T.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,T.min.z),Q.isDataTexture||Q.isData3DTexture?O.texSubImage3D(tt,j,X.x,X.y,X.z,Ne,He,Ke,je,at,Bt.data):Q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(tt,j,X.x,X.y,X.z,Ne,He,Ke,je,Bt.data)):O.texSubImage3D(tt,j,X.x,X.y,X.z,Ne,He,Ke,je,at,Bt),O.pixelStorei(O.UNPACK_ROW_LENGTH,st),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Xt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,On),O.pixelStorei(O.UNPACK_SKIP_ROWS,ln),O.pixelStorei(O.UNPACK_SKIP_IMAGES,_i),j===0&&ie.generateMipmaps&&O.generateMipmap(tt),ue.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?E.setTextureCube(T,0):T.isData3DTexture?E.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?E.setTexture2DArray(T,0):E.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){P=0,A=0,C=null,ue.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===uc?"display-p3":"srgb",t.unpackColorSpace=vt.workingColorSpace===xa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===qt?xs:wu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===xs?qt:Ri}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: docs://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: docs://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Wl=class extends Vr{};Wl.prototype.isWebGL1Renderer=!0;var ha=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ge(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wr=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var vs=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new ft,lu=new ft,ko=[],cu=new Ci,Bx=new ft,Dr=new Re,Nr=new Ji,tn=class extends Re{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Bx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),cu.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Nr.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(i),e.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),lu.multiplyMatrices(i,Js),Dr.matrixWorld=lu,Dr.raycast(e,ko);for(let o=0,a=ko.length;o<a;o++){let l=ko[o];l.instanceId=r,l.object=this,t.push(l)}ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Xl=class extends Ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hu=new ft,ql=new na,Ho=new Ji,Go=new L,lr=class extends Mn{constructor(e=new Gt,t=new Xl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,e.ray.intersectsSphere(Ho)===!1)return;hu.copy(s).invert(),ql.copy(e.ray).applyMatrix4(hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=f,g=p;x<g;x++){let m=c.getX(x);Go.fromBufferAttribute(u,m),uu(Go,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p;x<g;x++)Go.fromBufferAttribute(u,x),uu(Go,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uu(n,e,t,i,s,r,o){let a=ql.distanceSqToPoint(n);if(a<t){let l=new L;ql.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Xr=class extends Jn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cr=class n extends Gt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new Xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pt=class n extends Gt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],x=0,g=[],m=i/2,d=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(p,2));function y(){let b=new L,P=new L,A=0,C=(t-e)/i;for(let k=0;k<=r;k++){let _=[],S=k/r,B=S*(t-e)+e;for(let W=0;W<=s;W++){let oe=W/s,U=oe*l+a,R=Math.sin(U),F=Math.cos(U);P.x=B*R,P.y=-S*i+m,P.z=B*F,u.push(P.x,P.y,P.z),b.set(R,C,F).normalize(),f.push(b.x,b.y,b.z),p.push(oe,1-S),_.push(x++)}g.push(_)}for(let k=0;k<s;k++)for(let _=0;_<r;_++){let S=g[_][k],B=g[_+1][k],W=g[_+1][k+1],oe=g[_][k+1];h.push(S,B,oe),h.push(B,W,oe),A+=6}c.addGroup(d,A,0),d+=A}function v(b){let P=x,A=new Xe,C=new L,k=0,_=b===!0?e:t,S=b===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),x++;let B=x;for(let W=0;W<=s;W++){let U=W/s*l+a,R=Math.cos(U),F=Math.sin(U);C.x=_*F,C.y=m*S,C.z=_*R,u.push(C.x,C.y,C.z),f.push(0,S,0),A.x=R*.5+.5,A.y=F*.5*S+.5,p.push(A.x,A.y),x++}for(let W=0;W<s;W++){let oe=P+W,U=B+W;b===!0?h.push(U,U+1,oe):h.push(U+1,U,oe),k+=3}c.addGroup(d,k,b===!0?1:2),d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tt=class n extends pt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yl=class n extends Gt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new L,b=new L,P=new L;for(let A=0;A<t.length;A+=3)p(t[A+0],v),p(t[A+1],b),p(t[A+2],P),l(v,b,P,y)}function l(y,v,b,P){let A=P+1,C=[];for(let k=0;k<=A;k++){C[k]=[];let _=y.clone().lerp(b,k/A),S=v.clone().lerp(b,k/A),B=A-k;for(let W=0;W<=B;W++)W===0&&k===A?C[k][W]=_:C[k][W]=_.clone().lerp(S,W/B)}for(let k=0;k<A;k++)for(let _=0;_<2*(A-k)-1;_++){let S=Math.floor(_/2);_%2===0?(f(C[k][S+1]),f(C[k+1][S]),f(C[k][S])):(f(C[k][S+1]),f(C[k+1][S+1]),f(C[k+1][S]))}}function c(y){let v=new L;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let y=new L;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=m(y)/2/Math.PI+.5,P=d(y)/Math.PI+.5;o.push(b,1-P)}x(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],b=o[y+2],P=o[y+4],A=Math.max(v,b,P),C=Math.min(v,b,P);A>.9&&C<.1&&(v<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,v){let b=y*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function x(){let y=new L,v=new L,b=new L,P=new L,A=new Xe,C=new Xe,k=new Xe;for(let _=0,S=0;_<r.length;_+=9,S+=6){y.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),A.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),k.set(o[S+4],o[S+5]),P.copy(y).add(v).add(b).divideScalar(3);let B=m(P);g(A,S+0,y,B),g(C,S+2,v,B),g(k,S+4,b,B)}}function g(y,v,b,P){P<0&&y.x===1&&(o[v]=y.x-1),b.x===0&&b.z===0&&(o[v]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ua=class n extends Yl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var $i=class n extends Gt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,p=new L,x=new Xe;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let d=r+m/i*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,h.push(x.x,x.y)}u+=f}for(let g=0;g<s;g++){let m=g*(i+1);for(let d=0;d<i;d++){let y=d+m,v=y,b=y+i+1,P=y+i+2,A=y+1;a.push(v,b,A),a.push(b,P,A)}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $t=class n extends Gt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,p=[],x=[],g=[],m=[];for(let d=0;d<=i;d++){let y=[],v=d/i,b=0;d===0&&o===0?b=.5/t:d===i&&l===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let A=P/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+v*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(A+b,1-v),y.push(c++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<t;y++){let v=h[d][y+1],b=h[d][y],P=h[d+1][y],A=h[d+1][y+1];(d!==0||o>0)&&p.push(v,b,A),(d!==i-1||l<Math.PI)&&p.push(b,P,A)}this.setIndex(p),this.setAttribute("position",new gt(x,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zt=class n extends Gt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let g=x/s*r,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let g=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,d=(s+1)*(p-1)+x,y=(s+1)*p+x;o.push(g,m,y),o.push(m,d,y)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var fa=class extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_t=class extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Vo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var hr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zl=class extends hr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _h:r=e,a=2*t-i;break;case yh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:o=e,l=2*i-t;break;case yh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),g=x*x,m=g*x,d=-f*m+2*f*g-f*x,y=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*x+1,v=(-1-p)*m+(1.5+p)*g+.5*x,b=p*m-p*g;for(let P=0;P!==a;++P)r[P]=d*o[h+P]+y*o[c+P]+v*o[l+P]+b*o[u+P];return r}},Jl=class extends hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Kl=class extends hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xo:t=this.InterpolantFactoryMethodDiscrete;break;case qo:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&zx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let x=0;x!==i;++x){let g=t[u+x];if(g!==t[f+x]||g!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=qo;var _s=class extends ri{};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Xo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends ri{};$l.prototype.ValueTypeName="color";var jl=class extends ri{};jl.prototype.ValueTypeName="number";var Ql=class extends hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Yt.slerpFlat(r,0,o,c-a,o,c,l);return r}},qr=class extends ri{InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.DefaultInterpolation=qo;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends ri{};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Xo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends ri{};ec.prototype.ValueTypeName="vector";var tc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},kx=new tc,nc=class{constructor(e){this.manager=e!==void 0?e:kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=class extends Mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},pa=class extends da{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},El=new ft,fu=new L,du=new L,ic=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(fu),du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(du),t.updateMatrixWorld(),El.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(El)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var sc=class extends ic{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new sc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ma=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=pu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function pu(){return(typeof performance>"u"?Date:performance).now()}var pc="\\[\\]\\.:\\/",Hx=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Gx="[^"+pc.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",mc),Wx=/(WCOD+)?/.source.replace("WCOD",Gx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Yx=new RegExp("^"+Vx+Wx+Xx+qx+"$"),Zx=["material","materials","bones","map"],rc=class{constructor(e,t,i){let s=i||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hx,"")}static parseTrackName(e){let t=Yx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=rc;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ss={},Vt=null,Es=null,ya=null,ji=null,dr=null,ku=!1,Ea=!1,gc={};function Jx(n){let e=Math.floor(n.sampleRate*2),t=n.createBuffer(1,e,n.sampleRate),i=t.getChannelData(0),s=1234567;for(let r=0;r<e;r++)s=s*1103515245+12345&2147483647,i[r]=s/1073741823-1;return t}function nt(n,e,t,i,s,r,o){let a=n.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),t+Math.max(.001,i)),o==="lin"?a.gain.linearRampToValueAtTime(1e-4,t+i+r):a.gain.exponentialRampToValueAtTime(1e-4,t+i+r),a.connect(e),a}function $r(n,e,t){if(!n.createStereoPanner)return t;let i=n.createStereoPanner();return i.pan.value=e,i.connect(t),i}function At(n,e,t,i,s,r){let o=n.createOscillator();return o.type=e,o.frequency.setValueAtTime(t,i),o.connect(r),o.start(i),o.stop(i+s+.02),o}function nn(n,e,t,i){let s=n.createBufferSource();return s.buffer=n._noise,s.loop=!0,s.connect(i),s.start(e,e*.37%1.5),s.stop(e+t+.02),s}function Ct(n,e,t,i,s){let r=n.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=i??.7,r.connect(s),r}var Ut=n=>440*Math.pow(2,(n-69)/12);function Li(n,e,t,i,s,r){let o=[1,1.51,2.02,2.47,3.12,3.74,4.43,5.2],a=[1,.62,.5,.36,.26,.2,.13,.08];for(let l=0;l<o.length;l++){let c=nt(n,e,t,.004+l*.002,r*a[l]*.32,s/(1+l*.45));At(n,"sine",i*o[l]*1.012,t,s,c).frequency.exponentialRampToValueAtTime(i*o[l]*.985,t+s),At(n,"sine",i*o[l]*1.004,t,s,c).frequency.exponentialRampToValueAtTime(i*o[l]*.99,t+s)}nn(n,t,.18,Ct(n,"bandpass",1400,.8,nt(n,e,t,.002,r*.5,.16))),At(n,"sine",i*.5,t,.5,nt(n,e,t,.003,r*.4,.45))}function Ma(n,e,t,i){let s=nt(n,e,t,.003,i*.3,.7);[1,1.48,2.1,2.9].forEach((r,o)=>{let a=At(n,"sine",560*r,t,.8,Ct(n,"lowpass",5e3,.7,s));a.frequency.exponentialRampToValueAtTime(640*r,t+.25),o===0&&a.frequency.exponentialRampToValueAtTime(660,t+.6)}),nn(n,t,.05,Ct(n,"bandpass",3e3,1,nt(n,e,t,.001,i*.25,.05)))}function zt(n,e,t,i,s){let r=nt(n,e,t,.002,s,.42),o=At(n,"sine",i*2.2,t,.5,r);o.frequency.exponentialRampToValueAtTime(i,t+.035),o.frequency.exponentialRampToValueAtTime(i*.78,t+.4),At(n,"triangle",i*1.5,t,.12,nt(n,e,t,.002,s*.25,.1)),nn(n,t,.08,Ct(n,"lowpass",1100,.8,nt(n,e,t,.001,s*.45,.07)))}function pi(n,e,t,i,s,r){let o=$r(n,r||0,e),a=Ct(n,"highpass",5200,.7,nt(n,o,t,.002,s*.5,i));nn(n,t,i,a);let l=Ct(n,"bandpass",8600,1.6,nt(n,o,t,.002,s*.4,i*.7)),c=Ct(n,"highpass",6e3,.7,l);[205.3,304.4,369.6,522.7,540,800].forEach(h=>At(n,"square",h*2.6,t,i,c))}function Kr(n,e,t,i,s){let r=$r(n,s,e),o=1400+Math.random()*2600;nn(n,t,.04,Ct(n,"bandpass",o,.7,nt(n,r,t,.001,i,.03+Math.random()*.02))),At(n,"square",90+Math.random()*60,t,.02,nt(n,r,t,.001,i*.3,.015))}function Ms(n,e,t,i,s,r){let o=t;for(let a=0;a<s&&(o+=i/s*(.3+Math.random()*1.4),!(o>t+i));a++)Kr(n,e,o,r*(.5+Math.random()*.5),Math.random()*1.6-.8)}function Jt(n,e,t,i,s,r){let o=nt(n,e,t,.002,s,r||.5);At(n,"sine",i,t,r||.5,o),At(n,"sine",i*2.76,t,(r||.5)*.5,nt(n,e,t,.002,s*.35,(r||.5)*.4)),At(n,"sine",i*5.4,t,.12,nt(n,e,t,.001,s*.15,.1))}function xc(n,e,t,i,s,r){let o=n.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(r,t+.035),o.gain.setValueAtTime(r*.85,t+Math.max(.05,s-.06)),o.gain.exponentialRampToValueAtTime(1e-4,t+s+.08),o.connect(e);let a=Ct(n,"lowpass",i*4,.6,o),l=At(n,"triangle",i,t,s+.1,a),c=At(n,"sine",i*2,t,s+.1,Ct(n,"lowpass",6e3,.7,nt(n,o,t,.02,.18,s+.05)));if(s>.25){let h=n.createOscillator();h.frequency.value=5.6;let u=n.createGain();u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(i*.012,t+Math.min(.3,s)),h.connect(u),u.connect(l.frequency),u.connect(c.frequency),h.start(t),h.stop(t+s+.1)}nn(n,t,s,Ct(n,"bandpass",i*2,3,nt(n,e,t,.03,r*.08,s))),l.frequency.setValueAtTime(i*.97,t),l.frequency.exponentialRampToValueAtTime(i,t+.04)}function jr(n,e,t,i,s,r){r=r||.6;let o=nt(n,e,t,.002,s,r),a=n.createBiquadFilter();a.type="lowpass",a.Q.value=2,a.frequency.setValueAtTime(i*8,t),a.frequency.exponentialRampToValueAtTime(i*1.5,t+r*.6),a.connect(o),At(n,"sawtooth",i,t,r,a),At(n,"triangle",i*2,t,r*.4,nt(n,e,t,.001,s*.3,r*.3))}function di(n,e,t,i,s,r,o,a){let l=nt(n,e,t,r*.4,o,r*.6),c=n.createBiquadFilter();c.type="bandpass",c.Q.value=a||1.2,c.frequency.setValueAtTime(i,t),c.frequency.exponentialRampToValueAtTime(s,t+r),c.connect(l),nn(n,t,r,c)}function Kx(n,e,t,i,s){let r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(s,t+i*.3),r.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(e);let o=Ct(n,"lowpass",900,1.5,r),a=At(n,"sawtooth",78,t,i,o);a.frequency.setValueAtTime(70,t),a.frequency.linearRampToValueAtTime(95,t+i*.35),a.frequency.linearRampToValueAtTime(52,t+i),At(n,"sawtooth",117,t,i,o).frequency.linearRampToValueAtTime(70,t+i);let c=n.createOscillator();c.frequency.value=27;let h=n.createGain();h.gain.value=22,c.connect(h),h.connect(a.frequency),c.start(t),c.stop(t+i);let u=n.createBiquadFilter();u.type="bandpass",u.Q.value=2.5,u.frequency.setValueAtTime(700,t),u.frequency.exponentialRampToValueAtTime(260,t+i),u.connect(r),nn(n,t,i,u)}function Jr(n,e,t,i,s){s=s||1;let r=n.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2600,t),r.frequency.exponentialRampToValueAtTime(140,t+s),r.connect(nt(n,e,t,.004,i,s)),nn(n,t,s,r),At(n,"sine",120,t,s,nt(n,e,t,.003,i*.9,s*.8)).frequency.exponentialRampToValueAtTime(38,t+s*.7)}var Ou=[74,76,78,81,83,86,88,90,93,95],Bu={click(n,e){nn(n,0,.05,Ct(n,"bandpass",1300,9,nt(n,e,0,.001,.9,.05))),At(n,"sine",920,0,.06,nt(n,e,0,.001,.25,.05))},shoot(n,e){At(n,"sine",980,0,.08,nt(n,e,0,.002,.16,.07)).frequency.exponentialRampToValueAtTime(380,.07),nn(n,0,.03,Ct(n,"highpass",3e3,.7,nt(n,e,0,.001,.04,.025)))},bigShot(n,e){At(n,"triangle",420,0,.18,nt(n,e,0,.002,.3,.16)).frequency.exponentialRampToValueAtTime(130,.16),zt(n,e,0,120,.35)},hit(n,e){jr(n,e,0,Ut(81),.22,.14),Jt(n,e,0,Ut(93),.06,.12)},tink(n,e){Jt(n,e,0,3150,.09,.08)},coin(n,e){Jt(n,e,0,Ut(95),.16,.22),Jt(n,e,.055,Ut(100),.14,.3)},gateGood(n,e){[74,78,81,86,90].forEach((t,i)=>{jr(n,e,i*.045,Ut(t),.2,.3),Jt(n,e,i*.045,Ut(t+12),.07,.25)}),pi(n,e,.02,.5,.12,.3),di(n,e,0,900,5200,.25,.18,1.5)},gateBad(n,e){let t=nt(n,e,0,.005,.35,.4),i=Ct(n,"lowpass",700,1.4,t);At(n,"sawtooth",240,0,.45,i).frequency.exponentialRampToValueAtTime(80,.38),zt(n,e,0,64,.6)},flip(n,e){di(n,e,0,400,3800,.2,.25,2),Jt(n,e,.12,Ut(86),.16,.5),Jt(n,e,.18,Ut(93),.12,.5)},mulBig(n,e){zt(n,e,0,82,.8),Li(n,e,.02,180,2,.55),pi(n,e,.03,1.2,.28,-.3),pi(n,e,.05,1.2,.22,.4),[74,78,81,86,90,93].forEach((t,i)=>Jt(n,e,.1+i*.05,Ut(t),.1,.4))},barrel(n,e){nn(n,0,.16,Ct(n,"bandpass",520,1.2,nt(n,e,0,.002,.6,.15))),zt(n,e,0,95,.5),Ms(n,e,.02,.35,7,.35),Jt(n,e,.08,Ut(95),.1,.25)},bossHit(n,e){zt(n,e,0,70,.5),nn(n,0,.06,Ct(n,"lowpass",1800,.7,nt(n,e,0,.001,.25,.05)))},roar(n,e){Kx(n,e,0,1.3,.6),zt(n,e,0,50,.6)},merge(n,e){di(n,e,0,300,3600,.42,.35,1.6),Ma(n,e,.38,.9),zt(n,e,.38,100,.55),zt(n,e,.52,100,.5),[81,86,90,93].forEach((t,i)=>Jt(n,e,.4+i*.04,Ut(t),.09,.5))},kingMerge(n,e){di(n,e,0,200,4200,.55,.4,1.4),Li(n,e,.5,132,2.6,.75);for(let t=0;t<6;t++)zt(n,e,.5+t*.09,90,.4+t*.05);pi(n,e,.52,1.4,.3,0),[74,78,81,86,90,93,98].forEach((t,i)=>Jt(n,e,.55+i*.05,Ut(t),.1,.6))},launch(n,e){di(n,e,0,500,2600,.28,.32,1.1),zt(n,e,0,72,.7),Kr(n,e,.05,.4,-.4),Kr(n,e,.09,.35,.4)},whoosh(n,e){di(n,e,0,400,2400,.22,.22,1.2)},pop(n,e){At(n,"sine",300,0,.1,nt(n,e,0,.002,.22,.09)).frequency.exponentialRampToValueAtTime(760,.08)},puff(n,e){di(n,e,0,1800,500,.2,.3,.8),[86,81,78].forEach((t,i)=>jr(n,e,i*.03,Ut(t),.12,.2))},telegraph(n,e){for(let t=0;t<3;t++)Jt(n,e,t*.11,Ut(93+t*2),.1,.25);di(n,e,0,600,2800,.5,.15,3)},weakHit(n,e){zt(n,e,0,66,.9),Li(n,e,.01,210,1.4,.45),pi(n,e,.01,.9,.3,0),Ms(n,e,.05,.6,12,.35)},perfect(n,e){zt(n,e,0,60,1),Li(n,e,.01,150,2.2,.7),pi(n,e,.01,1.4,.36,-.4),pi(n,e,.03,1.4,.3,.4),[86,90,93,98].forEach(t=>Jt(n,e,.02,Ut(t),.09,.9)),Ms(n,e,.1,1,22,.4)},taunt(n,e){Jr(n,e,0,.5,.7),[.25,.5].forEach(t=>{let i=nt(n,e,t,.01,.3,.16),s=Ct(n,"bandpass",900,4,i);At(n,"sawtooth",210,t,.18,s).frequency.linearRampToValueAtTime(150,t+.16)})},explode(n,e){Jr(n,e,0,.9,1.4),Li(n,e,.02,120,2.4,.5),Ms(n,e,.05,1.6,40,.45)},win(n,e){Li(n,e,0,160,2.6,.55);for(let i=0;i<8;i++)zt(n,e,i*.11,100,.25+i*.04);[[.1,.12,74],[.22,.12,78],[.34,.12,81],[.46,.24,86],[.72,.12,83],[.84,.12,86],[.96,.9,90]].forEach(i=>xc(n,e,i[0],Ut(i[2]),i[1],.28)),pi(n,e,.96,1.4,.3,0),Ms(n,e,.3,2.2,50,.38)},fail(n,e){[[0,.3,81],[.3,.3,78],[.6,.3,76],[.9,.7,74]].forEach(t=>xc(n,e,t[0],Ut(t[2]-12),t[1],.26)),Ma(n,e,.9,.5)},revive(n,e){di(n,e,0,200,6e3,.7,.35,1.2),Li(n,e,.6,170,2,.6),[74,78,81,86,90,93,98].forEach((t,i)=>Jt(n,e,.05+i*.07,Ut(t),.1,.6))},upgrade(n,e){[81,86,90].forEach((t,i)=>Jt(n,e,i*.06,Ut(t),.14,.4)),Jt(n,e,.2,Ut(98),.1,.5)},shock(n,e){Jr(n,e,0,.6,.9)},lockHit(n,e){[1,2.31,3.7].forEach((t,i)=>At(n,"square",420*t,0,.12,Ct(n,"bandpass",1800+i*900,6,nt(n,e,0,.001,.08,.1)))),nn(n,0,.04,Ct(n,"highpass",3e3,.7,nt(n,e,0,.001,.12,.04)))},lockBreak(n,e){nn(n,0,.35,Ct(n,"bandpass",3200,1.2,nt(n,e,0,.001,.6,.32)));for(let t=0;t<9;t++){let i=.02+t*.035+Math.random()*.02;[1,2.4,3.9].forEach(s=>At(n,"square",(380+Math.random()*300)*s,i,.1,Ct(n,"bandpass",2600,5,nt(n,e,i,.001,.05,.09))))}zt(n,e,0,90,.6),Li(n,e,.04,260,1,.35),[86,90,93].forEach((t,i)=>Jt(n,e,.08+i*.05,Ut(t),.1,.5))},wheelHit(n,e){nn(n,0,.06,Ct(n,"bandpass",900,2,nt(n,e,0,.001,.35,.05))),Kr(n,e,.01,.25,0)},wheelBoom(n,e){Jr(n,e,0,.7,.8),Ms(n,e,.02,.9,26,.45)},minionDie(n,e){let t=nt(n,e,0,.005,.25,.22);At(n,"sawtooth",620,0,.24,Ct(n,"bandpass",1400,3,t)).frequency.exponentialRampToValueAtTime(180,.22),Kr(n,e,.05,.4,0),Jt(n,e,.08,Ut(95),.1,.25)},bite(n,e){let t=nt(n,e,0,.01,.4,.3);At(n,"sawtooth",160,0,.32,Ct(n,"lowpass",900,2,t)).frequency.linearRampToValueAtTime(90,.3),zt(n,e,0,70,.5),nn(n,0,.12,Ct(n,"bandpass",700,1.5,nt(n,e,0,.002,.3,.1)))},meteorTell(n,e){let t=n.createGain();t.gain.setValueAtTime(1e-4,0),t.gain.exponentialRampToValueAtTime(.3,.6),t.gain.exponentialRampToValueAtTime(1e-4,.85),t.connect(e),At(n,"sine",2400,0,.85,t).frequency.exponentialRampToValueAtTime(380,.85),di(n,e,0,3e3,400,.85,.2,2)},meteorBoom(n,e){Jr(n,e,0,1,1.3),zt(n,e,0,45,.9),Ms(n,e,.05,.5,14,.35)},cycle(n,e){Jt(n,e,0,Ut(88),.09,.18),nn(n,0,.03,Ct(n,"bandpass",2e3,6,nt(n,e,0,.001,.15,.03)))},newMech(n,e){Ma(n,e,0,.6),[81,86,90].forEach((t,i)=>Jt(n,e,.05+i*.07,Ut(t),.1,.5))},crack(n,e){nn(n,0,.3,Ct(n,"bandpass",2400,.9,nt(n,e,0,.001,.5,.25))),[.04,.09,.15].forEach(t=>Jt(n,e,t,2600+t*4e3,.09,.2)),zt(n,e,0,80,.5)}},$x={click:.1,shoot:.1,bigShot:.5,hit:.2,tink:.15,coin:.4,gateGood:.7,gateBad:.6,flip:.8,mulBig:2.3,barrel:.7,bossHit:.5,roar:1.5,merge:1.1,kingMerge:3.2,launch:.7,whoosh:.3,pop:.15,puff:.35,telegraph:.7,weakHit:1.6,perfect:2.4,taunt:.9,explode:2.6,win:3.2,fail:1.8,revive:2.7,upgrade:.8,shock:1,crack:.6,lockHit:.2,lockBreak:1.3,wheelHit:.2,wheelBoom:1.2,minionDie:.45,bite:.6,meteorTell:.95,meteorBoom:1.5,cycle:.25,newMech:.9};function jx(n,e){let s=[[[0,1,81],[1,.5,83],[1.5,.5,81],[2,1,78],[3,.5,76],[3.5,.5,74]],[[0,1.5,76],[1.5,.5,78],[2,2,81]],[[0,.5,83],[.5,.5,86],[1,.5,83],[1.5,.5,81],[2,1,78],[3,1,81]],[[0,.5,76],[.5,.5,78],[1,.5,76],[1.5,.5,74],[2,1,71],[3,1,74]],[[0,.5,81],[.5,.5,81],[1,1,83],[2,1,86],[3,1,83]],[[0,1,81],[1,1,78],[2,.5,76],[2.5,.5,78],[3,1,81]],[[0,.5,83],[.5,.5,81],[1,.5,78],[1.5,.5,76],[2,1,74],[3,1,76]],[[0,2.5,74],[3,.5,78],[3.5,.5,81]]],r=[50,47,43,45,50,47,43,50],o=[[62,66,69],[59,62,66],[55,59,62],[57,61,64],[62,66,69],[59,62,66],[55,59,62],[62,66,69]],a=$r(n,.18,e),l=$r(n,-.3,e),c=$r(n,.35,e);for(let h=0;h<8;h++){let u=h*1.875;s[h].forEach(p=>xc(n,a,u+p[0]*.46875,Ut(p[2]),p[1]*.46875*.95,.15));let f=r[h];[[0,f],[1.5,f+7],[2,f],[3,f+12]].forEach(p=>jr(n,l,u+p[0]*.46875,Ut(p[1]-12),.2,.5));for(let p=0;p<8;p++){let x=o[h][p%3]+(p>=3&&p<6?12:0);jr(n,c,u+p*.46875*.5+.46875*.25,Ut(x+12),.035,.35)}zt(n,e,u,96,.42),zt(n,e,u+.46875,96,.25),zt(n,e,u+2*.46875,96,.38),zt(n,e,u+2.5*.46875,110,.2),zt(n,e,u+3*.46875,96,.3),h%2===1&&zt(n,e,u+3.5*.46875,120,.22),pi(n,e,u+.46875,.32,.07,-.5),pi(n,e,u+3*.46875,.32,.07,.5),(h===0||h===4)&&Li(n,e,u,190,2.2,.17),(h===3||h===7)&&Ma(n,e,u+3.5*.46875,.25)}return 8*1.875}function zu(n,e){let t=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!t)return Promise.resolve(null);let i=Math.ceil(n*44100),s=new t(2,i,44100);s._noise=Jx(s);let r=s.createGain(),o=s.createDynamicsCompressor();return o.threshold.value=-10,o.ratio.value=3,r.connect(o),o.connect(s.destination),e(s,r),new Promise(a=>{let l=!1,c=h=>{l||(l=!0,a(h))};s.oncomplete=h=>c(h.renderedBuffer);try{let h=s.startRendering();h&&h.then&&h.then(c,()=>c(null))}catch{c(null)}})}var _a=null;function Hu(){if(_a)return _a;let n=Object.keys(Bu);return _a=(async()=>{for(let s of n)Ss[s]=await zu($x[s]||1,(r,o)=>Bu[s](r,o)),await new Promise(r=>setTimeout(r,0));let e=60/128*32,i=await zu(e+2.2,(s,r)=>jx(s,r));if(i){let s=Math.round(e*44100),r=i.length-s,o=window.OfflineAudioContext||window.webkitOfflineAudioContext,a=new o(2,1,44100).createBuffer(2,s,44100);for(let l=0;l<2;l++){let c=i.getChannelData(l),h=a.getChannelData(l);h.set(c.subarray(0,s));for(let u=0;u<r&&u<s;u++)h[u]+=c[s+u]}Ss.bgm=a}ku&&vc()})().catch(()=>{}),_a}function Qx(){if(Vt)return Vt;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{Vt=new n}catch{return null}return Es=Vt.createGain(),Es.gain.value=Ea?0:.9,Es.connect(Vt.destination),ya=Vt.createGain(),ya.gain.value=1,ya.connect(Es),ji=Vt.createGain(),ji.gain.value=.42,ji.connect(Es),document.addEventListener("visibilitychange",()=>{Vt&&(document.hidden?Vt.suspend&&Vt.suspend():Vt.resume&&Vt.resume())}),Vt}function Qi(){let n=Qx();if(n&&(n.state==="suspended"&&n.resume&&n.resume(),!n._unlocked)){n._unlocked=!0;let e=n.createBuffer(1,1,22050),t=n.createBufferSource();t.buffer=e,t.connect(n.destination),t.start(0)}}var ev={shoot:.05,hit:.035,coin:.06,bossHit:.05,tink:.05,pop:.03,bigShot:.08,lockHit:.05,wheelHit:.05,bite:.06};function Ue(n,e){if(!Vt||Ea)return;let t=Ss[n];if(!t)return;let i=Vt.currentTime,s=ev[n]||.02;if(gc[n]&&i-gc[n]<s)return;gc[n]=i;let r=Vt.createBufferSource();r.buffer=t;let o=1;e&&e.step!=null&&(o=Math.pow(2,(Ou[Math.min(Ou.length-1,e.step)]-74)/12)),e&&e.rate&&(o*=e.rate),r.playbackRate.value=o;let a=Vt.createGain();a.gain.value=e&&e.vol!=null?e.vol:1,r.connect(a),a.connect(ya),r.start(i)}function vc(){ku=!0,!(!Vt||dr||!Ss.bgm)&&(dr=Vt.createBufferSource(),dr.buffer=Ss.bgm,dr.loop=!0,dr.connect(ji),dr.start(Vt.currentTime+.05))}function Gu(n,e){if(!Vt||!ji)return;let t=Vt.currentTime;ji.gain.cancelScheduledValues(t),ji.gain.setTargetAtTime(.42*n,t,.05),ji.gain.setTargetAtTime(.42,t+(e||.6),.3)}function _c(n){Ea=n,Es&&(Es.gain.value=n?0:.9)}function Vu(){return Object.keys(Ss).filter(n=>Ss[n]).length}function Wu(){return Ea}var qu="ymf_02d_beizengmen_ceiling_v3";var yc={coins:80,sheepLvl:1,fireLvl:1,energy:5,energyTs:Date.now(),stage:1,bestStage:1,bestSheep:0,totalCoins:0,boostReady:!1,muted:!1,stars:{},seen:{}};function nv(){try{let n=window.localStorage.getItem(qu);return n?Object.assign({},yc,JSON.parse(n)):Object.assign({},yc)}catch{return Object.assign({},yc)}}var Ye=nv();function Hn(){try{window.localStorage.setItem(qu,JSON.stringify(Ye))}catch{}}function Qr(){let n=Date.now();if(Ye.energy>=5){Ye.energyTs=n;return}let e=Math.floor((n-Ye.energyTs)/36e4);e>0&&(Ye.energy=Math.min(5,Ye.energy+e),Ye.energyTs+=e*36e4,Ye.energy>=5&&(Ye.energyTs=n),Hn())}function Xu(n){let e=n==="sheep"?Ye.sheepLvl:Ye.fireLvl;return Math.round((n==="sheep"?45:55)*Math.pow(n==="sheep"?1.5:1.55,e-1)/5)*5}var et={ENERGY_MAX:5,get(){return Qr(),Ye},addCoins(n){return n=Math.max(0,Math.round(n)),Ye.coins+=n,Ye.totalCoins+=n,Hn(),Ye.coins},upgradeCost:Xu,isMaxLevel(n){return(n==="sheep"?Ye.sheepLvl:Ye.fireLvl)>=30},upgrade(n){if(et.isMaxLevel(n))return!1;let e=Xu(n);return Ye.coins<e?!1:(Ye.coins-=e,n==="sheep"?Ye.sheepLvl+=1:Ye.fireLvl+=1,Hn(),!0)},startSheep(){return 5+(Ye.sheepLvl-1)*2},fireStats(){let n=Ye.fireLvl;return{interval:Math.max(.085,.19-(n-1)*.012),perVolley:Math.min(3,1+Math.floor((n-1)/3)),bulletDmg:1+(n-1)*.25,sheepDmg:2.2+(n-1)*.45}},useEnergy(){return Qr(),Ye.energy<=0?!1:(Ye.energy>=5&&(Ye.energyTs=Date.now()),Ye.energy-=1,Hn(),!0)},addEnergy(n){Qr(),Ye.energy=Math.min(8,Ye.energy+n),Hn()},refundEnergy(){Qr(),Ye.energy<5&&(Ye.energy+=1,Hn())},nextEnergyInSec(){return Qr(),Ye.energy>=5?0:Math.max(0,Math.ceil((Ye.energyTs+36e4-Date.now())/1e3))},setStage(n){Ye.stage=n,n>Ye.bestStage&&(Ye.bestStage=n),Hn()},recordSheep(n){n>Ye.bestSheep&&(Ye.bestSheep=n,Hn())},setBoost(n){Ye.boostReady=!!n,Hn()},setMuted(n){Ye.muted=!!n,Hn()},starsOf(n){return Ye.stars&&Ye.stars[n]||0},setStars(n,e){Ye.stars=Ye.stars||{},e>(Ye.stars[n]||0)&&(Ye.stars[n]=e,Hn())},markSeen(n){return Ye.seen=Ye.seen||{},Ye.seen[n]?!1:(Ye.seen[n]=1,Hn(),!0)},qaSet(n){Object.assign(Ye,n),Hn()}};var Cn={LION_UNIT:25,KING_UNIT:100,ESCORT:15,LION_AT:40,KING_AT:140,MAX_WHITE_VIS:120,MAX_LION_VIS:10},ba=35,to=12,no=6,Mc=[6,10],Yu=.45,Zu=[5,6],Ju=.85,Ku=1.7,Kn=[{x:-2.6,part:"paw",name:"\u5DE6\u722A\u7834\u7EFD"},{x:0,part:"head",name:"\u989D\u5934\u7834\u7EFD"},{x:2.6,part:"belly",name:"\u53F3\u8179\u7834\u7EFD"}],bs=1.45,wa=.55,Sa=[{key:"dusk",name:"\u66AE\u971E\u8FCE\u6625\u6865",sky:{top:[.04,.02,.1],mid:[.3,.08,.16],low:[.85,.3,.14],hor:[1,.58,.22]},fog:9057336,fogNear:46,fogFar:225,moonA:[1.08,.82,.46],moonB:[.9,.56,.26],moonScale:1,glow:[1,.6,.3],sea:{deep:[.24,.06,.08],lit:[1,.55,.26]},cloud:16758928,skyline:3804188,skylineLit:16760944,hemi:[16768192,5904928,1.4],keyLight:[16773336,1.95],rim:[16756848,2.1],deck:16777215,rail:14721072,lanterns:34,rise:.4,weather:"dust",exposure:.94},{key:"night",name:"\u534E\u706F\u591C\u5E02\u8857",sky:{top:[.004,.004,.03],mid:[.03,.02,.12],low:[.1,.07,.28],hor:[.22,.42,.55]},fog:1845320,fogNear:42,fogFar:205,moonA:[1.02,.94,.75],moonB:[.8,.7,.5],moonScale:.85,glow:[.6,.7,.9],sea:{deep:[.02,.02,.08],lit:[.2,.42,.6]},cloud:6977720,skyline:658466,skylineLit:16765562,hemi:[14213375,1709120,1.3],keyLight:[16773340,1.85],rim:[8440063,1.9],deck:15788287,rail:16760896,lanterns:90,rise:1.5,weather:"none",exposure:.98},{key:"snow",name:"\u745E\u96EA\u51B0\u5C01\u5173",sky:{top:[.01,.025,.07],mid:[.06,.13,.26],low:[.3,.46,.66],hor:[.68,.84,1]},fog:5929112,fogNear:38,fogFar:195,moonA:[.92,.98,1.12],moonB:[.6,.72,.9],moonScale:.95,glow:[.6,.8,1],sea:{deep:[.08,.12,.22],lit:[.72,.88,1.05]},cloud:13163775,skyline:1450556,skylineLit:12574975,hemi:[14741759,2767450,1.5],keyLight:[15660799,2],rim:[11065599,2.2],deck:13162751,rail:14217471,lanterns:22,rise:.3,weather:"snow",exposure:.92},{key:"fire",name:"\u8D64\u7130\u70FD\u706B\u53F0",sky:{top:[.02,0,0],mid:[.14,.02,.01],low:[.5,.08,.02],hor:[1,.36,.05]},fog:4852742,fogNear:40,fogFar:205,moonA:[1.15,.5,.16],moonB:[.9,.26,.06],moonScale:1.05,glow:[1,.35,.08],sea:{deep:[.1,.01,0],lit:[1.25,.46,.05]},cloud:9054744,skyline:1180162,skylineLit:16738848,hemi:[16760992,3802112,1.3],keyLight:[16769216,1.85],rim:[16738848,2.6],deck:16765120,rail:16752704,lanterns:26,rise:.9,weather:"embers",exposure:.95},{key:"imperial",name:"\u7D2B\u7981\u91D1\u5BB5\u51B3",sky:{top:[0,0,.004],mid:[.05,.015,.07],low:[.22,.1,.06],hor:[.95,.62,.2]},fog:2758178,fogNear:42,fogFar:215,moonA:[1.25,.72,.26],moonB:[1,.38,.08],moonScale:1.4,glow:[1,.62,.2],sea:{deep:[.05,.02,.03],lit:[1,.74,.3]},cloud:6963288,skyline:393994,skylineLit:16765024,hemi:[16770752,2756656,1.35],keyLight:[16773328,2],rim:[16760896,2.4],deck:16771272,rail:16765008,lanterns:40,rise:.6,weather:"goldleaf",exposure:.95}],iv=[["mul",2],["add",-8],["add",10]],sv=[["add",12],["mul",2],["add",-12]],rv=[["add",16],["add",-10],["add",8]],eo=[{name:"\u66AE\u971E\u8FCE\u6625\u6865",boss:"\u8D64\u7EA2\u5C0F\u5E74\u517D",theme:0,speed:10.6,hp:450,bossD:172,armor:0,weakWindow:.95,missLose:4,meteors:[],double:!1,casts:[.25,2.85,5.45],finale:7.3,skin:{body:14161964,belly:16752720,armor:16761402,horn:16761402,hornScale:.75},intro:null,items:[{t:"g",d:13,g:[["add",-6,-1],["mul",2,1]]},{t:"g",d:36,g:[["add",8,-1],["add",-4,1]]},{t:"b",d:56,hp:6,x:1},{t:"g",d:76,g:[["add",-5,-1],["mul",3,1]]},{t:"g",d:101,g:[["add",12,-1],["div",2,1]]},{t:"b",d:122,hp:10,x:-1},{t:"g",d:145,g:[["mul",2,-1],["add",-10,1]]}]},{name:"\u534E\u706F\u591C\u5E02\u8857",boss:"\u94DC\u7532\u998B\u5634\u517D",theme:1,speed:11.2,hp:1150,bossD:186,armor:1,weakWindow:.9,missLose:6,meteors:[],double:!1,casts:[.25,2.85,5.45],finale:7.3,skin:{body:12079130,belly:16760944,armor:14190650,horn:14721104,hornScale:.9},intro:{t1:"\u65B0\u673A\u5173 \xB7 \u6446\u52A8\u95E8",t2:"\u6876\u6321\u9AD8\u500D\u95E8\uFF1A\u5148\u5C04\u7206\u8D22\u6C14\u6876\u518D\u5403 \xD73"},items:[{t:"g",d:14,g:[["add",-6,-1],["add",6,1]]},{t:"g",d:38,g:[["mul",2,0]],swing:1.9,spd:1.2},{t:"b",d:62,hp:14,x:1},{t:"g",d:74,g:[["add",8,-1],["mul",3,1]]},{t:"g",d:100,g:[["add",-12,-1],["div",2,1]]},{t:"g",d:124,g:[["mul",2,0]],swing:2,spd:1.5},{t:"b",d:140,hp:12,x:-1},{t:"g",d:152,g:[["add",15,-1],["add",-8,1]]}]},{name:"\u745E\u96EA\u51B0\u5C01\u5173",boss:"\u7384\u51B0\u91CD\u7532\u517D",theme:2,speed:11.8,hp:2300,bossD:198,armor:2,weakWindow:.84,missLose:8,meteors:[],double:!1,casts:[.25,2.85,5.45],finale:7.3,skin:{body:3832504,belly:14217471,armor:11061480,horn:15267583,hornScale:1},intro:{t1:"\u65B0\u673A\u5173 \xB7 \u7384\u94C1\u9501\u94FE\u95E8",t2:"\u5148\u5C04\u788E\u9501\u94FE\u624D\u5403\u5F97\u5230 \xD73 \xB7 \u5F53\u5FC3\u6A2A\u6EDA\u7206\u7AF9\u523A\u8F6E"},items:[{t:"g",d:14,g:[["add",-5,-1],["add",6,1]]},{t:"g",d:46,g:[["add",6,-1],["mul",3,1,{lock:14}]]},{t:"w",d:66,hp:26,speed:3,phase:0},{t:"b",d:82,hp:10,x:-1},{t:"g",d:96,g:[["mul",2,0]],swing:2,spd:1.4},{t:"w",d:118,hp:34,speed:3.6,phase:1.6},{t:"g",d:140,g:[["add",18,-1,{lock:22}],["add",-10,1]]},{t:"g",d:166,g:[["mul",2,-1],["add",8,1]]}]},{name:"\u8D64\u7130\u70FD\u706B\u53F0",boss:"\u8D64\u7130\u66B4\u6012\u517D",theme:3,speed:12.4,hp:4800,bossD:214,armor:3,weakWindow:.8,missLose:10,meteors:[1.45,4.05],double:!1,casts:[.25,2.85,5.45],finale:7.3,skin:{body:2754566,belly:16734736,armor:16747040,horn:16756784,hornScale:1.15},intro:{t1:"\u65B0\u673A\u5173 \xB7 \u8D64\u7130\u5C0F\u5E74\u517D\u51B2\u950B\u961F",t2:"\u534A\u8DEF\u5C04\u6740\u7206\u91D1\u5E01 \xB7 \u8F6E\u8F6C\u95E8\u770B\u51C6\u989C\u8272\u518D\u8FDB"},items:[{t:"g",d:14,g:[["add",8,-1],["add",-6,1]]},{t:"m",d:36,count:3,hp:5},{t:"g",d:58,g:[["cyc",0,-1,{seq:iv}],["add",6,1]]},{t:"g",d:82,g:[["mul",3,-1,{lock:11}],["add",10,1]]},{t:"m",d:104,count:4,hp:7},{t:"w",d:124,hp:40,speed:3.8},{t:"g",d:146,g:[["mul",2,0]],swing:2.1,spd:1.8},{t:"m",d:168,count:5,hp:9},{t:"g",d:190,g:[["cyc",0,1,{seq:sv}],["add",-12,-1]]}]},{name:"\u7D2B\u7981\u91D1\u5BB5\u51B3",boss:"\u7D2B\u91D1\u5E74\u517D\u7687",theme:4,speed:13,hp:1e4,bossD:228,weakPct:.055,crownPct:.08,armor:3,weakWindow:.76,missLose:14,meteors:[2.3,5.45],double:!0,casts:[.25,3.4,6.55],finale:8.7,skin:{body:2755130,belly:11563263,armor:16763968,horn:16767072,hornScale:1.45},intro:{t1:"\u7EC8\u5C40\u4EA4\u54CD",t2:"\u5C0F\u5E74\u517D\u62A4\u536B\u9501\u94FE \xD73 \xB7 \u53CC\u6EDA\u96F7\u4EA4\u53C9\u5C01\u8DEF \xB7 \u53CC\u8FDE\u95EA\u51FB\u7834\u7EFD"},items:[{t:"g",d:14,g:[["add",12,-1],["add",-8,1]]},{t:"m",d:34,count:4,hp:8},{t:"g",d:56,g:[["mul",3,-1,{lock:56}],["add",12,1]]},{t:"w",d:78,hp:44,speed:4},{t:"g",d:100,g:[["cyc",0,-1,{seq:rv}],["add",-10,1]]},{t:"m",d:122,count:5,hp:12},{t:"g",d:142,g:[["add",8,-1],["add",12,1,{lock:30}]]},{t:"w",d:166,hp:46,speed:4.2,phase:0},{t:"w",d:168,hp:46,speed:4.2,phase:Math.PI},{t:"m",d:188,count:5,hp:12},{t:"g",d:208,g:[["add",16,-1,{lock:34}],["add",8,1]]}]}];function Ta(n){if(n<=eo.length)return eo[n-1];let e=Math.floor((n-6)/5)+1,t=eo[(n-6)%5],i=1+.22*e;return Object.assign({},t,{name:t.name+" \xB7 \u65E0\u5C3D "+n,boss:t.boss+" Lv"+n,hp:Math.round(t.hp*Math.pow(2.2,e)),speed:Math.min(13,t.speed+.4*e),armor:Math.max(t.armor,2),weakWindow:Math.max(.76,t.weakWindow-.04*e),missLose:t.missLose+2*e,meteors:t.meteors.length?t.meteors:[1.45,4.05],intro:null,items:t.items.map(s=>s.t==="b"||s.t==="w"||s.t==="m"?Object.assign({},s,{hp:Math.round(s.hp*i)}):Object.assign({},s,{spd:s.spd?s.spd*Math.min(1.4,i):0,g:s.g.map(r=>{let o=r[3]&&r[3].lock?Object.assign({},r[3],{lock:Math.round(r[3].lock*i)}):r[3];return[r[0],r[0]==="add"&&r[1]<0?Math.round(r[1]*i):r[1],r[2],o]})}))})}function Ec(n){return Sa[n.theme%Sa.length]}function $u(n){let e=0,t=n;n>=Cn.KING_AT&&(e=1,t-=Cn.KING_UNIT);let i=0;return t>=Cn.LION_AT&&(i=Math.floor((t-Cn.ESCORT)/Cn.LION_UNIT)),t-=i*Cn.LION_UNIT,{king:e,lions:i,white:t}}function es(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Gt,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ju(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let g=0;g<o[h].length;++g)p.push(o[h][g][f]);let x=ju(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function ju(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new e(r),a=0;for(let c=0;c<n.length;++c)o.set(n[c].array,a),a+=n[c].array.length;let l=new Lt(o,t,i);return s!==void 0&&(l.gpuType=s),l}var ws='"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",sans-serif',io='"Arial Black","Helvetica Neue","PingFang SC","Microsoft YaHei",sans-serif';function sn(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function un(n,e){let t=new Xr(n);return t.colorSpace=qt,e&&e.repeat&&(t.wrapS=t.wrapT=Zn),t.anisotropy=4,t}function Aa(n,e,t){let i=n*374761393+e*668265263+t*2147483647|0;return i=(i^i>>>13)*1274126177,((i^i>>>16)>>>0)/4294967295}function ov(n,e,t,i){let s=Math.floor(n),r=Math.floor(e),o=n-s,a=e-r,l=o*o*(3-2*o),c=a*a*(3-2*a),h=g=>i?(g%i+i)%i:g,u=Aa(h(s),r,t),f=Aa(h(s+1),r,t),p=Aa(h(s),r+1,t),x=Aa(h(s+1),r+1,t);return u+(f-u)*l+(p-u)*c+(u-f-p+x)*l*c}function so(n,e,t,i,s){let r=0,o=.5,a=1;for(let l=0;l<t;l++)r+=o*ov(n*a,e*a,i+l*17,s?s*a:0),o*=.5,a*=2;return r}function mi(){let n=sn(128,128),e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.2,"rgba(255,245,215,0.8)"),t.addColorStop(.5,"rgba(255,210,140,0.22)"),t.addColorStop(1,"rgba(255,190,110,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),un(n)}function Qu(){let n=sn(64,64),e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(40,0,10,0.55)"),t.addColorStop(.6,"rgba(40,0,10,0.25)"),t.addColorStop(1,"rgba(40,0,10,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),un(n)}function Ra(n){let i=sn(256,128),s=i.getContext("2d"),r=s.createImageData(256,128);for(let o=0;o<128;o++)for(let a=0;a<256;a++){let l=a/256,c=o/128,h=(l-.5)*2,u=(c-.62)*2.4,f=Math.max(0,1-Math.sqrt(h*h*.9+u*u)),p=so(l*5,c*3,5,n),x=Math.max(0,p*1.45-.55+f*.9-.42)*f*2.2;x=Math.min(1,x);let g=.62+.38*(1-c)+(p-.5)*.3,m=(o*256+a)*4;r.data[m]=255*Math.min(1,g*1),r.data[m+1]=255*Math.min(1,g*.86),r.data[m+2]=255*Math.min(1,g*.9),r.data[m+3]=255*x}return s.putImageData(r,0,0),un(i)}function ef(){let e=sn(256,256),t=e.getContext("2d"),i=t.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=so(o/256*6,r/256*6,5,7,6),l=Math.min(1,Math.max(0,(a-.3)*1.8)),c=(r*256+o)*4;i.data[c]=i.data[c+1]=i.data[c+2]=255*l,i.data[c+3]=255}t.putImageData(i,0,0);let s=new Xr(e);return s.wrapS=s.wrapT=Zn,s}function tf(){let n=sn(512,512),e=n.getContext("2d");e.fillStyle="#9e0f1d",e.fillRect(0,0,512,512);for(let t=0;t<6;t++)for(let i=0;i<6;i++){let s=32+t*75,r=i*85.33,o=so(t*1.7,i*1.3,2,3),a=168+o*30;e.fillStyle="rgb("+a+","+(18+o*10)+","+(32+o*6)+")",e.fillRect(s+3,r+3,69,79),e.strokeStyle="rgba(255,196,90,0.28)",e.lineWidth=2,e.strokeRect(s+3,r+3,69,79)}e.fillStyle="#e8a93a",e.fillRect(0,0,22,512),e.fillRect(490,0,22,512),e.fillStyle="#7a0812";for(let t=0;t<512;t+=32)e.fillRect(6,t+6,10,4),e.fillRect(6,t+6,4,14),e.fillRect(496,t+6,10,4),e.fillRect(502,t+6,4,14);e.fillStyle="rgba(255,214,120,0.18)",e.font="900 60px "+ws,e.textAlign="center",e.textBaseline="middle",e.fillText("\u798F",145,128),e.fillText("\u798F",370,384),e.fillStyle="rgba(255,220,120,0.55)";for(let t=16;t<512;t+=64)e.beginPath(),e.arc(256,t+16,6,0,Math.PI*2),e.fill();return un(n,{repeat:!0})}function av(n,e,t,i,s,r,o){let a=t,l=i;for(let c=0;c<s;c++){let h=l*.42;if(n.fillStyle=r,n.fillRect(e-l*.32,a-h,l*.64,h),n.beginPath(),n.moveTo(e-l*.62,a-h+4),n.quadraticCurveTo(e-l*.42,a-h-2,e-l*.3,a-h-l*.16),n.lineTo(e+l*.3,a-h-l*.16),n.quadraticCurveTo(e+l*.42,a-h-2,e+l*.62,a-h+4),n.lineTo(e+l*.4,a-h+l*.06),n.lineTo(e-l*.4,a-h+l*.06),n.closePath(),n.fill(),o){n.fillStyle=o;let u=Math.max(1,Math.floor(l/14));for(let f=0;f<u;f++){let p=e-l*.24+(f+.5)*(l*.48/u);n.fillRect(p-2,a-h*.68,4,h*.36)}n.fillStyle=r}a-=h+l*.14,l*=.78}n.fillRect(e-1.5,a-l*.6,3,l*.6)}function nf(n){let i=sn(2048,256),s=i.getContext("2d"),r=n===0,o=r?"rgba(255,0,0,0.85)":"rgba(255,0,0,1)",a=r?"rgba(255,140,0,0.85)":"rgba(255,255,0,1)",l=252;s.fillStyle=o,s.beginPath(),s.moveTo(0,256);for(let h=0;h<=2048;h+=16)s.lineTo(h,l-18-so(h/140,n*3,3,11+n)*(r?50:34));s.lineTo(2048,256),s.closePath(),s.fill();let c=r?5:9;for(let h=40;h<2008;){c=(c*9301+49297)%233280;let u=c/233280,f=r?46+u*50:60+u*70,p=r?2+Math.floor(u*4):1+Math.floor(u*3.2);u>.18&&av(s,h,l-8,f,p,o,a),h+=f*(r?1.15:1.5)+u*60}if(!r)for(let h=30;h<2048;h+=38+h%7*6){let u=l-30-so(h/140,3,3,12)*34;s.fillStyle="rgba(255,190,0,1)",s.beginPath(),s.ellipse(h,u+12,4,5,0,0,Math.PI*2),s.fill()}return un(i)}function sf(){let n=sn(256,128),e=n.getContext("2d");e.lineCap="round",e.lineJoin="round";let t=(i,s)=>{e.strokeStyle=i,e.lineWidth=s,e.beginPath(),e.arc(86,66,30,Math.PI*.15,Math.PI*1.95),e.arc(74,70,13,Math.PI*1.95,Math.PI*.9,!0),e.stroke(),e.beginPath(),e.arc(150,58,24,Math.PI*1,Math.PI*2.3),e.stroke(),e.beginPath(),e.arc(196,74,16,Math.PI*1.2,Math.PI*2.4),e.stroke(),e.beginPath(),e.moveTo(24,104),e.bezierCurveTo(90,118,160,96,236,102),e.stroke()};return e.fillStyle="rgba(255,236,200,0.0)",t("rgba(255,214,140,0.5)",14),t("rgba(255,236,190,0.95)",5),un(n)}function rf(n,e,t){let i=n.getContext("2d"),s=n.width,r=n.height;i.clearRect(0,0,s,r),i.textAlign="center",i.textBaseline="middle";let o=Math.floor(r*.78);for(i.font="900 "+o+"px "+io;i.measureText(e).width>s*.9&&o>40;)o-=6,i.font="900 "+o+"px "+io;let a=t==="bad"?"#4a0008":t==="gold"?"#5a2a00":"#06245a",l=r*.53;i.lineJoin="round",i.lineWidth=o*.2,i.strokeStyle="rgba(0,0,0,0.35)",i.strokeText(e,s/2+o*.03,l+o*.05),i.strokeStyle=a,i.strokeText(e,s/2,l);let c=i.createLinearGradient(0,l-o*.45,0,l+o*.45);t==="gold"?(c.addColorStop(0,"#fffbe6"),c.addColorStop(.55,"#ffe07a"),c.addColorStop(1,"#ffb52e")):t==="bad"?(c.addColorStop(0,"#ffffff"),c.addColorStop(1,"#ffd3cf")):(c.addColorStop(0,"#ffffff"),c.addColorStop(1,"#d8f3ff")),i.fillStyle=c,i.fillText(e,s/2,l)}function ro(n,e){let t=n.getContext("2d"),i=n.width,s=n.height;t.clearRect(0,0,i,s),t.textAlign="center",t.textBaseline="middle";let r=Math.floor(s*.7);t.font="900 "+r+"px "+io,t.lineJoin="round",t.lineWidth=r*.22,t.strokeStyle="#4a0008";let o=String(Math.max(0,Math.ceil(e)));t.strokeText(o,i/2,s*.54),t.fillStyle="#ffe9a0",t.fillText(o,i/2,s*.54)}var pr=new ft().makeScale(0,0,0);function Pn(n,e,t,i,s,r,o,a,l,c,h){let u=n.index?n.toNonIndexed():n.clone();u.deleteAttribute("uv");let f=new ft().compose(new L(t,i,s),new Yt().setFromEuler(new si(l||0,c||0,h||0)),new L(r||1,o||r||1,a||r||1));u.applyMatrix4(f);let p=new ge(e),x=u.attributes.position.count,g=new Float32Array(x*3);for(let m=0;m<x;m++)g[m*3]=p.r,g[m*3+1]=p.g,g[m*3+2]=p.b;return u.setAttribute("color",new Lt(g,3)),u}function lv(){let n=t=>new $t(t,12,9),e=[Pn(n(.48),14161964,0,.55,0,1,.9,.95),Pn(n(.3),16752704,0,.48,.32,1,.9,.6),Pn(n(.4),14161964,0,1.12,.12,1.1,.95,1),Pn(n(.24),16756832,0,.98,.44,1.2,.7,.8),Pn(n(.09),16773232,.16,1.22,.42),Pn(n(.09),16773232,-.16,1.22,.42),Pn(new It(.22,.06,.06),2753544,.16,1.34,.44,1,1,1,0,0,-.4),Pn(new It(.22,.06,.06),2753544,-.16,1.34,.44,1,1,1,0,0,.4),Pn(new Tt(.09,.4,6),16761402,.26,1.5,.05,1,1,1,0,0,-.5),Pn(new Tt(.09,.4,6),16761402,-.26,1.5,.05,1,1,1,0,0,.5),Pn(new Tt(.06,.16,5),16777215,.12,.86,.5,1,1,1,Math.PI,0,0),Pn(new Tt(.06,.16,5),16777215,-.12,.86,.5,1,1,1,Math.PI,0,0),Pn(n(.16),14161964,.3,.15,.12,1,.6,1.3),Pn(n(.16),14161964,-.3,.15,.12,1,.6,1.3)];for(let t=0;t<7;t++){let i=t/7*Math.PI*2;e.push(Pn(new Tt(.12,.42,5),t%2?16761402:16738848,Math.cos(i)*.36,1.12+Math.sin(i)*.32,-.18,1,1,1,0,0,i-Math.PI/2))}return es(e)}function cv(){let n=sn(256,64),e=n.getContext("2d");e.fillStyle="rgba(255,40,20,0.55)",e.fillRect(0,0,256,64),e.fillStyle="rgba(40,0,0,0.6)";for(let i=-64;i<300;i+=32)e.beginPath(),e.moveTo(i,64),e.lineTo(i+16,64),e.lineTo(i+48,0),e.lineTo(i+32,0),e.closePath(),e.fill();e.fillStyle="rgba(255,220,120,0.95)",e.fillRect(0,0,256,5),e.fillRect(0,59,256,5);let t=un(n);return t.wrapS=Zn,t}function of(n,e,t,i){let s={wheels:[],minions:[],waves:[],meteors:[]},r=new Ft(1,1),o=mi();function a(R,F){let H=sn(256,128),z=un(H),Y=new Re(r,new rt({map:z,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return Y.scale.set(R,F,1),e.add(Y),{mesh:Y,canvas:H,tex:z,shown:-1}}function l(R,F){let H=Math.max(0,Math.ceil(F));H!==R.shown&&(R.shown=H,ro(R.canvas,H),R.tex.needsUpdate=!0)}function c(R){e.remove(R.mesh),R.tex.dispose(),R.mesh.material.dispose()}let h=cv(),u=new pt(.72,.72,.55,18);u.rotateX(Math.PI/2);let f=new _t({color:13111338,roughness:.45,metalness:.2,emissive:3802112}),p=new Tt(.13,.5,6),x=new pt(.28,.28,.62,12);x.rotateX(Math.PI/2);let g=new pt(.04,.04,.5,5);function m(R){let F={d:R.d,hp:R.hp,maxHp:R.hp,speed:R.speed||3,phase:R.phase!=null?R.phase:Math.random()*6.28,x:0,alive:!0,cd:0,jelly:0},H=new bt,z=new bt;z.add(new Re(u,f)),z.add(new Re(x,i.goldMat));for(let w=0;w<10;w++){let Z=w/10*Math.PI*2,I=new Re(p,i.goldMat);I.position.set(Math.cos(Z)*.86,Math.sin(Z)*.86,0),I.rotation.z=Z-Math.PI/2,z.add(I)}let Y=new Re(g,i.goldMat);Y.position.set(0,0,.5),Y.rotation.x=Math.PI/2,z.add(Y),z.position.y=.92,H.add(z),H.position.z=-F.d,n.add(H);let te=new Re(new Ft(8-.2,1.9),new rt({map:h,transparent:!0,depthWrite:!1,opacity:.7}));return te.rotation.x=-Math.PI/2,te.position.set(0,.035,-F.d),te.renderOrder=2,n.add(te),F.group=H,F.rot=z,F.band=te,F.label=a(1.5,.75),l(F.label,F.hp),F}let d=16,y=new tn(lv(),new _t({vertexColors:!0,roughness:.5,metalness:.1,emissive:3803136,emissiveIntensity:.6}),d);y.frustumCulled=!1;for(let R=0;R<d;R++)y.setMatrixAt(R,pr);n.add(y);let v=new tn(new Ft(1,1),new rt({map:o,color:new ge(1.2,.3,.05),transparent:!0,depthWrite:!1,blending:Ht}),d);v.frustumCulled=!1;for(let R=0;R<d;R++)v.setMatrixAt(R,pr);n.add(v);let b=[];for(let R=0;R<d;R++)b.push({alive:!1,idx:R});function P(R){let F=R.count;for(let H=0;H<F;H++){let z=b.find(Y=>!Y.alive);if(!z)break;z.alive=!0,z.hp=z.maxHp=R.hp,z.x=(F===1?0:(H/(F-1)-.5)*2*3)+(Math.random()-.5)*.3,z.z=-R.d-Math.random()*1.2,z.ph=Math.random()*6.28,z.spd=5.2+Math.random()*.8,z.flash=0,z.label=a(1.1,.55),l(z.label,z.hp),s.minions.push(z)}}s.killMinion=function(R,F){R.alive=!1,y.setMatrixAt(R.idx,pr),v.setMatrixAt(R.idx,pr),R.label&&c(R.label),R.label=null;let H=s.minions.indexOf(R);H>=0&&s.minions.splice(H,1),t.burst(R.x,1,R.z,F?36:24,F?[[1.6,1.1,.35],[1.4,.3,.08],[1.4,1.35,1.25]]:[[1.4,.2,.05],[1.5,.5,.1]],7,.5,.7,3),F&&t.coinRain(R.x,1,R.z,6,4)},s.damageMinion=function(R,F){return R.hp-=F,R.flash=1,R.hp<=0?(s.killMinion(R,!0),!0):(l(R.label,R.hp),!1)},s.damageWheel=function(R,F){return R.hp-=F,R.jelly=1,R.hp<=0?(R.alive=!1,n.remove(R.group),R.band.visible=!1,c(R.label),R.label=null,t.burst(R.x,1,-R.d,70,[[1.6,1.1,.35],[1.5,.3,.06],[1.4,1.35,1.25]],10,.6,.9,5),t.coinRain(R.x,1,-R.d,16,6),!0):(l(R.label,R.hp),!1)};let A=new $i(.88,1,56);A.rotateX(-Math.PI/2);let C=new cr(1,40);C.rotateX(-Math.PI/2);let k=new $t(.7,16,12);for(let R=0;R<3;R++){let F=new bt,H=new Re(C,new rt({color:new ge(.35,0,0),transparent:!0,opacity:.55,depthTest:!1,depthWrite:!1,toneMapped:!1})),z=new Re(A,new rt({color:new ge(1,.45,.05),transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),Y=new Re(C,new rt({color:new ge(.85,.12,.02),transparent:!0,opacity:.6,depthTest:!1,depthWrite:!1,toneMapped:!1}));[H,z,Y].forEach(w=>{w.renderOrder=16,w.position.y=.08}),F.add(H,z,Y),F.visible=!1,n.add(F);let te=new Re(k,new rt({color:new ge(2.2,.8,.15)}));te.visible=!1,n.add(te),s.meteors.push({g:F,disc:H,ring:z,fill:Y,ball:te,active:!1})}s.meteor=function(R,F,H,z,Y){let te=s.meteors.find(w=>!w.active);te&&(te.active=!0,te.t=0,te.x=R,te.z=F,te.R=H,te.tell=z,te.onImpact=Y,te.g.position.set(R,0,F),te.g.scale.setScalar(H),te.g.visible=!0,te.ball.visible=!1)},s.clearMeteors=function(){s.meteors.forEach(R=>{R.active=!1,R.g.visible=!1,R.ball.visible=!1})},s.build=function(R){s.clear(),R.items.forEach(F=>{F.t==="w"?s.wheels.push(m(F)):F.t==="m"&&s.waves.push({d:F.d,count:F.count,hp:F.hp,spawned:!1})})},s.clear=function(){s.wheels.forEach(R=>{n.remove(R.group),n.remove(R.band),R.label&&c(R.label)}),s.minions.slice().forEach(R=>{R.alive=!1,y.setMatrixAt(R.idx,pr),v.setMatrixAt(R.idx,pr),R.label&&c(R.label),R.label=null}),y.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0,s.wheels=[],s.minions=[],s.waves=[],s.clearMeteors()};let _=new ft,S=new Yt,B=new si,W=new L,oe=new L,U=4-.95;return s.update=function(R,F,H,z,Y,te){for(let w of s.wheels){if(!w.alive)continue;let Z=Math.sin(H*(w.speed/U)+w.phase)*U,I=Math.cos(H*(w.speed/U)+w.phase)*w.speed;w.x=Z,w.cd=Math.max(0,w.cd-R),w.jelly=Math.max(0,w.jelly-R*5),w.group.position.x=Z,w.rot.rotation.z=-Z/.86;let ee=1+Math.sin(w.jelly*14)*w.jelly*.15;w.rot.scale.set(ee,ee,ee),w.band.material.opacity=.45+Math.sin(F*9)*.2,w.band.material.map.offset.x=-F*.8,Math.random()<R*30&&t.burst(Z-Math.sign(I)*.4,1+Math.random()*.6,-w.d,1,[[1.8,.8,.15],[1.6,1.2,.4]],3,.18,.35,2,.4);let ne=w.label.mesh;ne.position.set(Z,2.35,-w.d+.3);let ce=te.position.distanceTo(W.set(Z,1,-w.d));ne.material.opacity=1-mn.smoothstep(ce,60,90),ne.visible=ne.material.opacity>.01&&-w.d<te.position.z-1}for(let w of s.waves)!w.spawned&&Y&&z>=w.d-52&&(w.spawned=!0,P(w),s.onWave&&s.onWave(w));for(let w of s.minions){Y&&(w.z+=w.spd*R),w.ph+=R*11,w.flash=Math.max(0,w.flash-R*6);let Z=Math.abs(Math.sin(w.ph));B.set(-.15-Z*.1,Math.PI*0+Math.sin(w.ph*.5)*.15,Math.sin(w.ph)*.12),S.setFromEuler(B);let I=1.05*(1+w.flash*.15);_.compose(W.set(w.x,Z*.55,w.z),S,oe.set(I*(1+(1-Z)*.12),I*(.9+Z*.18),I)),y.setMatrixAt(w.idx,_),S.setFromEuler(B.set(-Math.PI/2,0,0)),_.compose(W.set(w.x,.06,w.z),S,oe.set(2.2,2.2,1)),v.setMatrixAt(w.idx,_);let ee=w.label.mesh;ee.position.set(w.x,2.1+Z*.55,w.z+.3);let ne=te.position.distanceTo(W.set(w.x,1,w.z));ee.material.opacity=1-mn.smoothstep(ne,60,90)}y.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0;for(let w of s.meteors){if(!w.active)continue;w.t+=R;let Z=Math.min(1,w.t/w.tell);if(w.ring.scale.setScalar(1),w.fill.scale.setScalar(Math.max(.01,Z)),w.disc.material.opacity=.5+Math.sin(F*24)*.12,w.ring.material.color.setRGB(1,.45+Math.sin(F*24)*.2,.05),w.t>w.tell-.28){let I=Math.min(1,(w.t-(w.tell-.28))/.28);w.ball.visible=!0,w.ball.position.set(w.x+(1-I)*6,26*(1-I)+.6,w.z-(1-I)*10),t.burst(w.ball.position.x,w.ball.position.y,w.ball.position.z,3,[[2,.7,.1],[1.6,.3,.05]],2,.5,.4,0,.6)}w.t>=w.tell&&(w.active=!1,w.g.visible=!1,w.ball.visible=!1,w.onImpact&&w.onImpact(w))}},s}var mr=new ge(5904454),oo=new L(.1,.085,-1).normalize(),hv=`
varying vec3 vDir;
void main() {
  vDir = normalize((modelMatrix * vec4(position, 1.0)).xyz - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  gl_Position.z = gl_Position.w;
}`,uv=`
uniform vec3 uMoonDir;
uniform vec3 uFog;
uniform float uTime;
uniform vec3 uTop;
uniform vec3 uMid;
uniform vec3 uLow;
uniform vec3 uHor;
uniform vec3 uGlow;
varying vec3 vDir;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
void main() {
  vec3 d = normalize(vDir);
  float e = d.y;
  vec3 top = uTop;
  vec3 mid = uMid;
  vec3 low = uLow;
  vec3 hor = uHor;
  vec3 col = mix(hor, low, smoothstep(0.0, 0.05, e));
  col = mix(col, mid, smoothstep(0.04, 0.22, e));
  col = mix(col, top, smoothstep(0.2, 0.65, e));
  col = mix(uFog, col, smoothstep(-0.03, 0.004, e));
  float m = max(0.0, dot(d, uMoonDir));
  col += uGlow * (pow(m, 18.0) * 0.16 + pow(m, 120.0) * 0.3);
  // \u7A00\u758F\u661F\u70B9
  vec2 sp = d.xz / max(0.2, d.y + 0.35) * 90.0;
  vec2 cell = floor(sp);
  float r = h21(cell);
  float star = step(0.985, r) * smoothstep(0.5, 0.0, length(fract(sp) - 0.5)) * smoothstep(0.12, 0.4, e);
  star *= 0.6 + 0.4 * sin(uTime * 2.0 + r * 40.0);
  col += vec3(1.0, 0.9, 0.8) * star * 0.9;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`,fv=`
uniform vec3 uMoonA;
uniform vec3 uMoonB;
varying vec2 vUv;
float hh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hh(i), hh(i+vec2(1,0)), f.x), mix(hh(i+vec2(0,1)), hh(i+vec2(1,1)), f.x), f.y); }
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float disc = 1.0 - smoothstep(0.995 - fwidth(r) * 1.5, 0.995, r);
  float n = vn(p * 3.2 + 4.0) * 0.6 + vn(p * 7.0) * 0.3 + vn(p * 15.0) * 0.1;
  float mare = smoothstep(0.42, 0.7, n);
  vec3 c = mix(uMoonA, uMoonB, mare * 0.6);
  c *= 1.0 - pow(r, 4.0) * 0.18;
  float halo = pow(max(0.0, 1.0 - (r - 1.0) / 0.5), 4.0) * step(1.0, r) * 0.22;
  vec3 col = c * disc + vec3(1.0, 0.7, 0.4) * halo;
  float a = max(disc, halo);
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}`,dv=`
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,pv=`
uniform sampler2D uNoise;
uniform float uTime;
uniform vec3 uFog;
uniform vec3 uMoonDir;
uniform vec3 uDeep;
uniform vec3 uLit;
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  vec2 uv = vWorld.xz * 0.012;
  float a = texture2D(uNoise, uv + vec2(uTime * 0.004, uTime * 0.01)).r;
  float b = texture2D(uNoise, uv * 2.3 - vec2(uTime * 0.008, -uTime * 0.006)).r;
  float n = a * 0.65 + b * 0.35;
  vec3 deep = uDeep;
  vec3 lit = uLit;
  vec3 col = mix(deep, lit, smoothstep(0.25, 0.85, n));
  vec3 v = normalize(vWorld - cameraPosition);
  vec3 refl = reflect(v, vec3(0.0, 1.0, 0.0));
  float glint = pow(max(0.0, dot(refl, uMoonDir)), 30.0);
  col += mix(uLit, vec3(1.0, 0.85, 0.6), 0.5) * glint * smoothstep(0.45, 0.9, n) * 0.9;
  float dist = length(vWorld.xz - cameraPosition.xz);
  float f = smoothstep(30.0, 230.0, dist);
  col = mix(col, uFog, f);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;function mv(){let e=sn(1024,1024),t=e.getContext("2d"),i=1024/2,s=t.createRadialGradient(i,i,0,i,i,i);s.addColorStop(0,"#c8202e"),s.addColorStop(.7,"#a10f1f"),s.addColorStop(1,"#6a0814"),t.fillStyle=s,t.fillRect(0,0,1024,1024),t.strokeStyle="#f2b843",t.lineWidth=14,[.96,.8,.5,.26].forEach(r=>{t.beginPath(),t.arc(i,i,i*r,0,Math.PI*2),t.stroke()}),t.fillStyle="rgba(255,200,90,0.85)";for(let r=0;r<8;r++){t.save(),t.translate(i,i),t.rotate(r/8*Math.PI*2);for(let o=0;o<3;o++){let a=-i*.66+o*26;(r+o)%3===0?(t.fillRect(-60,a,50,14),t.fillRect(10,a,50,14)):t.fillRect(-60,a,120,14)}t.restore()}t.fillStyle="#ffd56a";for(let r=0;r<64;r++)t.save(),t.translate(i,i),t.rotate(r/64*Math.PI*2),t.fillRect(-6,-i*.92,12,34),t.restore();return t.fillStyle="rgba(255,220,140,0.9)",t.font="900 210px "+ws,t.textAlign="center",t.textBaseline="middle",t.fillText("\u798F",i,i+8),un(e)}function af(n,e){let t={arenaZ:-180},i=Math.min(8,e.capabilities.getMaxAnisotropy());n.fog=new ha(mr,42,215);let s=new pa(16767176,4852780,1.35);n.add(s);let r=new Yr(16773342,1.9);r.position.set(-5,12,10),n.add(r),n.add(r.target);let o=new Yr(16762512,2);o.position.copy(oo).multiplyScalar(50),n.add(o),n.add(o.target),t.key=r,t.rim=o;let a=new wt({vertexShader:hv,fragmentShader:uv,uniforms:{uMoonDir:{value:oo},uFog:{value:mr},uTime:{value:0},uTop:{value:new L},uMid:{value:new L},uLow:{value:new L},uHor:{value:new L},uGlow:{value:new L(1,.6,.3)}},side:yn,depthWrite:!1,fog:!1}),l=new Re(new $t(500,48,24),a);l.renderOrder=-20,l.frustumCulled=!1,n.add(l);let c=new bt;n.add(c);let h=420,u=h*Math.tan(mn.degToRad(6.2)),f=new Re(new Ft(u*3,u*3),new wt({vertexShader:"varying vec2 vUv; void main(){ vUv = (uv - 0.5) * 1.5 + 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:fv,uniforms:{uMoonA:{value:new L(1.05,.8,.46)},uMoonB:{value:new L(.88,.56,.28)}},transparent:!0,depthWrite:!1,fog:!1}));f.position.copy(oo).multiplyScalar(h),f.lookAt(0,0,0),f.renderOrder=-19,c.add(f);let p=[];[[360,0,8.2],[310,1,6]].forEach(([re,J,Ce])=>{let me=re*Math.tan(mn.degToRad(Ce)),Ie=nf(J);Ie.wrapS=Zn,Ie.repeat.set(J?1.3:1.7,1);let De=new pt(re,re,me,64,1,!0,Math.PI-1.25,2.5),Ae=new Re(De,new wt({uniforms:{map:{value:Ie},uSil:{value:new ge},uLit:{value:new ge}},vertexShader:"varying vec2 vUv; uniform sampler2D map; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform sampler2D map; uniform vec3 uSil; uniform vec3 uLit; varying vec2 vUv; void main(){ vec2 uv = vUv * vec2("+(J?"1.3":"1.7")+", 1.0); vec4 t = texture2D(map, uv); gl_FragColor = vec4(mix(uSil, uLit * 1.4, t.g), t.a); }",transparent:!0,depthWrite:!1,side:Rn}));Ae.userData.layer=J,Ae.position.y=me/2-re*Math.tan(mn.degToRad(1.6)),Ae.renderOrder=-18+J,c.add(Ae),p.push(Ae)});let x=[Ra(3),Ra(11),Ra(29)],g=[],m=[[-.34,2,280,170,11561626,.85],[.42,1.2,270,190,10508940,.8],[.05,.4,250,220,9059952,.7],[-.7,6.5,300,150,4858968,.5],[.75,8.5,320,160,3807820,.45],[.3,11.5,340,110,9067128,.32],[-.15,15.5,360,140,2757688,.4]],d=[1,.92,.78,.5,.42,.7,.32];m.forEach((re,J)=>{let Ce=re[3],me=new Re(new Ft(Ce,Ce*.42),new rt({map:x[J%3],transparent:!0,depthWrite:!1,fog:!1,color:re[4],opacity:re[5]})),Ie=re[0],De=mn.degToRad(re[1]);me.userData={az:Ie,el:De,dist:re[2],drift:(J%2?1:-1)*(.0016+J*3e-4),bright:d[J]},me.renderOrder=-16+(re[2]<300?2:0),c.add(me),g.push(me)});let y=sf(),v=[];[[-.5,4.2,190,34],[.55,6.5,200,28],[-.2,9.5,230,24]].forEach((re,J)=>{let Ce=new Re(new Ft(re[3],re[3]*.5),new rt({map:y,transparent:!0,depthWrite:!1,fog:!1,opacity:.7}));Ce.userData={az:re[0],el:mn.degToRad(re[1]),dist:re[2],drift:(J%2?-1:1)*.004},Ce.renderOrder=-13,c.add(Ce),v.push(Ce)});function b(re,J){let Ce=re.userData,me=Ce.az+Math.sin(J*Ce.drift*6)*.03+J*Ce.drift*.2,Ie=new L(Math.sin(me),Math.tan(Ce.el),-Math.cos(me));re.position.copy(Ie).multiplyScalar(Ce.dist),re.lookAt(0,re.position.y,0)}g.concat(v).forEach(re=>b(re,0));let P=new wt({vertexShader:dv,fragmentShader:pv,uniforms:{uNoise:{value:ef()},uTime:{value:0},uFog:{value:mr},uMoonDir:{value:oo},uDeep:{value:new L},uLit:{value:new L}},fog:!1}),A=new Re(new Ft(900,900,1,1),P);A.rotation.x=-Math.PI/2,A.position.y=-16,A.renderOrder=-12,n.add(A);let C=new pt(.55,.4,1.1,6,1),k=new rt({color:new ge(1.25,.42,.12),fog:!1}),_=90,S=46,B=.4,W=new tn(C,k,_);W.frustumCulled=!1;let oe=[];for(let re=0;re<_;re++){let J=re%2?1:-1;oe.push({x:J*(9+Math.random()*40),y:2+Math.random()*32,z:20-Math.random()*240,s:.6+Math.random()*.9,ph:Math.random()*6.28,v:.35+Math.random()*.5})}n.add(W);let U=mi(),R=new tn(new Ft(1,1),new rt({map:U,color:16747072,transparent:!0,blending:Ht,depthWrite:!1,fog:!1,opacity:.42}),_);R.frustumCulled=!1,n.add(R);let F=tf();F.anisotropy=i;let H=new _t({map:F,roughness:.55,metalness:.08}),z=new _t({color:5899796,roughness:.7}),Y=new _t({color:16761418,metalness:.7,roughness:.34,emissive:2757120,emissiveIntensity:.5}),te=new _t({color:12062751,roughness:.42,metalness:.1}),w=new _t({color:16726570,emissive:new ge(1,.28,.08),emissiveIntensity:1.25,roughness:.6}),Z=new _t({color:14721072,metalness:.35,roughness:.55});t.mats={goldMat:Y,lacquer:te,lampMat:w};let I=new bt;n.add(I);let ee=new It(.16,.6,.16),ne=new It(.14,.12,1),ce=new pt(.16,.2,2.6,8),q=new pt(.3,.22,.18,8),Me=new $t(.42,16,12);Me.scale(1,.85,1);let G=new pt(.22,.22,.1,10),se=new It(.7,.08,.08),de=new Tt(.08,.4,6),O=new bt,$=new _t({map:mv(),roughness:.5,metalness:.1});$.map.anisotropy=i;let N=new Re(new pt(10.5,10,.8,64),[z,$,z]);N.position.y=-.4,O.add(N);let K=new Re(new Zt(10.45,.16,8,96),new rt({color:new ge(1.5,.95,.35),fog:!0}));K.rotation.x=Math.PI/2,K.position.y=.02,O.add(K);let ue=new Re(new Tt(10,6,32,1,!0),z);ue.rotation.x=Math.PI,ue.position.y=-3.8,O.add(ue);for(let re=0;re<10;re++){let J=re/10*Math.PI*2+Math.PI/10;if(Math.abs(Math.sin(J))<.35&&Math.cos(J)>0)continue;let Ce=new bt,me=new Re(ce,te);me.position.y=1.3,Ce.add(me);let Ie=new Re(q,Y);Ie.position.y=2.65,Ce.add(Ie);let De=new Re(Me,w);De.position.y=3.2,Ce.add(De),Ce.position.set(Math.sin(J)*10,0,Math.cos(J)*10),O.add(Ce)}n.add(O),t.arena=O,t.buildTrack=function(re){for(;I.children.length;){let ht=I.children.pop();ht.isInstancedMesh&&ht.dispose(),ht.geometry&&ht.userData.own&&ht.geometry.dispose()}let J=-(re.bossD+5);t.arenaZ=J,O.position.set(0,0,J);let Ce=34,me=J+9,Ie=Ce-me,De=new It(8,.6,Ie),Ae=new Re(De,[z,z,H,z,z,z]);Ae.userData.own=!0,F.repeat.set(1,Ie/8),Ae.position.set(0,-.3,(Ce+me)/2),I.add(Ae);let Qe=new It(.12,.12,Ie);[-1,1].forEach(ht=>{let Nt=new Re(Qe,Z);Nt.userData.own=!0,Nt.position.set(ht*(4+.02),-.06,(Ce+me)/2),I.add(Nt);let ut=new Re(Qe,Z);ut.position.set(ht*(4+.02),-.58,(Ce+me)/2),I.add(ut)});let dt=2.4,Dt=Math.floor(Ie/dt),it=new tn(ee,te,Dt*2),xe=new tn(ne,Z,Dt*2),D=new ft,we=0;for(let ht=0;ht<Dt;ht++){let Nt=Ce-ht*dt;for(let ut of[-1,1])D.makeTranslation(ut*(4-.1),.3,Nt),it.setMatrixAt(we,D),D.makeScale(1,1,dt).setPosition(ut*(4-.1),.62,Nt-dt/2),xe.setMatrixAt(we,D),we++}I.add(it,xe);let Te=16,qe=Math.floor(Ie/Te);[[ce,te,0,1.3,0],[q,Y,0,2.65,0],[se,Y,-.3,2.55,0],[G,Y,-.6,2.32,0],[Me,w,-.6,1.92,0],[G,Y,-.6,1.55,0],[de,Y,-.6,1.3,0]].forEach(([ht,Nt,ut,an,Fn],go)=>{let xo=new tn(ht,Nt,qe*2),Ls=0;for(let Is=0;Is<qe;Is++){let rs=Ce-6-Is*Te;for(let Ar of[-1,1]){let Rr=Ar*(4+.35)+Ar*ut;go===6?D.makeRotationX(Math.PI).setPosition(Rr,an,rs+Fn):D.makeTranslation(Rr,an,rs+Fn),xo.setMatrixAt(Ls++,D)}}I.add(xo)});let St=new tn(new Ft(1,1),new rt({map:U,color:16738858,transparent:!0,blending:Ht,depthWrite:!1,opacity:.32}),qe*2),Rt=0;for(let ht=0;ht<qe;ht++){let Nt=Ce-6-ht*Te;for(let ut of[-1,1])D.makeScale(2,2,1).setPosition(ut*(4+.35)-ut*.6,1.92,Nt+.5),St.setMatrixAt(Rt++,D)}I.add(St)};let ze=new ft().makeScale(0,0,0),Se=new ft,E=new Yt,M=new L,V=new L,he=300,le=new Gt,ae=new Float32Array(he*4);for(let re=0;re<he*4;re++)ae[re]=Math.random();le.setAttribute("position",new Lt(new Float32Array(he*3),3)),le.setAttribute("aSeed",new Lt(ae,4));let be=new wt({uniforms:{uTime:{value:0},uCam:{value:new L},uBox:{value:new L(34,24,70)},uVel:{value:new L},uSize:{value:.2},uScale:{value:400},uSway:{value:.5},uColor:{value:new ge(1,1,1)},uColor2:{value:new ge(1,1,1)},uFlicker:{value:0},uCount:{value:0}},vertexShader:`
      attribute vec4 aSeed;
      uniform float uTime; uniform vec3 uCam; uniform vec3 uBox; uniform vec3 uVel; uniform float uSize;
      uniform float uScale; uniform float uSway; uniform float uCount;
      varying float vR; varying float vT;
      void main() {
        vR = aSeed.w;
        vec3 p = aSeed.xyz * uBox + uVel * uTime * (0.6 + aSeed.w * 0.8);
        p.x += sin(uTime * (0.8 + aSeed.w) + aSeed.w * 40.0) * uSway;
        p.z += cos(uTime * 0.7 + aSeed.y * 30.0) * uSway * 0.5;
        vec3 anchor = uCam + vec3(0.0, 4.0, -uBox.z * 0.38);
        vec3 q = mod(p - anchor, uBox) - uBox * 0.5 + anchor;
        vec4 mv = viewMatrix * vec4(q, 1.0);
        gl_PointSize = uSize * (0.55 + aSeed.w * 0.9) * uScale / max(0.5, -mv.z);
        vT = uTime;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform vec3 uColor2; uniform float uFlicker;
      varying float vR; varying float vT;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float a = smoothstep(0.5, 0.12, d);
        float fl = mix(1.0, 0.45 + 0.55 * sin(vT * 9.0 + vR * 60.0), uFlicker);
        gl_FragColor = vec4(mix(uColor, uColor2, vR) * fl, a * (0.55 + 0.45 * vR));
      }`,transparent:!0,depthWrite:!1,blending:Ht}),pe=new lr(le,be);pe.frustumCulled=!1,pe.renderOrder=9,n.add(pe);let Pe={none:{count:0},dust:{count:90,vel:[.2,.35,.3],size:.2,sway:.6,c1:[1.2,.8,.35],c2:[1,.55,.2],flicker:.6},snow:{count:300,vel:[-.4,-2.6,.6],size:.42,sway:.9,c1:[.95,1,1.1],c2:[.7,.85,1.05],flicker:0},embers:{count:220,vel:[.3,2.2,.8],size:.3,sway:.7,c1:[1.8,.6,.1],c2:[1.4,.25,.04],flicker:1},goldleaf:{count:200,vel:[.2,-1.3,.4],size:.36,sway:1.1,c1:[1.6,1.15,.4],c2:[1.2,.7,.15],flicker:.8}},Be=(re,J)=>re.set(J[0],J[1],J[2]);return t.applyTheme=function(re){let J=a.uniforms;Be(J.uTop.value,re.sky.top),Be(J.uMid.value,re.sky.mid),Be(J.uLow.value,re.sky.low),Be(J.uHor.value,re.sky.hor),Be(J.uGlow.value,re.glow),mr.set(re.fog),n.fog.color.copy(mr),n.fog.near=re.fogNear,n.fog.far=re.fogFar,Be(f.material.uniforms.uMoonA.value,re.moonA),Be(f.material.uniforms.uMoonB.value,re.moonB),f.scale.setScalar(re.moonScale),Be(P.uniforms.uDeep.value,re.sea.deep),Be(P.uniforms.uLit.value,re.sea.lit),p.forEach(De=>{let Ae=new ge(re.skyline);De.userData.layer===0&&Ae.lerp(mr,.42),De.material.uniforms.uSil.value.copy(Ae),De.material.uniforms.uLit.value.set(re.skylineLit).multiplyScalar(De.userData.layer===0?.6:1)});let Ce=new ge(re.cloud);g.forEach(De=>De.material.color.copy(Ce).multiplyScalar(De.userData.bright)),s.color.set(re.hemi[0]),s.groundColor.set(re.hemi[1]),s.intensity=re.hemi[2],r.color.set(re.keyLight[0]),r.intensity=re.keyLight[1],o.color.set(re.rim[0]),o.intensity=re.rim[1],H.color.set(re.deck),Z.color.set(re.rail),S=re.lanterns,B=re.rise,e.toneMappingExposure=re.exposure;let me=Pe[re.weather]||Pe.none,Ie=be.uniforms;le.setDrawRange(0,me.count),me.count&&(Ie.uVel.value.set(me.vel[0],me.vel[1],me.vel[2]),Ie.uSize.value=me.size,Ie.uSway.value=me.sway,Ie.uColor.value.setRGB(me.c1[0],me.c1[1],me.c1[2]),Ie.uColor2.value.setRGB(me.c2[0],me.c2[1],me.c2[2]),Ie.uFlicker.value=me.flicker),pe.visible=me.count>0,t.theme=re},t.update=function(re,J){a.uniforms.uTime.value=re,P.uniforms.uTime.value=re,be.uniforms.uTime.value=re,be.uniforms.uCam.value.copy(J.position),be.uniforms.uScale.value=e.domElement.height/(2*Math.tan(mn.degToRad(J.fov/2))),l.position.copy(J.position),c.position.set(J.position.x,J.position.y,J.position.z),A.position.x=J.position.x,A.position.z=J.position.z-200,g.forEach(Ce=>b(Ce,re)),v.forEach(Ce=>b(Ce,re)),r.position.set(J.position.x-5,12,J.position.z+6),r.target.position.set(J.position.x,0,J.position.z-12),o.position.copy(oo).multiplyScalar(60).add(J.position),o.target.position.set(J.position.x,0,J.position.z-10);for(let Ce=0;Ce<_;Ce++){let me=oe[Ce];if(me.y+=me.v*.016*B,me.y>44&&(me.y=1),Ce>=S){W.setMatrixAt(Ce,ze),R.setMatrixAt(Ce,ze);continue}me.z>J.position.z+10&&(me.z-=250);let Ie=Math.sin(re*.8+me.ph)*.4;V.set(me.x+Ie,me.y,me.z),E.setFromAxisAngle(M.set(0,0,1),Math.sin(re+me.ph)*.12),M.setScalar(me.s),Se.compose(V,E,M),W.setMatrixAt(Ce,Se),M.setScalar(me.s*4.2),E.copy(J.quaternion),Se.compose(V,E,M),R.setMatrixAt(Ce,Se)}W.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0},t.moon=f,t}var As=new si,Ui=new Yt,ao=new L,gr=new L,gi=new ft,Ts=new ft().makeScale(0,0,0);function $e(n,e,t,i,s,r,o,a,l,c,h){let u=n.index?n.toNonIndexed():n.clone();u.deleteAttribute("uv"),As.set(r||0,o||0,a||0),Ui.setFromEuler(As),gi.compose(ao.set(t,i,s),Ui,gr.set(l||1,c||l||1,h||l||1)),u.applyMatrix4(gi);let f=new ge(e),p=u.attributes.position.count,x=new Float32Array(p*3);for(let g=0;g<p;g++)x[g*3]=f.r,x[g*3+1]=f.g,x[g*3+2]=f.b;return u.setAttribute("color",new Lt(x,3)),u}var Ii=(n,e)=>new ua(n,e??1),In=(n,e,t)=>new $t(n,e||10,t||8);function bc(n){let e=n.wool,t=n.wool2;return[$e(Ii(.36,2),e,0,.5,.02,0,0,0,1,.86,1.15),$e(Ii(.17),t,.17,.74,.1),$e(Ii(.17),t,-.17,.74,.1),$e(Ii(.18),t,0,.8,-.06),$e(Ii(.17),t,0,.72,.27),$e(Ii(.15),t,.24,.58,.24),$e(Ii(.15),t,-.24,.58,.24),$e(Ii(.1),t,0,.56,.44),$e(In(.2,14,10),n.face,0,.66,-.37,0,0,0,.9,.95,1.05),$e(Ii(.14),t,0,.83,-.32),$e(In(.08,8,6),n.ear,.21,.7,-.33,0,0,.5,1.8,.55,.9),$e(In(.08,8,6),n.ear,-.21,.7,-.33,0,0,-.5,1.8,.55,.9),$e(In(.036,6,5),1705992,.085,.71,-.535),$e(In(.036,6,5),1705992,-.085,.71,-.535),$e(In(.04,6,4),16747146,.13,.62,-.5,0,0,0,1,.6,.5),$e(In(.04,6,4),16747146,-.13,.62,-.5,0,0,0,1,.6,.5),$e(new Zt(.08,.034,6,12,Math.PI*1.45),n.horn,.16,.82,-.3,0,Math.PI/2,.4),$e(new Zt(.08,.034,6,12,Math.PI*1.45),n.horn,-.16,.82,-.3,0,-Math.PI/2,-.4),$e(new Zt(.2,.058,6,18),n.scarf,0,.56,-.22,Math.PI/2-.25,0,0),$e(new It(.1,.035,.3),n.scarf,.13,.55,.02,.35,.25,0),$e(new It(.1,.035,.22),n.scarf2,.2,.5,.12,.6,.5,0),$e(new pt(.052,.046,.26,6),n.leg,.15,.13,-.17),$e(new pt(.052,.046,.26,6),n.leg,-.15,.13,-.17),$e(new pt(.052,.046,.26,6),n.leg,.15,.13,.19),$e(new pt(.052,.046,.26,6),n.leg,-.15,.13,.19)]}function gv(){return es(bc({wool:16249576,wool2:16579058,face:16769740,ear:15976110,horn:16760878,scarf:14882858,scarf2:13110816,leg:3810340}))}function xv(){let n=bc({wool:16761402,wool2:16767344,face:16766632,ear:15245914,horn:16773280,scarf:14882858,scarf2:16760878,leg:5904912});n.push($e(In(.31,16,12),14949420,0,.86,-.4,0,0,0,1.05,.92,1.05),$e(new Zt(.22,.06,6,16,Math.PI),16765770,0,.98,-.62,0,0,0),$e(In(.095,10,8),16777215,.13,.9,-.66),$e(In(.095,10,8),16777215,-.13,.9,-.66),$e(In(.05,8,6),1118481,.13,.9,-.745),$e(In(.05,8,6),1118481,-.13,.9,-.745),$e(new Tt(.06,.24,8),16769658,0,1.2,-.52,-.5,0,0),$e(In(.09,8,6),16726586,0,1.2,-.25),$e(new It(.36,.08,.2),12062236,0,.66,-.66,.2,0,0),$e(new It(.3,.05,.05),16777215,0,.71,-.75,0,0,0));for(let e=0;e<12;e++){let t=e/12*Math.PI*2;n.push($e(new Tt(.05,.2,5),e%2?16777215:16764730,Math.cos(t)*.3,.68,-.4+Math.sin(t)*.3,Math.sin(t)*1.8,0,-Math.cos(t)*1.8))}for(let e=0;e<9;e++){let t=(e/8-.5)*2.2,i=e%3===1?16765770:e%3===2?16777215:14949420;n.push($e(new Tt(.075,.42,6),i,Math.sin(t)*.26,.95-Math.abs(t)*.08,-.12+Math.cos(t)*.06+.2,-2.2,0,-t*.5))}return n.push($e(new Tt(.3,.55,12,1,!0),14161450,0,.78,.22,-1.25,0,0,1.1,1,.5)),n.push($e(new Zt(.24,.035,6,16),16765770,0,.62,.42,-.3,0,0,1.25,1,1)),es(n)}function vv(){let n=bc({wool:16775138,wool2:16777215,face:16770767,ear:16173478,horn:16758814,scarf:16760878,scarf2:14882858,leg:3810340});n.push($e(new Zt(.13,.05,8,16,Math.PI*1.6),16758814,.2,.86,-.28,0,Math.PI/2,.5),$e(new Zt(.13,.05,8,16,Math.PI*1.6),16758814,-.2,.86,-.28,0,-Math.PI/2,-.5)),n.push($e(new pt(.17,.19,.13,12,1,!0),16764730,0,.98,-.33));for(let e=0;e<6;e++){let t=e/6*Math.PI*2;n.push($e(new Tt(.045,.14,5),16769658,Math.sin(t)*.17,1.1,-.33+Math.cos(t)*.17)),n.push($e(In(.026,6,4),16724032,Math.sin(t)*.17,1.18,-.33+Math.cos(t)*.17))}return n.push($e(In(.05,8,6),16719920,0,.98,-.52)),n.push($e(new Tt(.42,.72,16,1,!0,Math.PI*.5,Math.PI),13635626,0,.52,.12,0,0,0,1,1,.9)),n.push($e(new Zt(.41,.03,6,20,Math.PI),16764730,0,.17,.12,Math.PI/2,0,0,1,.9,1)),es(n)}var Sc={white:{scale:1,cap:Cn.MAX_WHITE_VIS,flyers:44},lion:{scale:1.45,cap:Cn.MAX_LION_VIS,flyers:6},king:{scale:1.95,cap:1,flyers:1}};function lf(n){let e={n:0,golden:0,tiers:{king:0,lions:0,white:0},x:0,z:0,mode:"idle",facing:Math.PI,squash:1,lean:0,onMerge:null,onSplit:null},t={white:new _t({vertexColors:!0,roughness:.78,metalness:0}),lion:new _t({vertexColors:!0,roughness:.38,metalness:.42,emissive:4858880,emissiveIntensity:.55}),king:new _t({vertexColors:!0,roughness:.42,metalness:.3,emissive:3809280,emissiveIntensity:.45})};t.white.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float aGold;
varying float vGold;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGold = aGold;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vGold;`).replace("#include <color_fragment>",`#include <color_fragment>
        float gl = dot(diffuseColor.rgb, vec3(0.333));
        vec3 redGold = mix(vec3(0.5, 0.06, 0.01), vec3(1.0, 0.5, 0.06), smoothstep(0.2, 0.9, gl));
        diffuseColor.rgb = mix(diffuseColor.rgb, redGold, vGold);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.3, vGold);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 0.55, vGold);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(0.42, 0.14, 0.0) * vGold;`)};let i={white:gv(),lion:xv(),king:vv()},s=Sc.white.cap+Sc.white.flyers,r=new vs(new Float32Array(s),1);r.setUsage(Pi),i.white.setAttribute("aGold",r);let o=(g,m)=>{r.setX(g,m?1:0),r.needsUpdate=!0},a={};["white","lion","king"].forEach(g=>{let m=Sc[g],d=m.cap+m.flyers,y=new tn(i[g],t[g],d);y.instanceMatrix.setUsage(Pi),y.frustumCulled=!1;let v=new ge(1,1,1);for(let A=0;A<d;A++)y.setMatrixAt(A,Ts),y.setColorAt(A,v);n.add(y);let b=[];for(let A=0;A<m.cap;A++)b.push({x:0,z:0,tx:0,tz:0,pop:0,ph:Math.random()*6.28,active:!1,turn:0,delay:Math.random()*.12,gold:!1,y:0});let P=[];for(let A=0;A<m.flyers;A++)P.push({active:!1,idx:m.cap+A});a[g]={mesh:y,slots:b,flyers:P,spec:m,vis:0,colorDirty:!0}}),e.meshes=a;let l=Cn.MAX_WHITE_VIS+Cn.MAX_LION_VIS+1,c=new tn(new Ft(1,1),new rt({map:Qu(),transparent:!0,depthWrite:!1}),l);c.frustumCulled=!1,c.renderOrder=1,n.add(c);let h=new tn(new Ft(1,1),new rt({map:mi(),color:new ge(1.4,.95,.35),transparent:!0,depthWrite:!1,blending:Ht}),Cn.MAX_LION_VIS+1);h.frustumCulled=!1,h.renderOrder=2,n.add(h);function u(g){return mn.clamp(1-(g-8)*.0042,.52,1)}function f(){let g=a.white,m=a.lion,d=a.king,y=g.vis,v=u(y),b=e.mode==="battle",P=b?1.45:1,A=b?.9:1.45,C=Math.min(.36*v,1.55/Math.sqrt(Math.max(1,y))),k=0;for(let B=0;B<y;B++){let W=B*2.39996,oe=C*Math.sqrt(B+.5),U=g.slots[B];U.tx=Math.cos(W)*oe*P,U.tz=Math.sin(W)*oe*A+(m.vis?.25:0),k=Math.max(k,oe)}let _=-(k*A)-.35,S=4;for(let B=0;B<m.vis;B++){let W=Math.floor(B/S),oe=Math.min(S,m.vis-W*S),U=B-W*S,R=m.slots[B];R.tx=(U-(oe-1)/2)*.86*P,R.tz=_-W*.9+U%2*.12}if(d.vis){let B=d.slots[0];B.tx=0,B.tz=_-Math.ceil(m.vis/S)*.9-.55}e.radius=Math.max(.45,k*P),e.frontZ=d.vis?d.slots[0].tz:m.vis?_-Math.floor((m.vis-1)/S)*.9:-(k*A),e.scaleW=v}function p(g,m,d){let y=a[g],v=y.vis;y.vis=m;for(let b=0;b<y.slots.length;b++){let P=y.slots[b];b<m&&!P.active?(P.active=!0,P.pop=0,P.turn=e.facing,d?(P.x=d.x+(Math.random()-.5)*.3,P.z=d.z+(Math.random()-.5)*.3,P.fromSpawn=!0):P.fromSpawn=!1):b>=m&&P.active&&(P.active=!1,y.mesh.setMatrixAt(b,Ts))}return v}function x(g,m,d){return d.set(e.x+g,0,e.z+m)}return e.setCount=function(g,m,d){d=d||{};let y=e.tiers;e.n=Math.max(0,Math.round(g)),e.golden=Math.min(e.n,Math.max(0,Math.round(m||0)));let v=$u(e.n);e.tiers=v;let b=Math.min(v.white,Cn.MAX_WHITE_VIS),P=Math.min(v.lions,Cn.MAX_LION_VIS),A=v.king,C=a.white.vis,k=[];for(let F=b;F<C;F++){let H=a.white.slots[F];k.push({x:H.x,z:H.z,sc:u(C)})}let _=P>a.lion.vis,S=P<a.lion.vis,B=A>a.king.vis,W=A<a.king.vis,oe=null;if((S||W)&&!d.instant){let F=W?a.king.slots[0]:a.lion.slots[a.lion.vis-1];oe={x:F.x,z:F.z}}if(p("king",A),p("lion",P),p("white",b,oe),f(),d.instant)["white","lion","king"].forEach(F=>a[F].slots.forEach(H=>{H.active&&(H.x=H.tx,H.z=H.tz,H.pop=1,H.turn=e.facing)}));else if(!d.quiet){if(_||B){let F=B?a.king.slots[0]:a.lion.slots[P-1];F.pop=0,k.slice(0,14).forEach((z,Y)=>{e.fly("white",x(z.x,z.z,new L),null,{dur:.28+Y*.012,arc:.6,scale0:z.sc,scale1:.1,follow:F,spin:0})}),e.onMerge&&e.onMerge(B?"king":"lion",x(F.tx,F.tz,new L))}(S||W)&&e.onSplit&&oe&&e.onSplit(W?"king":"lion",x(oe.x,oe.z,new L))}let U=e.n>0?Math.round(b*e.golden/e.n):0,R=a.white;for(let F=0;F<b;F++){let H=F<U;(R.slots[F].gold!==H||R.colorDirty)&&(R.slots[F].gold=H,o(F,H))}return R.colorDirty=!1,y},e.fly=function(g,m,d,y){let b=a[g].flyers.find(P=>!P.active);return b?(b.active=!0,b.t=0,b.dur=y.dur||.4,b.from=m.clone(),b.to=d?d.clone():new L,b.follow=y.follow||null,b.arc=y.arc==null?1:y.arc,b.scale0=y.scale0==null?1:y.scale0,b.scale1=y.scale1==null?b.scale0:y.scale1,b.spin=y.spin==null?8:y.spin,b.gold=!!y.gold,b.fall=!!y.fall,b.onArrive=y.onArrive||null,g==="white"&&o(b.idx,b.gold),b):null},e.flying=function(){for(let g in a)for(let m of a[g].flyers)if(m.active)return!0;return!1},e.clearFlyers=function(){for(let g in a)for(let m of a[g].flyers)m.active=!1,a[g].mesh.setMatrixAt(m.idx,Ts)},e.forEachUnit=function(g){for(let m of["king","lion","white"]){let d=a[m];for(let y=0;y<d.vis;y++){let v=d.slots[y];g(m,e.x+v.x,e.z+v.z,y,v)}}},e.unitWorld=function(g,m,d){let y=a[g].slots[m];return d.set(e.x+y.x,y.y||0,e.z+y.z)},e.update=function(g,m){f();let d=e.mode==="run"||e.mode==="battle",y=Math.min(1,g*(d?9:6)),v=0,b=0,P=e.facing;for(let A of["white","lion","king"]){let C=a[A],k=A==="white"?e.scaleW:C.spec.scale;for(let _=0;_<C.vis;_++){let S=C.slots[_],B=S.fromSpawn?Math.min(1,g*5):y;S.x+=(S.tx-S.x)*B,S.z+=(S.tz-S.z)*B,Math.abs(S.tx-S.x)+Math.abs(S.tz-S.z)<.05&&(S.fromSpawn=!1),S.pop=Math.min(1,S.pop+g*(A==="white"?5:2.6));let W=S.pop,oe=W>=1?1:1+Math.sin(W*Math.PI*1.6)*(1-W)*.9-(1-W)*.9,U=Math.max(.01,oe*Math.min(1,W*3));S.delay>0&&Math.abs(S.turn-P)>.01&&e.turning?S.delay-=g:S.turn+=(P-S.turn)*Math.min(1,g*14);let R=0,F=0,H=0,z=1;if(d){let w=Math.abs(Math.sin(m*(A==="white"?12:8.5)+S.ph));R=w*(A==="white"?.16:.12)*k,F=-.12-e.lean,H=Math.sin(m*6+S.ph)*.06,z=1+(w-.5)*.08}else z=1+Math.sin(m*2.6+S.ph)*.035,R=Math.max(0,Math.sin(m*1.3+S.ph*3))>.97?.08:0,H=Math.sin(m*1.1+S.ph)*.05;S.y=R,As.set(F,S.turn+Math.sin(m*.9+S.ph)*(d?.05:.18),H),Ui.setFromEuler(As);let Y=k*U;gr.set(Y*(2-z)*(2-e.squash),Y*z*e.squash,Y),gi.compose(ao.set(e.x+S.x,R,e.z+S.z),Ui,gr),C.mesh.setMatrixAt(_,gi),Ui.setFromEuler(As.set(-Math.PI/2,0,0));let te=k*.95*U*(1-R*.8);if(gi.compose(ao.set(e.x+S.x,.03,e.z+S.z+.02),Ui,gr.set(te,te*1.2,1)),c.setMatrixAt(v++,gi),A!=="white"){let w=k*(2.2+Math.sin(m*4+S.ph)*.2)*U;gi.compose(ao.set(e.x+S.x,.05,e.z+S.z),Ui,gr.set(w,w,1)),h.setMatrixAt(b++,gi)}}for(let _ of C.flyers){if(!_.active)continue;if(_.t+=g/_.dur,_.follow&&_.to.set(e.x+_.follow.x,.4,e.z+_.follow.z),_.t>=1){_.active=!1,C.mesh.setMatrixAt(_.idx,Ts),_.onArrive&&_.onArrive(_);continue}let S=_.t,B=_.from.x+(_.to.x-_.from.x)*S,W=_.from.z+(_.to.z-_.from.z)*S,oe=_.from.y+(_.to.y-_.from.y)*S+Math.sin(S*Math.PI)*_.arc;_.fall&&(oe=_.from.y+Math.sin(S*Math.PI*.6)*_.arc-S*S*9);let U=(_.scale0+(_.scale1-_.scale0)*S)*(A==="white"?1:C.spec.scale);As.set(S*_.spin,e.facing,S*_.spin*.5),Ui.setFromEuler(As),gi.compose(ao.set(B,oe,W),Ui,gr.set(U,U,U)),C.mesh.setMatrixAt(_.idx,gi)}C.mesh.instanceMatrix.needsUpdate=!0}for(let A=v;A<l;A++)c.setMatrixAt(A,Ts);for(let A=b;A<Cn.MAX_LION_VIS+1;A++)h.setMatrixAt(A,Ts);c.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0},e.hideAll=function(){for(let g in a){let m=a[g];m.vis=0,m.slots.forEach((d,y)=>{d.active=!1,m.mesh.setMatrixAt(y,Ts)})}e.clearFlyers()},e}var yv=`
#include <fog_pars_vertex>
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Mv=`
#include <fog_pars_fragment>
uniform vec3 uA;
uniform vec3 uB;
uniform float uTime;
uniform float uOpacity;
uniform float uFlash;
varying vec2 vUv;
void main() {
  vec3 col = mix(uA, uB, vUv.y);
  float ex = min(vUv.x, 1.0 - vUv.x);
  float ey = min(vUv.y, 1.0 - vUv.y);
  float edge = min(ex * 2.2, ey * 3.4);
  float rim = 1.0 - smoothstep(0.0, 0.12, edge);
  float line = 1.0 - smoothstep(0.0, 0.018, abs(edge - 0.045));
  float sheen = smoothstep(0.08, 0.0, abs(fract(vUv.x * 0.8 + vUv.y * 0.5 - uTime * 0.35) - 0.5) - 0.38);
  col += uB * rim * 0.4 + uB * line * 0.6 + vec3(1.0) * sheen * 0.05;
  col += vec3(1.0, 0.95, 0.8) * uFlash * 0.7;
  float a = (0.8 + rim * 0.18 + sheen * 0.05) * uOpacity;
  gl_FragColor = vec4(col, a);
  #include <fog_fragment>
}`,Ca={good:[new ge(.01,.1,.45),new ge(.06,.42,.85)],bad:[new ge(.32,0,.02),new ge(.8,.06,.06)],gold:[new ge(.5,.18,0),new ge(.95,.62,.08)]};function cf(n,e){return n==="add"?e>0?"good":"bad":n==="mul"?e>=3?"gold":"good":"bad"}function wc(n,e){return n==="add"?(e>0?"+":e<0?"-":"")+Math.abs(e):n==="mul"?"\xD7"+e:"\xF7"+e}function Ev(){let n=sn(256,256),e=n.getContext("2d");return e.fillStyle="#b30f1f",e.fillRect(0,0,256,256),e.save(),e.translate(128,128),e.rotate(Math.PI/4),e.fillStyle="#ffcc4a",e.fillRect(-62,-62,124,124),e.fillStyle="#d4142a",e.fillRect(-54,-54,108,108),e.restore(),e.fillStyle="#ffd86a",e.font="900 96px "+ws,e.textAlign="center",e.textBaseline="middle",e.fillText("\u8D22",128,134),un(n)}function hf(n,e,t){let i={rows:[],barrels:[]},s=t.lacquer,r=t.goldMat,o=new _t({color:3802640,roughness:.6,metalness:.2}),a=new pt(.2,.24,3.4,10),l=new Zt(.24,.05,6,14),c=new pt(.36,.42,.3,10),h=new It(1,.34,.36),u=new It(1,.14,.8),f=new Tt(.12,.5,5),p=new $t(.16,12,8),x=new Ft(1,1),g=new Ft(1,1);function m(w){let Z=ui.merge([ve.fog,{uA:{value:Ca[w][0].clone()},uB:{value:Ca[w][1].clone()},uTime:{value:0},uOpacity:{value:1},uFlash:{value:0}}]);return new wt({vertexShader:yv,fragmentShader:Mv,uniforms:Z,transparent:!0,depthWrite:!1,fog:!0,side:Rn})}function d(w,Z){let[I,ee,ne,ce]=w;ce=ce||{};let q=null;I==="cyc"&&(q=ce.seq,I=q[0][0],ee=q[0][1]);let Me=3.7,G={op:I,v:ee,w:Me,row:Z,jelly:0,fade:0,used:!1,hitCount:0,flash:0,baseX:ne*2,x:ne*2,kind:cf(I,ee),dirty:!0,kindT:1,seq:q,cycIdx:0,cycT:0,lock:ce.lock||0,lockMax:ce.lock||0,lockShake:0},se=new bt,de=3.4;for(let V of[-1,1]){let he=new Re(a,s);he.position.set(V*Me/2,de/2,0),se.add(he);let le=new Re(c,r);le.position.set(V*Me/2,.15,0),se.add(le);for(let be of[.9,2.6]){let pe=new Re(l,r);pe.rotation.x=Math.PI/2,pe.position.set(V*Me/2,be,0),se.add(pe)}let ae=new Re(f,r);ae.position.set(V*(Me/2+.42),de+.42,0),ae.rotation.z=V*-1.1,se.add(ae)}let O=new Re(h,s);O.scale.x=Me+.5,O.position.y=de,se.add(O);let $=new Re(h,r);$.scale.set(Me+.55,.25,1.08),$.position.y=de-.18,se.add($);let N=new Re(u,o);N.scale.x=Me+1.1,N.position.y=de+.27,se.add(N);let K=new Re(h,r);K.scale.set(Me+.3,.3,.3),K.position.y=de+.4,se.add(K);let ue=new Re(p,r);ue.position.y=de+.6,se.add(ue);let ze=m(G.kind),Se=new Re(x,ze);Se.scale.set(Me-.36,de-.55,1),Se.position.y=(de-.55)/2+.12,Se.renderOrder=3,se.add(Se),se.position.set(G.x,0,-Z.d),n.add(se),G.group=se,G.panel=Se,G.mat=ze;let E=sn(512,256);G.canvas=E,G.tex=un(E),G.tex.anisotropy=8,G.tex.generateMipmaps=!0;let M=new Re(g,new rt({map:G.tex,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return M.scale.set(Me*.96,Me*.48,1),e.add(M),G.label=M,W(G),G.lock>0&&A(G,se),q&&S(G,se),G}let y=new Zt(.15,.05,6,12),v=new _t({color:4868698,metalness:.85,roughness:.35,emissive:657940}),b=new It(.7,.58,.26),P=new Zt(.22,.06,6,14,Math.PI);function A(w,Z){let I=new bt,ee=3.4,ne=(ee-.55)/2+.12,ce=Math.hypot(w.w-.3,ee-.6),q=Math.atan2(ee-.6,w.w-.3),Me=[];for(let $ of[-1,1]){let N=Math.round(ce/.26);for(let K=0;K<N;K++){let ue=(K+.5)/N-.5,ze=new Re(y,v);ze.position.set(Math.cos(q)*ce*ue*$,ne+Math.sin(q)*ce*ue,.16),ze.rotation.set(K%2?Math.PI/2:0,0,$*q),I.add(ze),Me.push(ze)}}let G=new Re(b,t.goldMat);G.position.set(0,ne-.15,.28),I.add(G);let se=new Re(P,v);se.position.set(0,ne+.14,.28),I.add(se),Me.push(G,se),Z.add(I),w.lockGrp=I,w.links=Me;let de=sn(256,96);w.lockCanvas=de,w.lockTex=un(de);let O=new Re(g,new rt({map:w.lockTex,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));O.scale.set(1.7,.64,1),e.add(O),w.lockLabel=O,C(w)}function C(w){let Z=w.lockCanvas,I=Z.getContext("2d");I.clearRect(0,0,Z.width,Z.height),I.fillStyle="rgba(30,30,44,0.92)",I.strokeStyle="#ffcf4a",I.lineWidth=6,I.beginPath(),I.moveTo(24,6),I.lineTo(232,6),I.quadraticCurveTo(250,6,250,24),I.lineTo(250,72),I.quadraticCurveTo(250,90,232,90),I.lineTo(24,90),I.quadraticCurveTo(6,90,6,72),I.lineTo(6,24),I.quadraticCurveTo(6,6,24,6),I.fill(),I.stroke(),I.fillStyle="#ffcf4a",I.fillRect(30,44,40,32),I.strokeStyle="#ffcf4a",I.lineWidth=7,I.beginPath(),I.arc(50,44,13,Math.PI,0),I.stroke(),I.fillStyle="#2a2a3a",I.fillRect(47,54,6,12),I.font="900 58px "+io,I.textAlign="center",I.textBaseline="middle",I.fillStyle="#ffffff",I.fillText(String(Math.max(0,Math.ceil(w.lock))),160,50),w.lockTex.needsUpdate=!0}let k=[];i.hitLock=function(w,Z){if(w.lock<=0)return!1;if(w.lock-=Z,w.jelly=Math.max(w.jelly,.35),w.lockShake=.25,w.lock>0)return C(w),!1;w.lock=0,w.flash=1.2,w.jelly=1.6,w.group.updateMatrixWorld(!0);for(let I of w.links){let ee=new L;I.getWorldPosition(ee);let ne=new Yt;I.getWorldQuaternion(ne),n.add(I),I.position.copy(ee),I.quaternion.copy(ne),k.push({m:I,t:0,v:new L((ee.x-w.x)*3+(Math.random()-.5)*3,4+Math.random()*5,3+Math.random()*5),w:Math.random()*14})}return w.links=[],e.remove(w.lockLabel),w.lockLabel=null,!0};let _=new $t(.13,10,8);function S(w,Z){w.pips=[];for(let I=0;I<3;I++){let ee=new Re(_,new rt({color:5583650}));ee.position.set((I-1)*.42,3.95,.25),Z.add(ee),w.pips.push(ee)}}let B=1.15;i.cyclePeriod=B;function W(w){rf(w.canvas,wc(w.op,w.v),w.kind),w.tex.needsUpdate=!0,w.dirty=!1}i.setValue=function(w,Z){w.v=Z;let I=cf(w.op,Z);I!==w.kind&&(w.kind=I,w.kindT=0,w.fromA=w.mat.uniforms.uA.value.clone(),w.fromB=w.mat.uniforms.uB.value.clone()),w.dirty=!0};let oe=Ev(),U=new pt(.78,.78,1.25,20,1),R=new _t({map:oe,roughness:.45,metalness:.1});R.map.wrapS=Zn,R.map.repeat.set(3,1);let F=new Zt(.8,.07,6,24),H=new pt(.82,.82,.08,20);function z(w){let Z={d:w.d,x:w.x*2,hp:w.hp,maxHp:w.hp,alive:!0,jelly:0,shownHp:-1},I=new bt,ee=new bt,ne=new Re(U,[R,r,r]);ne.position.y=.72,ee.add(ne);for(let Me of[.16,1.28]){let G=new Re(F,r);G.rotation.x=Math.PI/2,G.position.y=Me,ee.add(G);let se=new Re(H,s);se.position.y=Me<1?.06:1.38,ee.add(se)}I.add(ee),I.position.set(Z.x,0,-Z.d),n.add(I),Z.group=I,Z.body=ee;let ce=sn(256,128);Z.canvas=ce,Z.tex=un(ce);let q=new Re(g,new rt({map:Z.tex,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return q.scale.set(1.6,.8,1),e.add(q),Z.label=q,ro(ce,Z.hp),Z.tex.needsUpdate=!0,Z}i.redrawBarrel=function(w){let Z=Math.max(0,Math.ceil(w.hp));Z!==w.shownHp&&(w.shownHp=Z,ro(w.canvas,Z),w.tex.needsUpdate=!0)};function Y(w){n.remove(w.group),e.remove(w.label),w.lockLabel&&e.remove(w.lockLabel),w.mat.dispose(),w.tex.dispose(),w.label.material.dispose()}i.clear=function(){i.rows.forEach(w=>w.gates.forEach(Y)),i.barrels.forEach(w=>{n.remove(w.group),e.remove(w.label),w.tex.dispose(),w.label.material.dispose()}),i.rows=[],i.barrels=[],k.forEach(w=>n.remove(w.m)),k.length=0},i.build=function(w){i.clear(),w.items.forEach(Z=>{if(Z.t==="g"){let I={d:Z.d,swing:Z.swing||0,spd:Z.spd||0,phase:Math.random()*6.28,passed:!1,gates:[]};Z.g.forEach(ee=>I.gates.push(d(ee,I))),i.rows.push(I)}else Z.t==="b"&&i.barrels.push(z(Z))})};let te=new L;return i.update=function(w,Z,I,ee){for(let ne of i.rows)for(let ce=0;ce<ne.gates.length;ce++){let q=ne.gates[ce];ne.swing&&(q.x=q.baseX+Math.sin(I*ne.spd+ne.phase)*ne.swing),q.group.position.x=q.x,q.jelly=Math.max(0,q.jelly-w*4),q.flash=Math.max(0,q.flash-w*6);let Me=Math.sin(q.jelly*18)*q.jelly*.08,G=1+Me,se=1-Me,de=1;if(ne.passed){q.fade=Math.min(1,q.fade+w*4.2);let ue=q.fade;G=se=1-ue*.25,de=Math.max(0,1-ue*2.2),q.group.position.y=-ue*ue*5,ue>=1&&(q.group.visible=!1)}q.group.scale.set(G,se,1);let O=q.mat.uniforms;if(O.uTime.value=Z+ce*.3,O.uOpacity.value=de,O.uFlash.value=q.flash,q.kindT<1&&(q.kindT=Math.min(1,q.kindT+w*5),O.uA.value.copy(q.fromA).lerp(Ca[q.kind][0],q.kindT),O.uB.value.copy(q.fromB).lerp(Ca[q.kind][1],q.kindT)),q.seq&&!ne.passed){q.cycT+=w,q.cycT>=B&&(q.cycT-=B,q.cycIdx=(q.cycIdx+1)%q.seq.length,q.op=q.seq[q.cycIdx][0],i.setValue(q,q.seq[q.cycIdx][1]),q.flash=.7,q.jelly=.8,i.onCycle&&i.onCycle(q));let ue=q.cycT/B;q.pips.forEach((ze,Se)=>ze.material.color.setHex(ue>(Se+1)/4?16769658:5583650))}q.lockGrp&&q.lockShake>0&&(q.lockShake=Math.max(0,q.lockShake-w),q.lockGrp.position.x=Math.sin(Z*90)*q.lockShake*.25),q.dirty&&W(q);let $=q.label;$.position.set(q.x,1.55*se+.1,-ne.d+.08);let N=q.kind==="gold"||q.op==="mul"?1+Math.max(0,Math.sin(Z*7.8))*.05:1;$.scale.set(q.w*.96*G*N,q.w*.48*se*N,1),te.set(q.x,1.5,-ne.d);let K=te.distanceTo(ee.position);$.material.opacity=de*(1-mn.smoothstep(K,62,92)),$.visible=!ne.passed&&q.group.visible&&$.material.opacity>.01,q.lockLabel&&(q.lockLabel.position.set(q.x,.75*se,-ne.d+.4),q.lockLabel.material.opacity=$.material.opacity,q.lockLabel.visible=$.visible)}for(let ne=k.length-1;ne>=0;ne--){let ce=k[ne];ce.t+=w,ce.v.y-=20*w,ce.m.position.addScaledVector(ce.v,w),ce.m.rotation.x+=ce.w*w,ce.m.rotation.z+=ce.w*.7*w;let q=Math.max(0,1-Math.max(0,ce.t-.7)/.4);ce.m.scale.setScalar(q),q<=0&&(n.remove(ce.m),k.splice(ne,1))}for(let ne of i.barrels){if(!ne.alive){ne.label.visible=!1;continue}ne.jelly=Math.max(0,ne.jelly-w*5);let ce=Math.sin(ne.jelly*14)*ne.jelly*.16;ne.body.scale.set(1+ce,1-ce,1+ce),ne.body.rotation.y+=w*.9,ne.label.position.set(ne.x,2.15,-ne.d+.2),ne.label.scale.set(1.6*(1+ce),.8*(1+ce),1),te.set(ne.x,1,-ne.d);let q=te.distanceTo(ee.position);ne.label.material.opacity=1-mn.smoothstep(q,60,90),ne.label.visible=!0}},i}function Sv(){let n=sn(256,256),e=n.getContext("2d");e.translate(128,128),e.fillStyle="rgba(255,214,90,0.25)",e.beginPath(),e.arc(0,0,122,0,Math.PI*2),e.fill(),e.lineWidth=12,e.strokeStyle="#fff2b0",e.beginPath(),e.arc(0,0,100,0,Math.PI*2),e.stroke(),e.lineWidth=5,e.strokeStyle="#ffcc3a";for(let t=0;t<8;t++)e.save(),e.rotate(t/8*Math.PI*2),e.beginPath(),e.moveTo(0,-112),e.lineTo(0,-126),e.stroke(),e.restore();return e.fillStyle="#ffd23a",e.beginPath(),e.arc(0,0,80,0,Math.PI*2),e.fill(),e.fillStyle="#a00818",e.font="900 104px "+ws,e.textAlign="center",e.textBaseline="middle",e.fillText("\u7834",0,6),un(n)}function uf(n,e){let t={scale:1,z:-180,hp:100,maxHp:100,alive:!0,armorLeft:3},i=new bt,s=new bt;i.add(s),n.add(i),t.root=i;let r=new _t({color:13112362,roughness:.5,metalness:.05,emissive:0}),o=new _t({color:16751690,roughness:.6,emissive:0}),a=new _t({color:2753544,roughness:.7}),l=new _t({color:16761402,metalness:.85,roughness:.25,emissive:4858880,emissiveIntensity:.5}),c=new _t({color:16774880,roughness:.4}),h=new rt({color:new ge(2.2,1.7,.4)}),u=l.clone(),f=l.clone(),p=new rt({color:2228224}),x=new rt({color:new ge(2.4,1,.2),transparent:!0,opacity:0});t.mats={skin:r,skin2:o};let g=(G,se,de,O,$,N,K,ue,ze,Se,E,M)=>{let V=new Re(se,de);return V.position.set(O,$,N),V.scale.set(K||1,ue||K||1,ze||K||1),V.rotation.set(Se||0,E||0,M||0),G.add(V),V},m=(G,se,de)=>new $t(G,se||20,de||16);for(let G of[-1,1]){g(s,new pt(.62,.75,1.7,12),r,G*1.15,.85,0),g(s,m(.8,14,10),r,G*1.2,.35,.3,1,.55,1.2);for(let se=-1;se<=1;se++)g(s,new Tt(.12,.38,6),u,G*1.2+se*.28,.22,1.18,1,1,1,Math.PI/2,0,0)}g(s,m(1.7),r,0,2.7,0,1.2,1.1,1),g(s,m(1.2),o,0,2.4,.95,1.05,1.1,.55);for(let G=0;G<3;G++)g(s,new Zt(.75-G*.12,.05,6,20,Math.PI),a,0,2.1+G*.45,1.5-G*.05,1,.6,1,0,0,Math.PI);let d={};for(let G of[-1,1]){let se=new bt;se.position.set(G*1.9,3.5,.2),s.add(se),g(se,m(.6,14,10),r,G*.3,-.5,.3,.9,1.4,.9,.5,0,G*.3);let de=new bt;de.position.set(G*.55,-1.3,.95),se.add(de),g(de,m(.55,14,10),r,0,0,0,1,.85,1);for(let O=-1;O<=1;O++)g(de,new Tt(.1,.42,6),u,O*.25,-.15,.5,1,1,1,Math.PI/2+.3,0,0);d[G]={arm:se,paw:de}}t.paws=d;let y=new bt;y.position.set(0,5.1,.55),s.add(y),g(y,m(1.4),r,0,0,0,1.15,1,1),g(y,m(.9),o,0,-.42,1,1.15,.72,.85);let v=new bt;v.position.set(0,-.82,.95),y.add(v),g(v,new It(1.6,.32,.9),r,0,0,0);for(let G=-3;G<=3;G++)g(v,new Tt(.09,.26,5),c,G*.21,.26,.38);for(let G of[-1,1])g(y,new Tt(.13,.5,6),c,G*.62,-.6,1.5,1,1,1,Math.PI,0,0);let b=g(y,m(.5,12,8),x,0,-.62,1.45,1.4,.4,.4);t.jaw=v,t.mouthGlow=x,t.mouthMesh=b;for(let G of[-1,1])g(y,m(.11,8,6),a,G*.22,-.2,1.78);let P=[];for(let G of[-1,1]){let se=g(y,m(.3,14,10),h,G*.55,.32,1.1,1,.8,.6);g(y,new It(.08,.36,.05),p,G*.55,.32,1.29),g(y,new It(.8,.18,.3),a,G*.55,.72,1.12,1,1,1,0,0,G*-.38),P.push(se)}t.eyes=P;let A=[];for(let G of[-1,1]){let se=new Re(new Zt(.75,.2,8,18,Math.PI*.95),u);se.position.set(G*.85,1,-.1),se.rotation.set(0,G*.35,G>0?.15:Math.PI-.15),y.add(se),A.push(se)}A.push(g(y,new Tt(.2,.9,8),u,0,1.45,.25,1,1,1,-.25,0,0));let C=A.map(G=>({p:G.position.clone(),s:G.scale.clone()}));for(let G=0;G<18;G++){let se=G/18*Math.PI*2,de=G%3===0?u:G%3===1?o:r;g(y,new Tt(.28,1,6),de,Math.cos(se)*1.35,Math.sin(se)*1.15,-.55,1,1,1,0,0,se-Math.PI/2)}for(let G of[-1,1])g(y,m(.35,10,8),o,G*1.45,.5,0,.5,1,.7,0,0,G*.6);t.head=y;let k=[[],[],[]];for(let G of[-1,1]){let se=g(s,new $t(.95,16,10,0,Math.PI*2,0,Math.PI/2),f,G*1.75,3.95,.2,1.1,.8,1.1,0,0,G*-.5),de=g(s,m(.2,10,8),h,G*1.95,4.3,.6);k[0].push(se,de)}let _=g(s,new pt(1.3,1.1,1.3,16,1,!0,-1.1,2.2),f,0,3.2,.15,1,1,1),S=g(s,new pt(.42,.42,.12,20),f,0,3.25,1.45,1,1,1,Math.PI/2,0,0),B=g(s,m(.18,10,8),h,0,3.25,1.54);k[1].push(_,S,B);let W=g(y,new pt(.95,1.1,.5,14,1,!0,-1.2,2.4),f,0,.95,.2),oe=g(y,new Tt(.35,.7,4),f,0,1.35,1,1,1,.4),U=g(y,m(.16,10,8),h,0,1.05,1.15);k[2].push(W,oe,U),t.armor=k;let R=k.map(G=>G.map(se=>({m:se,parent:se.parent,p:se.position.clone(),r:se.rotation.clone(),s:se.scale.clone()}))),F=mi(),H=new Re(new Ft(1,1),new rt({map:F,color:new ge(1.3,.85,.25),transparent:!0,blending:Ht,depthWrite:!1,depthTest:!1}));H.visible=!1,H.renderOrder=20,n.add(H);let z=new Re(new Ft(1,1),new rt({map:Sv(),transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));z.visible=!1,e.add(z),t.weakGlow=H,t.weakSeal=z;let Y={paw:()=>d[-1].paw,head:()=>y,belly:()=>s},te={paw:new L(0,0,.5),head:new L(0,.75,1.25),belly:new L(.95,2.35,1.3)};t.anchorWorld=function(G,se){let de=Y[G]();return de.updateWorldMatrix(!0,!1),se.copy(te[G]).applyMatrix4(de.matrixWorld)};let w=0,Z=0,I=-1,ee=null,ne=-1,ce=-1,q=-1,Me=[];return t.reset=function(G,se,de){t.scale=1+Math.min(.45,(se-1)*.07),t.z=de,t.maxHp=t.hp=G.hp,t.alive=!0,t.armorCount=Math.max(0,Math.min(3,G.armor==null?3:G.armor)),t.armorLeft=t.armorCount;let O=G.skin||{};r.color.set(O.body||13112362),o.color.set(O.belly||16751690),f.color.set(O.armor||16761402),u.color.set(O.horn||16761402);let $=O.hornScale||1;A.forEach((N,K)=>{N.scale.copy(C[K].s).multiplyScalar($),N.position.copy(C[K].p),N.position.y+=($-1)*.5}),i.position.set(0,0,de),i.scale.setScalar(t.scale),i.visible=!0,s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1),w=Z=0,I=ne=ce=q=-1,H.visible=z.visible=!1,Me.forEach(N=>{N.m.visible=!1}),Me.length=0,R.forEach(N=>N.forEach(K=>{K.parent.add(K.m),K.m.position.copy(K.p),K.m.rotation.copy(K.r),K.m.scale.copy(K.s),K.m.visible=!0})),k.forEach((N,K)=>N.forEach(ue=>{ue.visible=K<t.armorCount}))},t.hit=function(G){w=Math.min(G>.3?1:.45,w+(G||.4)),Z=Math.max(Z,G||.3)},t.cast=function(G){I=0,ee=G},t.stopCast=function(){I=-1,ee=null},t.stagger=function(){t.stopCast(),ne=0,Z=1.2,w=1},t.taunt=function(){t.stopCast(),ce=0},t.breakArmor=function(){if(t.armorLeft<=0)return null;let G=t.armorCount-t.armorLeft;t.armorLeft--;let se=new L;return k[G].forEach(de=>{let O=new L;de.getWorldPosition(O);let $=new Yt;de.getWorldQuaternion($);let N=new L;de.getWorldScale(N),n.add(de),de.position.copy(O),de.quaternion.copy($),de.scale.copy(N),se.add(O),Me.push({m:de,t:0,v:new L((O.x-i.position.x)*1.8+(Math.random()-.5)*4,6+Math.random()*4,4+Math.random()*5),w:new L(Math.random()*8,Math.random()*8,Math.random()*8),home:N.clone()})}),se.divideScalar(k[G].length),Z=1.4,w=1,se},t.die=function(){t.alive=!1,q=0,t.stopCast(),H.visible=z.visible=!1},t.showWeak=function(G,se,de){if(!G){H.visible=z.visible=!1;return}let O=t.anchorWorld(G,new L);H.visible=z.visible=!0,H.position.copy(O),z.position.copy(O).add(new L(0,0,.3));let $=t.scale*(1.6+(1-se)*.6);z.scale.set($,$,1),z.material.opacity=Math.min(1,se*4);let N=t.scale*(3.2+Math.sin(performance.now()*.02)*.4)*(de?1.3:1);H.scale.set(N,N,1)},t.faceCamera=function(G){H.quaternion.copy(G.quaternion),z.quaternion.copy(G.quaternion)},t.update=function(G,se){w=Math.max(0,w-G*5),Z=Math.max(0,Z-G*3);let de=Math.min(1,w);r.emissive.setRGB(de*.75,de*.22,de*.08),o.emissive.setRGB(de*.6,de*.32,de*.08);let O=Math.sin(Z*16)*Z*.07,$=0,N=0,K=0,ue=0,ze=.05+Math.max(0,Math.sin(se*1.7))*.08,Se=Math.sin(se*2.2)*.025;if(I>=0){I+=G;let E=Math.min(1,I/.9);$=-.18*E,ze=.1+E*.45,x.opacity=E,t.mouthMesh.scale.set(1.4+E*.6,.4+E*.6,.4+E*.4),s.position.x=Math.sin(se*60)*.05*E,ee==="paw"&&(d[-1].arm.rotation.x=-1.2*E)}else x.opacity=Math.max(0,x.opacity-G*4),s.position.x*=.8,d[-1].arm.rotation.x*=.85;if(ne>=0){ne+=G;let E=ne/.7;$=Math.sin(Math.min(1,E)*Math.PI)*.35,N=-Math.sin(Math.min(1,E)*Math.PI)*.9,K=Math.sin(ne*22)*.15*Math.max(0,1-E),ze=.5*Math.max(0,1-E),E>=1&&(ne=-1)}if(ce>=0){ce+=G;let E=ce/1.1;K=Math.sin(ce*18)*.18*Math.max(0,1-E),ue=-.15*Math.sin(Math.min(1,E)*Math.PI),ze=.25+Math.abs(Math.sin(ce*16))*.3,d[1].arm.rotation.z=Math.sin(Math.min(1,E)*Math.PI)*.9,E>=1&&(ce=-1)}else d[1].arm.rotation.z*=.85;if(q>=0){q+=G;let E=Math.min(1,q/.9),M=1+Math.sin(E*Math.PI*.5)*.25;s.scale.set(M,M*(1-E*.2),M),s.rotation.z=Math.sin(q*30)*.06*(1-E),r.emissive.setRGB(.5+E*.4,.12+E*.2,.02),q>.9&&(i.visible=!1)}else s.scale.set(1+O,1-O+Se,1+O),s.rotation.x=$,s.position.z=N;y.rotation.set(ue+Math.sin(se*1.3)*.04,Math.sin(se*.7)*.08,K),t.jaw.rotation.x=ze,t.jaw.position.y=-.82-ze*.4,P.forEach(E=>{E.scale.y=.8*(Math.sin(se*.9)>.985?.15:1)});for(let E of Me){E.t+=G,E.v.y-=22*G,E.m.position.addScaledVector(E.v,G),E.m.rotation.x+=E.w.x*G,E.m.rotation.y+=E.w.y*G,E.m.position.y<.2&&E.v.y<0&&(E.m.position.y=.2,E.v.y*=-.35,E.v.x*=.6,E.v.z*=.6);let M=Math.max(0,1-Math.max(0,E.t-1.6)/.5);E.m.scale.copy(E.home).multiplyScalar(M),E.m.visible=M>.01}},t}var _e={gold:[1.6,1.1,.35],gold2:[1.2,.7,.12],white:[1.4,1.35,1.25],red:[1.3,.12,.1],orange:[1.5,.5,.1],blue:[.35,.8,1.6],cyan:[.4,1.4,1.5],wool:[1.1,1.08,1],pink:[1.4,.5,.7]},bv=`
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
uniform float uScale;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vColor = aColor;
  vAlpha = aAlpha;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uScale / max(0.5, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,wv=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p);
  float a = smoothstep(0.5, 0.1, d);
  float core = smoothstep(0.22, 0.0, d);
  gl_FragColor = vec4(vColor * (0.6 + core * 0.8), a * vAlpha);
}`;function Tv(){let n=[],e=new $t(.5,16,10);e.scale(1,.42,.62),n.push(e);let t=new $t(.27,12,8);t.translate(0,.16,0),n.push(t);for(let i of[-1,1]){let s=new $t(.2,10,8);s.scale(1,.75,1.1),s.translate(i*.4,.13,0),n.push(s)}return es(n.map(i=>(i.deleteAttribute("uv"),i.toNonIndexed())))}function ff(n,e,t){let i={},s=mi(),r=1800,o=new Float32Array(r*3),a=new Float32Array(r*3),l=new Float32Array(r),c=new Float32Array(r),h=[];for(let $=0;$<r;$++)h.push({life:0,max:1,vx:0,vy:0,vz:0,s:1,g:0,drag:0});let u=new Gt;u.setAttribute("position",new Lt(o,3).setUsage(Pi)),u.setAttribute("aColor",new Lt(a,3).setUsage(Pi)),u.setAttribute("aSize",new Lt(l,1).setUsage(Pi)),u.setAttribute("aAlpha",new Lt(c,1).setUsage(Pi));let f=new wt({vertexShader:bv,fragmentShader:wv,uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,blending:Ht}),p=new lr(u,f);p.frustumCulled=!1,p.renderOrder=10,n.add(p);let x=0;i.burst=function($,N,K,ue,ze,Se,E,M,V,he){for(let le=0;le<ue;le++){let ae=x;x=(x+1)%r;let be=h[ae],pe=Math.random()*Math.PI*2,Pe=(Math.random()-.2)*Math.PI*.6,Be=Se*(.35+Math.random()*.65);be.vx=Math.cos(pe)*Math.cos(Pe)*Be,be.vz=Math.sin(pe)*Math.cos(Pe)*Be,be.vy=Math.sin(Pe)*Be+(V||0)*(.5+Math.random()),be.life=be.max=M*(.6+Math.random()*.4),be.s=E*(.6+Math.random()*.6),be.g=9,be.drag=1.6;let re=ze[Math.random()*ze.length|0];o[ae*3]=$+(Math.random()-.5)*(he||.2),o[ae*3+1]=N+(Math.random()-.5)*(he||.2),o[ae*3+2]=K+(Math.random()-.5)*(he||.2),a[ae*3]=re[0],a[ae*3+1]=re[1],a[ae*3+2]=re[2]}},i.stream=function($,N,K,ue,ze,Se,E,M,V){for(let he=0;he<E;he++){let le=x;x=(x+1)%r;let ae=h[le],be=V*(.6+Math.random()*.4),pe=$+(Math.random()-.5)*1.2,Pe=K+(Math.random()-.5)*1.2;ae.vx=(ue-pe)/be,ae.vy=(ze-N)/be+2.5,ae.vz=(Se-Pe)/be,ae.life=ae.max=be,ae.s=.3+Math.random()*.25,ae.g=5,ae.drag=0,o[le*3]=pe,o[le*3+1]=N,o[le*3+2]=Pe,a[le*3]=M[0],a[le*3+1]=M[1],a[le*3+2]=M[2]}};function g($){for(let N=0;N<r;N++){let K=h[N];if(K.life<=0){c[N]=0;continue}K.life-=$;let ue=Math.max(0,1-K.drag*$);K.vx*=ue,K.vz*=ue,K.vy=K.vy*ue-K.g*$,o[N*3]+=K.vx*$,o[N*3+1]+=K.vy*$,o[N*3+2]+=K.vz*$;let ze=Math.max(0,K.life/K.max);c[N]=Math.min(1,ze*2.2),l[N]=K.s*(.4+ze*.6)}u.attributes.position.needsUpdate=!0,u.attributes.aColor.needsUpdate=!0,u.attributes.aSize.needsUpdate=!0,u.attributes.aAlpha.needsUpdate=!0}let m=420,d=Tv(),y=new _t({color:16762938,metalness:.8,roughness:.22,emissive:new ge(.75,.42,.04),emissiveIntensity:.85}),v=new tn(d,y,m);v.instanceMatrix.setUsage(Pi),v.frustumCulled=!1;let b=new ft().makeScale(0,0,0),P=new ge(1,1,1),A=new ge(1.5,1.2,.8);for(let $=0;$<m;$++)v.setMatrixAt($,b),v.setColorAt($,P);n.add(v);let C=[];for(let $=0;$<m;$++)C.push({alive:!1});let k=0;i.bullets=C,i.spawnBullet=function($){let N=C[k],K=k;return k=(k+1)%m,N.alive=!0,N.idx=K,N.x=$.x,N.y=$.y,N.z=$.z,N.vx=$.vx||0,N.vy=$.vy||0,N.vz=$.vz,N.dmg=$.dmg||1,N.big=$.big||0,N.pierce=$.pierce||0,N.range=$.range||34,N.travel=0,N.age=0,N.spin=Math.random()*6,N.scale=$.scale||.42,N.crit=!!$.crit,N.hitSet=null,v.setColorAt(K,N.crit?A:P),v.instanceColor.needsUpdate=!0,N},i.killBullet=function($){$.alive=!1,v.setMatrixAt($.idx,b)},i.clearBullets=function(){C.forEach($=>{$.alive&&i.killBullet($)})};let _=new ft,S=new Yt,B=new si,W=new L,oe=new L;i.moveBullets=function($,N){for(let K of C){if(!K.alive)continue;let ue=K.z;K.x+=K.vx*$,K.y+=K.vy*$,K.z+=K.vz*$;let ze=Math.hypot(K.vx,K.vy,K.vz)*$;if(K.travel+=ze,K.age+=$,K.spin+=$*12,N(K,ue)||K.travel>K.range){i.killBullet(K);continue}B.set(.35,K.spin,0),S.setFromEuler(B);let Se=K.scale*(K.crit?1.25:1);_.compose(W.set(K.x,K.y+Math.sin(K.age*20)*.04,K.z),S,oe.set(Se,Se,Se)),v.setMatrixAt(K.idx,_)}v.instanceMatrix.needsUpdate=!0};let U=220,R=new pt(.24,.24,.06,14),F=new _t({color:16765002,metalness:.9,roughness:.2,emissive:new ge(.6,.35,0),emissiveIntensity:.9}),H=new tn(R,F,U);H.frustumCulled=!1;for(let $=0;$<U;$++)H.setMatrixAt($,b);n.add(H);let z=[];for(let $=0;$<U;$++)z.push({alive:!1});let Y=0;i.coinRain=function($,N,K,ue,ze){for(let Se=0;Se<ue;Se++){let E=z[Y];E.idx=Y,Y=(Y+1)%U;let M=Math.random()*Math.PI*2,V=(ze||6)*(.4+Math.random()*.6);E.alive=!0,E.x=$,E.y=N,E.z=K,E.vx=Math.cos(M)*V,E.vz=Math.sin(M)*V*.7+2,E.vy=6+Math.random()*7,E.rx=Math.random()*6,E.ry=Math.random()*6,E.wx=(Math.random()-.5)*20,E.wy=(Math.random()-.5)*20,E.life=1.6+Math.random()*.8}};function te($){for(let N of z){if(!N.alive)continue;if(N.life-=$,N.life<=0){N.alive=!1,H.setMatrixAt(N.idx,b);continue}N.vy-=20*$,N.x+=N.vx*$,N.y+=N.vy*$,N.z+=N.vz*$,N.y<.1&&N.vy<0&&(N.y=.1,N.vy*=-.42,N.vx*=.7,N.vz*=.7,N.wx*=.6),N.rx+=N.wx*$,N.ry+=N.wy*$,B.set(N.rx,N.ry,0),S.setFromEuler(B);let K=Math.min(1,N.life*2.5);_.compose(W.set(N.x,N.y,N.z),S,oe.set(K,K,K)),H.setMatrixAt(N.idx,_)}H.instanceMatrix.needsUpdate=!0}let w=new $i(.86,1,64);w.rotateX(-Math.PI/2);let Z=[];for(let $=0;$<10;$++){let N=new Re(w,new rt({color:16777215,transparent:!0,blending:Ht,depthWrite:!1,opacity:0}));N.visible=!1,N.renderOrder=5,n.add(N),Z.push({m:N,t:1,dur:.5,r0:.5,r1:4})}i.ring=function($,N,K,ue,ze,Se,E){let M=Z.find(V=>V.t>=1)||Z[0];M.t=0,M.dur=Se||.5,M.r0=ue,M.r1=ze,M.m.position.set($,E||.06,N),M.m.material.color.setRGB(K[0]*.6,K[1]*.6,K[2]*.6),M.m.visible=!0};function I($){for(let N of Z){if(N.t>=1)continue;N.t=Math.min(1,N.t+$/N.dur);let K=1-Math.pow(1-N.t,3),ue=N.r0+(N.r1-N.r0)*K;N.m.scale.set(ue,1,ue),N.m.material.opacity=(1-N.t)*.9,N.t>=1&&(N.m.visible=!1)}}let ee=new pt(1,1,1,24,1,!0);ee.translate(0,.5,0);let ne=new wt({uniforms:{uColor:{value:new ge(1.1,.68,.18)},uA:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uA; varying vec2 vUv; void main(){ float a = (1.0 - vUv.y) * (1.0 - vUv.y) * uA; gl_FragColor = vec4(uColor * a, a); }",transparent:!0,depthWrite:!1,blending:Ht,side:Rn}),ce=[];for(let $=0;$<4;$++){let N=new Re(ee,ne.clone());N.visible=!1,N.renderOrder=6,n.add(N),ce.push({m:N,t:1,dur:.8,r:1,h:6})}i.pillar=function($,N,K,ue,ze){let Se=ce.find(E=>E.t>=1)||ce[0];return Se.t=0,Se.dur=ze||.8,Se.r=K,Se.h=ue,Se.m.position.set($,0,N),Se.m.visible=!0,Se.follow=null,Se};function q($){for(let N of ce){if(N.t>=1)continue;N.t=Math.min(1,N.t+$/N.dur);let K=N.t,ue=N.r*(.4+Math.sin(Math.min(1,K*2)*Math.PI*.5)*.6)*(1-K*.4);N.m.scale.set(ue,N.h*(.3+Math.min(1,K*4)*.7),ue),N.m.material.uniforms.uA.value=Math.sin(K*Math.PI)*.5,N.follow&&N.m.position.set(N.follow.x,0,N.follow.z),N.t>=1&&(N.m.visible=!1)}}let Me=new bt,G=new Re(new $i(.85,1,72).rotateX(-Math.PI/2),new rt({color:new ge(1.8,1.25,.4),transparent:!0,blending:Ht,depthWrite:!1})),se=new Re(new cr(1,48).rotateX(-Math.PI/2),new rt({color:new ge(.7,.4,.08),transparent:!0,opacity:.3,blending:Ht,depthWrite:!1})),de=new Re(new $i(.78,1,48).rotateX(-Math.PI/2),new rt({color:new ge(1.6,1.5,1.1),transparent:!0,blending:Ht,depthWrite:!1})),O=new Re(new Ft(1,1),new rt({map:s,color:new ge(.9,.55,.15),transparent:!0,blending:Ht,depthWrite:!1,opacity:.32}));return O.rotation.x=-Math.PI/2,G.position.y=.09,se.position.y=.07,de.position.y=.1,O.position.y=.05,Me.add(O,se,G,de),Me.visible=!1,Me.renderOrder=7,[G,se,de,O].forEach($=>{$.renderOrder=15,$.material.depthTest=!1}),n.add(Me),i.weak={group:Me,outer:G,hitZone:se,perfect:de,beam:O},i.update=function($){f.uniforms.uScale.value=e.domElement.height/(2*Math.tan(mn.degToRad(t.fov/2))),g($),te($),I($),q($)},i.clearAll=function(){i.clearBullets(),h.forEach($=>{$.life=0}),z.forEach($=>{$.alive&&($.alive=!1,H.setMatrixAt($.idx,b))}),H.instanceMatrix.needsUpdate=!0,Me.visible=!1},i}var Pa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Av=new ar(-1,1,1,-1,0,1),Tc=class extends Gt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},Rv=new Tc,ns=class{constructor(e){this._mesh=new Re(Rv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Av)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xr=class extends Gn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ui.clone(e.uniforms),this.material=new wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ns(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var lo=class extends Gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},La=class extends Gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ia=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Xe);this._width=i.width,this._height=i.height,t=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xr(Pa),this.copyPass.material.blending=hi,this.clock=new ma}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}lo!==void 0&&(o instanceof lo?i=!0:o instanceof La&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ua=class extends Gn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ge}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var df={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var vr=class n extends Gn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Xe(e.x,e.y):new Xe(256,256),this.clearColor=new ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,o,{type:kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new pn(r,o,{type:kn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new pn(r,o,{type:kn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=df;this.highPassUniforms=ui.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Xe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Pa;this.copyUniforms=ui.clone(h.uniforms),this.blendMaterial=new wt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ht,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ge,this.oldClearAlpha=1,this.basic=new rt,this.fsQuad=new ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Xe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Xe(.5,.5)},direction:{value:new Xe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};vr.BlurDirectionX=new Xe(1,0);vr.BlurDirectionY=new Xe(0,1);var pf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Da=class extends Gn{constructor(){super();let e=pf;this.uniforms=ui.clone(e.uniforms),this.material=new fa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===Pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===oc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cc&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Cv={uniforms:{tDiffuse:{value:null},uStrength:{value:0},uCenter:{value:new Xe(.5,.56)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uStrength; uniform vec2 uCenter; varying vec2 vUv;
    void main(){
      vec2 dir = vUv - uCenter;
      float edge = smoothstep(0.08, 0.55, length(dir));
      vec4 acc = vec4(0.0);
      float tot = 0.0;
      for (int i = 0; i < 10; i++) {
        float f = float(i) / 9.0;
        float w = 1.0 - f * 0.6;
        acc += texture2D(tDiffuse, vUv - dir * f * uStrength * 0.16 * edge) * w;
        tot += w;
      }
      gl_FragColor = acc / tot;
    }`};function mf(n,e,t,i){let s={quality:2,zoom:0},r=n.capabilities.isWebGL2,o=new pn(2,2,{type:kn,samples:r?4:0}),a=new Ia(n,o);a.addPass(new Ua(e,t));let l=new vr(new Xe(256,256),.48,.32,.92);a.addPass(l);let c=new xr(Cv);c.enabled=!1,a.addPass(c),a.addPass(new Da),s.bloom=l;let h=1,u=1,f=p=>Math.min(window.devicePixelRatio||1,p>=2?2:p===1?1.6:1.25);return s.resize=function(p,x){h=p,u=x;let g=f(s.quality);n.setPixelRatio(g),n.setSize(p,x,!1),a.setPixelRatio(g),a.setSize(p,x)},s.setQuality=function(p){p!==s.quality&&(s.quality=p,s.resize(h,u))},s.render=function(){let p=s.zoom;c.enabled=p>.004,c.uniforms.uStrength.value=p,s.quality>0?a.render():(n.setRenderTarget(null),n.render(e,t)),n.autoClear=!1,n.clearDepth(),n.render(i,t),n.autoClear=!0},s}var fn=(n,e)=>'<svg class="ico-svg" viewBox="'+(e||"0 0 48 48")+'" aria-hidden="true">'+n+"</svg>",gf='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset=".5" stop-color="#ffcf4a"/><stop offset="1" stop-color="#d98a12"/></linearGradient><linearGradient id="gR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a4a"/><stop offset="1" stop-color="#b30c1e"/></linearGradient></defs></svg>';var _r={sheep:fn('<path d="M10 20c-4-1-6-6-2-9 2-1.6 5-1 6 1M38 20c4-1 6-6 2-9-2-1.6-5-1-6 1" fill="none" stroke="url(#gG)" stroke-width="4" stroke-linecap="round"/><circle cx="15" cy="17" r="6" fill="#fff"/><circle cx="24" cy="13" r="7" fill="#fff"/><circle cx="33" cy="17" r="6" fill="#fff"/><ellipse cx="24" cy="28" rx="11" ry="12" fill="#ffe4cf"/><circle cx="19.5" cy="27" r="2.2" fill="#2a0a0a"/><circle cx="28.5" cy="27" r="2.2" fill="#2a0a0a"/><ellipse cx="17" cy="32" rx="2.4" ry="1.5" fill="#ff9a9a"/><ellipse cx="31" cy="32" rx="2.4" ry="1.5" fill="#ff9a9a"/><path d="M21 34q3 2.4 6 0" fill="none" stroke="#7a2a1a" stroke-width="1.8" stroke-linecap="round"/><path d="M12 39q12 6 24 0l-1 4q-11 4-22 0z" fill="url(#gR)"/>'),coin:fn('<circle cx="24" cy="24" r="19" fill="url(#gG)" stroke="#8a4a00" stroke-width="2"/><circle cx="24" cy="24" r="14" fill="none" stroke="#a85a00" stroke-width="1.6" opacity=".7"/><rect x="18.5" y="18.5" width="11" height="11" fill="#7a0c16" stroke="#8a4a00" stroke-width="1.5"/><path d="M12 14q4-4 9-5" stroke="#fffbe0" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>'),lantern:fn('<path d="M24 3v5" stroke="#ffcf4a" stroke-width="2.4"/><rect x="15" y="7" width="18" height="5" rx="1.5" fill="url(#gG)"/><ellipse cx="24" cy="24" rx="15" ry="13" fill="url(#gR)"/><path d="M24 11c-6 4-6 22 0 26M24 11c6 4 6 22 0 26M24 11v26" stroke="#ffcf4a" stroke-width="1.5" fill="none" opacity=".8"/><rect x="15" y="36" width="18" height="5" rx="1.5" fill="url(#gG)"/><path d="M21 41l-1 5M24 41v6M27 41l1 5" stroke="#ffcf4a" stroke-width="1.8" stroke-linecap="round"/>'),gong:fn('<circle cx="21" cy="25" r="14" fill="url(#gG)" stroke="#8a4a00" stroke-width="2"/><circle cx="21" cy="25" r="6" fill="#ffe27a" stroke="#a85a00" stroke-width="1.5"/><path d="M21 4v7" stroke="#ffcf4a" stroke-width="2.4"/><path d="M38 17q4 8 0 16M42 13q6 12 0 24" fill="none" stroke="#ffe7a8" stroke-width="2.6" stroke-linecap="round"/>'),gongOff:fn('<circle cx="21" cy="25" r="14" fill="url(#gG)" stroke="#8a4a00" stroke-width="2" opacity=".55"/><circle cx="21" cy="25" r="6" fill="#ffe27a" stroke="#a85a00" stroke-width="1.5" opacity=".55"/><path d="M21 4v7" stroke="#ffcf4a" stroke-width="2.4"/><path d="M36 17l9 14M45 17l-9 14" stroke="#ffe7a8" stroke-width="3.4" stroke-linecap="round"/>'),ingot:fn('<path d="M4 24q2 14 20 14t20-14q-6 3-10 2-2-8-10-8t-10 8q-4 1-10-2z" fill="url(#gG)" stroke="#8a4a00" stroke-width="1.8"/><ellipse cx="24" cy="21" rx="7" ry="5" fill="#ffe37a" stroke="#a85a00" stroke-width="1.4"/><path d="M10 31q14 6 28 0" stroke="#fff6c8" stroke-width="2" fill="none" opacity=".7"/>'),boost:fn('<path d="M24 2l3.5 9 9.5-3-4 9 9 4-9 4 4 9-9.5-3L24 40l-3.5-9-9.5 3 4-9-9-4 9-4-4-9 9.5 3z" fill="url(#gG)" opacity=".9"/><circle cx="24" cy="21" r="9" fill="#fff7dc"/><circle cx="20.6" cy="20.5" r="1.6" fill="#2a0a0a"/><circle cx="27.4" cy="20.5" r="1.6" fill="#2a0a0a"/><path d="M21.5 25q2.5 2 5 0" stroke="#7a2a1a" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M14 15q-3-5 2-6M34 15q3-5-2-6" stroke="#ffb81e" stroke-width="2.6" fill="none" stroke-linecap="round"/>'),play:fn('<rect x="3" y="7" width="42" height="34" rx="9" fill="#fff3d0"/><path d="M19 15l14 9-14 9z" fill="#c8102a"/>'),scroll:fn('<rect x="9" y="10" width="30" height="28" fill="#fff3d6" stroke="#c99a4a" stroke-width="1.5"/><rect x="5" y="6" width="38" height="6" rx="3" fill="url(#gR)"/><rect x="5" y="36" width="38" height="6" rx="3" fill="url(#gR)"/><path d="M15 19h18M15 25h18M15 31h11" stroke="#b30c1e" stroke-width="2.4" stroke-linecap="round"/>'),check:fn('<circle cx="24" cy="24" r="20" fill="url(#gG)"/><path d="M14 25l7 7 13-15" fill="none" stroke="#7a0c16" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),hand:fn('<path d="M19 26V9.5a3.5 3.5 0 0 1 7 0V22l9.5 2.2c3 .7 4.8 3.6 4.1 6.6L37.5 40c-.6 2.4-2.7 4-5.2 4H23c-1.8 0-3.5-.9-4.5-2.4L11.2 31a3.4 3.4 0 0 1 5.3-4.2z" fill="#fff8ec" stroke="#b30c1e" stroke-width="2.4" stroke-linejoin="round"/><path d="M26 22v8M31 23v7" stroke="#e7b9a5" stroke-width="2" stroke-linecap="round"/>'),nian:fn('<path d="M9 16Q4 6 11 3q-1 6 5 9M39 16q5-10-2-13 1 6-5 9" fill="url(#gG)"/><ellipse cx="24" cy="26" rx="17" ry="16" fill="url(#gR)"/><path d="M13 19l7 3M35 19l-7 3" stroke="#2a0408" stroke-width="3" stroke-linecap="round"/><circle cx="17.5" cy="25" r="3.6" fill="#ffe27a"/><circle cx="30.5" cy="25" r="3.6" fill="#ffe27a"/><rect x="16.8" y="22.5" width="1.4" height="5" fill="#2a0408"/><rect x="29.8" y="22.5" width="1.4" height="5" fill="#2a0408"/><path d="M14 33q10 9 20 0z" fill="#3a0408"/><path d="M17 33.5l2 3 2-2.6 3 3 3-3 2 2.6 2-3" fill="#fff" />'),envelope:fn('<rect x="8" y="4" width="32" height="40" rx="4" fill="url(#gR)"/><path d="M8 8q16 14 32 0V4H8z" fill="#8e0a18"/><circle cx="24" cy="17" r="7" fill="url(#gG)"/><path d="M21 17h6M24 14v6" stroke="#8e0a18" stroke-width="2"/>'),camera:fn('<rect x="4" y="13" width="40" height="27" rx="5" fill="url(#gG)"/><path d="M16 13l3-6h10l3 6z" fill="url(#gG)"/><circle cx="24" cy="26" r="9" fill="#7a0c16"/><circle cx="24" cy="26" r="5" fill="#ffcf4a"/>'),star:fn('<path d="M24 3l6.2 13 14.1 1.7-10.4 9.7 2.7 14L24 34.5 11.4 41.4l2.7-14L3.7 17.7 17.8 16z" fill="url(#gG)" stroke="#8a4a00" stroke-width="2" stroke-linejoin="round"/><path d="M17 17l7-9" stroke="#fffbe0" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>'),starEmpty:fn('<path d="M24 3l6.2 13 14.1 1.7-10.4 9.7 2.7 14L24 34.5 11.4 41.4l2.7-14L3.7 17.7 17.8 16z" fill="rgba(40,0,10,.45)" stroke="rgba(255,207,74,.55)" stroke-width="2" stroke-linejoin="round"/>'),lock:fn('<rect x="9" y="21" width="30" height="23" rx="4" fill="url(#gG)" stroke="#8a4a00" stroke-width="2"/><path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#c8c8d8" stroke-width="5"/><rect x="22" y="28" width="4" height="9" rx="2" fill="#5a2a00"/>'),plus:fn('<circle cx="24" cy="24" r="20" fill="#ffd34a"/><path d="M24 14v20M14 24h20" stroke="#8e0a18" stroke-width="5" stroke-linecap="round"/>')};var Pv=n=>document.getElementById(n);function xf(){let n={};document.body.insertAdjacentHTML("afterbegin",gf),document.querySelectorAll("[data-icon]").forEach(u=>{let f=_r[u.getAttribute("data-icon")];f&&(u.classList.contains("ico")?u.innerHTML=f:u.innerHTML='<span class="ico">'+f+"</span>")}),n.setIcon=function(u,f){u.innerHTML='<span class="ico">'+_r[f]+"</span>"};let e=["app","game-canvas","fx-layer","flash-layer","speed-lines","vignette","hud-stage-num","hud-coins","hud-energy","hud-energy-timer","hud-energy-btn","btn-mute","mute-ico","hud-progress","hud-progress-fill","progress-sheep","boss-bar","boss-name","boss-hp-text","boss-bar-fill","boss-bar-lag","squad-badge","sheep-count","stage-banner","stage-banner-t1","stage-banner-t2","callout","callout-t1","callout-t2","crit-banner","hint","hint-text","bottom-bar","btn-up-sheep","up-sheep-lv","up-sheep-cost","btn-up-fire","up-fire-lv","up-fire-cost","btn-boost","boost-ico","boost-name","boost-sub","boost-cta","modal-win","win-title","win-sheep","win-reward","btn-triple","triple-amount","btn-single","btn-poster","modal-fail","fail-title","fail-desc","btn-revive","btn-retry","modal-energy","energy-desc","btn-energy-ad","btn-energy-close","modal-poster","poster-img","btn-save-poster","btn-close-poster","toast","hud-stage","win-stars","win-star-tip","fail-coins","modal-levels","lv-list","btn-levels-close","tip","tip-t1","tip-t2"],t={};e.forEach(u=>{t[u.replace(/-([a-z])/g,(f,p)=>p.toUpperCase())]=Pv(u)}),n.el=t;let i=0;n.toast=function(u){t.toast.textContent=u,t.toast.classList.add("show"),clearTimeout(i),i=setTimeout(()=>t.toast.classList.remove("show"),1600)};let s=[];for(let u=0;u<36;u++){let f=document.createElement("div");f.className="ftxt",t.fxLayer.appendChild(f),s.push(f)}let r=0,o=new L;n.camera=null,n.project=function(u,f,p,x){return o.set(u,f,p).project(n.camera),x.x=(o.x+1)/2*t.app.clientWidth,x.y=(1-o.y)/2*t.app.clientHeight,x.z=o.z,x};let a={x:0,y:0,z:0};n.float=function(u,f,p,x,g){if(n.project(f,p,x,a),a.z>1)return;let m=s[r];r=(r+1)%s.length,m.textContent=u,m.className="ftxt",m.style.left=a.x+"px",m.style.top=a.y+"px",m.offsetWidth,m.className="ftxt run "+(g||"")},n.callout=function(u,f,p){t.calloutT1.textContent=u,t.calloutT2.textContent=f||"",t.callout.className="",t.callout.offsetWidth,t.callout.className="run "+(p||"")};let l=0;n.flash=function(u){t.flashLayer.className=u+" on",clearTimeout(l),l=setTimeout(()=>{t.flashLayer.className=u},60)},n.speedLines=function(){t.speedLines.classList.remove("on"),t.speedLines.offsetWidth,t.speedLines.classList.add("on")};let c=-1;n.setCount=function(u){if(u===c)return;let f=u>c;t.sheepCount.textContent=String(u),c>=0&&(t.squadBadge.classList.remove("pop","up","down"),t.squadBadge.offsetWidth,t.squadBadge.classList.add("pop",f?"up":"down")),c=u},n.placeBadge=function(u,f,p,x){if(!x){t.squadBadge.style.opacity="0";return}n.project(u,f,p,a),t.squadBadge.style.opacity="1";let g=t.squadBadge.offsetWidth;t.squadBadge.style.transform="translate("+Math.round(a.x-g/2)+"px,"+Math.round(a.y-34)+"px)"},n.setProgress=function(u){let f=Math.max(0,Math.min(1,u));t.hudProgressFill.style.width=(f*100).toFixed(1)+"%",t.progressSheep.style.left="calc(6px + (100% - 24px) * "+f.toFixed(3)+")"},n.setBoss=function(u,f,p){let x=Math.max(0,f/p);t.bossName.textContent=u,t.bossHpText.textContent=Math.max(0,Math.ceil(f))+" / "+p,t.bossBarFill.style.width=(x*100).toFixed(1)+"%",t.bossBarLag.style.width=(x*100).toFixed(1)+"%"},n.showBoss=function(u){t.bossBar.classList.toggle("hidden",!u),t.hudProgress.style.opacity=u?"0":"1"},n.banner=function(u,f){t.stageBannerT1.textContent=u,t.stageBannerT2.textContent=f||"",t.stageBanner.classList.add("show"),clearTimeout(n._bt),n._bt=setTimeout(()=>t.stageBanner.classList.remove("show"),1900)},n.crit=function(u,f){f&&(t.critBanner.textContent=f),t.critBanner.classList.toggle("show",u)},n.open=u=>u.classList.remove("hidden"),n.close=u=>u.classList.add("hidden"),n.tip=function(u,f){t.tipT1.textContent=u,t.tipT2.textContent=f||"",t.tip.classList.add("show"),clearTimeout(n._tt),n._tt=setTimeout(()=>t.tip.classList.remove("show"),2400)},n.hideTip=function(){clearTimeout(n._tt),t.tip.classList.remove("show")},n.setStars=function(u,f,p){u.innerHTML=[0,1,2].map(x=>'<span class="ico">'+_r[x<f?"star":"starEmpty"]+"</span>").join(""),u.classList.toggle("anim",!!p)};let h=u=>"rgb("+u.map(f=>Math.round(255*Math.pow(Math.min(1,f),1/2.2))).join(",")+")";return n.renderLevels=function(u,f){t.lvList.innerHTML="",u.forEach(p=>{let x=document.createElement("button");x.type="button",x.className="lv-row"+(p.cur?" cur":"")+(p.open?"":" locked");let g=p.th.sky;x.innerHTML='<span class="lv-emblem" style="background:linear-gradient(180deg,'+h(g.mid)+","+h(g.low)+" 60%,"+h(g.hor)+");--moon:"+h(p.th.moonA)+'"><b>'+p.s+'</b></span><span class="lv-main"><span class="lv-name">\u7B2C '+p.s+" \u5173 \xB7 "+p.name+'</span><span class="lv-boss">'+p.boss+'</span><span class="lv-mech">'+p.mech+"</span></span>"+(p.open?'<span class="lv-stars">'+[0,1,2].map(m=>'<span class="ico">'+_r[m<p.stars?"star":"starEmpty"]+"</span>").join("")+"</span>":'<span class="lv-lock"><span class="ico">'+_r.lock+"</span></span>"),x.addEventListener("click",()=>{if(!p.open){n.toast("\u5148\u901A\u5173\u7B2C "+(p.s-1)+" \u5173\u89E3\u9501");return}f(p.s)}),t.lvList.appendChild(x)})},n.anyModal=()=>["modalWin","modalFail","modalEnergy","modalPoster","modalLevels"].some(u=>!t[u].classList.contains("hidden"))||!document.getElementById("modal-mock-ad").classList.contains("hidden"),n}var xt=720,xi=960;function _f(n){return n>=500?"\u4E01\u672A\u7F8A\u5E74 \xB7 \u8D22\u795E\u7EDF\u5E05":n>=200?"\u4E07\u7F8A\u5927\u5143\u5E05":n>=100?"\u5343\u7F8A\u603B\u5175":n>=50?"\u767E\u7F8A\u5148\u950B\u5B98":"\u798F\u7F8A\u5C0F\u961F\u957F"}function Di(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function Lv(n,e,t,i,s){n.save(),n.translate(e,t),n.scale(i,i),n.strokeStyle=s,n.lineWidth=5,n.lineCap="round",n.beginPath(),n.arc(0,0,18,Math.PI*.2,Math.PI*1.9),n.arc(-8,2,8,Math.PI*1.9,Math.PI*.9,!0),n.stroke(),n.beginPath(),n.arc(34,6,14,Math.PI*1.1,Math.PI*2.4),n.stroke(),n.beginPath(),n.moveTo(-30,22),n.quadraticCurveTo(10,30,56,20),n.stroke(),n.restore()}function vf(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i),n.strokeStyle="#ffd36a",n.lineWidth=3,n.beginPath(),n.moveTo(0,-70),n.lineTo(0,-40),n.stroke();var s=n.createRadialGradient(-10,-10,6,0,0,50);s.addColorStop(0,"#ff6a4a"),s.addColorStop(1,"#b80e1c"),n.fillStyle=s,n.beginPath(),n.ellipse(0,0,44,38,0,0,Math.PI*2),n.fill(),n.fillStyle="#ffcf4a",n.fillRect(-22,-44,44,10),n.fillRect(-22,34,44,10),n.strokeStyle="rgba(255,210,110,0.6)",n.lineWidth=2;for(var r=-2;r<=2;r++)n.beginPath(),n.ellipse(0,0,Math.abs(r)*10+2,37,0,0,Math.PI*2),n.stroke();n.fillStyle="#ffe27a",n.font='bold 30px "PingFang SC","Microsoft YaHei",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("\u798F",0,2),n.strokeStyle="#ffcf4a",n.lineWidth=3;for(var o=-1;o<=1;o++)n.beginPath(),n.moveTo(o*8,44),n.lineTo(o*8,76),n.stroke();n.restore()}function Ac(n,e,t,i,s){n.save(),n.translate(e,t),n.scale(i,i),n.fillStyle="rgba(60,0,10,0.35)",n.beginPath(),n.ellipse(0,112,120,22,0,0,Math.PI*2),n.fill(),n.fillStyle="#5a3a2e",[-60,-24,24,60].forEach(function(l){Di(n,l-10,50,20,60,9),n.fill()});var r=s?"#ffd447":"#ffffff",o=s?"#e8a91a":"#efe6dc",a=[[-70,0,46],[-30,-30,50],[20,-34,50],[66,-6,46],[-48,36,44],[6,30,52],[56,34,42]];n.fillStyle=o,a.forEach(function(l){n.beginPath(),n.arc(l[0]+4,l[1]+6,l[2],0,Math.PI*2),n.fill()}),n.fillStyle=r,a.forEach(function(l){n.beginPath(),n.arc(l[0],l[1],l[2],0,Math.PI*2),n.fill()}),n.fillStyle="#e0192c",Di(n,-70,6,140,26,13),n.fill(),Di(n,30,20,26,56,10),n.fill(),n.fillStyle="#ffcf4a",n.fillRect(30,66,26,6),n.fillStyle="#f6dcc6",n.beginPath(),n.ellipse(0,-60,56,50,0,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(-66,-58,24,11,-.4,0,Math.PI*2),n.ellipse(66,-58,24,11,.4,0,Math.PI*2),n.fill(),n.strokeStyle="#ffc531",n.lineWidth=16,n.lineCap="round",n.beginPath(),n.arc(-46,-96,24,Math.PI*.1,Math.PI*1.6,!0),n.stroke(),n.beginPath(),n.arc(46,-96,24,Math.PI*.9,Math.PI*1.4),n.stroke(),n.fillStyle=r,[[-18,-110,20],[8,-116,22],[30,-106,16]].forEach(function(l){n.beginPath(),n.arc(l[0],l[1],l[2],0,Math.PI*2),n.fill()}),n.fillStyle="#1a0a0a",n.beginPath(),n.ellipse(-20,-58,9,12,0,0,Math.PI*2),n.ellipse(20,-58,9,12,0,0,Math.PI*2),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(-17,-62,3.5,0,Math.PI*2),n.arc(23,-62,3.5,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,110,130,0.55)",n.beginPath(),n.ellipse(-36,-38,11,7,0,0,Math.PI*2),n.ellipse(36,-38,11,7,0,0,Math.PI*2),n.fill(),n.strokeStyle="#8a3a2a",n.lineWidth=3.5,n.beginPath(),n.arc(-6,-36,6,.1*Math.PI,.9*Math.PI),n.arc(6,-36,6,.1*Math.PI,.9*Math.PI),n.stroke(),n.restore()}function Na(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i);var s=n.createLinearGradient(0,-20,0,20);s.addColorStop(0,"#fff2a8"),s.addColorStop(.5,"#ffc531"),s.addColorStop(1,"#c47a00"),n.fillStyle=s,n.beginPath(),n.moveTo(-34,-8),n.quadraticCurveTo(-30,18,0,20),n.quadraticCurveTo(30,18,34,-8),n.quadraticCurveTo(16,2,0,2),n.quadraticCurveTo(-16,2,-34,-8),n.fill(),n.beginPath(),n.ellipse(0,-4,14,11,0,0,Math.PI*2),n.fill(),n.restore()}function Iv(n){n=n||{};var e=n.stage||1,t=n.maxSheep||0,i=n.coins||0,s=n.title||_f(t),r=document.createElement("canvas");r.width=xt,r.height=xi;var o=r.getContext("2d"),a=o.createRadialGradient(xt/2,xi*.42,60,xt/2,xi*.5,xi*.75);a.addColorStop(0,"#e8323f"),a.addColorStop(.55,"#a80f1f"),a.addColorStop(1,"#4a0410"),o.fillStyle=a,o.fillRect(0,0,xt,xi),o.save(),o.translate(xt/2,470);for(var l=0;l<24;l++)o.rotate(Math.PI*2/24),o.fillStyle=l%2?"rgba(255,210,110,0.07)":"rgba(255,240,180,0.03)",o.beginPath(),o.moveTo(0,0),o.lineTo(-60,-620),o.lineTo(60,-620),o.closePath(),o.fill();o.restore();for(var c=0;c<9;c++)Lv(o,60+c*97%640,250+c*173%520,.9+c%3*.3,"rgba(255,200,110,0.16)");o.strokeStyle="#f6c65b",o.lineWidth=10,Di(o,22,22,xt-44,xi-44,34),o.stroke(),o.strokeStyle="rgba(255,220,140,0.55)",o.lineWidth=3,Di(o,40,40,xt-80,xi-80,26),o.stroke(),o.fillStyle="#f6c65b",[[40,40],[xt-40,40],[40,xi-40],[xt-40,xi-40]].forEach(function(U){o.save(),o.translate(U[0],U[1]),o.rotate(Math.PI/4),o.fillRect(-14,-14,28,28),o.fillStyle="#a80f1f",o.fillRect(-7,-7,14,14),o.fillStyle="#f6c65b",o.restore()}),vf(o,110,150,.9),vf(o,xt-110,150,.9),o.textAlign="center",o.textBaseline="middle",o.fillStyle="#ffe9a8",o.font='bold 30px "PingFang SC","Microsoft YaHei",sans-serif',o.fillText("2027 \u4E01\u672A\u7F8A\u5E74 \xB7 \u65B0\u6625\u6218\u62A5",xt/2,96);var h=o.createLinearGradient(0,130,0,200);h.addColorStop(0,"#fff6c8"),h.addColorStop(.5,"#ffd24a"),h.addColorStop(1,"#e88a12"),o.font='900 68px "PingFang SC","Microsoft YaHei",sans-serif',o.lineWidth=10,o.strokeStyle="#5a0610",o.strokeText("\u538B\u5C81\u94B1\u500D\u589E\u95E8",xt/2,168),o.fillStyle=h,o.fillText("\u538B\u5C81\u94B1\u500D\u589E\u95E8",xt/2,168);var u=o.createRadialGradient(xt/2,430,20,xt/2,430,230);if(u.addColorStop(0,"rgba(255,230,140,0.55)"),u.addColorStop(1,"rgba(255,200,80,0)"),o.fillStyle=u,o.beginPath(),o.arc(xt/2,430,230,0,Math.PI*2),o.fill(),n.snapshot){var f=96,p=236,x=xt-192,g=330,m=n.snapshot,d=Math.max(x/m.width,g/m.height),y=m.width*d,v=m.height*d;o.save(),Di(o,f,p,x,g,26),o.clip(),o.drawImage(m,f+(x-y)/2,p+(g-v)*.58,y,v),o.restore(),o.strokeStyle="#ffd56a",o.lineWidth=7,Di(o,f,p,x,g,26),o.stroke()}else Ac(o,xt/2-170,470,.62,!1),Ac(o,xt/2+170,470,.62,!1),Ac(o,xt/2,430,1.05,t>=100);Na(o,140,610,1.1),Na(o,xt-140,600,1.2),Na(o,xt/2-230,330,.8),Na(o,xt/2+230,320,.8),o.save();var b=600,P=o.createLinearGradient(0,b-34,0,b+34);P.addColorStop(0,"#ffe48a"),P.addColorStop(1,"#e09a1c"),o.fillStyle=P,o.beginPath(),o.moveTo(150,b-34),o.lineTo(xt-150,b-34),o.lineTo(xt-120,b),o.lineTo(xt-150,b+34),o.lineTo(150,b+34),o.lineTo(120,b),o.closePath(),o.fill(),o.fillStyle="#7a1200",o.font='900 34px "PingFang SC","Microsoft YaHei",sans-serif',o.fillText("\u7F8A\u5E74\u7EDF\u5E05\u79F0\u53F7\uFF1A"+s,xt/2,b+2),o.restore();for(var A=[["\u901A\u5173\u5173\u6570","\u7B2C "+e+" \u5173"],["\u6700\u9AD8\u96C6\u7ED3\u798F\u7F8A",t+" \u53EA"],["\u7D2F\u8BA1\u538B\u5C81\u91D1\u5E01",String(i)]],C=196,k=16,_=(xt-(C*3+k*2))/2,S=0;S<A.length;S++){var B=_+S*(C+k),W=668;o.fillStyle="rgba(60,0,10,0.45)",Di(o,B,W,C,128,20),o.fill(),o.strokeStyle="rgba(255,210,120,0.75)",o.lineWidth=3,Di(o,B,W,C,128,20),o.stroke(),o.fillStyle="#ffd9b0",o.font='bold 24px "PingFang SC","Microsoft YaHei",sans-serif',o.fillText(A[S][0],B+C/2,W+36),o.fillStyle="#ffe27a",o.font='900 40px "Arial Black","PingFang SC",sans-serif',o.fillText(A[S][1],B+C/2,W+86)}o.fillStyle="#ffe9c0",o.font='bold 26px "PingFang SC","Microsoft YaHei",sans-serif',o.fillText("\u5C04\u7FFB\u8D1F\u53F7\u95E8 \xB7 \u51B2\u8FC7\u500D\u589E\u95E8 \xB7 \u767E\u7F8A\u8F70\u788E\u5E74\u517D",xt/2,846),o.fillStyle="rgba(255,233,192,0.7)",o.font='22px "PingFang SC","Microsoft YaHei",sans-serif';var oe=new Date;return o.fillText("\u798F\u7F8A\u51B2\u51B2\u51B2 \xB7 \u65B0\u6625\u5927\u5409  "+oe.getFullYear()+"."+(oe.getMonth()+1)+"."+oe.getDate(),xt/2,890),r.toDataURL("image/png")}var Rc={width:xt,height:xi,titleFor:_f,render:Iv};var Rs=window.PlatformAdapter||{isFeedFirstScreen:!1,unlockFullInteraction(){},saveImageDataUrl(){return!1}},wr=window.AdBridge||{isEnabled:()=>!1,showRewarded:(n,e)=>e&&e({slot:n})},Et=/[?&]qa=1/.test(location.search),Uv=/[?&]hq=1/.test(location.search),fe=xf(),ye=fe.el;wr.isEnabled()||document.body.classList.add("ads-off");Rs.isFeedFirstScreen&&document.body.classList.add("feed-first");var $n=ye.gameCanvas,Ni=new Vr({canvas:$n,antialias:!0,powerPreference:"high-performance"});Ni.outputColorSpace=qt;Ni.toneMapping=Zr;Ni.toneMappingExposure=.92;var Ps=new Wr,Ha=new Wr,Tf=56,yt=new An(Tf,9/16,.1,700);fe.camera=yt;var Mr=af(Ps,Ni),Ee=lf(Ps),Nn=hf(Ps,Ha,Mr.mats),Fe=uf(Ps,Ha),ke=ff(Ps,Ni,yt),En=of(Ps,Ha,ke,Mr.mats),jt=mf(Ni,Ps,yt,Ha);function Af(){let n=ye.app.clientWidth||window.innerWidth,e=ye.app.clientHeight||window.innerHeight;yt.aspect=n/e,yt.userData.fovAdj=n/e>.75?-8:0,yt.updateProjectionMatrix(),jt.resize(n,e)}window.addEventListener("resize",Af);Af();var Oe="idle",Dn=et.get().stage||1,mt=Ta(Dn),Ge=0,We=0,Wt=0,Ze=5,Vn=0,Fi=0,li=!1,jn=0,Dc=!1,on=0,Ba=0,br=0,yr=0,ho=0,Dv=1,Cs=0,Ga=!0,Ic=0,uo=!1,vi=0,Er=0,Sr=0,Le={t:0,cast:0,weak:null,dmgAcc:0,dmgPopT:0,finale:!1,finaleTake:0,chargeT:0},rn={pos:new L(0,6.4,11.2),look:new L(0,.8,-12),fovKick:0,fovVel:0,dip:0},za=0,yf=!1,Un={hurt:0,perfect:0,hits:0,miss:0,kills:0},is=0,Rf=(n,e)=>n+Math.floor(Math.random()*(e-n+1)),Mf=n=>Rf(n[0],n[1]),fo=()=>et.fireStats();function po(n){Dn=n,mt=Ta(n),ke.clearAll(),Ee.clearFlyers(),Mr.applyTheme(Ec(mt)),Mr.buildTrack(mt),Nn.build(mt),En.build(mt),Object.assign(Un,{hurt:0,perfect:0,hits:0,miss:0,kills:0}),Le.second=null,Le.meteor=0,Le.firstHit=!1,Fe.reset(mt,n,Mr.arenaZ-2.5),br=mt.bossD-1.5,Ge=0,We=Wt=0,Ze=et.startSheep(),Vn=0,li=!1,et.get().boostReady&&(li=!0,Ze+=to,Vn=to),Fi=Ze,jn=0,Dc=!1,Ba=0,Oe="idle",on=0,uo=!1,Le.weak=null,Le.finale=!1,Ee.mode="idle",Ee.facing=Math.PI,Ee.turning=!1,Ee.x=0,Ee.z=0,Ee.squash=1,Ee.setCount(Ze,Vn,{instant:!0}),rn.pos.set(0,6.4,11.2),rn.look.set(0,.8,-12),rn.fovKick=rn.fovVel=0,fe.showBoss(!1),fe.setBoss(mt.boss,Fe.hp,Fe.maxHp),fe.crit(!1),fe.setProgress(0),ye.vignette.classList.remove("on"),ye.hint.classList.remove("hidden"),ye.bottomBar.classList.remove("gone"),fe.banner("\u7B2C "+n+" \u5173 \xB7 "+mt.name,mt.boss+" HP "+mt.hp+(mt.intro?" \xB7 "+mt.intro.t1:"")),mo(),Et&&Ve.events.push("build:"+n)}function mo(){let n=et.get();ye.hudStageNum.textContent=String(Dn),ye.hudCoins.textContent=String(n.coins),ye.hudEnergy.textContent=n.energy+"/"+et.ENERGY_MAX,Cf();let e=et.upgradeCost("sheep"),t=et.upgradeCost("fire");ye.upSheepLv.textContent="Lv."+n.sheepLvl,ye.upFireLv.textContent="Lv."+n.fireLvl,ye.upSheepCost.textContent=et.isMaxLevel("sheep")?"\u6EE1\u7EA7":String(e),ye.upFireCost.textContent=et.isMaxLevel("fire")?"\u6EE1\u7EA7":String(t),ye.btnUpSheep.classList.toggle("poor",n.coins<e),ye.btnUpFire.classList.toggle("poor",n.coins<t);let i=n.boostReady||li;ye.btnBoost.classList.toggle("ready",i),fe.setIcon(ye.boostIco,i?"check":"boost"),ye.boostName.textContent=i?"\u795E\u88C5\u5DF2\u5C31\u7EEA":"\u9EC4\u91D1\u795E\u88C5",ye.boostCta.textContent=i?"\u672C\u5C40\u751F\u6548":wr.isEnabled()?"\u514D\u8D39\u8BD5\u7528":"\u514D\u8D39\u9886\u53D6",ye.boostCta.parentNode.classList.toggle("ad",!i)}function Cf(){let n=et.nextEnergyInSec();ye.hudEnergyTimer.textContent=n>0?Math.floor(n/60)+":"+String(n%60).padStart(2,"0"):""}setInterval(()=>{ye.hudEnergy.textContent=et.get().energy+"/"+et.ENERGY_MAX,Cf()},1e3);function ss(n,e,t,i){n=Math.round(n),!(n<=0)&&(et.addCoins(n),ye.hudCoins.textContent=String(et.get().coins),e!=null&&fe.float("+"+n+" \u91D1\u5E01",e,t,i,"mid gold"),Ue("coin"))}var dn=n=>{yr=Math.min(.5,Math.max(yr,n))},Oi=n=>{rn.fovVel+=n*16};Ee.onMerge=function(n,e){let t=n==="king";ke.pillar(e.x,e.z,t?2.4:1.4,t?14:8,t?1.2:.8),ke.ring(e.x,e.z,_e.gold,.4,t?7:4,t?.9:.6),ke.burst(e.x,1.2,e.z,t?90:46,[_e.gold,_e.gold2,_e.white],t?10:7,.55,.9,4),Ue(t?"kingMerge":"merge"),t?(fe.callout("\u91D1\u51A0\u7F8A\u738B\u964D\u4E34","\u767E\u7F8A\u5408\u4E00 \xB7 \u6247\u5F62\u5143\u5B9D\u96E8","gold"),dn(.25),Oi(6),jt.zoom=Math.max(jt.zoom,.35)):(fe.float("\u9192\u72EE\u5408\u4F53\uFF01",e.x,2.8,e.z,"big gold"),dn(.1),Oi(2.5)),Et&&Ve.events.push("merge:"+n)};Ee.onSplit=function(n,e){Le.finale||(ke.burst(e.x,1,e.z,30,[_e.white,_e.wool,_e.gold],6,.5,.6,3),ke.ring(e.x,e.z,_e.white,.3,2.6,.4),Ue("puff"),fe.float("\u562D\uFF01",e.x,2.4,e.z,"mid"))};function ai(n,e){Ze=Math.max(0,Math.round(n)),Vn>Ze&&(Vn=Ze),Ze>Fi&&(Fi=Ze),Ee.setCount(Ze,Vn,e)}var gn=null,Pf=()=>!Rs.isFeedFirstScreen;$n.addEventListener("pointerdown",n=>{if(Qi(),fe.anyModal())return;let e=Rs.isFeedFirstScreen;if(!(Oe==="idle"&&!Fc())&&(gn={id:n.pointerId,xLast:n.clientX,t0:performance.now(),moved:0,feedTap:e},Pf()))try{$n.setPointerCapture(n.pointerId)}catch{}});$n.addEventListener("pointermove",n=>{if(!gn||gn.id!==n.pointerId)return;let e=n.clientX-gn.xLast;gn.xLast=n.clientX,gn.moved+=Math.abs(e),Pf()&&(Oe==="run"||Oe==="battle"||Oe==="launch")&&(Wt+=e*(8/$n.clientWidth)*1.3)});function Nv(n){if(!gn||gn.id!==n.pointerId)return;let e=performance.now()-gn.t0;if(gn.moved<12&&e<380&&(Oe==="run"||Oe==="battle"||Oe==="launch")&&(gn.started||gn.feedTap)){let t=n.clientX<$n.clientWidth/2;if(Oe==="battle"){let i=Nc(We);Wt=Kn[Math.max(0,Math.min(2,i+(t?-1:1)))].x}else Wt=t?-2:2;Ue("whoosh")}gn=null}$n.addEventListener("pointerup",Nv);$n.addEventListener("pointercancel",()=>{gn=null});$n.addEventListener("pointerdown",()=>{gn&&gn.started==null&&(gn.started=Oe!=="launch")});window.addEventListener("keydown",n=>{if(fe.anyModal())return;let e=n.key;if(!(Oe==="idle"&&[" ","Enter","ArrowUp","ArrowLeft","ArrowRight","a","d"].includes(e)&&(Qi(),!Fc()))){if(Oe==="run")(e==="ArrowLeft"||e==="a"||e==="A")&&(Wt=-2),(e==="ArrowRight"||e==="d"||e==="D")&&(Wt=2);else if(Oe==="battle"){let t=Nc(We);(e==="ArrowLeft"||e==="a"||e==="A")&&(Wt=Kn[Math.max(0,t-1)].x),(e==="ArrowRight"||e==="d"||e==="D")&&(Wt=Kn[Math.min(2,t+1)].x)}}});function Nc(n){let e=0;for(let t=1;t<3;t++)Math.abs(Kn[t].x-n)<Math.abs(Kn[e].x-n)&&(e=t);return e}function Fc(){return et.useEnergy()?(Oe="launch",on=0,ye.hint.classList.add("hidden"),ye.bottomBar.classList.add("gone"),ye.stageBanner.classList.remove("show"),Rs.isFeedFirstScreen&&Rs.unlockFullInteraction(),document.body.classList.remove("feed-first"),et.get().boostReady&&et.setBoost(!1),vc(),mo(),!0):(If("\u6311\u6218\u4F53\u529B\u7528\u5B8C\u5566\uFF01\u8865\u5145\u4F53\u529B\u7EE7\u7EED\u51B2\u950B\uFF5E"),!1)}function Fv(){Oe="run",on=0,Ee.mode="run",Ee.facing=0,Ee.turning=!0,Ee.forEachUnit((n,e,t,i,s)=>{s.delay=Math.random()*.14}),za=7,Oi(11),fe.speedLines(),Ue("launch"),ke.ring(We,-Ge,_e.gold,.5,5,.5),ke.burst(We,.3,-Ge+.6,30,[_e.white,_e.gold],5,.4,.5,1),Et&&Ve.events.push("launch")}function ka(n,e,t){Un.hurt++,ai(Ze-n),fe.float(t||"-"+n,e??We,2.8,-Ge-1,"big red"),fe.flash("red"),dn(.2),Ze<=0&&Tr(Oe==="battle")}function Ov(n){if(n.lock>0){n.jelly=1.4,ke.burst(We,1.6,-Ge-1,30,[_e.white,[.6,.6,.8],_e.gold],7,.45,.6,3),Ue("lockHit"),Ue("gateBad"),ka(Math.min(Ze,no),We,"\u9501\u4F4F\u4E86 -"+Math.min(Ze,no)),Et&&Ve.events.push("bump");return}let e=Ze,t=wc(n.op,n.v);n.op==="add"?ai(Ze+n.v):n.op==="mul"?(Vn*=n.v,ai(Ze*n.v)):(Vn=Math.ceil(Vn/n.v),ai(Math.ceil(Ze/n.v)));let i=-Ge;Ze>e?(fe.float(t,We,3.2,i-2,"big "+(n.kind==="gold"?"gold":"blue")),ke.burst(We,1.4,i-1,46,[_e.blue,_e.cyan,_e.gold,_e.white],8,.5,.8,4),fe.flash(n.kind==="gold"?"gold":"blue"),n.op==="mul"&&n.v>=3?(ho=.09,Oi(9),jt.zoom=.38,dn(.2),fe.speedLines(),Ue("mulBig"),fe.callout("\xD7"+n.v+" \u500D\u589E","\u798F\u7F8A "+e+" \u2192 "+Ze,"gold"),Et&&Ve.events.push("mul3")):n.op==="mul"?(Oi(4.5),jt.zoom=Math.max(jt.zoom,.22),dn(.1),Ue("gateGood")):Ue("gateGood")):(Un.hurt++,fe.float(t,We,3.2,i-2,"big red"),ke.burst(We,1.2,i-1,26,[_e.red,_e.orange],6,.45,.6,3),Ue("gateBad"),fe.flash("red"),dn(.18)),Ze<=0&&Tr(!1)}function Bv(n,e){if(n.jelly=Math.max(n.jelly,.6),n.hitCount++,n.lock>0){let i=Nn.hitLock(n,e.dmg);ke.burst(e.x,e.y+.9,-n.row.d+.3,i?70:3,i?[_e.gold,_e.gold2,_e.white]:[_e.white,[.7,.7,.9]],i?9:3,i?.55:.25,i?.9:.25,i?4:0,.5),i?(Ue("lockBreak"),dn(.2),Oi(4),fe.flash("gold"),fe.float("\u9501\u94FE\u7C89\u788E\uFF01",n.x,4.4,-n.row.d,"big gold"),ke.ring(n.x,-n.row.d,_e.gold,.5,4,.5),ss(5),Et&&Ve.events.push("unlock")):Ue("lockHit");return}if(n.op!=="add"||n.seq){ke.burst(e.x,e.y+.8,-n.row.d+.2,2,[_e.white,_e.gold],3,.25,.25,0,.4),Ue("tink");return}let t=n.v<=0;Nn.setValue(n,n.v+1),n.flash=.5,ke.burst(e.x,e.y+.8,-n.row.d+.2,3,[_e.gold,_e.white],4,.3,.3,1,.5),Ue("hit",{step:Math.min(9,Math.max(0,Math.floor((n.v+6)/3)))}),n.hitCount%3===0&&fe.float("+1",n.x+(Math.random()-.5)*1.4,3.2,-n.row.d,"small"),t&&n.v>0&&(n.jelly=1.6,ke.burst(n.x,1.8,-n.row.d+.2,50,[_e.blue,_e.cyan,_e.gold,_e.white],8,.55,.9,3),fe.float("\u7FFB\u6B63\uFF01",n.x,4.2,-n.row.d,"mid blue"),Ue("flip"),fe.flash("blue"),dn(.1),ss(2))}Nn.onCycle=function(n){let e=n.row.d-Ge;e>0&&e<60&&Ue("cycle",{vol:.6})};En.onWave=function(){Ue("roar",{vol:.45,rate:1.6})};function Oc(n,e){n.alive=!1,n.group.visible=!1;let t=-n.d;ke.burst(n.x,.9,t,46,e?[_e.gold,_e.gold2,_e.red,_e.white]:[_e.red,_e.orange,_e.gold],8,.55,.9,5),ke.ring(n.x,t,_e.gold,.4,3,.4),Ue("barrel"),dn(.14),e&&(ke.coinRain(n.x,1,t,10,4),ss(n.maxHp*2,n.x,2.2,t))}function zv(n){if(Ze<=0)return;let e=fo(),t=li?2:1,i=jn>0;if(vi-=n,vi<=0){vi+=e.interval*(i?.7:1),vi<0&&(vi=0);let r=e.perVolley*t;i&&(r=Math.min(6,r*2+1));let o=Math.min(Ee.radius*1.1,.35*(r-1)),a=-Ge+Math.min(-.3,Ee.frontZ*.5);for(let l=0;l<r;l++){let c=r===1?0:(l/(r-1)-.5)*o*2;ke.spawnBullet({x:We+c+(Math.random()-.5)*.1,y:.75+Math.random()*.2,z:a,vz:-34,dmg:e.bulletDmg*t*(i?2:1),crit:i,range:34})}Ue("shoot")}let s=Ee.tiers;if(s.lions>0&&(Er-=n,Er<=0)){Er+=.42/Math.min(3,Ee.meshes.lion.vis);let r=Math.floor(Math.random()*Ee.meshes.lion.vis),o=Ee.unitWorld("lion",r,new L);ke.spawnBullet({x:o.x,y:1.3,z:o.z-.8,vz:-34*.9,dmg:e.bulletDmg*4*t,big:1,pierce:2,scale:.95,crit:!0,range:38}),Ue("bigShot",{vol:.5})}if(s.king>0&&(Sr-=n,Sr<=0)){Sr+=.55;let r=Ee.unitWorld("king",0,new L);for(let o=-2;o<=2;o++)ke.spawnBullet({x:r.x,y:2,z:r.z-1.2,vx:o*2.6,vz:-34*.95,dmg:e.bulletDmg*3*t,big:1,pierce:1,scale:.6,crit:!0,range:40})}}function kv(n,e){if(Oe==="battle"||Oe==="finale"||Oe==="win"){let t=Fe.z+1.4*Fe.scale;return n.z<=t?(ke.burst(n.x,n.y,t,n.big?5:2,[_e.gold,_e.orange,_e.white],4,.3,.3,1,.4),Fe.hit(n.big?.06:.02),Ue("bossHit",{vol:.6}),!0):!1}for(let t of Nn.rows){if(t.passed)continue;let i=-t.d;if(e>i&&n.z<=i){for(let s of t.gates)if(Math.abs(n.x-s.x)<s.w/2)return Bv(s,n),!0}}for(let t of En.wheels){if(!t.alive)continue;let i=-t.d+.4;if(!(e>i&&n.z<=i)||Math.abs(n.x-t.x)>1.05||n.hitSet&&n.hitSet.has(t))continue;let s=En.damageWheel(t,n.dmg);if(Ue(s?"wheelBoom":"wheelHit"),s&&(dn(.18),fe.float("\u523A\u8F6E\u8F70\u7206\uFF01",t.x,3,-t.d,"mid gold"),ss(18,t.x,2.2,-t.d),Et&&Ve.events.push("wheelKill")),n.pierce>0){n.pierce--,n.hitSet=n.hitSet||new Set,n.hitSet.add(t);continue}return!0}for(let t of En.minions){if(!(e>t.z-.3&&n.z<=t.z+.3)||Math.abs(n.x-t.x)>.75)continue;return En.damageMinion(t,n.dmg)?(Un.kills++,Ue("minionDie"),ss(3,t.x,2.2,t.z)):Ue("hit",{step:2}),!n.pierce||(n.pierce--,!1)}for(let t of Nn.barrels){if(!t.alive)continue;let i=-t.d+.75;if(!(!(e>i&&n.z<=i)||Math.abs(n.x-t.x)>.9)&&!(n.hitSet&&n.hitSet.has(t))){if(t.hp-=n.dmg,t.jelly=1,ke.burst(n.x,n.y+.4,i,3,[_e.gold,_e.red],4,.3,.3,1,.4),Ue("hit",{step:1}),t.hp<=0?Oc(t,!0):Nn.redrawBarrel(t),n.pierce>0){n.pierce--,n.hitSet=n.hitSet||new Set,n.hitSet.add(t);continue}return!0}}return!1}function Hv(){Oe="intro",on=0,fe.hideTip(),Ge=br,Wt=0,Ee.mode="battle",ke.clearBullets(),fe.showBoss(!0),fe.setBoss(mt.boss,Fe.hp,Fe.maxHp),ye.vignette.classList.add("on"),Ue("roar"),Gu(.4,1.2),Fe.hit(.5),dn(.25),fe.callout(mt.boss+"\u73B0\u8EAB","\u8F70\u788E\u91D1\u7532 \xB7 \u8FFD\u91D1\u8272\u7834\u7EFD",""),Et&&Ve.events.push("intro")}function Gv(){Oe="battle",on=0,Le.t=0,Le.cast=0,Le.weak=null,Le.dmgAcc=0,Le.dmgPopT=0,Le.finale=!1,Le.second=null,Le.meteor=0,Le.firstHit=!1,Et&&Ve.events.push("battle")}function Vv(){let n=fo();return .9*Math.pow(Math.max(0,Ze),.85)*n.bulletDmg*(li?2:1)*(jn>0?2:1)}var Wv=n=>1-(n+1)/(Fe.armorCount+1);function Bc(n,e,t,i,s){if(!Fe.alive)return;Fe.hp-=n,Fe.hit(.05);let r=Fe.hp/Fe.maxHp;for(;Fe.armorLeft>0&&r<=Wv(Fe.armorCount-Fe.armorLeft);){let o=Fe.breakArmor();o&&(ke.burst(o.x,o.y,o.z,60,[_e.gold,_e.gold2,_e.white],9,.55,1,4,1.5),ke.coinRain(o.x,o.y,o.z,14,6),Ue("crack"),dn(.22),fe.float("\u91D1\u7532\u5D29\u843D\uFF01",o.x,o.y+1.4,o.z,"mid gold"))}e!=null&&fe.float("-"+Math.round(n),e,t,i,s||"dmg"),fe.setBoss(mt.boss,Fe.hp,Fe.maxHp),Fe.hp<=0&&Kv()}var Mt=new L,oi=new L;function Xv(n){let e=fo(),t=jn>0;vi-=n;let i=Fe.scale,s=()=>oi.set((Math.random()-.5)*3.2*i,(1.8+Math.random()*3.6)*i,Fe.z+1.2*i);if(vi<=0&&Ee.meshes.white.vis>0){vi+=e.interval*(t?.6:1),vi<0&&(vi=0);let r=Ee.meshes.white.vis,o=Math.min(7,1+Math.floor(r/14))*(li?2:1);for(let a=0;a<o;a++){Ee.unitWorld("white",Math.floor(Math.random()*r),Mt),s();let l=oi.sub(Mt.setY(.7)).normalize().multiplyScalar(30);ke.spawnBullet({x:Mt.x,y:.7,z:Mt.z-.3,vx:l.x,vy:l.y,vz:l.z,crit:t,range:60})}Ue("shoot",{vol:.7})}if(Ee.tiers.lions>0&&(Er-=n,Er<=0)){Er+=.36/Math.min(3,Ee.meshes.lion.vis),Ee.unitWorld("lion",Math.floor(Math.random()*Ee.meshes.lion.vis),Mt),s();let r=oi.sub(Mt.setY(1.3)).normalize().multiplyScalar(28);ke.spawnBullet({x:Mt.x,y:1.3,z:Mt.z-.6,vx:r.x,vy:r.y,vz:r.z,big:1,scale:.95,crit:!0,range:60}),Ue("bigShot",{vol:.45})}if(Ee.tiers.king>0&&(Sr-=n,Sr<=0)){Sr+=.5,Ee.unitWorld("king",0,Mt);for(let r=-2;r<=2;r++){s(),oi.x=r*1.1*i;let o=oi.sub(Mt.setY(2)).normalize().multiplyScalar(28);ke.spawnBullet({x:Mt.x,y:2,z:Mt.z-1,vx:o.x,vy:o.y,vz:o.z,big:1,scale:.6,crit:!0,range:60})}}}function Ef(n,e){let t=Nc(We),i=[0,1,2].filter(r=>r!==t),s=n??i[Math.floor(Math.random()*i.length)];Et&&Ve.forceLane!=null&&n==null&&(s=Ve.forceLane),Le.weak={lane:s,t:0,perfectZone:!1,pair:e||1,win:mt.weakWindow},Fe.cast(Kn[s].part),Ue("telegraph"),ke.weak.group.visible=!0,ke.weak.group.position.set(Kn[s].x,0,-Ge+Ee.frontZ-2.6),yf?e===2?fe.callout("\u53CC\u8FDE\u95EA\u51FB","\u7D27\u63A5\u5F02\u4FA7\u7B2C\u4E8C\u73AF \xB7 \u53CC\u4E2D\u89E6\u53D1\u7687\u51A0\u66B4\u51FB","gold low"):fe.callout(Kn[s].name,mt.double?"\u53CC\u8FDE\u95EA\u51FB\u7834\u7EFD \xB7 \u7B2C\u4E00\u73AF":"","gold low"):(yf=!0,fe.callout("\u6ED1\u5411\u91D1\u8272\u7834\u7EFD","\u91D1\u73AF\u6536\u62E2\u65F6\u7AD9\u8FDB\u5708\u5185 \xB7 \u6B63\u4E2D\u5FC3\u5224\u5B8C\u7F8E","low")),Et&&Ve.events.push("weak:"+s)}function qv(){let n=Le.weak;Le.weak=null;let e=!1;ke.weak.group.visible=!1,Fe.showWeak(null);let t=Kn[n.lane],i=Math.abs(We-t.x),s=Fe.anchorWorld(t.part,new L);if(i<=bs){let r=i<=wa,o=fo(),a=((mt.weakPct||.08)*mt.hp+Ze*.6*o.bulletDmg)*(r?2:1)*(li?1.5:1);Fe.stagger(),ho=.12,dn(r?.45:.3),Oi(r?10:6),jt.zoom=r?.4:.26,fe.flash("gold"),fe.speedLines(),Ue(r?"perfect":"weakHit"),fe.callout(r?"\u5B8C\u7F8E\u7834\u7EFD":"\u7834\u7EFD",r?"\u4F24\u5BB3 \xD72 \xB7 \u5168\u519B\u91D1\u8272\u8D2F\u901A\u66B4\u51FB":"\u6253\u65AD\u65BD\u6CD5 \xB7 \u5168\u519B\u66B4\u51FB","gold"),ke.burst(s.x,s.y,s.z,r?140:80,[_e.gold,_e.gold2,_e.white,_e.orange],r?13:10,.7,1.1,5,1),ke.coinRain(s.x,s.y,s.z,r?46:22,r?9:6),ke.ring(t.x,-Ge,_e.gold,.5,r?9:6,.6),jn=Math.max(jn,r?2.6:1.6),fe.crit(!0,r?"\u5B8C\u7F8E\u7834\u7EFD \xB7 \u5168\u519B\u91D1\u8272\u8D2F\u901A\u66B4\u51FB":"\u5168\u519B\u91D1\u8272\u8D2F\u901A\u66B4\u51FB"),Ee.forEachUnit((c,h,u)=>{if(Math.random()>.35)return;let f=oi.copy(s).sub(Mt.set(h,1,u)).normalize().multiplyScalar(36);ke.spawnBullet({x:h,y:1,z:u,vx:f.x,vy:f.y,vz:f.z,big:1,scale:c==="white"?.55:.9,crit:!0,range:60})}),e=!0,r?Un.perfect++:Un.hits++;let l=a;n.pair===2&&Le.firstHit&&(l+=(mt.crownPct||.12)*mt.hp,fe.callout("\u7687\u51A0\u7EC8\u6781\u66B4\u51FB","\u53CC\u8FDE\u95EA\u51FB\u5168\u4E2D","gold"),Ue("kingMerge"),ke.pillar(s.x,Fe.z+1,3.5,18,1.1),ke.coinRain(s.x,s.y,s.z,50,10),Et&&Ve.events.push("crown")),Bc(l,s.x,s.y+1,s.z,"dmg crit"),ss(r?12:5),Et&&Ve.events.push(r?"perfect":"hit")}else{Fe.taunt(),Un.miss++,Un.hurt++;let r=Math.min(Ze,mt.missLose);ke.ring(0,Fe.z+2,_e.red,1,14,.7),Ue("taunt"),dn(.2),fe.float("\u563F\u563F\uFF5E",s.x,s.y+1.5,s.z,"mid red");for(let o=0;o<r;o++)Ee.unitWorld("white",Math.max(0,Ee.meshes.white.vis-1-o),Mt),Ee.fly("white",Mt.setY(.4),oi.set(Mt.x+(Math.random()-.5)*8,0,Mt.z+6),{dur:.7,arc:3,spin:10,fall:!0});ai(Ze-r),fe.float("-"+r,We,2.4,-Ge,"mid red"),Ze<=0&&Tr(!0),Et&&Ve.events.push("miss")}if(mt.double&&n.pair===1&&Oe==="battle"){Le.firstHit=e;let r=n.lane===0?2:n.lane===2||Math.random()<.5?0:2;Le.second={delay:.35,lane:r}}}function Yv(){let n=Math.max(-3,Math.min(3,We)),e=-Ge+Ee.frontZ*.3;Fe.cast("head"),Ue("meteorTell"),fe.float("\u5F53\u5FC3\u9668\u77F3\uFF01",n,3.2,e,"mid red"),En.meteor(n,e,Ku,Ju,t=>{if(Fe.stopCast(),Ue("meteorBoom"),ke.burst(t.x,.6,t.z,90,[_e.red,_e.orange,[1.8,.8,.15]],11,.6,.8,5,1),ke.ring(t.x,t.z,_e.orange,.4,5,.5),dn(.35),Math.abs(We-t.x)<t.R+Ee.radius*.4){let i=Math.min(Ze,Rf(8,12));for(let s=0;s<Math.min(6,i);s++)Ee.unitWorld("white",Math.max(0,Ee.meshes.white.vis-1-s),Mt),Ee.fly("white",Mt.setY(.4),oi.set(Mt.x+(Math.random()-.5)*10,0,Mt.z+5),{dur:.8,arc:4,spin:12,fall:!0});ka(i,t.x,"\u8F70\uFF01-"+i),Et&&Ve.events.push("meteorHit")}else fe.float("\u95EA\u907F\uFF01",We,2.8,-Ge,"mid blue"),Et&&Ve.events.push("meteorDodge")}),Et&&Ve.events.push("meteor")}function Zv(){Oe="finale",on=0,Le.finale=!0,Le.chargeT=0,Le.finaleTake=Math.max(1,Math.ceil(Ze/40)),fe.callout("\u5168\u519B\u51B2\u950B","\u798F\u7F8A\u5316\u4F5C\u5143\u5B9D\u70AE\u5F39\u8F70\u5411\u5E74\u517D","gold"),Ue("launch"),Oi(5),Et&&Ve.events.push("finale")}function Jv(n){let e=fo();for(Le.chargeT-=n;Le.chargeT<=0&&Ze>0&&Fe.alive;){Le.chargeT+=1/30;let t=Math.min(Le.finaleTake,Ze),i=Ee.tiers,s=i.king&&Ze-t<140?"king":i.lions&&Math.random()<.2?"lion":"white",r=Ee.meshes[s].vis;r>0?Ee.unitWorld(s,Math.floor(Math.random()*r),Mt):Mt.set(We,0,-Ge);let o=oi.set((Math.random()-.5)*3*Fe.scale,(1.8+Math.random()*3)*Fe.scale,Fe.z+1.3*Fe.scale),a=t*e.sheepDmg*(li?2:1)*(jn>0?2:1),l=Vn>0;ai(Ze-t,{quiet:!0}),Ee.fly(s==="king"?"king":s==="lion"?"lion":"white",Mt.setY(.3),o,{dur:.42+Math.random()*.1,arc:2.8,spin:9,gold:l,onArrive:c=>{ke.burst(c.to.x,c.to.y,c.to.z,10,[_e.gold,_e.white,_e.orange],7,.4,.5,2),dn(.06),Ue("bossHit"),Bc(a,c.to.x,c.to.y+.6,c.to.z)}}),Ue("pop",{step:Math.min(9,Math.floor(on*6))})}Ze<=0&&!Ee.flying()&&Fe.alive&&Oe==="finale"&&Tr(!0)}function Kv(){if(Oe==="win")return;Oe="win",on=0,fe.hideTip(),Le.weak=null,ke.weak.group.visible=!1,Fe.die(),Ue("explode"),setTimeout(()=>Ue("win"),420),ho=.15,dn(.5),Oi(8),jt.zoom=.32,fe.flash("gold");let n=Mt.set(0,3*Fe.scale,Fe.z);ke.burst(n.x,n.y,n.z,220,[_e.gold,_e.gold2,_e.red,_e.white,_e.orange],16,.8,1.6,6,2),ke.coinRain(n.x,n.y,n.z,120,10),ke.ring(0,Fe.z,_e.gold,1,16,.9),ke.pillar(0,Fe.z,3,16,1.2),fe.crit(!1),Ee.mode="idle",Ee.facing=Math.PI,Ee.turning=!1,et.refundEnergy(),et.recordSheep(Fi),Cs=60+Dn*40+Math.min(200,Fi),Ga=!1,is=1+(Un.perfect>0||Un.hits>0&&Un.miss===0?1:0),is===2&&Un.hurt===0&&(is=3),et.setStars(Dn,is),fe.callout("\u5927\u83B7\u5168\u80DC",mt.boss+"\u88AB\u8F70\u788E\u4E86","gold"),Et&&Ve.events.push("win"),setTimeout($v,1700)}function Tr(n){if(Oe==="fail"||Oe==="win")return;Oe="fail",on=0,fe.hideTip(),uo=n,Ze=0,Vn=0,Ee.setCount(0,0,{quiet:!0}),Le.weak=null,ke.weak.group.visible=!1,Fe.showWeak(null),fe.crit(!1),Ue("fail"),n&&Fe.taunt(),et.recordSheep(Fi),En.clearMeteors(),Le.second=null;let e=n?1:Math.min(1,Ge/br);Ic=Math.max(15,Math.min(45,Math.round(15+e*26+Un.kills))),et.addCoins(Ic),ye.hudCoins.textContent=String(et.get().coins),Et&&Ve.events.push("fail"),setTimeout(jv,n?900:500)}function $v(){ye.winTitle.textContent="\u7B2C "+Dn+" \u5173 \xB7 "+mt.boss+"\u88AB\u8F70\u788E\uFF01",ye.winSheep.textContent=String(Fi),ye.winReward.textContent="+"+Cs,ye.tripleAmount.textContent="+"+Cs*3,ye.btnTriple.disabled=!1,ye.btnSingle.disabled=!1,fe.setStars(ye.winStars,is,!0),ye.winStarTip.textContent=is===3?"\u5B8C\u7F8E\u901A\u5173\uFF01":is===2?"\u518D\u96F6\u53D7\u4F24\u5C31\u662F\u4E09\u661F":"\u6253\u51FA\u5B8C\u7F8E\u7834\u7EFD\u53EF\u5F97\u4E8C\u661F",fe.open(ye.modalWin)}function jv(){let n=Math.max(0,Fe.hp/Fe.maxHp);uo?(ye.failTitle.textContent="\u5DEE\u4E00\u70B9\u70B9\uFF01",ye.failDesc.innerHTML=mt.boss+"\u4EC5\u5269 <b>"+Math.max(1,Math.ceil(n*100))+"%</b> \u8840\u91CF<br>\u518D\u6765\u4E00\u6CE2\u5C31\u80FD\u8F70\u788E\u5B83\uFF5E"):(ye.failTitle.textContent="\u798F\u7F8A\u519B\u56E2\u88AB\u6253\u6563\u4E86",ye.failDesc.innerHTML="\u8D1F\u53F7\u95E8\u592A\u51F6\uFF01\u5148\u5C04\u7FFB\u7EA2\u95E8\u518D\u51B2\u8FC7\u53BB<br>\u5DF2\u51B2\u5230 <b>"+Math.round(Ge/br*100)+"%</b> \u8DEF\u7A0B"),ye.failCoins.textContent="+"+Ic+" \u5386\u7EC3\u91D1\u5E01\u5DF2\u5230\u8D26 \xB7 \u5347\u7EA7\u540E\u518D\u6765\u66F4\u7A33",ye.btnRevive.classList.toggle("hidden",Dc),fe.open(ye.modalFail)}function Lf(){fe.close(ye.modalWin),et.setStage(Dn+1),po(Dn+1)}ye.btnSingle.addEventListener("click",()=>{Ue("click"),ye.btnSingle.disabled=ye.btnTriple.disabled=!0,Ga=!0,ss(Cs),Ue("upgrade"),Lf()});ye.btnTriple.addEventListener("click",()=>{Ue("click"),ye.btnTriple.disabled=!0,wr.showRewarded("triple_coins",()=>{Ga=!0,ss(Cs*3),Ue("upgrade"),fe.toast("\u66B4\u51FB\u5230\u8D26 +"+Cs*3+" \u538B\u5C81\u91D1\u5E01\uFF01"),Lf()},()=>{ye.btnTriple.disabled=!1,fe.toast("\u770B\u5B8C\u624D\u80FD\u9886 3 \u500D\u54E6\uFF5E")})});ye.btnPoster.addEventListener("click",()=>{Ue("click");let n={p:yt.position.clone(),q:yt.quaternion.clone(),fov:yt.fov};yt.position.set(We,3.1,-Ge+7.8),yt.lookAt(We,1.8,-Ge-5),yt.fov=50,yt.updateProjectionMatrix(),yt.updateMatrixWorld();let e=Ni.toneMappingExposure,t=jt.bloom.strength;Ni.toneMappingExposure=e*.78,jt.bloom.strength=t*.5,jt.render(),Ni.toneMappingExposure=e,jt.bloom.strength=t;let i=document.createElement("canvas");i.width=$n.width,i.height=$n.height,i.getContext("2d").drawImage($n,0,0),yt.position.copy(n.p),yt.quaternion.copy(n.q),yt.fov=n.fov,yt.updateProjectionMatrix();let s=et.get(),r=Math.max(Fi,s.bestSheep||0);ye.posterImg.src=Rc.render({stage:Dn,maxSheep:r,coins:s.coins+(Ga?0:Cs),title:Rc.titleFor(r),snapshot:i}),fe.open(ye.modalPoster)});ye.btnSavePoster.addEventListener("click",()=>{Ue("click");let n=Rs.saveImageDataUrl(ye.posterImg.src,"2027\u7F8A\u5E74\u6218\u7EE9\u5361-\u7B2C"+Dn+"\u5173.png");fe.toast(n===!1?"\u4FDD\u5B58\u5931\u8D25\uFF0C\u53EF\u957F\u6309\u56FE\u7247\u4FDD\u5B58":"\u6218\u7EE9\u5361\u5DF2\u4FDD\u5B58\uFF0C\u5FEB\u53BB\u6652\u56FE\uFF01")});ye.btnClosePoster.addEventListener("click",()=>{Ue("click"),fe.close(ye.modalPoster)});ye.btnRevive.addEventListener("click",()=>{Ue("click"),wr.showRewarded("revive",()=>{fe.close(ye.modalFail),Qv()},()=>fe.toast("\u770B\u5B8C\u624D\u80FD\u7A7A\u964D\u795E\u7F8A\u54E6\uFF5E"))});ye.btnRetry.addEventListener("click",()=>{Ue("click"),fe.close(ye.modalFail),po(Dn)});function Qv(){Dc=!0,Vn=ba,ai(ba,{instant:!0}),jn=3,fe.crit(!0,"\u5168\u519B\u91D1\u8272\u8D2F\u901A\u66B4\u51FB \xD72"),Ue("revive"),fe.flash("gold"),dn(.25),ke.pillar(We,-Ge,2.2,12,1),ke.burst(We,1,-Ge,70,[_e.gold,_e.white,_e.gold2],9,.55,1,6),fe.float("+"+ba+" \u9EC4\u91D1\u795E\u7F8A",We,3,-Ge-1,"big gold"),Nn.barrels.forEach(n=>{n.alive&&n.d>Ge&&n.d<Ge+40&&Oc(n,!0)}),uo?(Oe="battle",Le.t=0,Le.cast=0,Le.meteor=0,Le.second=null,Le.finale=!1,Ee.mode="battle",Ee.facing=0):Oe="run",on=0}function If(n){ye.energyDesc.textContent=n||"\u4F53\u529B\u7528\u4E8E\u5F00\u542F\u6311\u6218\uFF0C\u6BCF 6 \u5206\u949F\u81EA\u52A8\u56DE\u590D 1 \u70B9\u3002",fe.open(ye.modalEnergy)}ye.hudEnergyBtn.addEventListener("click",()=>{Qi(),Ue("click"),If("\u8865\u5145\u4F53\u529B\uFF0C\u7EE7\u7EED\u51B2\u51FB\u5E74\u517D\u5927\u5B9D\u7BB1\uFF01")});ye.btnEnergyAd.addEventListener("click",()=>{Ue("click"),wr.showRewarded("extra_energy",()=>{et.addEnergy(3),fe.close(ye.modalEnergy),mo(),Ue("upgrade"),fe.toast("\u4F53\u529B +3 \u5DF2\u5230\u8D26\uFF01")},()=>fe.toast("\u770B\u5B8C\u624D\u80FD\u8865\u5145\u4F53\u529B\u54E6\uFF5E"))});ye.btnEnergyClose.addEventListener("click",()=>{Ue("click"),fe.close(ye.modalEnergy)});function Uf(n){if(Qi(),Oe!=="idle")return;if(et.isMaxLevel(n)){fe.toast("\u5DF2\u7ECF\u6EE1\u7EA7\u5566\uFF01");return}let e=et.upgradeCost(n);if(!et.upgrade(n)){Ue("tink"),fe.toast("\u538B\u5C81\u91D1\u5E01\u4E0D\u8DB3\uFF0C\u8FD8\u5DEE "+(e-et.get().coins));return}Ue("upgrade"),n==="sheep"?(ai(Ze+2),fe.float("+2 \u798F\u7F8A",We,2.6,-Ge,"mid blue"),ke.burst(We,1,-Ge,24,[_e.white,_e.gold],5,.4,.7,3)):(fe.float("\u706B\u529B\u5347\u7EA7\uFF01",We,2.6,-Ge,"mid gold"),ke.burst(We,1.2,-Ge-.5,30,[_e.gold,_e.gold2,_e.white],6,.45,.7,4)),mo()}ye.btnUpSheep.addEventListener("click",()=>Uf("sheep"));ye.btnUpFire.addEventListener("click",()=>Uf("fire"));ye.btnBoost.addEventListener("click",()=>{if(Qi(),Ue("click"),Oe==="idle"){if(li||et.get().boostReady){fe.toast("\u9EC4\u91D1\u795E\u88C5\u5DF2\u5C31\u7EEA\uFF0C\u70B9\u5C4F\u5E55\u51B2\u950B\uFF01");return}wr.showRewarded("start_boost",()=>{et.setBoost(!0),li=!0,Vn+=to,ai(Ze+to),Ue("revive"),fe.flash("gold"),fe.float("+12 \u9EC4\u91D1\u795E\u7F8A",We,3,-Ge,"big gold"),ke.burst(We,1,-Ge,50,[_e.gold,_e.white,_e.gold2],8,.5,1,5),mo()},()=>fe.toast("\u770B\u5B8C\u624D\u80FD\u9886\u53D6\u795E\u88C5\u54E6\uFF5E"))}});function e_(){let n=et.get(),e=Et?99:Math.max(n.bestStage,Dn),t=[],i=Math.max(5,Math.min(e,30));for(let s=1;s<=i;s++){let r=Ta(s),o=Ec(r),a=s<=e;t.push({s,name:r.name,boss:r.boss,mech:r.intro?r.intro.t1:"\u76F4\u89C9\u723D\u5C40 \xB7 \u6B63\u8D1F\u95E8 + \u8D22\u6C14\u6876",th:o,open:a,stars:et.starsOf(s),cur:s===Dn})}fe.renderLevels(t,s=>{Ue("click"),fe.close(ye.modalLevels),et.setStage(s),po(s)}),fe.open(ye.modalLevels)}ye.hudStage.addEventListener("click",()=>{if(Qi(),Ue("click"),Oe!=="idle"){fe.toast("\u51B2\u950B\u4E2D\u4E0D\u80FD\u6362\u5173\u54E6");return}e_()});ye.btnLevelsClose.addEventListener("click",()=>{Ue("click"),fe.close(ye.modalLevels)});ye.btnMute.addEventListener("click",()=>{Qi();let n=!Wu();_c(n),et.setMuted(n),fe.setIcon(ye.muteIco,n?"gongOff":"gong")});et.get().muted&&(_c(!0),fe.setIcon(ye.muteIco,"gongOff"));ye.hintText.textContent=Rs.isFeedFirstScreen?"\u70B9\u51FB\u5C4F\u5E55 \xB7 \u798F\u7F8A\u51B2\u950B\uFF01":"\u6309\u4F4F\u5DE6\u53F3\u62D6\u52A8 \xB7 \u51B2\u950B\uFF01";var t_={swing:["\u6446\u52A8\u95E8","\u770B\u51C6\u8282\u594F\u5DE6\u53F3\u8FFD\u95E8"],lock:["\u7384\u94C1\u9501\u94FE\u95E8","\u5148\u5C04\u788E\u9501\u94FE\u624D\u80FD\u5403\u5230\u589E\u76CA \xB7 \u786C\u649E\u53CD\u9707\u6263\u7F8A"],wheel:["\u7206\u7AF9\u523A\u8F6E","\u7EA2\u8272\u8F68\u8FF9\u5E26\u4E0A\u6A2A\u6EDA \xB7 \u8EB2\u5F00\u6216\u8F70\u7206\u5B83"],minion:["\u8D64\u7130\u5C0F\u5E74\u517D","\u8FCE\u9762\u6251\u6765 \xB7 \u534A\u8DEF\u5C04\u6740\u7206\u91D1\u5E01"],cycle:["\u8F6E\u8F6C\u8DF3\u53D8\u95E8","\u6570\u5B57\u6BCF 1.15 \u79D2\u8DF3\u53D8 \xB7 \u770B\u8282\u62CD\u706F\u8E29\u51C6\u989C\u8272"]},Sf=new Set;function co(n){if(Sf.has(n)||(Sf.add(n),!et.markSeen("tip_"+n)&&!Et)||Oe!=="run")return;let e=t_[n];fe.tip(e[0],e[1]),Ue("newMech")}function n_(){let n=-Ge+Ee.frontZ-.3,e=-Ge+Ee.radius*1.5+.4;for(let t of En.wheels){if(!t.alive)continue;!t.tipped&&Ge>=t.d-46&&(t.tipped=!0,co("wheel"));let i=-t.d;if(!(i<n||i>e||t.cd>0)&&Math.abs(t.x-We)<Ee.radius*.9+.75){t.cd=Yu;let s=Math.min(Ze,Mf([Mc[0],Mc[1]]));ke.burst(t.x,.9,i,34,[_e.red,_e.orange,_e.white],8,.45,.6,3);for(let r=0;r<Math.min(5,s);r++)Ee.unitWorld("white",Math.max(0,Ee.meshes.white.vis-1-r),Mt),Ee.fly("white",Mt.setY(.4),oi.set(Mt.x+(Math.random()-.5)*9,0,Mt.z+4),{dur:.7,arc:3,spin:10,fall:!0});if(Ue("wheelHit"),Ue("bite"),ka(s,t.x),Et&&Ve.events.push("wheelHit"),Oe!=="run")return}}for(let t of En.minions.slice())if(t.tipped||(t.tipped=!0,co("minion")),!(t.z<n))if(Math.abs(t.x-We)<Ee.radius+.7){let i=Math.min(Ze,Mf(Zu));if(En.killMinion(t,!1),Ue("bite"),ka(i,t.x),Et&&Ve.events.push("bite"),Oe!=="run")return}else t.z>-Ge+3&&En.killMinion(t,!1);for(let t of Nn.rows)t.tipped||Ge<t.d-46||(t.tipped=!0,t.swing&&co("swing"),t.gates.some(i=>i.lock>0)&&co("lock"),t.gates.some(i=>i.seq)&&co("cycle"))}function bf(n){return n.lock>0?-no:n.op==="add"?n.v:n.op==="mul"?Ze*(n.v-1):-Ze/2}function i_(n){if(Ge+=mt.speed*n,n_(),Oe!=="run")return;let e=4-.25-Ee.radius;Wt=Math.max(-e,Math.min(e,Wt)),We+=(Wt-We)*Math.min(1,n*12),zv(n);for(let t of Nn.rows){if(t.passed||Ge+.3<t.d)continue;t.passed=!0,Et&&t.gates.forEach(r=>{r.lockMax&&Ve.events.push("lock:"+Math.ceil(r.lock)+"/"+r.lockMax)});let i=null,s=999;for(let r of t.gates){let o=Math.abs(We-r.x);o>r.w/2+.25||(!i||o<s-.35||Math.abs(o-s)<=.35&&bf(r)>bf(i))&&(i=r,s=o)}if(i){if(i.used=!0,Ov(i),Oe!=="run")return}else fe.float("\u9519\u8FC7~",We,2.4,-t.d,"small")}for(let t of Nn.barrels)if(t.alive&&Ge-Ee.frontZ*.6>=t.d-.8&&Math.abs(We-t.x)<.75+Ee.radius*.6){let i=Math.ceil(t.hp);if(Oc(t,!1),ai(Ze-i),Un.hurt++,fe.float("-"+i,We,2.6,-Ge-1,"big red"),Ue("gateBad"),fe.flash("red"),Ze<=0){Tr(!1);return}}fe.setProgress(Ge/br),Ge>=br&&Hv()}function s_(n){Le.t+=n;let e=3.3;Wt=Math.max(-e,Math.min(e,Wt)),We+=(Wt-We)*Math.min(1,n*12),Xv(n);let t=Vv()*n;if(Le.dmgAcc+=t,Le.dmgPopT-=n,Le.dmgPopT<=0&&Le.dmgAcc>0){Le.dmgPopT=.16;let o=Le.dmgAcc;Le.dmgAcc=0;let a=Fe.scale;if(Bc(o,(Math.random()-.5)*3*a,(2.5+Math.random()*3)*a,Fe.z+1.5*a,jn>0?"dmg crit":"dmg"),Oe!=="battle")return}let i=mt.meteors||[];if(Le.meteor<i.length&&Le.t>=i[Le.meteor]&&!Le.weak&&!Le.second&&(Le.meteor++,Yv()),Le.second&&(Le.second.delay-=n,Le.second.delay<=0)){let o=Le.second.lane;Le.second=null,Ef(o,2)}let s=mt.casts,r=En.meteors.some(o=>o.active);if(!Le.weak&&!Le.second&&!r&&Le.cast<s.length&&Le.t>=s[Le.cast]&&(Le.cast++,Ef()),Le.weak){let o=Le.weak;o.t+=n;let a=Math.min(1,o.t/o.win),l=Kn[o.lane],c=Math.abs(We-l.x);o.perfectZone=c<=wa;let h=c<=bs,u=bs+(3.4-bs)*(1-a)*(1-a),f=ke.weak;f.group.position.set(l.x,0,-Ge+Ee.frontZ-2.6),f.outer.scale.set(u,1,u),f.outer.material.opacity=.5+a*.5,f.hitZone.scale.set(bs,1,bs),f.hitZone.material.opacity=h?.42+Math.sin(on*30)*.08:.2;let p=wa*(o.perfectZone?1.12+Math.sin(on*40)*.06:1);if(f.perfect.scale.set(p,1,p),f.perfect.material.color.setRGB(o.perfectZone?2.2:1.4,o.perfectZone?2:1.2,o.perfectZone?1.3:.8),f.beam.scale.set(3.2,7.5,1),f.beam.position.z=-3.2,Fe.showWeak(l.part,1-a,o.perfectZone),o.t>=o.win&&(qv(),Oe!=="battle"))return}!Le.weak&&!Le.second&&!r&&Le.cast>=s.length&&Le.t>=mt.finale&&Zv()}function r_(n,e){let t=Fe.scale,i=Mt,s=oi,r=5;if(Oe==="idle")i.set(Math.sin(e*.45)*.25,6.4-rn.dip,11.2),s.set(0,.8,-12),r=8;else if(Oe==="launch"||Oe==="run"||Oe==="fail"&&!uo)i.set(We*.32,6.4-rn.dip,-Ge+11.2),s.set(We*.22,.8,-Ge-12),r=9;else if(Oe==="intro"){let l=Math.min(1,on/.85);i.set(-1.3+l*.3,4.6*t-.3+l*.2,-Ge+6.2-l*1.4),s.set(0,4.1*t,Fe.z),r=5}else i.set(We*.3,8.6,-Ge+11.8),s.set(We*.1,2*t,Fe.z+1.5),Oe==="win"&&(i.set(Math.sin(on*.4)*2.4,6.2,-Ge+9.6-Math.min(2,on)),s.set(0,2.2,Fe.z+2)),r=4;let o=1-Math.exp(-n*r);rn.pos.lerp(i,o),rn.look.lerp(s,o);let a=-70*rn.fovKick-11*rn.fovVel;rn.fovVel+=a*n,rn.fovKick+=rn.fovVel*n,yt.fov=Tf+(yt.userData.fovAdj||0)+rn.fovKick,yt.updateProjectionMatrix(),yt.position.copy(rn.pos),yr>.001&&(yt.position.x+=(Math.random()-.5)*yr,yt.position.y+=(Math.random()-.5)*yr,yr*=Math.pow(.002,n)),yt.lookAt(rn.look),yt.updateMatrixWorld()}var Uc=performance.now(),wf=0,Fa=0,Lc=0,Oa=0;function Df(n){requestAnimationFrame(Df);let e=Math.min(.05,(n-Uc)/1e3);Uc=n,Et&&Ve.fixedDt&&(e=Ve.fixedDt),Uv||(Fa+=e,Lc++,Fa>2&&(Fa/Lc>1/45?Oa++:Oa=0,Oa>=1&&jt.quality>0&&(jt.setQuality(jt.quality-1),Oa=0),Fa=Lc=0));let t=e*Dv*(Et?Ve.speed:1);Et&&Ve.paused&&(t=0),ho>0&&(ho-=e,t=0),wf+=t;let i=wf;if(on+=t,Ba+=t,jn>0&&(jn-=t,jn<=0&&Oe!=="idle"&&fe.crit(!1)),Et&&(Ve.avgDt=(Ve.avgDt||e)*.95+e*.05,Ve.tick(t)),Oe==="launch"){let r=Math.min(1,on/.09);Ee.squash=1-.22*r,rn.dip=.3*r,on>=.09&&Fv()}else{let r=-260*(Ee.squash-1)-14*za;za+=r*t,Ee.squash+=za*t,rn.dip*=Math.pow(.001,t)}Oe==="run"?i_(t):Oe==="intro"?(We+=(0-We)*Math.min(1,t*6),on>=.85&&Gv()):Oe==="battle"?s_(t):Oe==="finale"&&Jv(t),Ee.x=We,Ee.z=-Ge,Ee.lean=Oe==="run"?Math.min(.12,Math.abs(Wt-We)*.05):0,Ee.update(t,i),ke.moveBullets(t,kv),ke.update(t),Fe.update(t,i),jt.zoom*=Math.pow(.02,t),jt.zoom<.004&&(jt.zoom=0),r_(t>0?t:e*1e-4,i),Mr.update(i,yt),Nn.update(t,i,Ba,yt),En.update(t,i,Ba,Ge,Oe==="run",yt),Fe.faceCamera(yt),fe.setCount(Ze);let s=Ee.tiers.king?3.4:Ee.tiers.lions?2.6:1.7;fe.placeBadge(We,s,-Ge+Ee.frontZ*.4,Ze>0&&Oe!=="win"&&Oe!=="intro"),jt.render()}var Ve={events:[],speed:1,paused:!1,autopilot:!1,perfect:!0,fixedDt:0,forceLane:null,freezeOn:null,freezeDelay:0,freezeT:-1,state:()=>({bt:+Le.t.toFixed(2),fps:Math.round(1/Math.max(.001,Ve.avgDt||.016)),phase:Oe,stage:Dn,n:Ze,runD:Ge,squadX:We,hp:Fe.hp,maxHp:Fe.maxHp,tiers:Ee.tiers,quality:jt.quality,events:Ve.events.slice(-60)}),tick(n){if(Ve.freezeT>=0&&(Ve.freezeT-=n,Ve.freezeT<0&&(Ve.paused=!0)),Ve.freezeOn&&Ve.events.some(t=>t.startsWith(Ve.freezeOn))&&Ve.freezeT<0&&!Ve.paused&&(Ve.freezeT=Ve.freezeDelay,Ve.freezeOn=null),!Ve.autopilot)return;let e=4-.4-Ee.radius;if(Oe==="run"){let t=Nn.rows.find(i=>!i.passed&&i.d>Ge-.3);if(t){let i=t.gates[0],s=-1e9,r=t.d-Ge,o=r/mt.speed;for(let a of t.gates){let l=a.op,c=a.v;if(a.seq){let u=(a.cycIdx+Math.floor((a.cycT+o)/Nn.cyclePeriod))%a.seq.length;l=a.seq[u][0],c=a.seq[u][1]}let h=l==="add"?Ze+c+(a.seq?0:6):l==="mul"?Ze*c:Ze/c;if(a.lock>0){let u=et.fireStats(),f=u.perVolley*(li?2:1)/u.interval*u.bulletDmg;Ee.tiers.lions>0&&(f+=4*u.bulletDmg*Math.min(3,Ee.meshes.lion.vis)/.42),r<=7&&a.lock>f*Math.max(0,o-.15)*.9&&(h=Ze-no)}h>s&&(s=h,i=a)}Wt=i.x}for(let i of En.wheels){if(!i.alive)continue;let s=i.d-Ge;s>-2&&s<7&&Math.abs(Wt-i.x)<Ee.radius+1.3&&(Wt=i.x>0?-e:e)}}else if(Oe==="battle")if(Le.weak){let t=Kn[Le.weak.lane];Wt=Ve.perfect?t.x:t.x+(Ve.weakOffset||0)*(t.x>0?-1:1),Ve.weakSkip&&(Wt=We)}else{let t=En.meteors.find(i=>i.active);t&&Ve.dodge!==!1&&(Wt=t.x>0?-2.6:(t.x<0,2.6))}},setLevels(n,e){et.qaSet(Object.assign({sheepLvl:n,fireLvl:n,energy:99,boostReady:!1},e||{}))},stats:()=>Object.assign({},Un,{stars:is}),themes:Sa.length,levels:eo.length,start(){Oe==="idle"&&Fc()},build(n){po(n)},kill(){Tr(Oe==="battle")},audio:()=>Vu(),bossInfo:()=>({hp:Fe.hp,max:Fe.maxHp,n:Ze,maxSheepRun:Fi}),freeze(n,e){Ve.freezeOn=n,Ve.freezeDelay=e||0},setN(n){ai(n)},setBossHp(n){Fe.maxHp=Fe.hp=n}};Et&&(window.__qa=Ve);po(Dn);requestAnimationFrame(n=>{Uc=n,Df(n)});setTimeout(()=>Hu(),60);})();
