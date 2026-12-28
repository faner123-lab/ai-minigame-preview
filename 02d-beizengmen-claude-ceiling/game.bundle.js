(()=>{var yf=0,Pc=1,Mf=2;var su=1,Sf=2,xi=3,Hi=0,ln=1,yn=2;var jn=0,Gs=1,Gt=2,Ic=3,Lc=4,bf=5,ss=100,Ef=101,wf=102,Uc=103,Dc=104,Tf=200,Af=201,Rf=202,Cf=203,el=204,tl=205,Pf=206,If=207,Lf=208,Uf=209,Df=210,Nf=211,Ff=212,Of=213,Bf=214,zf=0,Hf=1,kf=2,ya=3,Gf=4,Vf=5,Wf=6,Xf=7,ru=0,qf=1,Yf=2,Bi=0,Ol=1,Bl=2,zl=3,Cr=4,Zf=5,Hl=6;var au=300,Xs=301,qs=302,nl=303,il=304,Za=306,ei=1e3,Zn=1001,sl=1002,xn=1003,Nc=1004;var Eo=1005;var Bn=1006,Jf=1007;var Mr=1008;var zi=1009,Kf=1010,$f=1011,kl=1012,ou=1013,Fi=1014,Oi=1015,Ln=1016,lu=1017,cu=1018,as=1020,Qf=1021,Jn=1023,jf=1024,ed=1025,os=1026,Ys=1027,td=1028,hu=1029,nd=1030,uu=1031,fu=1033,wo=33776,To=33777,Ao=33778,Ro=33779,Fc=35840,Oc=35841,Bc=35842,zc=35843,du=36196,Hc=37492,kc=37496,Gc=37808,Vc=37809,Wc=37810,Xc=37811,qc=37812,Yc=37813,Zc=37814,Jc=37815,Kc=37816,$c=37817,Qc=37818,jc=37819,eh=37820,th=37821,Co=36492,nh=36494,ih=36495,id=36283,sh=36284,rh=36285,ah=36286;var Ma=2300,Sa=2301,Po=2302,oh=2400,lh=2401,ch=2402;var pu=3e3,ls=3001,sd=3200,rd=3201,mu=0,ad=1,zn="",Ft="srgb",yi="srgb-linear",Gl="display-p3",Ja="display-p3-linear",ba="linear",yt="srgb",Ea="rec709",wa="p3";var Ms=7680;var hh=519,od=512,ld=513,cd=514,gu=515,hd=516,ud=517,fd=518,dd=519,uh=35044,Si=35048;var fh="300 es",rl=1035,vi=2e3,Ta=2001,ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=1234567,xr=Math.PI/180,Sr=180/Math.PI;function Qs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function _n(n,e,t){return Math.max(e,Math.min(t,n))}function Vl(n,e){return(n%e+e)%e}function pd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function md(n,e,t){return n!==e?(t-n)/(e-n):0}function _r(n,e,t){return(1-t)*n+t*e}function gd(n,e,t,i){return _r(n,e,1-Math.exp(-t*i))}function xd(n,e=1){return e-Math.abs(Vl(n,e*2)-e)}function _d(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function vd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Md(n,e){return n+Math.random()*(e-n)}function Sd(n){return n*(.5-Math.random())}function bd(n){n!==void 0&&(dh=n);let e=dh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ed(n){return n*xr}function wd(n){return n*Sr}function al(n){return(n&n-1)===0&&n!==0}function Td(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Aa(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ad(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),c=a((e+i)/2),u=r((e-i)/2),p=a((e-i)/2),d=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*c,l*u,l*p,o*h);break;case"YZY":n.set(l*p,o*c,l*u,o*h);break;case"ZXZ":n.set(l*u,l*p,o*c,o*h);break;case"XZX":n.set(o*c,l*x,l*d,o*h);break;case"YXY":n.set(l*d,o*c,l*x,o*h);break;case"ZYZ":n.set(l*x,l*d,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Un={DEG2RAD:xr,RAD2DEG:Sr,generateUUID:Qs,clamp:_n,euclideanModulo:Vl,mapLinear:pd,inverseLerp:md,lerp:_r,damp:gd,pingpong:xd,smoothstep:_d,smootherstep:vd,randInt:yd,randFloat:Md,randFloatSpread:Sd,seededRandom:bd,degToRad:Ed,radToDeg:wd,isPowerOfTwo:al,ceilPowerOfTwo:Td,floorPowerOfTwo:Aa,setQuaternionFromProperEuler:Ad,normalize:mn,denormalize:Bs},Be=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_n(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class n{constructor(e,t,i,s,r,a,o,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],p=i[2],d=i[5],x=i[8],g=s[0],m=s[3],f=s[6],S=s[1],_=s[4],E=s[7],P=s[2],T=s[5],A=s[8];return r[0]=a*g+o*S+l*P,r[3]=a*m+o*_+l*T,r[6]=a*f+o*E+l*A,r[1]=h*g+c*S+u*P,r[4]=h*m+c*_+u*T,r[7]=h*f+c*E+u*A,r[2]=p*g+d*S+x*P,r[5]=p*m+d*_+x*T,r[8]=p*f+d*E+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,p=o*l-c*r,d=h*r-a*l,x=t*u+i*p+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*h-c*i)*g,e[2]=(o*i-s*a)*g,e[3]=p*g,e[4]=(c*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(i*l-h*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Io.makeScale(e,t)),this}rotate(e){return this.premultiply(Io.makeRotation(-e)),this}translate(e,t){return this.premultiply(Io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Io=new at;function xu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ra(n){return document.createElementNS("docs://www.w3.org/1999/xhtml",n)}function Rd(){let n=Ra("canvas");return n.style.display="block",n}var ph={};function vr(n){n in ph||(ph[n]=!0,console.warn(n))}var mh=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),gh=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Zr={[yi]:{transfer:ba,primaries:Ea,toReference:n=>n,fromReference:n=>n},[Ft]:{transfer:yt,primaries:Ea,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ja]:{transfer:ba,primaries:wa,toReference:n=>n.applyMatrix3(gh),fromReference:n=>n.applyMatrix3(mh)},[Gl]:{transfer:yt,primaries:wa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(gh),fromReference:n=>n.applyMatrix3(mh).convertLinearToSRGB()}},Cd=new Set([yi,Ja]),mt={enabled:!0,_workingColorSpace:yi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Cd.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Zr[e].toReference,s=Zr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Zr[n].primaries},getTransfer:function(n){return n===zn?ba:Zr[n].transfer}};function Vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ss,Ca=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ss===void 0&&(Ss=Ra("canvas")),Ss.width=e.width,Ss.height=e.height;let i=Ss.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ss}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vs(t[i]/255)*255):t[i]=Vs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pd=0,Pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Qs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ca.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Id=0,Hn=class n extends ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Zn,s=Zn,r=Bn,a=Mr,o=Jn,l=zi,h=n.DEFAULT_ANISOTROPY,c=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Qs(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===ls?Ft:zn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ei:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ei:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ft?ls:pu}set encoding(e){vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ls?Ft:zn}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=au;Hn.DEFAULT_ANISOTROPY=1;var Qt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],u=l[8],p=l[1],d=l[5],x=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(c-p)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(h+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(h+1)/2,E=(d+1)/2,P=(f+1)/2,T=(c+p)/4,A=(u+g)/4,H=(x+m)/4;return _>E&&_>P?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=A/i):E>P?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=T/s,r=H/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=A/r,s=H/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(p-c)*(p-c));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(u-g)/S,this.z=(p-c)/S,this.w=Math.acos((h+d+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends ki{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(vr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ls?Ft:zn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Hn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Pa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends ol{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ll=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],p=r[a+0],d=r[a+1],x=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=p,e[t+1]=d,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==p||h!==d||c!==x){let m=1-o,f=l*p+h*d+c*x+u*g,S=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let P=Math.sqrt(_),T=Math.atan2(P,f*S);m=Math.sin(m*T)/P,o=Math.sin(o*T)/P}let E=o*S;if(l=l*m+p*E,h=h*m+d*E,c=c*m+x*E,u=u*m+g*E,m===1-o){let P=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=P,h*=P,c*=P,u*=P}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[a],p=r[a+1],d=r[a+2],x=r[a+3];return e[t]=o*x+c*u+l*d-h*p,e[t+1]=l*x+c*p+h*u-o*d,e[t+2]=h*x+c*d+o*p-l*u,e[t+3]=c*x-o*u-l*p-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),u=o(r/2),p=l(i/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=p*c*u+h*d*x,this._y=h*d*u-p*c*x,this._z=h*c*x+p*d*u,this._w=h*c*u-p*d*x;break;case"YXZ":this._x=p*c*u+h*d*x,this._y=h*d*u-p*c*x,this._z=h*c*x-p*d*u,this._w=h*c*u+p*d*x;break;case"ZXY":this._x=p*c*u-h*d*x,this._y=h*d*u+p*c*x,this._z=h*c*x+p*d*u,this._w=h*c*u-p*d*x;break;case"ZYX":this._x=p*c*u-h*d*x,this._y=h*d*u+p*c*x,this._z=h*c*x-p*d*u,this._w=h*c*u+p*d*x;break;case"YZX":this._x=p*c*u+h*d*x,this._y=h*d*u+p*c*x,this._z=h*c*x-p*d*u,this._w=h*c*u-p*d*x;break;case"XZY":this._x=p*c*u-h*d*x,this._y=h*d*u-p*c*x,this._z=h*c*x+p*d*u,this._w=h*c*u+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],p=i+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(c-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_n(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-t)*c)/h,p=Math.sin(t*c)/h;return this._w=a*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),c=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Do.copy(this).projectOnVector(e),this.sub(Do)}reflect(e){return this.sub(Do.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_n(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Do=new I,xh=new cn,Mi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jr.copy(i.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),Kr.subVectors(this.max,ur),bs.subVectors(e.a,ur),Es.subVectors(e.b,ur),ws.subVectors(e.c,ur),Ii.subVectors(Es,bs),Li.subVectors(ws,Es),ji.subVectors(bs,ws);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-ji.z,ji.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,ji.z,0,-ji.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-ji.y,ji.x,0];return!No(t,bs,Es,ws,Kr)||(t=[1,0,0,0,1,0,0,0,1],!No(t,bs,Es,ws,Kr))?!1:($r.crossVectors(Ii,Li),t=[$r.x,$r.y,$r.z],No(t,bs,Es,ws,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fi=[new I,new I,new I,new I,new I,new I,new I,new I],Xn=new I,Jr=new Mi,bs=new I,Es=new I,ws=new I,Ii=new I,Li=new I,ji=new I,ur=new I,Kr=new I,$r=new I,es=new I;function No(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){es.fromArray(n,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=e.dot(es),h=t.dot(es),c=i.dot(es);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Ld=new Mi,fr=new I,Fo=new I,Gi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ld.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(Fo)),this.expandByPoint(fr.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new I,Oo=new I,Qr=new I,Ui=new I,Bo=new I,jr=new I,zo=new I,La=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Oo.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(Oo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Qr),o=Ui.dot(this.direction),l=-Ui.dot(Qr),h=Ui.lengthSq(),c=Math.abs(1-a*a),u,p,d,x;if(c>0)if(u=a*l-o,p=a*o-l,x=r*c,u>=0)if(p>=-x)if(p<=x){let g=1/c;u*=g,p*=g,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+h}else p=r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+h;else p=-r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+h;else p<=-x?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+h):p<=x?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+h):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+h);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oo).addScaledVector(Qr,p),d}intersectSphere(e,t){di.subVectors(e.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,p=this.origin;return h>=0?(i=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(i=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),c>=0?(r=(e.min.y-p.y)*c,a=(e.max.y-p.y)*c):(r=(e.max.y-p.y)*c,a=(e.min.y-p.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,s,r){Bo.subVectors(t,e),jr.subVectors(i,e),zo.crossVectors(Bo,jr);let a=this.direction.dot(zo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ui.subVectors(this.origin,e);let l=o*this.direction.dot(jr.crossVectors(Ui,jr));if(l<0)return null;let h=o*this.direction.dot(Bo.cross(Ui));if(h<0||l+h>a)return null;let c=-o*Ui.dot(zo);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,s,r,a,o,l,h,c,u,p,d,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,c,u,p,d,x,g,m)}set(e,t,i,s,r,a,o,l,h,c,u,p,d,x,g,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=p,f[3]=d,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=a*c,d=a*u,x=o*c,g=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=d+x*h,t[5]=p-g*h,t[9]=-o*l,t[2]=g-p*h,t[6]=x+d*h,t[10]=a*l}else if(e.order==="YXZ"){let p=l*c,d=l*u,x=h*c,g=h*u;t[0]=p+g*o,t[4]=x*o-d,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=d*o-x,t[6]=g+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*c,d=l*u,x=h*c,g=h*u;t[0]=p-g*o,t[4]=-a*u,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*c,t[9]=g-p*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*c,d=a*u,x=o*c,g=o*u;t[0]=l*c,t[4]=x*h-d,t[8]=p*h+g,t[1]=l*u,t[5]=g*h+p,t[9]=d*h-x,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,d=a*h,x=o*l,g=o*h;t[0]=l*c,t[4]=g-p*u,t[8]=x*u+d,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=d*u+x,t[10]=p-g*u}else if(e.order==="XZY"){let p=a*l,d=a*h,x=o*l,g=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=p*u+g,t[5]=a*c,t[9]=d*u-x,t[2]=x*u-d,t[6]=o*c,t[10]=g*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ud,e,Dd)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Di.crossVectors(i,Pn),Di.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Di.crossVectors(i,Pn)),Di.normalize(),ea.crossVectors(Pn,Di),s[0]=Di.x,s[4]=ea.x,s[8]=Pn.x,s[1]=Di.y,s[5]=ea.y,s[9]=Pn.y,s[2]=Di.z,s[6]=ea.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],p=i[9],d=i[13],x=i[2],g=i[6],m=i[10],f=i[14],S=i[3],_=i[7],E=i[11],P=i[15],T=s[0],A=s[4],H=s[8],y=s[12],M=s[1],C=s[5],N=s[9],Z=s[13],R=s[2],L=s[6],F=s[10],D=s[14],X=s[3],W=s[7],j=s[11],ee=s[15];return r[0]=a*T+o*M+l*R+h*X,r[4]=a*A+o*C+l*L+h*W,r[8]=a*H+o*N+l*F+h*j,r[12]=a*y+o*Z+l*D+h*ee,r[1]=c*T+u*M+p*R+d*X,r[5]=c*A+u*C+p*L+d*W,r[9]=c*H+u*N+p*F+d*j,r[13]=c*y+u*Z+p*D+d*ee,r[2]=x*T+g*M+m*R+f*X,r[6]=x*A+g*C+m*L+f*W,r[10]=x*H+g*N+m*F+f*j,r[14]=x*y+g*Z+m*D+f*ee,r[3]=S*T+_*M+E*R+P*X,r[7]=S*A+_*C+E*L+P*W,r[11]=S*H+_*N+E*F+P*j,r[15]=S*y+_*Z+E*D+P*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],p=e[10],d=e[14],x=e[3],g=e[7],m=e[11],f=e[15];return x*(+r*l*u-s*h*u-r*o*p+i*h*p+s*o*d-i*l*d)+g*(+t*l*d-t*h*p+r*a*p-s*a*d+s*h*c-r*l*c)+m*(+t*h*u-t*o*d-r*a*u+i*a*d+r*o*c-i*h*c)+f*(-s*o*c-t*l*u+t*o*p+s*a*u-i*a*p+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],p=e[10],d=e[11],x=e[12],g=e[13],m=e[14],f=e[15],S=u*m*h-g*p*h+g*l*d-o*m*d-u*l*f+o*p*f,_=x*p*h-c*m*h-x*l*d+a*m*d+c*l*f-a*p*f,E=c*g*h-x*u*h+x*o*d-a*g*d-c*o*f+a*u*f,P=x*u*l-c*g*l-x*o*p+a*g*p+c*o*m-a*u*m,T=t*S+i*_+s*E+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=S*A,e[1]=(g*p*r-u*m*r-g*s*d+i*m*d+u*s*f-i*p*f)*A,e[2]=(o*m*r-g*l*r+g*s*h-i*m*h-o*s*f+i*l*f)*A,e[3]=(u*l*r-o*p*r-u*s*h+i*p*h+o*s*d-i*l*d)*A,e[4]=_*A,e[5]=(c*m*r-x*p*r+x*s*d-t*m*d-c*s*f+t*p*f)*A,e[6]=(x*l*r-a*m*r-x*s*h+t*m*h+a*s*f-t*l*f)*A,e[7]=(a*p*r-c*l*r+c*s*h-t*p*h-a*s*d+t*l*d)*A,e[8]=E*A,e[9]=(x*u*r-c*g*r-x*i*d+t*g*d+c*i*f-t*u*f)*A,e[10]=(a*g*r-x*o*r+x*i*h-t*g*h-a*i*f+t*o*f)*A,e[11]=(c*o*r-a*u*r-c*i*h+t*u*h+a*i*d-t*o*d)*A,e[12]=P*A,e[13]=(c*g*s-x*u*s+x*i*p-t*g*p-c*i*m+t*u*m)*A,e[14]=(x*o*s-a*g*s-x*i*l+t*g*l+a*i*m-t*o*m)*A,e[15]=(a*u*s-c*o*s+c*i*l-t*u*l-a*i*p+t*o*p)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,u=o+o,p=r*h,d=r*c,x=r*u,g=a*c,m=a*u,f=o*u,S=l*h,_=l*c,E=l*u,P=i.x,T=i.y,A=i.z;return s[0]=(1-(g+f))*P,s[1]=(d+E)*P,s[2]=(x-_)*P,s[3]=0,s[4]=(d-E)*T,s[5]=(1-(p+f))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(x+_)*A,s[9]=(m-S)*A,s[10]=(1-(p+g))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),o=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);let h=1/r,c=1/a,u=1/o;return qn.elements[0]*=h,qn.elements[1]*=h,qn.elements[2]*=h,qn.elements[4]*=c,qn.elements[5]*=c,qn.elements[6]*=c,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=vi){let l=this.elements,h=2*r/(t-e),c=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),d,x;if(o===vi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ta)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=vi){let l=this.elements,h=1/(t-e),c=1/(i-s),u=1/(a-r),p=(t+e)*h,d=(i+s)*c,x,g;if(o===vi)x=(a+r)*u,g=-2*u;else if(o===Ta)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ts=new I,qn=new ft,Ud=new I(0,0,0),Dd=new I(1,1,1),Di=new I,ea=new I,Pn=new I,_h=new ft,vh=new cn,Vi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_n(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_n(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(_n(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _h.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_h,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vh.setFromEuler(this),this.setFromQuaternion(vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nd=0,yh=new I,As=new cn,pi=new ft,ta=new I,dr=new I,Fd=new I,Od=new cn,Mh=new I(1,0,0),Sh=new I(0,1,0),bh=new I(0,0,1),Bd={type:"added"},zd={type:"removed"},hn=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Vi,i=new cn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new at}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(Mh,e)}rotateY(e){return this.rotateOnAxis(Sh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mh,e)}translateY(e){return this.translateOnAxis(Sh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ta.copy(e):ta.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(dr,ta,this.up):pi.lookAt(ta,dr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(pi),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Bd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,Fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),p=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new I(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new I,mi=new I,Ho=new I,gi=new I,Rs=new I,Cs=new I,Eh=new I,ko=new I,Go=new I,Vo=new I,na=!1,zs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yn.subVectors(s,t),mi.subVectors(i,t),Ho.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(mi),l=Yn.dot(Ho),h=mi.dot(mi),c=mi.dot(Ho),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(h*l-o*c)*p,x=(a*c-o*l)*p;return r.set(1-d-x,x,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getUV(e,t,i,s,r,a,o,l){return na===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),na=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static isFrontFacing(e,t,i,s){return Yn.subVectors(i,t),mi.subVectors(e,t),Yn.cross(mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Yn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return na===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),na=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,i),Cs.subVectors(r,i),ko.subVectors(e,i);let l=Rs.dot(ko),h=Cs.dot(ko);if(l<=0&&h<=0)return t.copy(i);Go.subVectors(e,s);let c=Rs.dot(Go),u=Cs.dot(Go);if(c>=0&&u<=c)return t.copy(s);let p=l*u-c*h;if(p<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(Rs,a);Vo.subVectors(e,r);let d=Rs.dot(Vo),x=Cs.dot(Vo);if(x>=0&&d<=x)return t.copy(r);let g=d*h-l*x;if(g<=0&&h>=0&&x<=0)return o=h/(h-x),t.copy(i).addScaledVector(Cs,o);let m=c*x-d*u;if(m<=0&&u-c>=0&&d-x>=0)return Eh.subVectors(r,s),o=(u-c)/(u-c+(d-x)),t.copy(s).addScaledVector(Eh,o);let f=1/(m+g+p);return a=g*f,o=p*f,t.copy(i).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Wo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=Vl(e,1),t=_n(t,0,1),i=_n(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Wo(a,r,e+1/3),this.g=Wo(a,r,e),this.b=Wo(a,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=_u[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=Lo(e.r),this.g=Lo(e.g),this.b=Lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return mt.fromWorkingColorSpace(on.copy(this),e),Math.round(_n(on.r*255,0,255))*65536+Math.round(_n(on.g*255,0,255))*256+Math.round(_n(on.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(on.copy(this),t);let i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ft){mt.fromWorkingColorSpace(on.copy(this),e);let t=on.r,i=on.g,s=on.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(ia);let i=_r(Ni.h,ia.h,t),s=_r(Ni.s,ia.s,t),r=_r(Ni.l,ia.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new ye;ye.NAMES=_u;var Hd=0,Wi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Gs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=tl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==el&&(i.blendSrc=this.blendSrc),this.blendDst!==tl&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ya&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ut=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new I,sa=new Be,It=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bs(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bs(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bs(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uh&&(e.usage=this.usage),e}};var Da=class extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}};var kd=0,On=new ft,Xo=new hn,Ps=new I,In=new Mi,pr=new Mi,$t=new I,zt=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xu(e)?Na:Da)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new dt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(In.min,pr.min),In.expandByPoint($t),$t.addVectors(In.max,pr.max),In.expandByPoint($t)):(In.expandByPoint(pr.min),In.expandByPoint(pr.max))}In.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)$t.fromBufferAttribute(o,h),l&&(Ps.fromBufferAttribute(e,h),$t.add(Ps)),s=Math.max(s,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let M=0;M<o;M++)h[M]=new I,c[M]=new I;let u=new I,p=new I,d=new I,x=new Be,g=new Be,m=new Be,f=new I,S=new I;function _(M,C,N){u.fromArray(s,M*3),p.fromArray(s,C*3),d.fromArray(s,N*3),x.fromArray(a,M*2),g.fromArray(a,C*2),m.fromArray(a,N*2),p.sub(u),d.sub(u),g.sub(x),m.sub(x);let Z=1/(g.x*m.y-m.x*g.y);isFinite(Z)&&(f.copy(p).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(Z),S.copy(d).multiplyScalar(g.x).addScaledVector(p,-m.x).multiplyScalar(Z),h[M].add(f),h[C].add(f),h[N].add(f),c[M].add(S),c[C].add(S),c[N].add(S))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let M=0,C=E.length;M<C;++M){let N=E[M],Z=N.start,R=N.count;for(let L=Z,F=Z+R;L<F;L+=3)_(i[L+0],i[L+1],i[L+2])}let P=new I,T=new I,A=new I,H=new I;function y(M){A.fromArray(r,M*3),H.copy(A);let C=h[M];P.copy(C),P.sub(A.multiplyScalar(A.dot(C))).normalize(),T.crossVectors(H,C);let Z=T.dot(c[M])<0?-1:1;l[M*4]=P.x,l[M*4+1]=P.y,l[M*4+2]=P.z,l[M*4+3]=Z}for(let M=0,C=E.length;M<C;++M){let N=E[M],Z=N.start,R=N.count;for(let L=Z,F=Z+R;L<F;L+=3)y(i[L+0]),y(i[L+1]),y(i[L+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,h=new I,c=new I,u=new I;if(e)for(let p=0,d=e.count;p<d;p+=3){let x=e.getX(p+0),g=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),i.setXYZ(p+0,c.x,c.y,c.z),i.setXYZ(p+1,c.x,c.y,c.z),i.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,u=o.normalized,p=new h.constructor(l.length*c),d=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*c;for(let f=0;f<c;f++)p[x++]=h[d++]}return new It(p,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let p=h[c],d=e(p,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,p=h.length;u<p;u++){let d=h[u];c.push(d.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let p=0,d=u.length;p<d;p++)c.push(u[p].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wh=new ft,ts=new La,ra=new Gi,Th=new I,Is=new I,Ls=new I,Us=new I,qo=new I,aa=new I,oa=new Be,la=new Be,ca=new Be,Ah=new I,Rh=new I,Ch=new I,ha=new I,ua=new I,Ce=class extends hn{constructor(e=new zt,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){aa.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(qo.fromBufferAttribute(u,e),a?aa.addScaledVector(qo,c):aa.addScaledVector(qo.sub(t),c))}t.add(aa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(ra.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ra,Th)===null||ts.origin.distanceToSquared(Th)>(e.far-e.near)**2))&&(wh.copy(r).invert(),ts.copy(e.ray).applyMatrix4(wh),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=p.length;x<g;x++){let m=p[x],f=a[m.materialIndex],S=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let E=S,P=_;E<P;E+=3){let T=o.getX(E),A=o.getX(E+1),H=o.getX(E+2);s=fa(this,f,e,i,h,c,u,T,A,H),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=x,f=g;m<f;m+=3){let S=o.getX(m),_=o.getX(m+1),E=o.getX(m+2);s=fa(this,a,e,i,h,c,u,S,_,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=p.length;x<g;x++){let m=p[x],f=a[m.materialIndex],S=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let E=S,P=_;E<P;E+=3){let T=E,A=E+1,H=E+2;s=fa(this,f,e,i,h,c,u,T,A,H),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=x,f=g;m<f;m+=3){let S=m,_=m+1,E=m+2;s=fa(this,a,e,i,h,c,u,S,_,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Gd(n,e,t,i,s,r,a,o){let l;if(e.side===ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Hi,o),l===null)return null;ua.copy(o),ua.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(ua);return h<t.near||h>t.far?null:{distance:h,point:ua.clone(),object:n}}function fa(n,e,t,i,s,r,a,o,l,h){n.getVertexPosition(o,Is),n.getVertexPosition(l,Ls),n.getVertexPosition(h,Us);let c=Gd(n,e,t,i,Is,Ls,Us,ha);if(c){s&&(oa.fromBufferAttribute(s,o),la.fromBufferAttribute(s,l),ca.fromBufferAttribute(s,h),c.uv=zs.getInterpolation(ha,Is,Ls,Us,oa,la,ca,new Be)),r&&(oa.fromBufferAttribute(r,o),la.fromBufferAttribute(r,l),ca.fromBufferAttribute(r,h),c.uv1=zs.getInterpolation(ha,Is,Ls,Us,oa,la,ca,new Be),c.uv2=c.uv1),a&&(Ah.fromBufferAttribute(a,o),Rh.fromBufferAttribute(a,l),Ch.fromBufferAttribute(a,h),c.normal=zs.getInterpolation(ha,Is,Ls,Us,Ah,Rh,Ch,new I),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new I,materialIndex:0};zs.getNormal(Is,Ls,Us,u.normal),c.face=u}return c}var Rt=class n extends zt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],p=0,d=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2));function x(g,m,f,S,_,E,P,T,A,H,y){let M=E/A,C=P/H,N=E/2,Z=P/2,R=T/2,L=A+1,F=H+1,D=0,X=0,W=new I;for(let j=0;j<F;j++){let ee=j*C-Z;for(let le=0;le<L;le++){let q=le*M-N;W[g]=q*S,W[m]=ee*_,W[f]=R,h.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[f]=T>0?1:-1,c.push(W.x,W.y,W.z),u.push(le/A),u.push(1-j/H),D+=1}}for(let j=0;j<H;j++)for(let ee=0;ee<A;ee++){let le=p+ee+L*j,q=p+ee+L*(j+1),te=p+(ee+1)+L*(j+1),k=p+(ee+1)+L*j;l.push(le,q,k),l.push(q,te,k),X+=6}o.addGroup(d,X,y),d+=X,p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=Zs(n[t]);for(let s in i)e[s]=i[s]}return e}function Vd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vu(n){return n.getRenderTarget()===null?n.outputColorSpace:mt.workingColorSpace}var ti={clone:Zs,merge:gn},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=Vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Fa=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=class extends Fa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ds=-90,Ns=1,cl=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Ds,Ns,e,t);s.layers=this.layers,this.add(s);let r=new vn(Ds,Ns,e,t);r.layers=this.layers,this.add(r);let a=new vn(Ds,Ns,e,t);a.layers=this.layers,this.add(a);let o=new vn(Ds,Ns,e,t);o.layers=this.layers,this.add(o);let l=new vn(Ds,Ns,e,t);l.layers=this.layers,this.add(l);let h=new vn(Ds,Ns,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(u,p,d),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Oa=class extends Hn{constructor(e,t,i,s,r,a,o,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:Xs,super(e,t,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hl=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(vr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ls?Ft:zn),this.texture=new Oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rt(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:jn});r.uniforms.tEquirect.value=t;let a=new Ce(s,r),o=t.minFilter;return t.minFilter===Mr&&(t.minFilter=Bn),new cl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Yo=new I,qd=new I,Yd=new at,_i=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Yo.subVectors(i,t).cross(qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Yo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Yd.getNormalMatrix(e),s=this.coplanarPoint(Yo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new Gi,da=new I,br=class{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],u=s[6],p=s[7],d=s[8],x=s[9],g=s[10],m=s[11],f=s[12],S=s[13],_=s[14],E=s[15];if(i[0].setComponents(l-r,p-h,m-d,E-f).normalize(),i[1].setComponents(l+r,p+h,m+d,E+f).normalize(),i[2].setComponents(l+a,p+c,m+x,E+S).normalize(),i[3].setComponents(l-a,p-c,m-x,E-S).normalize(),i[4].setComponents(l-o,p-u,m-g,E-_).normalize(),t===vi)i[5].setComponents(l+o,p+u,m+g,E+_).normalize();else if(t===Ta)i[5].setComponents(o,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(da.x=s.normal.x>0?e.max.x:e.min.x,da.y=s.normal.y>0?e.max.y:e.min.y,da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zd(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,c){let u=h.array,p=h.usage,d=u.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,u,p),h.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:d}}function r(h,c,u){let p=c.array,d=c._updateRange,x=c.updateRanges;if(n.bindBuffer(u,h),d.count===-1&&x.length===0&&n.bufferSubData(u,0,p),x.length!==0){for(let g=0,m=x.length;g<m;g++){let f=x[g];t?n.bufferSubData(u,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count):n.bufferSubData(u,f.start*p.BYTES_PER_ELEMENT,p.subarray(f.start,f.start+f.count))}c.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(u,d.offset*p.BYTES_PER_ELEMENT,p,d.offset,d.count):n.bufferSubData(u,d.offset*p.BYTES_PER_ELEMENT,p.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);c&&(n.deleteBuffer(c.buffer),i.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let p=i.get(h);(!p||p.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);if(u===void 0)i.set(h,s(h,c));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,h,c),u.version=h.version}}return{get:a,remove:o,update:l}}var Ot=class n extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,u=e/o,p=t/l,d=[],x=[],g=[],m=[];for(let f=0;f<c;f++){let S=f*p-a;for(let _=0;_<h;_++){let E=_*u-r;x.push(E,-S,0),g.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let _=S+h*f,E=S+h*(f+1),P=S+1+h*(f+1),T=S+1+h*f;d.push(_,E,T),d.push(E,P,T)}this.setIndex(d),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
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
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ip=`#ifdef USE_BATCHING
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
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,cp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`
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
}`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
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
}`,Op=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,Zp=`struct PhysicalMaterial {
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
}`,Jp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cm=`#ifdef USE_MORPHNORMALS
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
#endif`,hm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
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
}`,t0=`#if DEPTH_PACKING == 3200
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
}`,n0=`#define DISTANCE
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
}`,i0=`#define DISTANCE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define LAMBERT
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
}`,f0=`#define MATCAP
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
}`,d0=`#define MATCAP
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
}`,p0=`#define NORMAL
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
}`,m0=`#define NORMAL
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
}`,g0=`#define PHONG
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
}`,x0=`#define PHONG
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
}`,_0=`#define STANDARD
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
}`,v0=`#define STANDARD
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
}`,y0=`#define TOON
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
}`,M0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,T0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Jd,alphahash_pars_fragment:Kd,alphamap_fragment:$d,alphamap_pars_fragment:Qd,alphatest_fragment:jd,alphatest_pars_fragment:ep,aomap_fragment:tp,aomap_pars_fragment:np,batching_pars_vertex:ip,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:ap,bsdfs:op,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:fp,clipping_planes_vertex:dp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:xp,common:_p,cube_uv_reflection_fragment:vp,defaultnormal_vertex:yp,displacementmap_pars_vertex:Mp,displacementmap_vertex:Sp,emissivemap_fragment:bp,emissivemap_pars_fragment:Ep,colorspace_fragment:wp,colorspace_pars_fragment:Tp,envmap_fragment:Ap,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Cp,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:Gp,envmap_vertex:Ip,fog_vertex:Lp,fog_pars_vertex:Up,fog_fragment:Dp,fog_pars_fragment:Np,gradientmap_pars_fragment:Fp,lightmap_fragment:Op,lightmap_pars_fragment:Bp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Hp,lights_pars_begin:kp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Xp,lights_phong_pars_fragment:qp,lights_physical_fragment:Yp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Jp,lights_fragment_maps:Kp,lights_fragment_end:$p,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:tm,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:am,metalnessmap_pars_fragment:om,morphcolor_vertex:lm,morphnormal_vertex:cm,morphtarget_pars_vertex:hm,morphtarget_vertex:um,normal_fragment_begin:fm,normal_fragment_maps:dm,normal_pars_fragment:pm,normal_pars_vertex:mm,normal_vertex:gm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:ym,iridescence_pars_fragment:Mm,opaque_fragment:Sm,packing:bm,premultiplied_alpha_fragment:Em,project_vertex:wm,dithering_fragment:Tm,dithering_pars_fragment:Am,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Cm,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Im,shadowmap_vertex:Lm,shadowmask_pars_fragment:Um,skinbase_vertex:Dm,skinning_pars_vertex:Nm,skinning_vertex:Fm,skinnormal_vertex:Om,specularmap_fragment:Bm,specularmap_pars_fragment:zm,tonemapping_fragment:Hm,tonemapping_pars_fragment:km,transmission_fragment:Gm,transmission_pars_fragment:Vm,uv_pars_fragment:Wm,uv_pars_vertex:Xm,uv_vertex:qm,worldpos_vertex:Ym,background_vert:Zm,background_frag:Jm,backgroundCube_vert:Km,backgroundCube_frag:$m,cube_vert:Qm,cube_frag:jm,depth_vert:e0,depth_frag:t0,distanceRGBA_vert:n0,distanceRGBA_frag:i0,equirect_vert:s0,equirect_frag:r0,linedashed_vert:a0,linedashed_frag:o0,meshbasic_vert:l0,meshbasic_frag:c0,meshlambert_vert:h0,meshlambert_frag:u0,meshmatcap_vert:f0,meshmatcap_frag:d0,meshnormal_vert:p0,meshnormal_frag:m0,meshphong_vert:g0,meshphong_frag:x0,meshphysical_vert:_0,meshphysical_frag:v0,meshtoon_vert:y0,meshtoon_frag:M0,points_vert:S0,points_frag:b0,shadow_vert:E0,shadow_frag:w0,sprite_vert:T0,sprite_frag:A0},pe={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Qn={basic:{uniforms:gn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:gn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new ye(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:gn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:gn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:gn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new ye(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:gn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:gn([pe.points,pe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:gn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:gn([pe.common,pe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:gn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:gn([pe.sprite,pe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:gn([pe.common,pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:gn([pe.lights,pe.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Qn.physical={uniforms:gn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var pa={r:0,b:0,g:0};function R0(n,e,t,i,s,r,a){let o=new ye(0),l=r===!0?0:1,h,c,u=null,p=0,d=null;function x(m,f){let S=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?t:e).get(_)),_===null?g(o,l):_&&_.isColor&&(g(_,1),S=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Za)?(c===void 0&&(c=new Ce(new Rt(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Zs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=mt.getTransfer(_.colorSpace)!==yt,(u!==_||p!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,d=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Ce(new Ot(2,2),new Mt({name:"BackgroundMaterial",uniforms:Zs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=mt.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,d=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function g(m,f){m.getRGB(pa,vu(n)),i.buffers.color.setClear(pa.r,pa.g,pa.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(m,f=1){o.set(m),l=f,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(o,l)},render:x}}function C0(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),h=l,c=!1;function u(R,L,F,D,X){let W=!1;if(a){let j=g(D,F,L);h!==j&&(h=j,d(h.object)),W=f(R,D,F,X),W&&S(R,D,F,X)}else{let j=L.wireframe===!0;(h.geometry!==D.id||h.program!==F.id||h.wireframe!==j)&&(h.geometry=D.id,h.program=F.id,h.wireframe=j,W=!0)}X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(W||c)&&(c=!1,H(R,L,F,D),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function p(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(R){return i.isWebGL2?n.bindVertexArray(R):r.bindVertexArrayOES(R)}function x(R){return i.isWebGL2?n.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function g(R,L,F){let D=F.wireframe===!0,X=o[R.id];X===void 0&&(X={},o[R.id]=X);let W=X[L.id];W===void 0&&(W={},X[L.id]=W);let j=W[D];return j===void 0&&(j=m(p()),W[D]=j),j}function m(R){let L=[],F=[],D=[];for(let X=0;X<s;X++)L[X]=0,F[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:D,object:R,attributes:{},index:null}}function f(R,L,F,D){let X=h.attributes,W=L.attributes,j=0,ee=F.getAttributes();for(let le in ee)if(ee[le].location>=0){let te=X[le],k=W[le];if(k===void 0&&(le==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),le==="instanceColor"&&R.instanceColor&&(k=R.instanceColor)),te===void 0||te.attribute!==k||k&&te.data!==k.data)return!0;j++}return h.attributesNum!==j||h.index!==D}function S(R,L,F,D){let X={},W=L.attributes,j=0,ee=F.getAttributes();for(let le in ee)if(ee[le].location>=0){let te=W[le];te===void 0&&(le==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),le==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));let k={};k.attribute=te,te&&te.data&&(k.data=te.data),X[le]=k,j++}h.attributes=X,h.attributesNum=j,h.index=D}function _(){let R=h.newAttributes;for(let L=0,F=R.length;L<F;L++)R[L]=0}function E(R){P(R,0)}function P(R,L){let F=h.newAttributes,D=h.enabledAttributes,X=h.attributeDivisors;F[R]=1,D[R]===0&&(n.enableVertexAttribArray(R),D[R]=1),X[R]!==L&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,L),X[R]=L)}function T(){let R=h.newAttributes,L=h.enabledAttributes;for(let F=0,D=L.length;F<D;F++)L[F]!==R[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function A(R,L,F,D,X,W,j){j===!0?n.vertexAttribIPointer(R,L,F,X,W):n.vertexAttribPointer(R,L,F,D,X,W)}function H(R,L,F,D){if(i.isWebGL2===!1&&(R.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let X=D.attributes,W=F.getAttributes(),j=L.defaultAttributeValues;for(let ee in W){let le=W[ee];if(le.location>=0){let q=X[ee];if(q===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),q!==void 0){let te=q.normalized,k=q.itemSize,Q=t.get(q);if(Q===void 0)continue;let ae=Q.buffer,ue=Q.type,ge=Q.bytesPerElement,be=i.isWebGL2===!0&&(ue===n.INT||ue===n.UNSIGNED_INT||q.gpuType===ou);if(q.isInterleavedBufferAttribute){let Ne=q.data,V=Ne.stride,$=q.offset;if(Ne.isInstancedInterleavedBuffer){for(let O=0;O<le.locationSize;O++)P(le.location+O,Ne.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ne.meshPerAttribute*Ne.count)}else for(let O=0;O<le.locationSize;O++)E(le.location+O);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let O=0;O<le.locationSize;O++)A(le.location+O,k/le.locationSize,ue,te,V*ge,($+k/le.locationSize*O)*ge,be)}else{if(q.isInstancedBufferAttribute){for(let Ne=0;Ne<le.locationSize;Ne++)P(le.location+Ne,q.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ne=0;Ne<le.locationSize;Ne++)E(le.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Ne=0;Ne<le.locationSize;Ne++)A(le.location+Ne,k/le.locationSize,ue,te,k*ge,k/le.locationSize*Ne*ge,be)}}else if(j!==void 0){let te=j[ee];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(le.location,te);break;case 3:n.vertexAttrib3fv(le.location,te);break;case 4:n.vertexAttrib4fv(le.location,te);break;default:n.vertexAttrib1fv(le.location,te)}}}}T()}function y(){N();for(let R in o){let L=o[R];for(let F in L){let D=L[F];for(let X in D)x(D[X].object),delete D[X];delete L[F]}delete o[R]}}function M(R){if(o[R.id]===void 0)return;let L=o[R.id];for(let F in L){let D=L[F];for(let X in D)x(D[X].object),delete D[X];delete L[F]}delete o[R.id]}function C(R){for(let L in o){let F=o[L];if(F[R.id]===void 0)continue;let D=F[R.id];for(let X in D)x(D[X].object),delete D[X];delete F[R.id]}}function N(){Z(),c=!0,h!==l&&(h=l,d(h.object))}function Z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:N,resetDefaultState:Z,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:E,disableUnusedAttributes:T}}function P0(n,e,t,i){let s=i.isWebGL2,r;function a(c){r=c}function o(c,u){n.drawArrays(r,c,u),t.update(u,r,1)}function l(c,u,p){if(p===0)return;let d,x;if(s)d=n,x="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[x](r,c,u,p),t.update(u,r,p)}function h(c,u,p){if(p===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<p;x++)this.render(c[x],u[x]);else{d.multiDrawArraysWEBGL(r,c,0,u,0,p);let x=0;for(let g=0;g<p;g++)x+=u[g];t.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function I0(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=p>0,E=a||e.has("OES_texture_float"),P=_&&E,T=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:p,maxTextureSize:d,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:S,vertexTextures:_,floatFragmentTextures:E,floatVertexTextures:P,maxSamples:T}}function L0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new _i,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||i!==0||s;return s=p,i=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=c(u,p,0)},this.setState=function(u,p,d){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?c(null):h();else{let S=r?0:i,_=S*4,E=f.clippingState||null;l.value=E,E=c(x,p,_,d);for(let P=0;P!==_;++P)E[P]=t[P];f.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,p,d,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let f=d+g*4,S=p.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,E=d;_!==g;++_,E+=4)a.copy(u[_]).applyMatrix4(S,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function U0(n){let e=new WeakMap;function t(a,o){return o===nl?a.mapping=Xs:o===il&&(a.mapping=qs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===nl||o===il)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new hl(l.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Js=class extends Fa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hs=4,Ph=[.125,.215,.35,.446,.526,.582],rs=20,Zo=new Js,Ih=new ye,Jo=null,Ko=0,$o=0,is=(1+Math.sqrt(5))/2,Fs=1/is,Lh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,is,Fs),new I(0,is,-Fs),new I(Fs,0,is),new I(-Fs,0,is),new I(is,Fs,0),new I(-is,Fs,0)],Ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jo,Ko,$o),e.scissorTest=!1,ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Ln,format:Jn,colorSpace:yi,depthBuffer:!1},s=Uh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D0(r)),this._blurMaterial=N0(r,e,t)}return s}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,Zo)}_sceneToCubeUV(e,t,i,s){let o=new vn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,p=c.toneMapping;c.getClearColor(Ih),c.toneMapping=Bi,c.autoClear=!1;let d=new ut({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new Ce(new Rt,d),g=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,g=!0):(d.color.copy(Ih),g=!0);for(let f=0;f<6;f++){let S=f%3;S===0?(o.up.set(0,l[f],0),o.lookAt(h[f],0,0)):S===1?(o.up.set(0,0,l[f]),o.lookAt(0,h[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,h[f]));let _=this._cubeSize;ma(s,S*_,f>2?_:0,_,_),c.setRenderTarget(s),g&&c.render(x,o),c.render(e,o)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=p,c.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Xs||e.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ma(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Zo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lh[(s-1)%Lh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Ce(this._lodPlanes[s],h),p=h.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*rs-1),g=r/x,m=isFinite(r)?1+Math.floor(c*g):rs;m>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let f=[],S=0;for(let A=0;A<rs;++A){let H=A/g,y=Math.exp(-H*H/2);f.push(y),A===0?S+=y:A<m&&(S+=2*y)}for(let A=0;A<f.length;A++)f[A]=f[A]/S;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:_}=this;p.dTheta.value=x,p.mipInt.value=_-i;let E=this._sizeLods[s],P=3*E*(s>_-Hs?s-_+Hs:0),T=4*(this._cubeSize-E);ma(t,P,T,3*E,2*E),l.setRenderTarget(t),l.render(u,Zo)}};function D0(n){let e=[],t=[],i=[],s=n,r=n-Hs+1+Ph.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Hs?l=Ph[a-n+Hs-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,u=1+h,p=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,x=6,g=3,m=2,f=1,S=new Float32Array(g*x*d),_=new Float32Array(m*x*d),E=new Float32Array(f*x*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,H=T>2?0:-1,y=[A,H,0,A+2/3,H,0,A+2/3,H+1,0,A,H,0,A+2/3,H+1,0,A,H+1,0];S.set(y,g*x*T),_.set(p,m*x*T);let M=[T,T,T,T,T,T];E.set(M,f*x*T)}let P=new zt;P.setAttribute("position",new It(S,g)),P.setAttribute("uv",new It(_,m)),P.setAttribute("faceIndex",new It(E,f)),e.push(P),s>Hs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Uh(n,e,t){let i=new tn(n,e,t);return i.texture.mapping=Za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ma(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function N0(n,e,t){let i=new Float32Array(rs),s=new I(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Dh(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Nh(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function F0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===nl||l===il,c=l===Xs||l===qs;if(h||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new Ba(n)),u=h?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(h&&u&&u.height>0||c&&u&&s(u)){t===null&&(t=new Ba(n));let p=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,p),o.addEventListener("dispose",r),p.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function O0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function B0(n,e,t,i){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);for(let x in p.morphAttributes){let g=p.morphAttributes[x];for(let m=0,f=g.length;m<f;m++)e.remove(g[m])}p.removeEventListener("dispose",a),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let x in p)e.update(p[x],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let x in d){let g=d[x];for(let m=0,f=g.length;m<f;m++)e.update(g[m],n.ARRAY_BUFFER)}}function h(u){let p=[],d=u.index,x=u.attributes.position,g=0;if(d!==null){let S=d.array;g=d.version;for(let _=0,E=S.length;_<E;_+=3){let P=S[_+0],T=S[_+1],A=S[_+2];p.push(P,T,T,A,A,P)}}else if(x!==void 0){let S=x.array;g=x.version;for(let _=0,E=S.length/3-1;_<E;_+=3){let P=_+0,T=_+1,A=_+2;p.push(P,T,T,A,A,P)}}else return;let m=new(xu(p)?Na:Da)(p,1);m.version=g;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function c(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function z0(n,e,t,i){let s=i.isWebGL2,r;function a(d){r=d}let o,l;function h(d){o=d.type,l=d.bytesPerElement}function c(d,x){n.drawElements(r,x,o,d*l),t.update(x,r,1)}function u(d,x,g){if(g===0)return;let m,f;if(s)m=n,f="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,x,o,d*l,g),t.update(x,r,g)}function p(d,x,g){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<g;f++)this.render(d[f]/l,x[f]);else{m.multiDrawElementsWEBGL(r,x,0,o,d,0,g);let f=0;for(let S=0;S<g;S++)f+=x[S];t.update(f,r,1)}}this.setMode=a,this.setIndex=h,this.render=c,this.renderInstances=u,this.renderMultiDraw=p}function H0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function k0(n,e){return n[0]-e[0]}function G0(n,e){return Math.abs(e[1])-Math.abs(n[1])}function V0(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Qt,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,c,u){let p=h.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,x=d!==void 0?d.length:0,g=r.get(c);if(g===void 0||g.count!==x){let R=function(){N.dispose(),r.delete(c),c.removeEventListener("dispose",R)};g!==void 0&&g.texture.dispose();let S=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,E=c.morphAttributes.color!==void 0,P=c.morphAttributes.position||[],T=c.morphAttributes.normal||[],A=c.morphAttributes.color||[],H=0;S===!0&&(H=1),_===!0&&(H=2),E===!0&&(H=3);let y=c.attributes.position.count*H,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*M*4*x),N=new Ia(C,y,M,x);N.type=Oi,N.needsUpdate=!0;let Z=H*4;for(let L=0;L<x;L++){let F=P[L],D=T[L],X=A[L],W=y*M*4*L;for(let j=0;j<F.count;j++){let ee=j*Z;S===!0&&(a.fromBufferAttribute(F,j),C[W+ee+0]=a.x,C[W+ee+1]=a.y,C[W+ee+2]=a.z,C[W+ee+3]=0),_===!0&&(a.fromBufferAttribute(D,j),C[W+ee+4]=a.x,C[W+ee+5]=a.y,C[W+ee+6]=a.z,C[W+ee+7]=0),E===!0&&(a.fromBufferAttribute(X,j),C[W+ee+8]=a.x,C[W+ee+9]=a.y,C[W+ee+10]=a.z,C[W+ee+11]=X.itemSize===4?a.w:1)}}g={count:x,texture:N,size:new Be(y,M)},r.set(c,g),c.addEventListener("dispose",R)}let m=0;for(let S=0;S<p.length;S++)m+=p[S];let f=c.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",f),u.getUniforms().setValue(n,"morphTargetInfluences",p),u.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let d=p===void 0?0:p.length,x=i[c.id];if(x===void 0||x.length!==d){x=[];for(let _=0;_<d;_++)x[_]=[_,0];i[c.id]=x}for(let _=0;_<d;_++){let E=x[_];E[0]=_,E[1]=p[_]}x.sort(G0);for(let _=0;_<8;_++)_<d&&x[_][1]?(o[_][0]=x[_][0],o[_][1]=x[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(k0);let g=c.morphAttributes.position,m=c.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let E=o[_],P=E[0],T=E[1];P!==Number.MAX_SAFE_INTEGER&&T?(g&&c.getAttribute("morphTarget"+_)!==g[P]&&c.setAttribute("morphTarget"+_,g[P]),m&&c.getAttribute("morphNormal"+_)!==m[P]&&c.setAttribute("morphNormal"+_,m[P]),s[_]=T,f+=T):(g&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),m&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),s[_]=0)}let S=c.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",S),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function W0(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,u=e.get(l,c);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var za=class extends Hn{constructor(e,t,i,s,r,a,o,l,h,c){if(c=c!==void 0?c:os,c!==os&&c!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===os&&(i=Fi),i===void 0&&c===Ys&&(i=as),super(null,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mu=new Hn,Su=new za(1,1);Su.compareFunction=gu;var bu=new Ia,Eu=new ll,wu=new Oa,Fh=[],Oh=[],Bh=new Float32Array(16),zh=new Float32Array(9),Hh=new Float32Array(4);function js(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ka(n,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function X0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function Y0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function Z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function J0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;Hh.set(i),n.uniformMatrix2fv(this.addr,!1,Hh),Wt(t,i)}}function K0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;zh.set(i),n.uniformMatrix3fv(this.addr,!1,zh),Wt(t,i)}}function $0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;Bh.set(i),n.uniformMatrix4fv(this.addr,!1,Bh),Wt(t,i)}}function Q0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function j0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function tg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function ng(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ig(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function rg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function ag(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Su:Mu;t.setTexture2D(e||r,s)}function og(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Eu,s)}function lg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||wu,s)}function cg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bu,s)}function hg(n){switch(n){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return Z0;case 35674:return J0;case 35675:return K0;case 35676:return $0;case 5124:case 35670:return Q0;case 35667:case 35671:return j0;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(n,e){n.uniform1fv(this.addr,e)}function fg(n,e){let t=js(e,this.size,2);n.uniform2fv(this.addr,t)}function dg(n,e){let t=js(e,this.size,3);n.uniform3fv(this.addr,t)}function pg(n,e){let t=js(e,this.size,4);n.uniform4fv(this.addr,t)}function mg(n,e){let t=js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gg(n,e){let t=js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xg(n,e){let t=js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _g(n,e){n.uniform1iv(this.addr,e)}function vg(n,e){n.uniform2iv(this.addr,e)}function yg(n,e){n.uniform3iv(this.addr,e)}function Mg(n,e){n.uniform4iv(this.addr,e)}function Sg(n,e){n.uniform1uiv(this.addr,e)}function bg(n,e){n.uniform2uiv(this.addr,e)}function Eg(n,e){n.uniform3uiv(this.addr,e)}function wg(n,e){n.uniform4uiv(this.addr,e)}function Tg(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Mu,r[a])}function Ag(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Eu,r[a])}function Rg(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||wu,r[a])}function Cg(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bu,r[a])}function Pg(n){switch(n){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return Eg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}var ul=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hg(t.type)}},fl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pg(t.type)}},dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Qo=/(\w+)(\])?(\[|\.)?/g;function kh(n,e){n.seq.push(e),n.map[e.id]=e}function Ig(n,e,t){let i=n.name,s=i.length;for(Qo.lastIndex=0;;){let r=Qo.exec(i),a=Qo.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){kh(t,h===void 0?new ul(o,n,e):new fl(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new dl(o),kh(t,u)),t=u}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Ig(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Gh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Lg=37297,Ug=0;function Dg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function Ng(n){let e=mt.getPrimaries(mt.workingColorSpace),t=mt.getPrimaries(n),i;switch(e===t?i="":e===wa&&t===Ea?i="LinearDisplayP3ToLinearSRGB":e===Ea&&t===wa&&(i="LinearSRGBToLinearDisplayP3"),n){case yi:case Ja:return[i,"LinearTransferOETF"];case Ft:case Gl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Vh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Dg(n.getShaderSource(e),a)}else return s}function Fg(n,e){let t=Ng(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Og(n,e){let t;switch(e){case Ol:t="Linear";break;case Bl:t="Reinhard";break;case zl:t="OptimizedCineon";break;case Cr:t="ACESFilmic";break;case Hl:t="AgX";break;case Zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Bg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ks).join(`
`)}function zg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ks).join(`
`)}function Hg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function kg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ks(n){return n!==""}function Wh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(n){return n.replace(Gg,Wg)}var Vg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Wg(n,e){let t=et[e];if(t===void 0){let i=Vg.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return pl(t)}var Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(n){return n.replace(Xg,qg)}function qg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Yg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===su?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Zg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case Za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Jg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===qs&&(e="ENVMAP_MODE_REFRACTION"),e}function Kg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ru:e="ENVMAP_BLENDING_MULTIPLY";break;case qf:e="ENVMAP_BLENDING_MIX";break;case Yf:e="ENVMAP_BLENDING_ADD";break}return e}function $g(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Qg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Yg(t),h=Zg(t),c=Jg(t),u=Kg(t),p=$g(t),d=t.isWebGL2?"":Bg(t),x=zg(t),g=Hg(r),m=s.createProgram(),f,S,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ks).join(`
`),f.length>0&&(f+=`
`),S=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ks).join(`
`),S.length>0&&(S+=`
`)):(f=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),S=[d,Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?et.tonemapping_pars_fragment:"",t.toneMapping!==Bi?Og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Fg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ks).join(`
`)),a=pl(a),a=Wh(a,t),a=Xh(a,t),o=pl(o),o=Wh(o,t),o=Xh(o,t),a=qh(a),o=qh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,S=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let E=_+f+a,P=_+S+o,T=Gh(s,s.VERTEX_SHADER,E),A=Gh(s,s.FRAGMENT_SHADER,P);s.attachShader(m,T),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function H(N){if(n.debug.checkShaderErrors){let Z=s.getProgramInfoLog(m).trim(),R=s.getShaderInfoLog(T).trim(),L=s.getShaderInfoLog(A).trim(),F=!0,D=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,T,A);else{let X=Vh(s,T,"vertex"),W=Vh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+Z+`
`+X+`
`+W)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(R===""||L==="")&&(D=!1);D&&(N.diagnostics={runnable:F,programLog:Z,vertexShader:{log:R,prefix:f},fragmentShader:{log:L,prefix:S}})}s.deleteShader(T),s.deleteShader(A),y=new Ws(s,m),M=kg(s,m)}let y;this.getUniforms=function(){return y===void 0&&H(this),y};let M;this.getAttributes=function(){return M===void 0&&H(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,Lg)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ug++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=A,this}var jg=0,ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gl(e),t.set(e,i)),i}},gl=class{constructor(e){this.id=jg++,this.code=e,this.usedTimes=0}};function ex(n,e,t,i,s,r,a){let o=new Ua,l=new ml,h=[],c=s.isWebGL2,u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return y===0?"uv":`uv${y}`}function m(y,M,C,N,Z){let R=N.fog,L=Z.geometry,F=y.isMeshStandardMaterial?N.environment:null,D=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),X=D&&D.mapping===Za?D.image.height:null,W=x[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=j!==void 0?j.length:0,le=0;L.morphAttributes.position!==void 0&&(le=1),L.morphAttributes.normal!==void 0&&(le=2),L.morphAttributes.color!==void 0&&(le=3);let q,te,k,Q;if(W){let dn=Qn[W];q=dn.vertexShader,te=dn.fragmentShader}else q=y.vertexShader,te=y.fragmentShader,l.update(y),k=l.getVertexShaderID(y),Q=l.getFragmentShaderID(y);let ae=n.getRenderTarget(),ue=Z.isInstancedMesh===!0,ge=Z.isBatchedMesh===!0,be=!!y.map,Ne=!!y.matcap,V=!!D,$=!!y.aoMap,O=!!y.lightMap,z=!!y.bumpMap,ce=!!y.normalMap,he=!!y.displacementMap,re=!!y.emissiveMap,b=!!y.metalnessMap,v=!!y.roughnessMap,B=y.anisotropy>0,se=y.clearcoat>0,ne=y.iridescence>0,ie=y.sheen>0,ve=y.transmission>0,de=B&&!!y.anisotropyMap,Se=se&&!!y.clearcoatMap,Le=se&&!!y.clearcoatNormalMap,Fe=se&&!!y.clearcoatRoughnessMap,oe=ne&&!!y.iridescenceMap,ht=ne&&!!y.iridescenceThicknessMap,Ze=ie&&!!y.sheenColorMap,qe=ie&&!!y.sheenRoughnessMap,Ue=!!y.specularMap,Te=!!y.specularColorMap,Re=!!y.specularIntensityMap,je=ve&&!!y.transmissionMap,lt=ve&&!!y.thicknessMap,Ke=!!y.gradientMap,fe=!!y.alphaMap,U=y.alphaTest>0,xe=!!y.alphaHash,_e=!!y.extensions,ze=!!L.attributes.uv1,Oe=!!L.attributes.uv2,gt=!!L.attributes.uv3,xt=Bi;return y.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(xt=n.toneMapping),{isWebGL2:c,shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:q,fragmentShader:te,defines:y.defines,customVertexShaderID:k,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ge,instancing:ue,instancingColor:ue&&Z.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:yi,map:be,matcap:Ne,envMap:V,envMapMode:V&&D.mapping,envMapCubeUVHeight:X,aoMap:$,lightMap:O,bumpMap:z,normalMap:ce,displacementMap:p&&he,emissiveMap:re,normalMapObjectSpace:ce&&y.normalMapType===ad,normalMapTangentSpace:ce&&y.normalMapType===mu,metalnessMap:b,roughnessMap:v,anisotropy:B,anisotropyMap:de,clearcoat:se,clearcoatMap:Se,clearcoatNormalMap:Le,clearcoatRoughnessMap:Fe,iridescence:ne,iridescenceMap:oe,iridescenceThicknessMap:ht,sheen:ie,sheenColorMap:Ze,sheenRoughnessMap:qe,specularMap:Ue,specularColorMap:Te,specularIntensityMap:Re,transmission:ve,transmissionMap:je,thicknessMap:lt,gradientMap:Ke,opaque:y.transparent===!1&&y.blending===Gs,alphaMap:fe,alphaTest:U,alphaHash:xe,combine:y.combine,mapUv:be&&g(y.map.channel),aoMapUv:$&&g(y.aoMap.channel),lightMapUv:O&&g(y.lightMap.channel),bumpMapUv:z&&g(y.bumpMap.channel),normalMapUv:ce&&g(y.normalMap.channel),displacementMapUv:he&&g(y.displacementMap.channel),emissiveMapUv:re&&g(y.emissiveMap.channel),metalnessMapUv:b&&g(y.metalnessMap.channel),roughnessMapUv:v&&g(y.roughnessMap.channel),anisotropyMapUv:de&&g(y.anisotropyMap.channel),clearcoatMapUv:Se&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Le&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:qe&&g(y.sheenRoughnessMap.channel),specularMapUv:Ue&&g(y.specularMap.channel),specularColorMapUv:Te&&g(y.specularColorMap.channel),specularIntensityMapUv:Re&&g(y.specularIntensityMap.channel),transmissionMapUv:je&&g(y.transmissionMap.channel),thicknessMapUv:lt&&g(y.thicknessMap.channel),alphaMapUv:fe&&g(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ce||B),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:ze,vertexUv2s:Oe,vertexUv3s:gt,pointsUvs:Z.isPoints===!0&&!!L.attributes.uv&&(be||fe),fog:!!R,useFog:y.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Z.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:be&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===yn,flipSided:y.side===ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:_e&&y.extensions.derivatives===!0,extensionFragDepth:_e&&y.extensions.fragDepth===!0,extensionDrawBuffers:_e&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:_e&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:_e&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function f(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)M.push(C),M.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(S(M,y),_(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function S(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function E(y){let M=x[y.type],C;if(M){let N=Qn[M];C=ti.clone(N.uniforms)}else C=y.uniforms;return C}function P(y,M){let C;for(let N=0,Z=h.length;N<Z;N++){let R=h[N];if(R.cacheKey===M){C=R,++C.usedTimes;break}}return C===void 0&&(C=new Qg(n,M,y,r),h.push(C)),C}function T(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function H(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:E,acquireProgram:P,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:H}}function tx(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function nx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Zh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,p,d,x,g,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=m),e++,f}function o(u,p,d,x,g,m){let f=a(u,p,d,x,g,m);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):t.push(f)}function l(u,p,d,x,g,m){let f=a(u,p,d,x,g,m);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function h(u,p){t.length>1&&t.sort(u||nx),i.length>1&&i.sort(p||Zh),s.length>1&&s.sort(p||Zh)}function c(){for(let u=e,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function ix(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Jh,n.set(i,[a])):s>=r.length?(a=new Jh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function sx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ye};break;case"SpotLight":t={position:new I,direction:new I,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function rx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ax=0;function ox(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lx(n,e){let t=new sx,i=rx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new I);let r=new I,a=new ft,o=new ft;function l(c,u){let p=0,d=0,x=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let g=0,m=0,f=0,S=0,_=0,E=0,P=0,T=0,A=0,H=0,y=0;c.sort(ox);let M=u===!0?Math.PI:1;for(let N=0,Z=c.length;N<Z;N++){let R=c[N],L=R.color,F=R.intensity,D=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)p+=L.r*F*M,d+=L.g*F*M,x+=L.b*F*M;else if(R.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(R.sh.coefficients[W],F);y++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity*M),R.castShadow){let j=R.shadow,ee=i.get(R);ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,s.directionalShadow[g]=ee,s.directionalShadowMap[g]=X,s.directionalShadowMatrix[g]=R.shadow.matrix,E++}s.directional[g]=W,g++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(L).multiplyScalar(F*M),W.distance=D,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,s.spot[f]=W;let j=R.shadow;if(R.map&&(s.spotLightMap[A]=R.map,A++,j.updateMatrices(R),R.castShadow&&H++),s.spotLightMatrix[f]=j.matrix,R.castShadow){let ee=i.get(R);ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,s.spotShadow[f]=ee,s.spotShadowMap[f]=X,T++}f++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(L).multiplyScalar(F),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),s.rectArea[S]=W,S++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity*M),W.distance=R.distance,W.decay=R.decay,R.castShadow){let j=R.shadow,ee=i.get(R);ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,ee.shadowCameraNear=j.camera.near,ee.shadowCameraFar=j.camera.far,s.pointShadow[m]=ee,s.pointShadowMap[m]=X,s.pointShadowMatrix[m]=R.shadow.matrix,P++}s.point[m]=W,m++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(F*M),W.groundColor.copy(R.groundColor).multiplyScalar(F*M),s.hemi[_]=W,_++}}S>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pe.LTC_FLOAT_1,s.rectAreaLTC2=pe.LTC_FLOAT_2):(s.rectAreaLTC1=pe.LTC_HALF_1,s.rectAreaLTC2=pe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pe.LTC_FLOAT_1,s.rectAreaLTC2=pe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pe.LTC_HALF_1,s.rectAreaLTC2=pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=d,s.ambient[2]=x;let C=s.hash;(C.directionalLength!==g||C.pointLength!==m||C.spotLength!==f||C.rectAreaLength!==S||C.hemiLength!==_||C.numDirectionalShadows!==E||C.numPointShadows!==P||C.numSpotShadows!==T||C.numSpotMaps!==A||C.numLightProbes!==y)&&(s.directional.length=g,s.spot.length=f,s.rectArea.length=S,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=T+A-H,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=y,C.directionalLength=g,C.pointLength=m,C.spotLength=f,C.rectAreaLength=S,C.hemiLength=_,C.numDirectionalShadows=E,C.numPointShadows=P,C.numSpotShadows=T,C.numSpotMaps=A,C.numLightProbes=y,s.version=ax++)}function h(c,u){let p=0,d=0,x=0,g=0,m=0,f=u.matrixWorldInverse;for(let S=0,_=c.length;S<_;S++){let E=c[S];if(E.isDirectionalLight){let P=s.directional[p];P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),p++}else if(E.isSpotLight){let P=s.spot[x];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(f),x++}else if(E.isRectAreaLight){let P=s.rectArea[g];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(f),o.identity(),a.copy(E.matrixWorld),a.premultiply(f),o.extractRotation(a),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){let P=s.point[d];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(f),d++}else if(E.isHemisphereLight){let P=s.hemi[m];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(f),m++}}}return{setup:l,setupView:h,state:s}}function Kh(n,e){let t=new lx(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){t.setup(i,u)}function h(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function cx(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Kh(n,e),t.set(r,[l])):a>=o.length?(l=new Kh(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var xl=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_l=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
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
}`;function fx(n,e,t){let i=new br,s=new Be,r=new Be,a=new Qt,o=new xl({depthPacking:rd}),l=new _l,h={},c=t.maxTextureSize,u={[Hi]:ln,[ln]:Hi,[yn]:yn},p=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:hx,fragmentShader:ux}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let x=new zt;x.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ce(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let f=this.type;this.render=function(T,A,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let y=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(jn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let Z=f!==xi&&this.type===xi,R=f===xi&&this.type!==xi;for(let L=0,F=T.length;L<F;L++){let D=T[L],X=D.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let W=X.getFrameExtents();if(s.multiply(W),r.copy(X.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/W.x),s.x=r.x*W.x,X.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/W.y),s.y=r.y*W.y,X.mapSize.y=r.y)),X.map===null||Z===!0||R===!0){let ee=this.type!==xi?{minFilter:xn,magFilter:xn}:{};X.map!==null&&X.map.dispose(),X.map=new tn(s.x,s.y,ee),X.map.texture.name=D.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let j=X.getViewportCount();for(let ee=0;ee<j;ee++){let le=X.getViewport(ee);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),N.viewport(a),X.updateMatrices(D,ee),i=X.getFrustum(),E(A,H,X.camera,D,this.type)}X.isPointLightShadow!==!0&&this.type===xi&&S(X,H),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(y,M,C)};function S(T,A){let H=e.update(g);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new tn(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,H,p,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,H,d,g,null)}function _(T,A,H,y){let M=null,C=H.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=H.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let N=M.uuid,Z=A.uuid,R=h[N];R===void 0&&(R={},h[N]=R);let L=R[Z];L===void 0&&(L=M.clone(),R[Z]=L,A.addEventListener("dispose",P)),M=L}if(M.visible=A.visible,M.wireframe=A.wireframe,y===xi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,H.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=n.properties.get(M);N.light=H}return M}function E(T,A,H,y,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===xi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld);let Z=e.update(T),R=T.material;if(Array.isArray(R)){let L=Z.groups;for(let F=0,D=L.length;F<D;F++){let X=L[F],W=R[X.materialIndex];if(W&&W.visible){let j=_(T,W,y,M);T.onBeforeShadow(n,T,A,H,Z,j,X),n.renderBufferDirect(H,null,Z,j,T,X),T.onAfterShadow(n,T,A,H,Z,j,X)}}}else if(R.visible){let L=_(T,R,y,M);T.onBeforeShadow(n,T,A,H,Z,L,null),n.renderBufferDirect(H,null,Z,L,T,null),T.onAfterShadow(n,T,A,H,Z,L,null)}}let N=T.children;for(let Z=0,R=N.length;Z<R;Z++)E(N[Z],A,H,y,M)}function P(T){T.target.removeEventListener("dispose",P);for(let H in h){let y=h[H],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function dx(n,e,t){let i=t.isWebGL2;function s(){let U=!1,xe=new Qt,_e=null,ze=new Qt(0,0,0,0);return{setMask:function(Oe){_e!==Oe&&!U&&(n.colorMask(Oe,Oe,Oe,Oe),_e=Oe)},setLocked:function(Oe){U=Oe},setClear:function(Oe,gt,xt,Jt,dn){dn===!0&&(Oe*=Jt,gt*=Jt,xt*=Jt),xe.set(Oe,gt,xt,Jt),ze.equals(xe)===!1&&(n.clearColor(Oe,gt,xt,Jt),ze.copy(xe))},reset:function(){U=!1,_e=null,ze.set(-1,0,0,0)}}}function r(){let U=!1,xe=null,_e=null,ze=null;return{setTest:function(Oe){Oe?ge(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(Oe){xe!==Oe&&!U&&(n.depthMask(Oe),xe=Oe)},setFunc:function(Oe){if(_e!==Oe){switch(Oe){case zf:n.depthFunc(n.NEVER);break;case Hf:n.depthFunc(n.ALWAYS);break;case kf:n.depthFunc(n.LESS);break;case ya:n.depthFunc(n.LEQUAL);break;case Gf:n.depthFunc(n.EQUAL);break;case Vf:n.depthFunc(n.GEQUAL);break;case Wf:n.depthFunc(n.GREATER);break;case Xf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=Oe}},setLocked:function(Oe){U=Oe},setClear:function(Oe){ze!==Oe&&(n.clearDepth(Oe),ze=Oe)},reset:function(){U=!1,xe=null,_e=null,ze=null}}}function a(){let U=!1,xe=null,_e=null,ze=null,Oe=null,gt=null,xt=null,Jt=null,dn=null;return{setTest:function(St){U||(St?ge(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(St){xe!==St&&!U&&(n.stencilMask(St),xe=St)},setFunc:function(St,pn,$n){(_e!==St||ze!==pn||Oe!==$n)&&(n.stencilFunc(St,pn,$n),_e=St,ze=pn,Oe=$n)},setOp:function(St,pn,$n){(gt!==St||xt!==pn||Jt!==$n)&&(n.stencilOp(St,pn,$n),gt=St,xt=pn,Jt=$n)},setLocked:function(St){U=St},setClear:function(St){dn!==St&&(n.clearStencil(St),dn=St)},reset:function(){U=!1,xe=null,_e=null,ze=null,Oe=null,gt=null,xt=null,Jt=null,dn=null}}}let o=new s,l=new r,h=new a,c=new WeakMap,u=new WeakMap,p={},d={},x=new WeakMap,g=[],m=null,f=!1,S=null,_=null,E=null,P=null,T=null,A=null,H=null,y=new ye(0,0,0),M=0,C=!1,N=null,Z=null,R=null,L=null,F=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,W=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=W>=1):j.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=W>=2);let ee=null,le={},q=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),k=new Qt().fromArray(q),Q=new Qt().fromArray(te);function ae(U,xe,_e,ze){let Oe=new Uint8Array(4),gt=n.createTexture();n.bindTexture(U,gt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xt=0;xt<_e;xt++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(xe,0,n.RGBA,1,1,ze,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(xe+xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return gt}let ue={};ue[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ue[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),ge(n.DEPTH_TEST),l.setFunc(ya),re(!1),b(Pc),ge(n.CULL_FACE),ce(jn);function ge(U){p[U]!==!0&&(n.enable(U),p[U]=!0)}function be(U){p[U]!==!1&&(n.disable(U),p[U]=!1)}function Ne(U,xe){return d[U]!==xe?(n.bindFramebuffer(U,xe),d[U]=xe,i&&(U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=xe),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=xe)),!0):!1}function V(U,xe){let _e=g,ze=!1;if(U)if(_e=x.get(xe),_e===void 0&&(_e=[],x.set(xe,_e)),U.isWebGLMultipleRenderTargets){let Oe=U.texture;if(_e.length!==Oe.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,xt=Oe.length;gt<xt;gt++)_e[gt]=n.COLOR_ATTACHMENT0+gt;_e.length=Oe.length,ze=!0}}else _e[0]!==n.COLOR_ATTACHMENT0&&(_e[0]=n.COLOR_ATTACHMENT0,ze=!0);else _e[0]!==n.BACK&&(_e[0]=n.BACK,ze=!0);ze&&(t.isWebGL2?n.drawBuffers(_e):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(_e))}function $(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let O={[ss]:n.FUNC_ADD,[Ef]:n.FUNC_SUBTRACT,[wf]:n.FUNC_REVERSE_SUBTRACT};if(i)O[Uc]=n.MIN,O[Dc]=n.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(O[Uc]=U.MIN_EXT,O[Dc]=U.MAX_EXT)}let z={[Tf]:n.ZERO,[Af]:n.ONE,[Rf]:n.SRC_COLOR,[el]:n.SRC_ALPHA,[Df]:n.SRC_ALPHA_SATURATE,[Lf]:n.DST_COLOR,[Pf]:n.DST_ALPHA,[Cf]:n.ONE_MINUS_SRC_COLOR,[tl]:n.ONE_MINUS_SRC_ALPHA,[Uf]:n.ONE_MINUS_DST_COLOR,[If]:n.ONE_MINUS_DST_ALPHA,[Nf]:n.CONSTANT_COLOR,[Ff]:n.ONE_MINUS_CONSTANT_COLOR,[Of]:n.CONSTANT_ALPHA,[Bf]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(U,xe,_e,ze,Oe,gt,xt,Jt,dn,St){if(U===jn){f===!0&&(be(n.BLEND),f=!1);return}if(f===!1&&(ge(n.BLEND),f=!0),U!==bf){if(U!==S||St!==C){if((_!==ss||T!==ss)&&(n.blendEquation(n.FUNC_ADD),_=ss,T=ss),St)switch(U){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gt:n.blendFunc(n.ONE,n.ONE);break;case Ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,P=null,A=null,H=null,y.set(0,0,0),M=0,S=U,C=St}return}Oe=Oe||xe,gt=gt||_e,xt=xt||ze,(xe!==_||Oe!==T)&&(n.blendEquationSeparate(O[xe],O[Oe]),_=xe,T=Oe),(_e!==E||ze!==P||gt!==A||xt!==H)&&(n.blendFuncSeparate(z[_e],z[ze],z[gt],z[xt]),E=_e,P=ze,A=gt,H=xt),(Jt.equals(y)===!1||dn!==M)&&(n.blendColor(Jt.r,Jt.g,Jt.b,dn),y.copy(Jt),M=dn),S=U,C=!1}function he(U,xe){U.side===yn?be(n.CULL_FACE):ge(n.CULL_FACE);let _e=U.side===ln;xe&&(_e=!_e),re(_e),U.blending===Gs&&U.transparent===!1?ce(jn):ce(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let ze=U.stencilWrite;h.setTest(ze),ze&&(h.setMask(U.stencilWriteMask),h.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),h.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),B(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(U){N!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),N=U)}function b(U){U!==yf?(ge(n.CULL_FACE),U!==Z&&(U===Pc?n.cullFace(n.BACK):U===Mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),Z=U}function v(U){U!==R&&(X&&n.lineWidth(U),R=U)}function B(U,xe,_e){U?(ge(n.POLYGON_OFFSET_FILL),(L!==xe||F!==_e)&&(n.polygonOffset(xe,_e),L=xe,F=_e)):be(n.POLYGON_OFFSET_FILL)}function se(U){U?ge(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function ne(U){U===void 0&&(U=n.TEXTURE0+D-1),ee!==U&&(n.activeTexture(U),ee=U)}function ie(U,xe,_e){_e===void 0&&(ee===null?_e=n.TEXTURE0+D-1:_e=ee);let ze=le[_e];ze===void 0&&(ze={type:void 0,texture:void 0},le[_e]=ze),(ze.type!==U||ze.texture!==xe)&&(ee!==_e&&(n.activeTexture(_e),ee=_e),n.bindTexture(U,xe||ue[U]),ze.type=U,ze.texture=xe)}function ve(){let U=le[ee];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function de(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ze(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(U){k.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),k.copy(U))}function je(U){Q.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Q.copy(U))}function lt(U,xe){let _e=u.get(xe);_e===void 0&&(_e=new WeakMap,u.set(xe,_e));let ze=_e.get(U);ze===void 0&&(ze=n.getUniformBlockIndex(xe,U.name),_e.set(U,ze))}function Ke(U,xe){let ze=u.get(xe).get(U);c.get(xe)!==ze&&(n.uniformBlockBinding(xe,ze,U.__bindingPointIndex),c.set(xe,ze))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},ee=null,le={},d={},x=new WeakMap,g=[],m=null,f=!1,S=null,_=null,E=null,P=null,T=null,A=null,H=null,y=new ye(0,0,0),M=0,C=!1,N=null,Z=null,R=null,L=null,F=null,k.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:ge,disable:be,bindFramebuffer:Ne,drawBuffers:V,useProgram:$,setBlending:ce,setMaterial:he,setFlipSided:re,setCullFace:b,setLineWidth:v,setPolygonOffset:B,setScissorTest:se,activeTexture:ne,bindTexture:ie,unbindTexture:ve,compressedTexImage2D:de,compressedTexImage3D:Se,texImage2D:Ue,texImage3D:Te,updateUBOMapping:lt,uniformBlockBinding:Ke,texStorage2D:Ze,texStorage3D:qe,texSubImage2D:Le,texSubImage3D:Fe,compressedTexSubImage2D:oe,compressedTexSubImage3D:ht,scissor:Re,viewport:je,reset:fe}}function px(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,v){return d?new OffscreenCanvas(b,v):Ra("canvas")}function g(b,v,B,se){let ne=1;if((b.width>se||b.height>se)&&(ne=se/Math.max(b.width,b.height)),ne<1||v===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let ie=v?Aa:Math.floor,ve=ie(ne*b.width),de=ie(ne*b.height);u===void 0&&(u=x(ve,de));let Se=B?x(ve,de):u;return Se.width=ve,Se.height=de,Se.getContext("2d").drawImage(b,0,0,ve,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+ve+"x"+de+")."),Se}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function m(b){return al(b.width)&&al(b.height)}function f(b){return o?!1:b.wrapS!==Zn||b.wrapT!==Zn||b.minFilter!==xn&&b.minFilter!==Bn}function S(b,v){return b.generateMipmaps&&v&&b.minFilter!==xn&&b.minFilter!==Bn}function _(b){n.generateMipmap(b)}function E(b,v,B,se,ne=!1){if(o===!1)return v;if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ie=v;if(v===n.RED&&(B===n.FLOAT&&(ie=n.R32F),B===n.HALF_FLOAT&&(ie=n.R16F),B===n.UNSIGNED_BYTE&&(ie=n.R8)),v===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(ie=n.R8UI),B===n.UNSIGNED_SHORT&&(ie=n.R16UI),B===n.UNSIGNED_INT&&(ie=n.R32UI),B===n.BYTE&&(ie=n.R8I),B===n.SHORT&&(ie=n.R16I),B===n.INT&&(ie=n.R32I)),v===n.RG&&(B===n.FLOAT&&(ie=n.RG32F),B===n.HALF_FLOAT&&(ie=n.RG16F),B===n.UNSIGNED_BYTE&&(ie=n.RG8)),v===n.RGBA){let ve=ne?ba:mt.getTransfer(se);B===n.FLOAT&&(ie=n.RGBA32F),B===n.HALF_FLOAT&&(ie=n.RGBA16F),B===n.UNSIGNED_BYTE&&(ie=ve===yt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function P(b,v,B){return S(b,B)===!0||b.isFramebufferTexture&&b.minFilter!==xn&&b.minFilter!==Bn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function T(b){return b===xn||b===Nc||b===Eo?n.NEAREST:n.LINEAR}function A(b){let v=b.target;v.removeEventListener("dispose",A),y(v),v.isVideoTexture&&c.delete(v)}function H(b){let v=b.target;v.removeEventListener("dispose",H),C(v)}function y(b){let v=i.get(b);if(v.__webglInit===void 0)return;let B=b.source,se=p.get(B);if(se){let ne=se[v.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(b),Object.keys(se).length===0&&p.delete(B)}i.remove(b)}function M(b){let v=i.get(b);n.deleteTexture(v.__webglTexture);let B=b.source,se=p.get(B);delete se[v.__cacheKey],a.memory.textures--}function C(b){let v=b.texture,B=i.get(b),se=i.get(v);if(se.__webglTexture!==void 0&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(B.__webglFramebuffer[ne]))for(let ie=0;ie<B.__webglFramebuffer[ne].length;ie++)n.deleteFramebuffer(B.__webglFramebuffer[ne][ie]);else n.deleteFramebuffer(B.__webglFramebuffer[ne]);B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer[ne])}else{if(Array.isArray(B.__webglFramebuffer))for(let ne=0;ne<B.__webglFramebuffer.length;ne++)n.deleteFramebuffer(B.__webglFramebuffer[ne]);else n.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&n.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let ne=0;ne<B.__webglColorRenderbuffer.length;ne++)B.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(B.__webglColorRenderbuffer[ne]);B.__webglDepthRenderbuffer&&n.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let ne=0,ie=v.length;ne<ie;ne++){let ve=i.get(v[ne]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(v[ne])}i.remove(v),i.remove(b)}let N=0;function Z(){N=0}function R(){let b=N;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),N+=1,b}function L(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function F(b,v){let B=i.get(b);if(b.isVideoTexture&&he(b),b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){let se=b.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(B,b,v);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+v)}function D(b,v){let B=i.get(b);if(b.version>0&&B.__version!==b.version){k(B,b,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+v)}function X(b,v){let B=i.get(b);if(b.version>0&&B.__version!==b.version){k(B,b,v);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+v)}function W(b,v){let B=i.get(b);if(b.version>0&&B.__version!==b.version){Q(B,b,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+v)}let j={[ei]:n.REPEAT,[Zn]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},ee={[xn]:n.NEAREST,[Nc]:n.NEAREST_MIPMAP_NEAREST,[Eo]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[Jf]:n.LINEAR_MIPMAP_NEAREST,[Mr]:n.LINEAR_MIPMAP_LINEAR},le={[od]:n.NEVER,[dd]:n.ALWAYS,[ld]:n.LESS,[gu]:n.LEQUAL,[cd]:n.EQUAL,[fd]:n.GEQUAL,[hd]:n.GREATER,[ud]:n.NOTEQUAL};function q(b,v,B){if(B?(n.texParameteri(b,n.TEXTURE_WRAP_S,j[v.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,j[v.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,j[v.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,ee[v.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,ee[v.minFilter])):(n.texParameteri(b,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(b,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(v.wrapS!==Zn||v.wrapT!==Zn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(b,n.TEXTURE_MAG_FILTER,T(v.magFilter)),n.texParameteri(b,n.TEXTURE_MIN_FILTER,T(v.minFilter)),v.minFilter!==xn&&v.minFilter!==Bn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,le[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(v.magFilter===xn||v.minFilter!==Eo&&v.minFilter!==Mr||v.type===Oi&&e.has("OES_texture_float_linear")===!1||o===!1&&v.type===Ln&&e.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||i.get(v).__currentAnisotropy)&&(n.texParameterf(b,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy)}}function te(b,v){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",A));let se=v.source,ne=p.get(se);ne===void 0&&(ne={},p.set(se,ne));let ie=L(v);if(ie!==b.__cacheKey){ne[ie]===void 0&&(ne[ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ne[ie].usedTimes++;let ve=ne[b.__cacheKey];ve!==void 0&&(ne[b.__cacheKey].usedTimes--,ve.usedTimes===0&&M(v)),b.__cacheKey=ie,b.__webglTexture=ne[ie].texture}return B}function k(b,v,B){let se=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=n.TEXTURE_3D);let ne=te(b,v),ie=v.source;t.bindTexture(se,b.__webglTexture,n.TEXTURE0+B);let ve=i.get(ie);if(ie.version!==ve.__version||ne===!0){t.activeTexture(n.TEXTURE0+B);let de=mt.getPrimaries(mt.workingColorSpace),Se=v.colorSpace===zn?null:mt.getPrimaries(v.colorSpace),Le=v.colorSpace===zn||de===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Fe=f(v)&&m(v.image)===!1,oe=g(v.image,Fe,!1,s.maxTextureSize);oe=re(v,oe);let ht=m(oe)||o,Ze=r.convert(v.format,v.colorSpace),qe=r.convert(v.type),Ue=E(v.internalFormat,Ze,qe,v.colorSpace,v.isVideoTexture);q(se,v,ht);let Te,Re=v.mipmaps,je=o&&v.isVideoTexture!==!0&&Ue!==du,lt=ve.__version===void 0||ne===!0,Ke=P(v,oe,ht);if(v.isDepthTexture)Ue=n.DEPTH_COMPONENT,o?v.type===Oi?Ue=n.DEPTH_COMPONENT32F:v.type===Fi?Ue=n.DEPTH_COMPONENT24:v.type===as?Ue=n.DEPTH24_STENCIL8:Ue=n.DEPTH_COMPONENT16:v.type===Oi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===os&&Ue===n.DEPTH_COMPONENT&&v.type!==kl&&v.type!==Fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=Fi,qe=r.convert(v.type)),v.format===Ys&&Ue===n.DEPTH_COMPONENT&&(Ue=n.DEPTH_STENCIL,v.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=as,qe=r.convert(v.type))),lt&&(je?t.texStorage2D(n.TEXTURE_2D,1,Ue,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Ue,oe.width,oe.height,0,Ze,qe,null));else if(v.isDataTexture)if(Re.length>0&&ht){je&&lt&&t.texStorage2D(n.TEXTURE_2D,Ke,Ue,Re[0].width,Re[0].height);for(let fe=0,U=Re.length;fe<U;fe++)Te=Re[fe],je?t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Te.width,Te.height,Ze,qe,Te.data):t.texImage2D(n.TEXTURE_2D,fe,Ue,Te.width,Te.height,0,Ze,qe,Te.data);v.generateMipmaps=!1}else je?(lt&&t.texStorage2D(n.TEXTURE_2D,Ke,Ue,oe.width,oe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,Ze,qe,oe.data)):t.texImage2D(n.TEXTURE_2D,0,Ue,oe.width,oe.height,0,Ze,qe,oe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){je&&lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Ue,Re[0].width,Re[0].height,oe.depth);for(let fe=0,U=Re.length;fe<U;fe++)Te=Re[fe],v.format!==Jn?Ze!==null?je?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Te.width,Te.height,oe.depth,Ze,Te.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Ue,Te.width,Te.height,oe.depth,0,Te.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Te.width,Te.height,oe.depth,Ze,qe,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Ue,Te.width,Te.height,oe.depth,0,Ze,qe,Te.data)}else{je&&lt&&t.texStorage2D(n.TEXTURE_2D,Ke,Ue,Re[0].width,Re[0].height);for(let fe=0,U=Re.length;fe<U;fe++)Te=Re[fe],v.format!==Jn?Ze!==null?je?t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Te.width,Te.height,Ze,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Ue,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Te.width,Te.height,Ze,qe,Te.data):t.texImage2D(n.TEXTURE_2D,fe,Ue,Te.width,Te.height,0,Ze,qe,Te.data)}else if(v.isDataArrayTexture)je?(lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Ue,oe.width,oe.height,oe.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ze,qe,oe.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,oe.width,oe.height,oe.depth,0,Ze,qe,oe.data);else if(v.isData3DTexture)je?(lt&&t.texStorage3D(n.TEXTURE_3D,Ke,Ue,oe.width,oe.height,oe.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ze,qe,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,oe.width,oe.height,oe.depth,0,Ze,qe,oe.data);else if(v.isFramebufferTexture){if(lt)if(je)t.texStorage2D(n.TEXTURE_2D,Ke,Ue,oe.width,oe.height);else{let fe=oe.width,U=oe.height;for(let xe=0;xe<Ke;xe++)t.texImage2D(n.TEXTURE_2D,xe,Ue,fe,U,0,Ze,qe,null),fe>>=1,U>>=1}}else if(Re.length>0&&ht){je&&lt&&t.texStorage2D(n.TEXTURE_2D,Ke,Ue,Re[0].width,Re[0].height);for(let fe=0,U=Re.length;fe<U;fe++)Te=Re[fe],je?t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ze,qe,Te):t.texImage2D(n.TEXTURE_2D,fe,Ue,Ze,qe,Te);v.generateMipmaps=!1}else je?(lt&&t.texStorage2D(n.TEXTURE_2D,Ke,Ue,oe.width,oe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ze,qe,oe)):t.texImage2D(n.TEXTURE_2D,0,Ue,Ze,qe,oe);S(v,ht)&&_(se),ve.__version=ie.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Q(b,v,B){if(v.image.length!==6)return;let se=te(b,v),ne=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+B);let ie=i.get(ne);if(ne.version!==ie.__version||se===!0){t.activeTexture(n.TEXTURE0+B);let ve=mt.getPrimaries(mt.workingColorSpace),de=v.colorSpace===zn?null:mt.getPrimaries(v.colorSpace),Se=v.colorSpace===zn||ve===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Le=v.isCompressedTexture||v.image[0].isCompressedTexture,Fe=v.image[0]&&v.image[0].isDataTexture,oe=[];for(let fe=0;fe<6;fe++)!Le&&!Fe?oe[fe]=g(v.image[fe],!1,!0,s.maxCubemapSize):oe[fe]=Fe?v.image[fe].image:v.image[fe],oe[fe]=re(v,oe[fe]);let ht=oe[0],Ze=m(ht)||o,qe=r.convert(v.format,v.colorSpace),Ue=r.convert(v.type),Te=E(v.internalFormat,qe,Ue,v.colorSpace),Re=o&&v.isVideoTexture!==!0,je=ie.__version===void 0||se===!0,lt=P(v,ht,Ze);q(n.TEXTURE_CUBE_MAP,v,Ze);let Ke;if(Le){Re&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Te,ht.width,ht.height);for(let fe=0;fe<6;fe++){Ke=oe[fe].mipmaps;for(let U=0;U<Ke.length;U++){let xe=Ke[U];v.format!==Jn?qe!==null?Re?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,0,0,xe.width,xe.height,qe,xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,Te,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,0,0,xe.width,xe.height,qe,Ue,xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U,Te,xe.width,xe.height,0,qe,Ue,xe.data)}}}else{Ke=v.mipmaps,Re&&je&&(Ke.length>0&&lt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Te,oe[0].width,oe[0].height));for(let fe=0;fe<6;fe++)if(Fe){Re?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,oe[fe].width,oe[fe].height,qe,Ue,oe[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Te,oe[fe].width,oe[fe].height,0,qe,Ue,oe[fe].data);for(let U=0;U<Ke.length;U++){let _e=Ke[U].image[fe].image;Re?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,0,0,_e.width,_e.height,qe,Ue,_e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,Te,_e.width,_e.height,0,qe,Ue,_e.data)}}else{Re?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,qe,Ue,oe[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Te,qe,Ue,oe[fe]);for(let U=0;U<Ke.length;U++){let xe=Ke[U];Re?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,0,0,qe,Ue,xe.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,U+1,Te,qe,Ue,xe.image[fe])}}}S(v,Ze)&&_(n.TEXTURE_CUBE_MAP),ie.__version=ne.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function ae(b,v,B,se,ne,ie){let ve=r.convert(B.format,B.colorSpace),de=r.convert(B.type),Se=E(B.internalFormat,ve,de,B.colorSpace);if(!i.get(v).__hasExternalTextures){let Fe=Math.max(1,v.width>>ie),oe=Math.max(1,v.height>>ie);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,ie,Se,Fe,oe,v.depth,0,ve,de,null):t.texImage2D(ne,ie,Se,Fe,oe,0,ve,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),ce(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ne,i.get(B).__webglTexture,0,z(v)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ne,i.get(B).__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(b,v,B){if(n.bindRenderbuffer(n.RENDERBUFFER,b),v.depthBuffer&&!v.stencilBuffer){let se=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(B||ce(v)){let ne=v.depthTexture;ne&&ne.isDepthTexture&&(ne.type===Oi?se=n.DEPTH_COMPONENT32F:ne.type===Fi&&(se=n.DEPTH_COMPONENT24));let ie=z(v);ce(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,se,v.width,v.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,se,v.width,v.height)}else n.renderbufferStorage(n.RENDERBUFFER,se,v.width,v.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,b)}else if(v.depthBuffer&&v.stencilBuffer){let se=z(v);B&&ce(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,v.width,v.height):ce(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,b)}else{let se=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let ne=0;ne<se.length;ne++){let ie=se[ne],ve=r.convert(ie.format,ie.colorSpace),de=r.convert(ie.type),Se=E(ie.internalFormat,ve,de,ie.colorSpace),Le=z(v);B&&ce(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Se,v.width,v.height):ce(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Se,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Se,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),F(v.depthTexture,0);let se=i.get(v.depthTexture).__webglTexture,ne=z(v);if(v.depthTexture.format===os)ce(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(v.depthTexture.format===Ys)ce(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function be(b){let v=i.get(b),B=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ge(v.__webglFramebuffer,b)}else if(B){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]=n.createRenderbuffer(),ue(v.__webglDepthbuffer[se],b,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=n.createRenderbuffer(),ue(v.__webglDepthbuffer,b,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(b,v,B){let se=i.get(b);v!==void 0&&ae(se.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&be(b)}function V(b){let v=b.texture,B=i.get(b),se=i.get(v);b.addEventListener("dispose",H),b.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=v.version,a.memory.textures++);let ne=b.isWebGLCubeRenderTarget===!0,ie=b.isWebGLMultipleRenderTargets===!0,ve=m(b)||o;if(ne){B.__webglFramebuffer=[];for(let de=0;de<6;de++)if(o&&v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[de]=[];for(let Se=0;Se<v.mipmaps.length;Se++)B.__webglFramebuffer[de][Se]=n.createFramebuffer()}else B.__webglFramebuffer[de]=n.createFramebuffer()}else{if(o&&v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let de=0;de<v.mipmaps.length;de++)B.__webglFramebuffer[de]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(ie)if(s.drawBuffers){let de=b.texture;for(let Se=0,Le=de.length;Se<Le;Se++){let Fe=i.get(de[Se]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&b.samples>0&&ce(b)===!1){let de=ie?v:[v];B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Se=0;Se<de.length;Se++){let Le=de[Se];B.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Se]);let Fe=r.convert(Le.format,Le.colorSpace),oe=r.convert(Le.type),ht=E(Le.internalFormat,Fe,oe,Le.colorSpace,b.isXRRenderTarget===!0),Ze=z(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,ht,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,B.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(B.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),q(n.TEXTURE_CUBE_MAP,v,ve);for(let de=0;de<6;de++)if(o&&v.mipmaps&&v.mipmaps.length>0)for(let Se=0;Se<v.mipmaps.length;Se++)ae(B.__webglFramebuffer[de][Se],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se);else ae(B.__webglFramebuffer[de],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);S(v,ve)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let de=b.texture;for(let Se=0,Le=de.length;Se<Le;Se++){let Fe=de[Se],oe=i.get(Fe);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),q(n.TEXTURE_2D,Fe,ve),ae(B.__webglFramebuffer,b,Fe,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,0),S(Fe,ve)&&_(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(o?de=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(de,se.__webglTexture),q(de,v,ve),o&&v.mipmaps&&v.mipmaps.length>0)for(let Se=0;Se<v.mipmaps.length;Se++)ae(B.__webglFramebuffer[Se],b,v,n.COLOR_ATTACHMENT0,de,Se);else ae(B.__webglFramebuffer,b,v,n.COLOR_ATTACHMENT0,de,0);S(v,ve)&&_(de),t.unbindTexture()}b.depthBuffer&&be(b)}function $(b){let v=m(b)||o,B=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let se=0,ne=B.length;se<ne;se++){let ie=B[se];if(S(ie,v)){let ve=b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,de=i.get(ie).__webglTexture;t.bindTexture(ve,de),_(ve),t.unbindTexture()}}}function O(b){if(o&&b.samples>0&&ce(b)===!1){let v=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],B=b.width,se=b.height,ne=n.COLOR_BUFFER_BIT,ie=[],ve=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(b),Se=b.isWebGLMultipleRenderTargets===!0;if(Se)for(let Le=0;Le<v.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Le=0;Le<v.length;Le++){ie.push(n.COLOR_ATTACHMENT0+Le),b.depthBuffer&&ie.push(ve);let Fe=de.__ignoreDepthValues!==void 0?de.__ignoreDepthValues:!1;if(Fe===!1&&(b.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Se&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[Le]),Fe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[ve]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[ve])),Se){let oe=i.get(v[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,B,se,0,0,B,se,ne,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let Le=0;Le<v.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,de.__webglColorRenderbuffer[Le]);let Fe=i.get(v[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,Fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}}function z(b){return Math.min(s.maxSamples,b.samples)}function ce(b){let v=i.get(b);return o&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function he(b){let v=a.render.frame;c.get(b)!==v&&(c.set(b,v),b.update())}function re(b,v){let B=b.colorSpace,se=b.format,ne=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===rl||B!==yi&&B!==zn&&(mt.getTransfer(B)===yt?o===!1?e.has("EXT_sRGB")===!0&&se===Jn?(b.format=rl,b.minFilter=Bn,b.generateMipmaps=!1):v=Ca.sRGBToLinear(v):(se!==Jn||ne!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}this.allocateTextureUnit=R,this.resetTextureUnits=Z,this.setTexture2D=F,this.setTexture2DArray=D,this.setTexture3D=X,this.setTextureCube=W,this.rebindTextures=Ne,this.setupRenderTarget=V,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ce}function mx(n,e,t){let i=t.isWebGL2;function s(r,a=zn){let o,l=mt.getTransfer(a);if(r===zi)return n.UNSIGNED_BYTE;if(r===lu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===cu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Kf)return n.BYTE;if(r===$f)return n.SHORT;if(r===kl)return n.UNSIGNED_SHORT;if(r===ou)return n.INT;if(r===Fi)return n.UNSIGNED_INT;if(r===Oi)return n.FLOAT;if(r===Ln)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Qf)return n.ALPHA;if(r===Jn)return n.RGBA;if(r===jf)return n.LUMINANCE;if(r===ed)return n.LUMINANCE_ALPHA;if(r===os)return n.DEPTH_COMPONENT;if(r===Ys)return n.DEPTH_STENCIL;if(r===rl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===td)return n.RED;if(r===hu)return n.RED_INTEGER;if(r===nd)return n.RG;if(r===uu)return n.RG_INTEGER;if(r===fu)return n.RGBA_INTEGER;if(r===wo||r===To||r===Ao||r===Ro)if(l===yt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===wo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===To)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ro)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===wo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===To)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ao)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ro)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fc||r===Oc||r===Bc||r===zc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Fc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Oc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===du)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Hc||r===kc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Hc)return l===yt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===kc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Gc||r===Vc||r===Wc||r===Xc||r===qc||r===Yc||r===Zc||r===Jc||r===Kc||r===$c||r===Qc||r===jc||r===eh||r===th)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Gc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Wc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===qc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Yc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Zc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Jc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Kc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===$c)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Qc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===jc)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===eh)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===th)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Co||r===nh||r===ih)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Co)return l===yt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===nh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ih)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===id||r===sh||r===rh||r===ah)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Co)return o.COMPRESSED_RED_RGTC1_EXT;if(r===sh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ah)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===as?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var vl=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gx={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),f=this._getHandJoint(h,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],p=c.position.distanceTo(u.position),d=.02,x=.005;h.inputState.pinching&&p>d+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=d-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yl=class extends ki{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,p=null,d=null,x=null,g=t.getContextAttributes(),m=null,f=null,S=[],_=[],E=new Be,P=null,T=new vn;T.layers.enable(1),T.viewport=new Qt;let A=new vn;A.layers.enable(2),A.viewport=new Qt;let H=[T,A],y=new vl;y.layers.enable(1),y.layers.enable(2);let M=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=S[q];return te===void 0&&(te=new yr,S[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=S[q];return te===void 0&&(te=new yr,S[q]=te),te.getGripSpace()},this.getHand=function(q){let te=S[q];return te===void 0&&(te=new yr,S[q]=te),te.getHandSpace()};function N(q){let te=_.indexOf(q.inputSource);if(te===-1)return;let k=S[te];k!==void 0&&(k.update(q.inputSource,q.frame,h||a),k.dispatchEvent({type:q.type,data:q.inputSource}))}function Z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",R);for(let q=0;q<S.length;q++){let te=_[q];te!==null&&(_[q]=null,S[q].disconnect(te))}M=null,C=null,e.setRenderTarget(m),d=null,p=null,u=null,s=null,f=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",R),g.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let te={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new tn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let te=null,k=null,Q=null;g.depth&&(Q=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=g.stencil?Ys:os,k=g.stencil?as:Fi);let ae={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,t),p=u.createProjectionLayer(ae),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),f=new tn(p.textureWidth,p.textureHeight,{format:Jn,type:zi,depthTexture:new za(p.textureWidth,p.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let ue=e.properties.get(f);ue.__ignoreDepthValues=p.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(q){for(let te=0;te<q.removed.length;te++){let k=q.removed[te],Q=_.indexOf(k);Q>=0&&(_[Q]=null,S[Q].disconnect(k))}for(let te=0;te<q.added.length;te++){let k=q.added[te],Q=_.indexOf(k);if(Q===-1){for(let ue=0;ue<S.length;ue++)if(ue>=_.length){_.push(k),Q=ue;break}else if(_[ue]===null){_[ue]=k,Q=ue;break}if(Q===-1)break}let ae=S[Q];ae&&ae.connect(k)}}let L=new I,F=new I;function D(q,te,k){L.setFromMatrixPosition(te.matrixWorld),F.setFromMatrixPosition(k.matrixWorld);let Q=L.distanceTo(F),ae=te.projectionMatrix.elements,ue=k.projectionMatrix.elements,ge=ae[14]/(ae[10]-1),be=ae[14]/(ae[10]+1),Ne=(ae[9]+1)/ae[5],V=(ae[9]-1)/ae[5],$=(ae[8]-1)/ae[0],O=(ue[8]+1)/ue[0],z=ge*$,ce=ge*O,he=Q/(-$+O),re=he*-$;te.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(re),q.translateZ(he),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let b=ge+he,v=be+he,B=z-re,se=ce+(Q-re),ne=Ne*be/v*b,ie=V*be/v*b;q.projectionMatrix.makePerspective(B,se,ne,ie,b,v),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function X(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;y.near=A.near=T.near=q.near,y.far=A.far=T.far=q.far,(M!==y.near||C!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,C=y.far);let te=q.parent,k=y.cameras;X(y,te);for(let Q=0;Q<k.length;Q++)X(k[Q],te);k.length===2?D(y,T,A):y.projectionMatrix.copy(T.projectionMatrix),W(q,y,te)};function W(q,te,k){k===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(k.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Sr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)};let j=null;function ee(q,te){if(c=te.getViewerPose(h||a),x=te,c!==null){let k=c.views;d!==null&&(e.setRenderTargetFramebuffer(f,d.framebuffer),e.setRenderTarget(f));let Q=!1;k.length!==y.cameras.length&&(y.cameras.length=0,Q=!0);for(let ae=0;ae<k.length;ae++){let ue=k[ae],ge=null;if(d!==null)ge=d.getViewport(ue);else{let Ne=u.getViewSubImage(p,ue);ge=Ne.viewport,ae===0&&(e.setRenderTargetTextures(f,Ne.colorTexture,p.ignoreDepthValues?void 0:Ne.depthStencilTexture),e.setRenderTarget(f))}let be=H[ae];be===void 0&&(be=new vn,be.layers.enable(ae),be.viewport=new Qt,H[ae]=be),be.matrix.fromArray(ue.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(ue.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(ge.x,ge.y,ge.width,ge.height),ae===0&&(y.matrix.copy(be.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Q===!0&&y.cameras.push(be)}}for(let k=0;k<S.length;k++){let Q=_[k],ae=S[k];Q!==null&&ae!==void 0&&ae.update(Q,te,h||a)}j&&j(q,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),x=null}let le=new yu;le.setAnimationLoop(ee),this.setAnimationLoop=function(q){j=q},this.dispose=function(){}}};function xx(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,vu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,S,_,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),c(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,E)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,S,_):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ln&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ln&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let S=e.get(f).envMap;if(S&&(m.envMap.value=S,m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*_,t(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=_*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),e.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _x(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,_){let E=_.program;i.uniformBlockBinding(S,E)}function h(S,_){let E=s[S.id];E===void 0&&(x(S),E=c(S),s[S.id]=E,S.addEventListener("dispose",m));let P=_.program;i.updateUBOMapping(S,P);let T=e.render.frame;r[S.id]!==T&&(p(S),r[S.id]=T)}function c(S){let _=u();S.__bindingPointIndex=_;let E=n.createBuffer(),P=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,E),E}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let _=s[S.id],E=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,A=E.length;T<A;T++){let H=Array.isArray(E[T])?E[T]:[E[T]];for(let y=0,M=H.length;y<M;y++){let C=H[y];if(d(C,T,y,P)===!0){let N=C.__offset,Z=Array.isArray(C.value)?C.value:[C.value],R=0;for(let L=0;L<Z.length;L++){let F=Z[L],D=g(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,N+R,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,R),R+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,_,E,P){let T=S.value,A=_+"_"+E;if(P[A]===void 0)return typeof T=="number"||typeof T=="boolean"?P[A]=T:P[A]=T.clone(),!0;{let H=P[A];if(typeof T=="number"||typeof T=="boolean"){if(H!==T)return P[A]=T,!0}else if(H.equals(T)===!1)return H.copy(T),!0}return!1}function x(S){let _=S.uniforms,E=0,P=16;for(let A=0,H=_.length;A<H;A++){let y=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,C=y.length;M<C;M++){let N=y[M],Z=Array.isArray(N.value)?N.value:[N.value];for(let R=0,L=Z.length;R<L;R++){let F=Z[R],D=g(F),X=E%P;X!==0&&P-X<D.boundary&&(E+=P-X),N.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=E,E+=D.storage}}}let T=E%P;return T>0&&(E+=P-T),S.__size=E,S.__cache={},this}function g(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function m(S){let _=S.target;_.removeEventListener("dispose",m);let E=a.indexOf(_.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:h,dispose:f}}var Er=class{constructor(e={}){let{canvas:t=Rd(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let p;i!==null?p=i.getContextAttributes().alpha:p=a;let d=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,f=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this._useLegacyLights=!1,this.toneMapping=Bi,this.toneMappingExposure=1;let _=this,E=!1,P=0,T=0,A=null,H=-1,y=null,M=new Qt,C=new Qt,N=null,Z=new ye(0),R=0,L=t.width,F=t.height,D=1,X=null,W=null,j=new Qt(0,0,L,F),ee=new Qt(0,0,L,F),le=!1,q=new br,te=!1,k=!1,Q=null,ae=new ft,ue=new Be,ge=new I,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ne(){return A===null?D:1}let V=i;function $(w,G){for(let J=0;J<w.length;J++){let K=w[J],Y=t.getContext(K,G);if(Y!==null)return Y}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",xe,!1),V===null){let G=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&G.shift(),V=$(G,w),V===null)throw $(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&V instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let O,z,ce,he,re,b,v,B,se,ne,ie,ve,de,Se,Le,Fe,oe,ht,Ze,qe,Ue,Te,Re,je;function lt(){O=new O0(V),z=new I0(V,O,e),O.init(z),Te=new mx(V,O,z),ce=new dx(V,O,z),he=new H0(V),re=new tx,b=new px(V,O,ce,re,z,Te,he),v=new U0(_),B=new F0(_),se=new Zd(V,z),Re=new C0(V,O,se,z),ne=new B0(V,se,he,Re),ie=new W0(V,ne,se,he),Ze=new V0(V,z,b),Fe=new L0(re),ve=new ex(_,v,B,O,z,Re,Fe),de=new xx(_,re),Se=new ix,Le=new cx(O,z),ht=new R0(_,v,B,ce,ie,p,l),oe=new fx(_,ie,z),je=new _x(V,he,z,ce),qe=new P0(V,O,he,z),Ue=new z0(V,O,he,z),he.programs=ve.programs,_.capabilities=z,_.extensions=O,_.properties=re,_.renderLists=Se,_.shadowMap=oe,_.state=ce,_.info=he}lt();let Ke=new yl(_,V);this.xr=Ke,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=O.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=O.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(w){w!==void 0&&(D=w,this.setSize(L,F,!1))},this.getSize=function(w){return w.set(L,F)},this.setSize=function(w,G,J=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=w,F=G,t.width=Math.floor(w*D),t.height=Math.floor(G*D),J===!0&&(t.style.width=w+"px",t.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(L*D,F*D).floor()},this.setDrawingBufferSize=function(w,G,J){L=w,F=G,D=J,t.width=Math.floor(w*J),t.height=Math.floor(G*J),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(M)},this.getViewport=function(w){return w.copy(j)},this.setViewport=function(w,G,J,K){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,G,J,K),ce.viewport(M.copy(j).multiplyScalar(D).floor())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,G,J,K){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,G,J,K),ce.scissor(C.copy(ee).multiplyScalar(D).floor())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){ce.setScissorTest(le=w)},this.setOpaqueSort=function(w){X=w},this.setTransparentSort=function(w){W=w},this.getClearColor=function(w){return w.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor.apply(ht,arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha.apply(ht,arguments)},this.clear=function(w=!0,G=!0,J=!0){let K=0;if(w){let Y=!1;if(A!==null){let we=A.texture.format;Y=we===fu||we===uu||we===hu}if(Y){let we=A.texture.type,Ie=we===zi||we===Fi||we===kl||we===as||we===lu||we===cu,Ge=ht.getClearColor(),We=ht.getClearAlpha(),st=Ge.r,Je=Ge.g,$e=Ge.b;Ie?(d[0]=st,d[1]=Je,d[2]=$e,d[3]=We,V.clearBufferuiv(V.COLOR,0,d)):(x[0]=st,x[1]=Je,x[2]=$e,x[3]=We,V.clearBufferiv(V.COLOR,0,x))}else K|=V.COLOR_BUFFER_BIT}G&&(K|=V.DEPTH_BUFFER_BIT),J&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Se.dispose(),Le.dispose(),re.dispose(),v.dispose(),B.dispose(),ie.dispose(),Re.dispose(),je.dispose(),ve.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",dn),Ke.removeEventListener("sessionend",St),Q&&(Q.dispose(),Q=null),pn.stop()};function fe(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=he.autoReset,G=oe.enabled,J=oe.autoUpdate,K=oe.needsUpdate,Y=oe.type;lt(),he.autoReset=w,oe.enabled=G,oe.autoUpdate=J,oe.needsUpdate=K,oe.type=Y}function xe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _e(w){let G=w.target;G.removeEventListener("dispose",_e),ze(G)}function ze(w){Oe(w),re.remove(w)}function Oe(w){let G=re.get(w).programs;G!==void 0&&(G.forEach(function(J){ve.releaseProgram(J)}),w.isShaderMaterial&&ve.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,J,K,Y,we){G===null&&(G=be);let Ie=Y.isMesh&&Y.matrixWorld.determinant()<0,Ge=gf(w,G,J,K,Y);ce.setMaterial(K,Ie);let We=J.index,st=1;if(K.wireframe===!0){if(We=ne.getWireframeAttribute(J),We===void 0)return;st=2}let Je=J.drawRange,$e=J.attributes.position,Nt=Je.start*st,Cn=(Je.start+Je.count)*st;we!==null&&(Nt=Math.max(Nt,we.start*st),Cn=Math.min(Cn,(we.start+we.count)*st)),We!==null?(Nt=Math.max(Nt,0),Cn=Math.min(Cn,We.count)):$e!=null&&(Nt=Math.max(Nt,0),Cn=Math.min(Cn,$e.count));let Kt=Cn-Nt;if(Kt<0||Kt===1/0)return;Re.setup(Y,K,Ge,J,We);let ui,At=qe;if(We!==null&&(ui=se.get(We),At=Ue,At.setIndex(ui)),Y.isMesh)K.wireframe===!0?(ce.setLineWidth(K.wireframeLinewidth*Ne()),At.setMode(V.LINES)):At.setMode(V.TRIANGLES);else if(Y.isLine){let rt=K.linewidth;rt===void 0&&(rt=1),ce.setLineWidth(rt*Ne()),Y.isLineSegments?At.setMode(V.LINES):Y.isLineLoop?At.setMode(V.LINE_LOOP):At.setMode(V.LINE_STRIP)}else Y.isPoints?At.setMode(V.POINTS):Y.isSprite&&At.setMode(V.TRIANGLES);if(Y.isBatchedMesh)At.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)At.renderInstances(Nt,Kt,Y.count);else if(J.isInstancedBufferGeometry){let rt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,yo=Math.min(J.instanceCount,rt);At.renderInstances(Nt,Kt,yo)}else At.render(Nt,Kt)};function gt(w,G,J){w.transparent===!0&&w.side===yn&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,Yr(w,G,J),w.side=Hi,w.needsUpdate=!0,Yr(w,G,J),w.side=yn):Yr(w,G,J)}this.compile=function(w,G,J=null){J===null&&(J=w),m=Le.get(J),m.init(),S.push(m),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),w!==J&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights(_._useLegacyLights);let K=new Set;return w.traverse(function(Y){let we=Y.material;if(we)if(Array.isArray(we))for(let Ie=0;Ie<we.length;Ie++){let Ge=we[Ie];gt(Ge,J,Y),K.add(Ge)}else gt(we,J,Y),K.add(we)}),S.pop(),m=null,K},this.compileAsync=function(w,G,J=null){let K=this.compile(w,G,J);return new Promise(Y=>{function we(){if(K.forEach(function(Ie){re.get(Ie).currentProgram.isReady()&&K.delete(Ie)}),K.size===0){Y(w);return}setTimeout(we,10)}O.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let xt=null;function Jt(w){xt&&xt(w)}function dn(){pn.stop()}function St(){pn.start()}let pn=new yu;pn.setAnimationLoop(Jt),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(w){xt=w,Ke.setAnimationLoop(w),w===null?pn.stop():pn.start()},Ke.addEventListener("sessionstart",dn),Ke.addEventListener("sessionend",St),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(G),G=Ke.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,G,A),m=Le.get(w,S.length),m.init(),S.push(m),ae.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),q.setFromProjectionMatrix(ae),k=this.localClippingEnabled,te=Fe.init(this.clippingPlanes,k),g=Se.get(w,f.length),g.init(),f.push(g),$n(w,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(X,W),this.info.render.frame++,te===!0&&Fe.beginShadows();let J=m.state.shadowsArray;if(oe.render(J,w,G),te===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),ht.render(g,w),m.setupLights(_._useLegacyLights),G.isArrayCamera){let K=G.cameras;for(let Y=0,we=K.length;Y<we;Y++){let Ie=K[Y];Ec(g,w,Ie,Ie.viewport)}}else Ec(g,w,G);A!==null&&(b.updateMultisampleRenderTarget(A),b.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(_,w,G),Re.resetDefaultState(),H=-1,y=null,S.pop(),S.length>0?m=S[S.length-1]:m=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function $n(w,G,J,K){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){K&&ge.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ae);let Ie=ie.update(w),Ge=w.material;Ge.visible&&g.push(w,Ie,Ge,J,ge.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){let Ie=ie.update(w),Ge=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ge.copy(w.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ge.copy(Ie.boundingSphere.center)),ge.applyMatrix4(w.matrixWorld).applyMatrix4(ae)),Array.isArray(Ge)){let We=Ie.groups;for(let st=0,Je=We.length;st<Je;st++){let $e=We[st],Nt=Ge[$e.materialIndex];Nt&&Nt.visible&&g.push(w,Ie,Nt,J,ge.z,$e)}}else Ge.visible&&g.push(w,Ie,Ge,J,ge.z,null)}}let we=w.children;for(let Ie=0,Ge=we.length;Ie<Ge;Ie++)$n(we[Ie],G,J,K)}function Ec(w,G,J,K){let Y=w.opaque,we=w.transmissive,Ie=w.transparent;m.setupLightsView(J),te===!0&&Fe.setGlobalState(_.clippingPlanes,J),we.length>0&&mf(Y,we,G,J),K&&ce.viewport(M.copy(K)),Y.length>0&&qr(Y,G,J),we.length>0&&qr(we,G,J),Ie.length>0&&qr(Ie,G,J),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function mf(w,G,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let we=z.isWebGL2;Q===null&&(Q=new tn(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")?Ln:zi,minFilter:Mr,samples:we?4:0})),_.getDrawingBufferSize(ue),we?Q.setSize(ue.x,ue.y):Q.setSize(Aa(ue.x),Aa(ue.y));let Ie=_.getRenderTarget();_.setRenderTarget(Q),_.getClearColor(Z),R=_.getClearAlpha(),R<1&&_.setClearColor(16777215,.5),_.clear();let Ge=_.toneMapping;_.toneMapping=Bi,qr(w,J,K),b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q);let We=!1;for(let st=0,Je=G.length;st<Je;st++){let $e=G[st],Nt=$e.object,Cn=$e.geometry,Kt=$e.material,ui=$e.group;if(Kt.side===yn&&Nt.layers.test(K.layers)){let At=Kt.side;Kt.side=ln,Kt.needsUpdate=!0,wc(Nt,J,K,Cn,Kt,ui),Kt.side=At,Kt.needsUpdate=!0,We=!0}}We===!0&&(b.updateMultisampleRenderTarget(Q),b.updateRenderTargetMipmap(Q)),_.setRenderTarget(Ie),_.setClearColor(Z,R),_.toneMapping=Ge}function qr(w,G,J){let K=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,we=w.length;Y<we;Y++){let Ie=w[Y],Ge=Ie.object,We=Ie.geometry,st=K===null?Ie.material:K,Je=Ie.group;Ge.layers.test(J.layers)&&wc(Ge,G,J,We,st,Je)}}function wc(w,G,J,K,Y,we){w.onBeforeRender(_,G,J,K,Y,we),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(_,G,J,K,w,we),Y.transparent===!0&&Y.side===yn&&Y.forceSinglePass===!1?(Y.side=ln,Y.needsUpdate=!0,_.renderBufferDirect(J,G,K,Y,w,we),Y.side=Hi,Y.needsUpdate=!0,_.renderBufferDirect(J,G,K,Y,w,we),Y.side=yn):_.renderBufferDirect(J,G,K,Y,w,we),w.onAfterRender(_,G,J,K,Y,we)}function Yr(w,G,J){G.isScene!==!0&&(G=be);let K=re.get(w),Y=m.state.lights,we=m.state.shadowsArray,Ie=Y.state.version,Ge=ve.getParameters(w,Y.state,we,G,J),We=ve.getProgramCacheKey(Ge),st=K.programs;K.environment=w.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(w.isMeshStandardMaterial?B:v).get(w.envMap||K.environment),st===void 0&&(w.addEventListener("dispose",_e),st=new Map,K.programs=st);let Je=st.get(We);if(Je!==void 0){if(K.currentProgram===Je&&K.lightsStateVersion===Ie)return Ac(w,Ge),Je}else Ge.uniforms=ve.getUniforms(w),w.onBuild(J,Ge,_),w.onBeforeCompile(Ge,_),Je=ve.acquireProgram(Ge,We),st.set(We,Je),K.uniforms=Ge.uniforms;let $e=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($e.clippingPlanes=Fe.uniform),Ac(w,Ge),K.needsLights=_f(w),K.lightsStateVersion=Ie,K.needsLights&&($e.ambientLightColor.value=Y.state.ambient,$e.lightProbe.value=Y.state.probe,$e.directionalLights.value=Y.state.directional,$e.directionalLightShadows.value=Y.state.directionalShadow,$e.spotLights.value=Y.state.spot,$e.spotLightShadows.value=Y.state.spotShadow,$e.rectAreaLights.value=Y.state.rectArea,$e.ltc_1.value=Y.state.rectAreaLTC1,$e.ltc_2.value=Y.state.rectAreaLTC2,$e.pointLights.value=Y.state.point,$e.pointLightShadows.value=Y.state.pointShadow,$e.hemisphereLights.value=Y.state.hemi,$e.directionalShadowMap.value=Y.state.directionalShadowMap,$e.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$e.spotShadowMap.value=Y.state.spotShadowMap,$e.spotLightMatrix.value=Y.state.spotLightMatrix,$e.spotLightMap.value=Y.state.spotLightMap,$e.pointShadowMap.value=Y.state.pointShadowMap,$e.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=Je,K.uniformsList=null,Je}function Tc(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=Ws.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Ac(w,G){let J=re.get(w);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function gf(w,G,J,K,Y){G.isScene!==!0&&(G=be),b.resetTextureUnits();let we=G.fog,Ie=K.isMeshStandardMaterial?G.environment:null,Ge=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:yi,We=(K.isMeshStandardMaterial?B:v).get(K.envMap||Ie),st=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Je=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),$e=!!J.morphAttributes.position,Nt=!!J.morphAttributes.normal,Cn=!!J.morphAttributes.color,Kt=Bi;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Kt=_.toneMapping);let ui=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,At=ui!==void 0?ui.length:0,rt=re.get(K),yo=m.state.lights;if(te===!0&&(k===!0||w!==y)){let Fn=w===y&&K.id===H;Fe.setState(K,w,Fn)}let Pt=!1;K.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==yo.state.version||rt.outputColorSpace!==Ge||Y.isBatchedMesh&&rt.batching===!1||!Y.isBatchedMesh&&rt.batching===!0||Y.isInstancedMesh&&rt.instancing===!1||!Y.isInstancedMesh&&rt.instancing===!0||Y.isSkinnedMesh&&rt.skinning===!1||!Y.isSkinnedMesh&&rt.skinning===!0||Y.isInstancedMesh&&rt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&rt.instancingColor===!1&&Y.instanceColor!==null||rt.envMap!==We||K.fog===!0&&rt.fog!==we||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==Fe.numPlanes||rt.numIntersection!==Fe.numIntersection)||rt.vertexAlphas!==st||rt.vertexTangents!==Je||rt.morphTargets!==$e||rt.morphNormals!==Nt||rt.morphColors!==Cn||rt.toneMapping!==Kt||z.isWebGL2===!0&&rt.morphTargetsCount!==At)&&(Pt=!0):(Pt=!0,rt.__version=K.version);let $i=rt.currentProgram;Pt===!0&&($i=Yr(K,G,Y));let Rc=!1,hr=!1,Mo=!1,rn=$i.getUniforms(),Qi=rt.uniforms;if(ce.useProgram($i.program)&&(Rc=!0,hr=!0,Mo=!0),K.id!==H&&(H=K.id,hr=!0),Rc||y!==w){rn.setValue(V,"projectionMatrix",w.projectionMatrix),rn.setValue(V,"viewMatrix",w.matrixWorldInverse);let Fn=rn.map.cameraPosition;Fn!==void 0&&Fn.setValue(V,ge.setFromMatrixPosition(w.matrixWorld)),z.logarithmicDepthBuffer&&rn.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&rn.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,hr=!0,Mo=!0)}if(Y.isSkinnedMesh){rn.setOptional(V,Y,"bindMatrix"),rn.setOptional(V,Y,"bindMatrixInverse");let Fn=Y.skeleton;Fn&&(z.floatVertexTextures?(Fn.boneTexture===null&&Fn.computeBoneTexture(),rn.setValue(V,"boneTexture",Fn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(rn.setOptional(V,Y,"batchingTexture"),rn.setValue(V,"batchingTexture",Y._matricesTexture,b));let So=J.morphAttributes;if((So.position!==void 0||So.normal!==void 0||So.color!==void 0&&z.isWebGL2===!0)&&Ze.update(Y,J,$i),(hr||rt.receiveShadow!==Y.receiveShadow)&&(rt.receiveShadow=Y.receiveShadow,rn.setValue(V,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Qi.envMap.value=We,Qi.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),hr&&(rn.setValue(V,"toneMappingExposure",_.toneMappingExposure),rt.needsLights&&xf(Qi,Mo),we&&K.fog===!0&&de.refreshFogUniforms(Qi,we),de.refreshMaterialUniforms(Qi,K,D,F,Q),Ws.upload(V,Tc(rt),Qi,b)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ws.upload(V,Tc(rt),Qi,b),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&rn.setValue(V,"center",Y.center),rn.setValue(V,"modelViewMatrix",Y.modelViewMatrix),rn.setValue(V,"normalMatrix",Y.normalMatrix),rn.setValue(V,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Fn=K.uniformsGroups;for(let bo=0,vf=Fn.length;bo<vf;bo++)if(z.isWebGL2){let Cc=Fn[bo];je.update(Cc,$i),je.bind(Cc,$i)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return $i}function xf(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function _f(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,G,J){re.get(w.texture).__webglTexture=G,re.get(w.depthTexture).__webglTexture=J;let K=re.get(w);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=J===void 0,K.__autoAllocateDepthBuffer||O.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,G){let J=re.get(w);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,J=0){A=w,P=G,T=J;let K=!0,Y=null,we=!1,Ie=!1;if(w){let We=re.get(w);We.__useDefaultFramebuffer!==void 0?(ce.bindFramebuffer(V.FRAMEBUFFER,null),K=!1):We.__webglFramebuffer===void 0?b.setupRenderTarget(w):We.__hasExternalTextures&&b.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);let st=w.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Ie=!0);let Je=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Je[G])?Y=Je[G][J]:Y=Je[G],we=!0):z.isWebGL2&&w.samples>0&&b.useMultisampledRTT(w)===!1?Y=re.get(w).__webglMultisampledFramebuffer:Array.isArray(Je)?Y=Je[J]:Y=Je,M.copy(w.viewport),C.copy(w.scissor),N=w.scissorTest}else M.copy(j).multiplyScalar(D).floor(),C.copy(ee).multiplyScalar(D).floor(),N=le;if(ce.bindFramebuffer(V.FRAMEBUFFER,Y)&&z.drawBuffers&&K&&ce.drawBuffers(w,Y),ce.viewport(M),ce.scissor(C),ce.setScissorTest(N),we){let We=re.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,We.__webglTexture,J)}else if(Ie){let We=re.get(w.texture),st=G||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,We.__webglTexture,J||0,st)}H=-1},this.readRenderTargetPixels=function(w,G,J,K,Y,we,Ie){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ge=Ge[Ie]),Ge){ce.bindFramebuffer(V.FRAMEBUFFER,Ge);try{let We=w.texture,st=We.format,Je=We.type;if(st!==Jn&&Te.convert(st)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $e=Je===Ln&&(O.has("EXT_color_buffer_half_float")||z.isWebGL2&&O.has("EXT_color_buffer_float"));if(Je!==zi&&Te.convert(Je)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Je===Oi&&(z.isWebGL2||O.has("OES_texture_float")||O.has("WEBGL_color_buffer_float")))&&!$e){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-K&&J>=0&&J<=w.height-Y&&V.readPixels(G,J,K,Y,Te.convert(st),Te.convert(Je),we)}finally{let We=A!==null?re.get(A).__webglFramebuffer:null;ce.bindFramebuffer(V.FRAMEBUFFER,We)}}},this.copyFramebufferToTexture=function(w,G,J=0){let K=Math.pow(2,-J),Y=Math.floor(G.image.width*K),we=Math.floor(G.image.height*K);b.setTexture2D(G,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,w.x,w.y,Y,we),ce.unbindTexture()},this.copyTextureToTexture=function(w,G,J,K=0){let Y=G.image.width,we=G.image.height,Ie=Te.convert(J.format),Ge=Te.convert(J.type);b.setTexture2D(J,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,J.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,J.unpackAlignment),G.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,K,w.x,w.y,Y,we,Ie,Ge,G.image.data):G.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,K,w.x,w.y,G.mipmaps[0].width,G.mipmaps[0].height,Ie,G.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,K,w.x,w.y,Ie,Ge,G.image),K===0&&J.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),ce.unbindTexture()},this.copyTextureToTexture3D=function(w,G,J,K,Y=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let we=w.max.x-w.min.x+1,Ie=w.max.y-w.min.y+1,Ge=w.max.z-w.min.z+1,We=Te.convert(K.format),st=Te.convert(K.type),Je;if(K.isData3DTexture)b.setTexture3D(K,0),Je=V.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)b.setTexture2DArray(K,0),Je=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);let $e=V.getParameter(V.UNPACK_ROW_LENGTH),Nt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Cn=V.getParameter(V.UNPACK_SKIP_PIXELS),Kt=V.getParameter(V.UNPACK_SKIP_ROWS),ui=V.getParameter(V.UNPACK_SKIP_IMAGES),At=J.isCompressedTexture?J.mipmaps[Y]:J.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,At.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,At.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,w.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,w.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,w.min.z),J.isDataTexture||J.isData3DTexture?V.texSubImage3D(Je,Y,G.x,G.y,G.z,we,Ie,Ge,We,st,At.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(Je,Y,G.x,G.y,G.z,we,Ie,Ge,We,At.data)):V.texSubImage3D(Je,Y,G.x,G.y,G.z,we,Ie,Ge,We,st,At),V.pixelStorei(V.UNPACK_ROW_LENGTH,$e),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Nt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Cn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Kt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ui),Y===0&&K.generateMipmaps&&V.generateMipmap(Je),ce.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?b.setTextureCube(w,0):w.isData3DTexture?b.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?b.setTexture2DArray(w,0):b.setTexture2D(w,0),ce.unbindTexture()},this.resetState=function(){P=0,T=0,A=null,ce.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Gl?"display-p3":"srgb",t.unpackColorSpace=mt.workingColorSpace===Ja?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ft?ls:pu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ls?Ft:yi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: docs://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: docs://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ml=class extends Er{};Ml.prototype.isWebGL1Renderer=!0;var Ha=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var cs=class extends It{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new ft,$h=new ft,ga=[],Qh=new Mi,vx=new ft,mr=new Ce,gr=new Gi,un=class extends Ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Os),Qh.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Os),gr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(i),e.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),$h.multiplyMatrices(i,Os),mr.matrixWorld=$h,mr.raycast(e,ga);for(let a=0,o=ga.length;a<o;a++){let l=ga[a];l.instanceId=r,l.object=this,t.push(l)}ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Sl=class extends Wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jh=new ft,bl=new La,xa=new Gi,_a=new I,ka=class extends hn{constructor(e=new zt,t=new Sl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;jh.copy(s).invert(),bl.copy(e.ray).applyMatrix4(jh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=p,g=d;x<g;x++){let m=h.getX(x);_a.fromBufferAttribute(u,m),eu(_a,m,l,s,e,t,this)}}else{let p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let x=p,g=d;x<g;x++)_a.fromBufferAttribute(u,x),eu(_a,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eu(n,e,t,i,s,r,a){let o=bl.distanceSqToPoint(n);if(o<t){let l=new I;bl.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Tr=class extends Hn{constructor(e,t,i,s,r,a,o,l,h){super(e,t,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ga=class n extends zt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new I,c=new Be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=i+u/t*s;h.x=e*Math.cos(d),h.y=e*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[p]/e+1)/2,c.y=(a[p+1]/e+1)/2,l.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_t=class n extends zt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],p=[],d=[],x=0,g=[],m=i/2,f=0;S(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(p,3)),this.setAttribute("uv",new dt(d,2));function S(){let E=new I,P=new I,T=0,A=(t-e)/i;for(let H=0;H<=r;H++){let y=[],M=H/r,C=M*(t-e)+e;for(let N=0;N<=s;N++){let Z=N/s,R=Z*l+o,L=Math.sin(R),F=Math.cos(R);P.x=C*L,P.y=-M*i+m,P.z=C*F,u.push(P.x,P.y,P.z),E.set(L,A,F).normalize(),p.push(E.x,E.y,E.z),d.push(Z,1-M),y.push(x++)}g.push(y)}for(let H=0;H<s;H++)for(let y=0;y<r;y++){let M=g[y][H],C=g[y+1][H],N=g[y+1][H+1],Z=g[y][H+1];c.push(M,C,Z),c.push(C,N,Z),T+=6}h.addGroup(f,T,0),f+=T}function _(E){let P=x,T=new Be,A=new I,H=0,y=E===!0?e:t,M=E===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),p.push(0,M,0),d.push(.5,.5),x++;let C=x;for(let N=0;N<=s;N++){let R=N/s*l+o,L=Math.cos(R),F=Math.sin(R);A.x=y*F,A.y=m*M,A.z=y*L,u.push(A.x,A.y,A.z),p.push(0,M,0),T.x=L*.5+.5,T.y=F*.5*M+.5,d.push(T.x,T.y),x++}for(let N=0;N<s;N++){let Z=P+N,R=C+N;E===!0?c.push(R,R+1,Z):c.push(R+1,R,Z),H+=3}h.addGroup(f,H,E===!0?1:2),f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lt=class n extends _t{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},El=class n extends zt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),c(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let _=new I,E=new I,P=new I;for(let T=0;T<t.length;T+=3)d(t[T+0],_),d(t[T+1],E),d(t[T+2],P),l(_,E,P,S)}function l(S,_,E,P){let T=P+1,A=[];for(let H=0;H<=T;H++){A[H]=[];let y=S.clone().lerp(E,H/T),M=_.clone().lerp(E,H/T),C=T-H;for(let N=0;N<=C;N++)N===0&&H===T?A[H][N]=y:A[H][N]=y.clone().lerp(M,N/C)}for(let H=0;H<T;H++)for(let y=0;y<2*(T-H)-1;y++){let M=Math.floor(y/2);y%2===0?(p(A[H][M+1]),p(A[H+1][M]),p(A[H][M])):(p(A[H][M+1]),p(A[H+1][M+1]),p(A[H+1][M]))}}function h(S){let _=new I;for(let E=0;E<r.length;E+=3)_.x=r[E+0],_.y=r[E+1],_.z=r[E+2],_.normalize().multiplyScalar(S),r[E+0]=_.x,r[E+1]=_.y,r[E+2]=_.z}function c(){let S=new I;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];let E=m(S)/2/Math.PI+.5,P=f(S)/Math.PI+.5;a.push(E,1-P)}x(),u()}function u(){for(let S=0;S<a.length;S+=6){let _=a[S+0],E=a[S+2],P=a[S+4],T=Math.max(_,E,P),A=Math.min(_,E,P);T>.9&&A<.1&&(_<.2&&(a[S+0]+=1),E<.2&&(a[S+2]+=1),P<.2&&(a[S+4]+=1))}}function p(S){r.push(S.x,S.y,S.z)}function d(S,_){let E=S*3;_.x=e[E+0],_.y=e[E+1],_.z=e[E+2]}function x(){let S=new I,_=new I,E=new I,P=new I,T=new Be,A=new Be,H=new Be;for(let y=0,M=0;y<r.length;y+=9,M+=6){S.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),E.set(r[y+6],r[y+7],r[y+8]),T.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),H.set(a[M+4],a[M+5]),P.copy(S).add(_).add(E).divideScalar(3);let C=m(P);g(T,M+0,S,C),g(A,M+2,_,C),g(H,M+4,E,C)}}function g(S,_,E,P){P<0&&S.x===1&&(a[_]=S.x-1),E.x===0&&E.z===0&&(a[_]=P/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function f(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Va=class n extends El{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ks=class n extends zt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],h=[],c=[],u=e,p=(t-e)/s,d=new I,x=new Be;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let f=r+m/i*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),h.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,c.push(x.x,x.y)}u+=p}for(let g=0;g<s;g++){let m=g*(i+1);for(let f=0;f<i;f++){let S=f+m,_=S,E=S+i+1,P=S+i+2,T=S+1;o.push(_,E,T),o.push(E,P,T)}}this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var fn=class n extends zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new I,p=new I,d=[],x=[],g=[],m=[];for(let f=0;f<=i;f++){let S=[],_=f/i,E=0;f===0&&a===0?E=.5/t:f===i&&l===Math.PI&&(E=-.5/t);for(let P=0;P<=t;P++){let T=P/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+_*o),x.push(u.x,u.y,u.z),p.copy(u).normalize(),g.push(p.x,p.y,p.z),m.push(T+E,1-_),S.push(h++)}c.push(S)}for(let f=0;f<i;f++)for(let S=0;S<t;S++){let _=c[f][S+1],E=c[f][S],P=c[f+1][S],T=c[f+1][S+1];(f!==0||a>0)&&d.push(_,E,T),(f!==i-1||l<Math.PI)&&d.push(E,P,T)}this.setIndex(d),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xt=class n extends zt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],h=[],c=new I,u=new I,p=new I;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let g=x/s*r,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),p.subVectors(u,c).normalize(),l.push(p.x,p.y,p.z),h.push(x/s),h.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,f=(s+1)*(d-1)+x,S=(s+1)*d+x;a.push(g,m,S),a.push(m,f,S)}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Wa=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bt=class extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function va(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wl=class extends $s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:r=e,o=2*t-i;break;case ch:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:a=e,l=2*i-t;break;case ch:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,x=(i-t)/(s-t),g=x*x,m=g*x,f=-p*m+2*p*g-p*x,S=(1+p)*m+(-1.5-2*p)*g+(-.5+p)*x+1,_=(-1-d)*m+(1.5+d)*g+.5*x,E=d*m-d*g;for(let P=0;P!==o;++P)r[P]=f*a[c+P]+S*a[h+P]+_*a[l+P]+E*a[u+P];return r}},Tl=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(s-t),u=1-c;for(let p=0;p!==o;++p)r[p]=a[h+p]*u+a[l+p]*c;return r}},Al=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ma:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return Po}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&yx(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let u=o*i,p=u-i,d=u+i;for(let x=0;x!==i;++x){let g=t[u+x];if(g!==t[p+x]||g!==t[d+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,p=a*i;for(let d=0;d!==i;++d)t[p+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Sa;var hs=class extends Kn{};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ma;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Kn{};Rl.prototype.ValueTypeName="color";var Cl=class extends Kn{};Cl.prototype.ValueTypeName="number";var Pl=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let c=h+o;h!==c;h+=4)cn.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ar=class extends Kn{InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.DefaultInterpolation=Sa;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Kn{};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Ma;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Kn{};Il.prototype.ValueTypeName="vector";var Ll=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,p=h.length;u<p;u+=2){let d=h[u],x=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return x}return null}}},Mx=new Ll,Ul=class{constructor(e){this.manager=e!==void 0?e:Mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=class extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},qa=class extends Xa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jo=new ft,tu=new I,nu=new I,Dl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(tu),nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nu),t.updateMatrixWorld(),jo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Nl=class extends Dl{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Nl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ya=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=iu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=iu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function iu(){return(typeof performance>"u"?Date:performance).now()}var Xl="\\[\\]\\.:\\/",Sx=new RegExp("["+Xl+"]","g"),ql="[^"+Xl+"]",bx="[^"+Xl.replace("\\.","")+"]",Ex=/((?:WC+[\/:])*)/.source.replace("WC",ql),wx=/(WCOD+)?/.source.replace("WCOD",bx),Tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),Ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),Rx=new RegExp("^"+Ex+wx+Tx+Ax+"$"),Cx=["material","materials","bones","map"],Fl=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sx,"")}static parseTrackName(e){let t=Rx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Fl;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ds={},Ut=null,fs=null,Qa=null,qi=null,er=null,Cu=!1,ja=!1,Yl={};function Px(n){let e=Math.floor(n.sampleRate*2),t=n.createBuffer(1,e,n.sampleRate),i=t.getChannelData(0),s=1234567;for(let r=0;r<e;r++)s=s*1103515245+12345&2147483647,i[r]=s/1073741823-1;return t}function ct(n,e,t,i,s,r,a){let o=n.createGain();return o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),t+Math.max(.001,i)),a==="lin"?o.gain.linearRampToValueAtTime(1e-4,t+i+r):o.gain.exponentialRampToValueAtTime(1e-4,t+i+r),o.connect(e),o}function Ir(n,e,t){if(!n.createStereoPanner)return t;let i=n.createStereoPanner();return i.pan.value=e,i.connect(t),i}function Tt(n,e,t,i,s,r){let a=n.createOscillator();return a.type=e,a.frequency.setValueAtTime(t,i),a.connect(r),a.start(i),a.stop(i+s+.02),a}function Tn(n,e,t,i){let s=n.createBufferSource();return s.buffer=n._noise,s.loop=!0,s.connect(i),s.start(e,e*.37%1.5),s.stop(e+t+.02),s}function qt(n,e,t,i,s){let r=n.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=i??.7,r.connect(s),r}var Ct=n=>440*Math.pow(2,(n-69)/12);function Xi(n,e,t,i,s,r){let a=[1,1.51,2.02,2.47,3.12,3.74,4.43,5.2],o=[1,.62,.5,.36,.26,.2,.13,.08];for(let l=0;l<a.length;l++){let h=ct(n,e,t,.004+l*.002,r*o[l]*.32,s/(1+l*.45));Tt(n,"sine",i*a[l]*1.012,t,s,h).frequency.exponentialRampToValueAtTime(i*a[l]*.985,t+s),Tt(n,"sine",i*a[l]*1.004,t,s,h).frequency.exponentialRampToValueAtTime(i*a[l]*.99,t+s)}Tn(n,t,.18,qt(n,"bandpass",1400,.8,ct(n,e,t,.002,r*.5,.16))),Tt(n,"sine",i*.5,t,.5,ct(n,e,t,.003,r*.4,.45))}function Jl(n,e,t,i){let s=ct(n,e,t,.003,i*.3,.7);[1,1.48,2.1,2.9].forEach((r,a)=>{let o=Tt(n,"sine",560*r,t,.8,qt(n,"lowpass",5e3,.7,s));o.frequency.exponentialRampToValueAtTime(640*r,t+.25),a===0&&o.frequency.exponentialRampToValueAtTime(660,t+.6)}),Tn(n,t,.05,qt(n,"bandpass",3e3,1,ct(n,e,t,.001,i*.25,.05)))}function Ht(n,e,t,i,s){let r=ct(n,e,t,.002,s,.42),a=Tt(n,"sine",i*2.2,t,.5,r);a.frequency.exponentialRampToValueAtTime(i,t+.035),a.frequency.exponentialRampToValueAtTime(i*.78,t+.4),Tt(n,"triangle",i*1.5,t,.12,ct(n,e,t,.002,s*.25,.1)),Tn(n,t,.08,qt(n,"lowpass",1100,.8,ct(n,e,t,.001,s*.45,.07)))}function ni(n,e,t,i,s,r){let a=Ir(n,r||0,e),o=qt(n,"highpass",5200,.7,ct(n,a,t,.002,s*.5,i));Tn(n,t,i,o);let l=qt(n,"bandpass",8600,1.6,ct(n,a,t,.002,s*.4,i*.7)),h=qt(n,"highpass",6e3,.7,l);[205.3,304.4,369.6,522.7,540,800].forEach(c=>Tt(n,"square",c*2.6,t,i,h))}function Kl(n,e,t,i,s){let r=Ir(n,s,e),a=1400+Math.random()*2600;Tn(n,t,.04,qt(n,"bandpass",a,.7,ct(n,r,t,.001,i,.03+Math.random()*.02))),Tt(n,"square",90+Math.random()*60,t,.02,ct(n,r,t,.001,i*.3,.015))}function Pr(n,e,t,i,s,r){let a=t;for(let o=0;o<s&&(a+=i/s*(.3+Math.random()*1.4),!(a>t+i));o++)Kl(n,e,a,r*(.5+Math.random()*.5),Math.random()*1.6-.8)}function nn(n,e,t,i,s,r){let a=ct(n,e,t,.002,s,r||.5);Tt(n,"sine",i,t,r||.5,a),Tt(n,"sine",i*2.76,t,(r||.5)*.5,ct(n,e,t,.002,s*.35,(r||.5)*.4)),Tt(n,"sine",i*5.4,t,.12,ct(n,e,t,.001,s*.15,.1))}function $l(n,e,t,i,s,r){let a=n.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(r,t+.035),a.gain.setValueAtTime(r*.85,t+Math.max(.05,s-.06)),a.gain.exponentialRampToValueAtTime(1e-4,t+s+.08),a.connect(e);let o=qt(n,"lowpass",i*4,.6,a),l=Tt(n,"triangle",i,t,s+.1,o),h=Tt(n,"sine",i*2,t,s+.1,qt(n,"lowpass",6e3,.7,ct(n,a,t,.02,.18,s+.05)));if(s>.25){let c=n.createOscillator();c.frequency.value=5.6;let u=n.createGain();u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(i*.012,t+Math.min(.3,s)),c.connect(u),u.connect(l.frequency),u.connect(h.frequency),c.start(t),c.stop(t+s+.1)}Tn(n,t,s,qt(n,"bandpass",i*2,3,ct(n,e,t,.03,r*.08,s))),l.frequency.setValueAtTime(i*.97,t),l.frequency.exponentialRampToValueAtTime(i,t+.04)}function Lr(n,e,t,i,s,r){r=r||.6;let a=ct(n,e,t,.002,s,r),o=n.createBiquadFilter();o.type="lowpass",o.Q.value=2,o.frequency.setValueAtTime(i*8,t),o.frequency.exponentialRampToValueAtTime(i*1.5,t+r*.6),o.connect(a),Tt(n,"sawtooth",i,t,r,o),Tt(n,"triangle",i*2,t,r*.4,ct(n,e,t,.001,s*.3,r*.3))}function Ei(n,e,t,i,s,r,a,o){let l=ct(n,e,t,r*.4,a,r*.6),h=n.createBiquadFilter();h.type="bandpass",h.Q.value=o||1.2,h.frequency.setValueAtTime(i,t),h.frequency.exponentialRampToValueAtTime(s,t+r),h.connect(l),Tn(n,t,r,h)}function Ix(n,e,t,i,s){let r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(s,t+i*.3),r.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(e);let a=qt(n,"lowpass",900,1.5,r),o=Tt(n,"sawtooth",78,t,i,a);o.frequency.setValueAtTime(70,t),o.frequency.linearRampToValueAtTime(95,t+i*.35),o.frequency.linearRampToValueAtTime(52,t+i),Tt(n,"sawtooth",117,t,i,a).frequency.linearRampToValueAtTime(70,t+i);let h=n.createOscillator();h.frequency.value=27;let c=n.createGain();c.gain.value=22,h.connect(c),c.connect(o.frequency),h.start(t),h.stop(t+i);let u=n.createBiquadFilter();u.type="bandpass",u.Q.value=2.5,u.frequency.setValueAtTime(700,t),u.frequency.exponentialRampToValueAtTime(260,t+i),u.connect(r),Tn(n,t,i,u)}function Zl(n,e,t,i,s){s=s||1;let r=n.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2600,t),r.frequency.exponentialRampToValueAtTime(140,t+s),r.connect(ct(n,e,t,.004,i,s)),Tn(n,t,s,r),Tt(n,"sine",120,t,s,ct(n,e,t,.003,i*.9,s*.8)).frequency.exponentialRampToValueAtTime(38,t+s*.7)}var Tu=[74,76,78,81,83,86,88,90,93,95],Au={click(n,e){Tn(n,0,.05,qt(n,"bandpass",1300,9,ct(n,e,0,.001,.9,.05))),Tt(n,"sine",920,0,.06,ct(n,e,0,.001,.25,.05))},shoot(n,e){Tt(n,"sine",980,0,.08,ct(n,e,0,.002,.16,.07)).frequency.exponentialRampToValueAtTime(380,.07),Tn(n,0,.03,qt(n,"highpass",3e3,.7,ct(n,e,0,.001,.04,.025)))},bigShot(n,e){Tt(n,"triangle",420,0,.18,ct(n,e,0,.002,.3,.16)).frequency.exponentialRampToValueAtTime(130,.16),Ht(n,e,0,120,.35)},hit(n,e){Lr(n,e,0,Ct(81),.22,.14),nn(n,e,0,Ct(93),.06,.12)},tink(n,e){nn(n,e,0,3150,.09,.08)},coin(n,e){nn(n,e,0,Ct(95),.16,.22),nn(n,e,.055,Ct(100),.14,.3)},gateGood(n,e){[74,78,81,86,90].forEach((t,i)=>{Lr(n,e,i*.045,Ct(t),.2,.3),nn(n,e,i*.045,Ct(t+12),.07,.25)}),ni(n,e,.02,.5,.12,.3),Ei(n,e,0,900,5200,.25,.18,1.5)},gateBad(n,e){let t=ct(n,e,0,.005,.35,.4),i=qt(n,"lowpass",700,1.4,t);Tt(n,"sawtooth",240,0,.45,i).frequency.exponentialRampToValueAtTime(80,.38),Ht(n,e,0,64,.6)},flip(n,e){Ei(n,e,0,400,3800,.2,.25,2),nn(n,e,.12,Ct(86),.16,.5),nn(n,e,.18,Ct(93),.12,.5)},mulBig(n,e){Ht(n,e,0,82,.8),Xi(n,e,.02,180,2,.55),ni(n,e,.03,1.2,.28,-.3),ni(n,e,.05,1.2,.22,.4),[74,78,81,86,90,93].forEach((t,i)=>nn(n,e,.1+i*.05,Ct(t),.1,.4))},barrel(n,e){Tn(n,0,.16,qt(n,"bandpass",520,1.2,ct(n,e,0,.002,.6,.15))),Ht(n,e,0,95,.5),Pr(n,e,.02,.35,7,.35),nn(n,e,.08,Ct(95),.1,.25)},bossHit(n,e){Ht(n,e,0,70,.5),Tn(n,0,.06,qt(n,"lowpass",1800,.7,ct(n,e,0,.001,.25,.05)))},roar(n,e){Ix(n,e,0,1.3,.6),Ht(n,e,0,50,.6)},merge(n,e){Ei(n,e,0,300,3600,.42,.35,1.6),Jl(n,e,.38,.9),Ht(n,e,.38,100,.55),Ht(n,e,.52,100,.5),[81,86,90,93].forEach((t,i)=>nn(n,e,.4+i*.04,Ct(t),.09,.5))},kingMerge(n,e){Ei(n,e,0,200,4200,.55,.4,1.4),Xi(n,e,.5,132,2.6,.75);for(let t=0;t<6;t++)Ht(n,e,.5+t*.09,90,.4+t*.05);ni(n,e,.52,1.4,.3,0),[74,78,81,86,90,93,98].forEach((t,i)=>nn(n,e,.55+i*.05,Ct(t),.1,.6))},launch(n,e){Ei(n,e,0,500,2600,.28,.32,1.1),Ht(n,e,0,72,.7),Kl(n,e,.05,.4,-.4),Kl(n,e,.09,.35,.4)},whoosh(n,e){Ei(n,e,0,400,2400,.22,.22,1.2)},pop(n,e){Tt(n,"sine",300,0,.1,ct(n,e,0,.002,.22,.09)).frequency.exponentialRampToValueAtTime(760,.08)},puff(n,e){Ei(n,e,0,1800,500,.2,.3,.8),[86,81,78].forEach((t,i)=>Lr(n,e,i*.03,Ct(t),.12,.2))},telegraph(n,e){for(let t=0;t<3;t++)nn(n,e,t*.11,Ct(93+t*2),.1,.25);Ei(n,e,0,600,2800,.5,.15,3)},weakHit(n,e){Ht(n,e,0,66,.9),Xi(n,e,.01,210,1.4,.45),ni(n,e,.01,.9,.3,0),Pr(n,e,.05,.6,12,.35)},perfect(n,e){Ht(n,e,0,60,1),Xi(n,e,.01,150,2.2,.7),ni(n,e,.01,1.4,.36,-.4),ni(n,e,.03,1.4,.3,.4),[86,90,93,98].forEach(t=>nn(n,e,.02,Ct(t),.09,.9)),Pr(n,e,.1,1,22,.4)},taunt(n,e){Zl(n,e,0,.5,.7),[.25,.5].forEach(t=>{let i=ct(n,e,t,.01,.3,.16),s=qt(n,"bandpass",900,4,i);Tt(n,"sawtooth",210,t,.18,s).frequency.linearRampToValueAtTime(150,t+.16)})},explode(n,e){Zl(n,e,0,.9,1.4),Xi(n,e,.02,120,2.4,.5),Pr(n,e,.05,1.6,40,.45)},win(n,e){Xi(n,e,0,160,2.6,.55);for(let i=0;i<8;i++)Ht(n,e,i*.11,100,.25+i*.04);[[.1,.12,74],[.22,.12,78],[.34,.12,81],[.46,.24,86],[.72,.12,83],[.84,.12,86],[.96,.9,90]].forEach(i=>$l(n,e,i[0],Ct(i[2]),i[1],.28)),ni(n,e,.96,1.4,.3,0),Pr(n,e,.3,2.2,50,.38)},fail(n,e){[[0,.3,81],[.3,.3,78],[.6,.3,76],[.9,.7,74]].forEach(t=>$l(n,e,t[0],Ct(t[2]-12),t[1],.26)),Jl(n,e,.9,.5)},revive(n,e){Ei(n,e,0,200,6e3,.7,.35,1.2),Xi(n,e,.6,170,2,.6),[74,78,81,86,90,93,98].forEach((t,i)=>nn(n,e,.05+i*.07,Ct(t),.1,.6))},upgrade(n,e){[81,86,90].forEach((t,i)=>nn(n,e,i*.06,Ct(t),.14,.4)),nn(n,e,.2,Ct(98),.1,.5)},shock(n,e){Zl(n,e,0,.6,.9)},crack(n,e){Tn(n,0,.3,qt(n,"bandpass",2400,.9,ct(n,e,0,.001,.5,.25))),[.04,.09,.15].forEach(t=>nn(n,e,t,2600+t*4e3,.09,.2)),Ht(n,e,0,80,.5)}},Lx={click:.1,shoot:.1,bigShot:.5,hit:.2,tink:.15,coin:.4,gateGood:.7,gateBad:.6,flip:.8,mulBig:2.3,barrel:.7,bossHit:.5,roar:1.5,merge:1.1,kingMerge:3.2,launch:.7,whoosh:.3,pop:.15,puff:.35,telegraph:.7,weakHit:1.6,perfect:2.4,taunt:.9,explode:2.6,win:3.2,fail:1.8,revive:2.7,upgrade:.8,shock:1,crack:.6};function Ux(n,e){let s=[[[0,1,81],[1,.5,83],[1.5,.5,81],[2,1,78],[3,.5,76],[3.5,.5,74]],[[0,1.5,76],[1.5,.5,78],[2,2,81]],[[0,.5,83],[.5,.5,86],[1,.5,83],[1.5,.5,81],[2,1,78],[3,1,81]],[[0,.5,76],[.5,.5,78],[1,.5,76],[1.5,.5,74],[2,1,71],[3,1,74]],[[0,.5,81],[.5,.5,81],[1,1,83],[2,1,86],[3,1,83]],[[0,1,81],[1,1,78],[2,.5,76],[2.5,.5,78],[3,1,81]],[[0,.5,83],[.5,.5,81],[1,.5,78],[1.5,.5,76],[2,1,74],[3,1,76]],[[0,2.5,74],[3,.5,78],[3.5,.5,81]]],r=[50,47,43,45,50,47,43,50],a=[[62,66,69],[59,62,66],[55,59,62],[57,61,64],[62,66,69],[59,62,66],[55,59,62],[62,66,69]],o=Ir(n,.18,e),l=Ir(n,-.3,e),h=Ir(n,.35,e);for(let c=0;c<8;c++){let u=c*1.875;s[c].forEach(d=>$l(n,o,u+d[0]*.46875,Ct(d[2]),d[1]*.46875*.95,.15));let p=r[c];[[0,p],[1.5,p+7],[2,p],[3,p+12]].forEach(d=>Lr(n,l,u+d[0]*.46875,Ct(d[1]-12),.2,.5));for(let d=0;d<8;d++){let x=a[c][d%3]+(d>=3&&d<6?12:0);Lr(n,h,u+d*.46875*.5+.46875*.25,Ct(x+12),.035,.35)}Ht(n,e,u,96,.42),Ht(n,e,u+.46875,96,.25),Ht(n,e,u+2*.46875,96,.38),Ht(n,e,u+2.5*.46875,110,.2),Ht(n,e,u+3*.46875,96,.3),c%2===1&&Ht(n,e,u+3.5*.46875,120,.22),ni(n,e,u+.46875,.32,.07,-.5),ni(n,e,u+3*.46875,.32,.07,.5),(c===0||c===4)&&Xi(n,e,u,190,2.2,.17),(c===3||c===7)&&Jl(n,e,u+3.5*.46875,.25)}return 8*1.875}function Ru(n,e){let t=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!t)return Promise.resolve(null);let i=Math.ceil(n*44100),s=new t(2,i,44100);s._noise=Px(s);let r=s.createGain(),a=s.createDynamicsCompressor();return a.threshold.value=-10,a.ratio.value=3,r.connect(a),a.connect(s.destination),e(s,r),new Promise(o=>{let l=!1,h=c=>{l||(l=!0,o(c))};s.oncomplete=c=>h(c.renderedBuffer);try{let c=s.startRendering();c&&c.then&&c.then(h,()=>h(null))}catch{h(null)}})}var $a=null;function Pu(){if($a)return $a;let n=Object.keys(Au);return $a=(async()=>{for(let s of n)ds[s]=await Ru(Lx[s]||1,(r,a)=>Au[s](r,a)),await new Promise(r=>setTimeout(r,0));let e=60/128*32,i=await Ru(e+2.2,(s,r)=>Ux(s,r));if(i){let s=Math.round(e*44100),r=i.length-s,a=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new a(2,1,44100).createBuffer(2,s,44100);for(let l=0;l<2;l++){let h=i.getChannelData(l),c=o.getChannelData(l);c.set(h.subarray(0,s));for(let u=0;u<r&&u<s;u++)c[u]+=h[s+u]}ds.bgm=o}Cu&&Ql()})().catch(()=>{}),$a}function Dx(){if(Ut)return Ut;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{Ut=new n}catch{return null}return fs=Ut.createGain(),fs.gain.value=ja?0:.9,fs.connect(Ut.destination),Qa=Ut.createGain(),Qa.gain.value=1,Qa.connect(fs),qi=Ut.createGain(),qi.gain.value=.42,qi.connect(fs),document.addEventListener("visibilitychange",()=>{Ut&&(document.hidden?Ut.suspend&&Ut.suspend():Ut.resume&&Ut.resume())}),Ut}function ps(){let n=Dx();if(n&&(n.state==="suspended"&&n.resume&&n.resume(),!n._unlocked)){n._unlocked=!0;let e=n.createBuffer(1,1,22050),t=n.createBufferSource();t.buffer=e,t.connect(n.destination),t.start(0)}}var Nx={shoot:.05,hit:.035,coin:.06,bossHit:.05,tink:.05,pop:.03,bigShot:.08};function He(n,e){if(!Ut||ja)return;let t=ds[n];if(!t)return;let i=Ut.currentTime,s=Nx[n]||.02;if(Yl[n]&&i-Yl[n]<s)return;Yl[n]=i;let r=Ut.createBufferSource();r.buffer=t;let a=1;e&&e.step!=null&&(a=Math.pow(2,(Tu[Math.min(Tu.length-1,e.step)]-74)/12)),e&&e.rate&&(a*=e.rate),r.playbackRate.value=a;let o=Ut.createGain();o.gain.value=e&&e.vol!=null?e.vol:1,r.connect(o),o.connect(Qa),r.start(i)}function Ql(){Cu=!0,!(!Ut||er||!ds.bgm)&&(er=Ut.createBufferSource(),er.buffer=ds.bgm,er.loop=!0,er.connect(qi),er.start(Ut.currentTime+.05))}function Iu(n,e){if(!Ut||!qi)return;let t=Ut.currentTime;qi.gain.cancelScheduledValues(t),qi.gain.setTargetAtTime(.42*n,t,.05),qi.gain.setTargetAtTime(.42,t+(e||.6),.3)}function jl(n){ja=n,fs&&(fs.gain.value=n?0:.9)}function Lu(){return Object.keys(ds).filter(n=>ds[n]).length}function Uu(){return ja}var Nu="ymf_02d_beizengmen_ceiling_v3";var ec={coins:80,sheepLvl:1,fireLvl:1,energy:5,energyTs:Date.now(),stage:1,bestStage:1,bestSheep:0,totalCoins:0,boostReady:!1,muted:!1};function Ox(){try{let n=window.localStorage.getItem(Nu);return n?Object.assign({},ec,JSON.parse(n)):Object.assign({},ec)}catch{return Object.assign({},ec)}}var tt=Ox();function ii(){try{window.localStorage.setItem(Nu,JSON.stringify(tt))}catch{}}function Ur(){let n=Date.now();if(tt.energy>=5){tt.energyTs=n;return}let e=Math.floor((n-tt.energyTs)/36e4);e>0&&(tt.energy=Math.min(5,tt.energy+e),tt.energyTs+=e*36e4,tt.energy>=5&&(tt.energyTs=n),ii())}function Du(n){let e=n==="sheep"?tt.sheepLvl:tt.fireLvl;return Math.round((n==="sheep"?45:55)*Math.pow(n==="sheep"?1.5:1.55,e-1)/5)*5}var ot={ENERGY_MAX:5,get(){return Ur(),tt},addCoins(n){return n=Math.max(0,Math.round(n)),tt.coins+=n,tt.totalCoins+=n,ii(),tt.coins},upgradeCost:Du,isMaxLevel(n){return(n==="sheep"?tt.sheepLvl:tt.fireLvl)>=30},upgrade(n){if(ot.isMaxLevel(n))return!1;let e=Du(n);return tt.coins<e?!1:(tt.coins-=e,n==="sheep"?tt.sheepLvl+=1:tt.fireLvl+=1,ii(),!0)},startSheep(){return 5+(tt.sheepLvl-1)*2},fireStats(){let n=tt.fireLvl;return{interval:Math.max(.085,.19-(n-1)*.012),perVolley:Math.min(3,1+Math.floor((n-1)/3)),bulletDmg:1+(n-1)*.25,sheepDmg:2.2+(n-1)*.45}},useEnergy(){return Ur(),tt.energy<=0?!1:(tt.energy>=5&&(tt.energyTs=Date.now()),tt.energy-=1,ii(),!0)},addEnergy(n){Ur(),tt.energy=Math.min(8,tt.energy+n),ii()},refundEnergy(){Ur(),tt.energy<5&&(tt.energy+=1,ii())},nextEnergyInSec(){return Ur(),tt.energy>=5?0:Math.max(0,Math.ceil((tt.energyTs+36e4-Date.now())/1e3))},setStage(n){tt.stage=n,n>tt.bestStage&&(tt.bestStage=n),ii()},recordSheep(n){n>tt.bestSheep&&(tt.bestSheep=n,ii())},setBoost(n){tt.boostReady=!!n,ii()},setMuted(n){tt.muted=!!n,ii()}};var Mn={LION_UNIT:25,KING_UNIT:100,ESCORT:15,LION_AT:40,KING_AT:140,MAX_WHITE_VIS:120,MAX_LION_VIS:10},to=35,Dr=12,kn=[{x:-2.6,part:"paw",name:"\u5DE6\u722A\u7834\u7EFD"},{x:0,part:"head",name:"\u989D\u5934\u7834\u7EFD"},{x:2.6,part:"belly",name:"\u53F3\u8179\u7834\u7EFD"}],tc=.9,ms=1.45,no=.55,io=[.25,2.85,5.45],Fu=7.3,eo=[{name:"\u521D\u8BD5\u798F\u6C14",boss:"\u5C0F\u5E74\u517D",hp:420,bossD:172,items:[{t:"g",d:13,g:[["add",-6,-1],["mul",2,1]]},{t:"g",d:36,g:[["add",8,-1],["add",-4,1]]},{t:"b",d:56,hp:6,x:1},{t:"g",d:76,g:[["add",-5,-1],["mul",3,1]]},{t:"g",d:101,g:[["add",12,-1],["div",2,1]]},{t:"b",d:122,hp:10,x:-1},{t:"g",d:145,g:[["mul",2,-1],["add",-10,1]]}]},{name:"\u91D1\u7389\u6EE1\u5802",boss:"\u998B\u5634\u5E74\u517D",hp:700,bossD:186,items:[{t:"g",d:14,g:[["add",-6,-1],["add",6,1]]},{t:"g",d:38,g:[["mul",2,-1],["add",-8,1]]},{t:"b",d:60,hp:8,x:-1},{t:"b",d:60,hp:8,x:1},{t:"g",d:84,g:[["add",10,-1],["mul",2,1]]},{t:"g",d:110,g:[["div",2,-1],["mul",3,1]]},{t:"g",d:136,g:[["add",-10,-1],["add",15,1]]},{t:"g",d:160,g:[["mul",2,0]],swing:1.9,spd:1.2}]},{name:"\u539A\u7532\u5E74\u517D\u6765\u88AD",boss:"\u539A\u7532\u5E74\u517D",hp:900,bossD:198,armor:!0,items:[{t:"g",d:14,g:[["add",-6,-1],["add",-9,1]]},{t:"g",d:40,g:[["mul",2,0]],swing:1.9,spd:1.3},{t:"b",d:64,hp:10,x:1},{t:"g",d:88,g:[["add",-8,-1],["mul",2,1]]},{t:"g",d:116,g:[["add",10,0]],swing:2,spd:1.7},{t:"g",d:142,g:[["div",2,-1],["mul",3,1]]},{t:"g",d:170,g:[["add",-12,-1],["add",8,1]]}]},{name:"\u6446\u95E8\u98CE\u66B4",boss:"\u66B4\u6012\u5E74\u517D",hp:1450,bossD:214,armor:!0,items:[{t:"g",d:14,g:[["add",-10,-1],["mul",2,1]]},{t:"g",d:38,g:[["mul",3,0]],swing:2,spd:1.5},{t:"g",d:62,g:[["add",-8,-1],["add",-8,1]]},{t:"b",d:86,hp:12,x:-1},{t:"b",d:86,hp:12,x:1},{t:"g",d:110,g:[["add",20,0]],swing:2.1,spd:2},{t:"g",d:138,g:[["mul",3,-1],["div",2,1]]},{t:"g",d:166,g:[["add",-15,-1],["add",10,1]]},{t:"g",d:190,g:[["mul",2,-1],["add",-20,1]]}]},{name:"\xD73 \u72C2\u6B22\u591C",boss:"\u5E74\u517D\u5927\u738B",hp:2e3,bossD:226,armor:!0,items:[{t:"g",d:13,g:[["mul",2,-1],["add",10,1]]},{t:"g",d:36,g:[["mul",3,0]],swing:2,spd:1.6},{t:"g",d:60,g:[["add",-12,-1],["add",-6,1]]},{t:"b",d:84,hp:15,x:-1},{t:"b",d:84,hp:15,x:1},{t:"g",d:108,g:[["mul",3,0]],swing:2.1,spd:2.1},{t:"g",d:134,g:[["add",20,-1],["div",2,1]]},{t:"g",d:160,g:[["mul",3,-1],["add",-20,1]]},{t:"g",d:190,g:[["add",-10,-1],["add",25,1]]}]}];function nc(n){if(n<=eo.length)return eo[n-1];let e=eo[3+n%2],t=1+.18*(n-5);return{name:"\u65E0\u5C3D\u6625\u8282 \xB7 \u7B2C "+n+" \u5173",boss:"\u5E74\u517D\u738B Lv"+n,hp:Math.round(eo[4].hp*Math.pow(1.28,n-5)),bossD:e.bossD,armor:!0,items:e.items.map(i=>i.t==="b"?{t:"b",d:i.d,hp:Math.round(i.hp*t),x:i.x}:{t:"g",d:i.d,swing:i.swing,spd:i.spd?i.spd*Math.min(1.5,t):0,g:i.g.map(s=>[s[0],s[0]==="add"&&s[1]<0?Math.round(s[1]*t):s[1],s[2]])})}}function Ou(n){let e=0,t=n;n>=Mn.KING_AT&&(e=1,t-=Mn.KING_UNIT);let i=0;return t>=Mn.LION_AT&&(i=Math.floor((t-Mn.ESCORT)/Mn.LION_UNIT)),t-=i*Mn.LION_UNIT,{king:e,lions:i,white:t}}var gs='"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",sans-serif',ic='"Arial Black","Helvetica Neue","PingFang SC","Microsoft YaHei",sans-serif';function Sn(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function An(n,e){let t=new Tr(n);return t.colorSpace=Ft,e&&e.repeat&&(t.wrapS=t.wrapT=ei),t.anisotropy=4,t}function so(n,e,t){let i=n*374761393+e*668265263+t*2147483647|0;return i=(i^i>>>13)*1274126177,((i^i>>>16)>>>0)/4294967295}function Bx(n,e,t,i){let s=Math.floor(n),r=Math.floor(e),a=n-s,o=e-r,l=a*a*(3-2*a),h=o*o*(3-2*o),c=g=>i?(g%i+i)%i:g,u=so(c(s),r,t),p=so(c(s+1),r,t),d=so(c(s),r+1,t),x=so(c(s+1),r+1,t);return u+(p-u)*l+(d-u)*h+(u-p-d+x)*l*h}function Nr(n,e,t,i,s){let r=0,a=.5,o=1;for(let l=0;l<t;l++)r+=a*Bx(n*o,e*o,i+l*17,s?s*o:0),a*=.5,o*=2;return r}function Yi(){let n=Sn(128,128),e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.2,"rgba(255,245,215,0.8)"),t.addColorStop(.5,"rgba(255,210,140,0.22)"),t.addColorStop(1,"rgba(255,190,110,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),An(n)}function Bu(){let n=Sn(64,64),e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(40,0,10,0.55)"),t.addColorStop(.6,"rgba(40,0,10,0.25)"),t.addColorStop(1,"rgba(40,0,10,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),An(n)}function ro(n){let i=Sn(256,128),s=i.getContext("2d"),r=s.createImageData(256,128);for(let a=0;a<128;a++)for(let o=0;o<256;o++){let l=o/256,h=a/128,c=(l-.5)*2,u=(h-.62)*2.4,p=Math.max(0,1-Math.sqrt(c*c*.9+u*u)),d=Nr(l*5,h*3,5,n),x=Math.max(0,d*1.45-.55+p*.9-.42)*p*2.2;x=Math.min(1,x);let g=.62+.38*(1-h)+(d-.5)*.3,m=(a*256+o)*4;r.data[m]=255*Math.min(1,g*1),r.data[m+1]=255*Math.min(1,g*.86),r.data[m+2]=255*Math.min(1,g*.9),r.data[m+3]=255*x}return s.putImageData(r,0,0),An(i)}function zu(){let e=Sn(256,256),t=e.getContext("2d"),i=t.createImageData(256,256);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=Nr(a/256*6,r/256*6,5,7,6),l=Math.min(1,Math.max(0,(o-.3)*1.8)),h=(r*256+a)*4;i.data[h]=i.data[h+1]=i.data[h+2]=255*l,i.data[h+3]=255}t.putImageData(i,0,0);let s=new Tr(e);return s.wrapS=s.wrapT=ei,s}function Hu(){let n=Sn(512,512),e=n.getContext("2d");e.fillStyle="#9e0f1d",e.fillRect(0,0,512,512);for(let t=0;t<6;t++)for(let i=0;i<6;i++){let s=32+t*75,r=i*85.33,a=Nr(t*1.7,i*1.3,2,3),o=168+a*30;e.fillStyle="rgb("+o+","+(18+a*10)+","+(32+a*6)+")",e.fillRect(s+3,r+3,69,79),e.strokeStyle="rgba(255,196,90,0.28)",e.lineWidth=2,e.strokeRect(s+3,r+3,69,79)}e.fillStyle="#e8a93a",e.fillRect(0,0,22,512),e.fillRect(490,0,22,512),e.fillStyle="#7a0812";for(let t=0;t<512;t+=32)e.fillRect(6,t+6,10,4),e.fillRect(6,t+6,4,14),e.fillRect(496,t+6,10,4),e.fillRect(502,t+6,4,14);e.fillStyle="rgba(255,214,120,0.18)",e.font="900 60px "+gs,e.textAlign="center",e.textBaseline="middle",e.fillText("\u798F",145,128),e.fillText("\u798F",370,384),e.fillStyle="rgba(255,220,120,0.55)";for(let t=16;t<512;t+=64)e.beginPath(),e.arc(256,t+16,6,0,Math.PI*2),e.fill();return An(n,{repeat:!0})}function zx(n,e,t,i,s,r,a){let o=t,l=i;for(let h=0;h<s;h++){let c=l*.42;if(n.fillStyle=r,n.fillRect(e-l*.32,o-c,l*.64,c),n.beginPath(),n.moveTo(e-l*.62,o-c+4),n.quadraticCurveTo(e-l*.42,o-c-2,e-l*.3,o-c-l*.16),n.lineTo(e+l*.3,o-c-l*.16),n.quadraticCurveTo(e+l*.42,o-c-2,e+l*.62,o-c+4),n.lineTo(e+l*.4,o-c+l*.06),n.lineTo(e-l*.4,o-c+l*.06),n.closePath(),n.fill(),a){n.fillStyle=a;let u=Math.max(1,Math.floor(l/14));for(let p=0;p<u;p++){let d=e-l*.24+(p+.5)*(l*.48/u);n.fillRect(d-2,o-c*.68,4,c*.36)}n.fillStyle=r}o-=c+l*.14,l*=.78}n.fillRect(e-1.5,o-l*.6,3,l*.6)}function ku(n){let i=Sn(2048,256),s=i.getContext("2d"),r=n===0,a=r?"rgba(74,22,70,0.85)":"rgba(38,8,34,1)",o=r?"rgba(255,170,110,0.5)":"rgba(255,196,110,1)",l=252;s.fillStyle=a,s.beginPath(),s.moveTo(0,256);for(let c=0;c<=2048;c+=16)s.lineTo(c,l-18-Nr(c/140,n*3,3,11+n)*(r?50:34));s.lineTo(2048,256),s.closePath(),s.fill();let h=r?5:9;for(let c=40;c<2008;){h=(h*9301+49297)%233280;let u=h/233280,p=r?46+u*50:60+u*70,d=r?2+Math.floor(u*4):1+Math.floor(u*3.2);u>.18&&zx(s,c,l-8,p,d,a,o),c+=p*(r?1.15:1.5)+u*60}if(!r)for(let c=30;c<2048;c+=38+c%7*6){let u=l-30-Nr(c/140,3,3,12)*34;s.fillStyle="rgba(255,90,60,0.95)",s.beginPath(),s.ellipse(c,u+12,4,5,0,0,Math.PI*2),s.fill()}return An(i)}function Gu(){let n=Sn(256,128),e=n.getContext("2d");e.lineCap="round",e.lineJoin="round";let t=(i,s)=>{e.strokeStyle=i,e.lineWidth=s,e.beginPath(),e.arc(86,66,30,Math.PI*.15,Math.PI*1.95),e.arc(74,70,13,Math.PI*1.95,Math.PI*.9,!0),e.stroke(),e.beginPath(),e.arc(150,58,24,Math.PI*1,Math.PI*2.3),e.stroke(),e.beginPath(),e.arc(196,74,16,Math.PI*1.2,Math.PI*2.4),e.stroke(),e.beginPath(),e.moveTo(24,104),e.bezierCurveTo(90,118,160,96,236,102),e.stroke()};return e.fillStyle="rgba(255,236,200,0.0)",t("rgba(255,214,140,0.5)",14),t("rgba(255,236,190,0.95)",5),An(n)}function Vu(n,e,t){let i=n.getContext("2d"),s=n.width,r=n.height;i.clearRect(0,0,s,r),i.textAlign="center",i.textBaseline="middle";let a=Math.floor(r*.78);for(i.font="900 "+a+"px "+ic;i.measureText(e).width>s*.9&&a>40;)a-=6,i.font="900 "+a+"px "+ic;let o=t==="bad"?"#4a0008":t==="gold"?"#5a2a00":"#06245a",l=r*.53;i.lineJoin="round",i.lineWidth=a*.2,i.strokeStyle="rgba(0,0,0,0.35)",i.strokeText(e,s/2+a*.03,l+a*.05),i.strokeStyle=o,i.strokeText(e,s/2,l);let h=i.createLinearGradient(0,l-a*.45,0,l+a*.45);t==="gold"?(h.addColorStop(0,"#fffbe6"),h.addColorStop(.55,"#ffe07a"),h.addColorStop(1,"#ffb52e")):t==="bad"?(h.addColorStop(0,"#ffffff"),h.addColorStop(1,"#ffd3cf")):(h.addColorStop(0,"#ffffff"),h.addColorStop(1,"#d8f3ff")),i.fillStyle=h,i.fillText(e,s/2,l)}function sc(n,e){let t=n.getContext("2d"),i=n.width,s=n.height;t.clearRect(0,0,i,s),t.textAlign="center",t.textBaseline="middle";let r=Math.floor(s*.7);t.font="900 "+r+"px "+ic,t.lineJoin="round",t.lineWidth=r*.22,t.strokeStyle="#4a0008";let a=String(Math.max(0,Math.ceil(e)));t.strokeText(a,i/2,s*.54),t.fillStyle="#ffe9a0",t.fillText(a,i/2,s*.54)}var rc=new ye(5904454),Fr=new I(.1,.085,-1).normalize(),Hx=`
varying vec3 vDir;
void main() {
  vDir = normalize((modelMatrix * vec4(position, 1.0)).xyz - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  gl_Position.z = gl_Position.w;
}`,kx=`
uniform vec3 uMoonDir;
uniform vec3 uFog;
uniform float uTime;
varying vec3 vDir;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
void main() {
  vec3 d = normalize(vDir);
  float e = d.y;
  vec3 top = vec3(0.012, 0.008, 0.05);
  vec3 mid = vec3(0.07, 0.018, 0.13);
  vec3 low = vec3(0.36, 0.05, 0.16);
  vec3 hor = vec3(0.85, 0.3, 0.16);
  vec3 col = mix(hor, low, smoothstep(0.0, 0.05, e));
  col = mix(col, mid, smoothstep(0.04, 0.22, e));
  col = mix(col, top, smoothstep(0.2, 0.65, e));
  col = mix(uFog, col, smoothstep(-0.03, 0.004, e));
  float m = max(0.0, dot(d, uMoonDir));
  col += vec3(1.0, 0.6, 0.32) * (pow(m, 18.0) * 0.16 + pow(m, 120.0) * 0.3);
  // \u7A00\u758F\u661F\u70B9
  vec2 sp = d.xz / max(0.2, d.y + 0.35) * 90.0;
  vec2 cell = floor(sp);
  float r = h21(cell);
  float star = step(0.985, r) * smoothstep(0.5, 0.0, length(fract(sp) - 0.5)) * smoothstep(0.12, 0.4, e);
  star *= 0.6 + 0.4 * sin(uTime * 2.0 + r * 40.0);
  col += vec3(1.0, 0.9, 0.8) * star * 0.9;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`,Gx=`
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
  vec3 c = mix(vec3(1.05, 0.8, 0.46), vec3(0.88, 0.56, 0.28), mare * 0.6);
  c *= 1.0 - pow(r, 4.0) * 0.18;
  float halo = pow(max(0.0, 1.0 - (r - 1.0) / 0.5), 4.0) * step(1.0, r) * 0.22;
  vec3 col = c * disc + vec3(1.0, 0.7, 0.4) * halo;
  float a = max(disc, halo);
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}`,Vx=`
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Wx=`
uniform sampler2D uNoise;
uniform float uTime;
uniform vec3 uFog;
uniform vec3 uMoonDir;
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  vec2 uv = vWorld.xz * 0.012;
  float a = texture2D(uNoise, uv + vec2(uTime * 0.004, uTime * 0.01)).r;
  float b = texture2D(uNoise, uv * 2.3 - vec2(uTime * 0.008, -uTime * 0.006)).r;
  float n = a * 0.65 + b * 0.35;
  vec3 deep = vec3(0.12, 0.03, 0.14);
  vec3 lit = vec3(0.85, 0.36, 0.42);
  vec3 col = mix(deep, lit, smoothstep(0.25, 0.85, n));
  vec3 v = normalize(vWorld - cameraPosition);
  vec3 refl = reflect(v, vec3(0.0, 1.0, 0.0));
  float glint = pow(max(0.0, dot(refl, uMoonDir)), 30.0);
  col += vec3(1.0, 0.75, 0.45) * glint * smoothstep(0.45, 0.9, n) * 0.9;
  float dist = length(vWorld.xz - cameraPosition.xz);
  float f = smoothstep(30.0, 230.0, dist);
  col = mix(col, uFog, f);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;function Xx(){let e=Sn(1024,1024),t=e.getContext("2d"),i=1024/2,s=t.createRadialGradient(i,i,0,i,i,i);s.addColorStop(0,"#c8202e"),s.addColorStop(.7,"#a10f1f"),s.addColorStop(1,"#6a0814"),t.fillStyle=s,t.fillRect(0,0,1024,1024),t.strokeStyle="#f2b843",t.lineWidth=14,[.96,.8,.5,.26].forEach(r=>{t.beginPath(),t.arc(i,i,i*r,0,Math.PI*2),t.stroke()}),t.fillStyle="rgba(255,200,90,0.85)";for(let r=0;r<8;r++){t.save(),t.translate(i,i),t.rotate(r/8*Math.PI*2);for(let a=0;a<3;a++){let o=-i*.66+a*26;(r+a)%3===0?(t.fillRect(-60,o,50,14),t.fillRect(10,o,50,14)):t.fillRect(-60,o,120,14)}t.restore()}t.fillStyle="#ffd56a";for(let r=0;r<64;r++)t.save(),t.translate(i,i),t.rotate(r/64*Math.PI*2),t.fillRect(-6,-i*.92,12,34),t.restore();return t.fillStyle="rgba(255,220,140,0.9)",t.font="900 210px "+gs,t.textAlign="center",t.textBaseline="middle",t.fillText("\u798F",i,i+8),An(e)}function Wu(n,e){let t={arenaZ:-180},i=Math.min(8,e.capabilities.getMaxAnisotropy());n.fog=new Ha(rc,42,215),n.add(new qa(16767176,4852780,1.35));let s=new Rr(16773342,1.9);s.position.set(-5,12,10),n.add(s),n.add(s.target);let r=new Rr(16762512,2);r.position.copy(Fr).multiplyScalar(50),n.add(r),n.add(r.target),t.key=s,t.rim=r;let a=new Mt({vertexShader:Hx,fragmentShader:kx,uniforms:{uMoonDir:{value:Fr},uFog:{value:rc},uTime:{value:0}},side:ln,depthWrite:!1,fog:!1}),o=new Ce(new fn(500,48,24),a);o.renderOrder=-20,o.frustumCulled=!1,n.add(o);let l=new wt;n.add(l);let h=420,c=h*Math.tan(Un.degToRad(6.2)),u=new Ce(new Ot(c*3,c*3),new Mt({vertexShader:"varying vec2 vUv; void main(){ vUv = (uv - 0.5) * 1.5 + 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:Gx,transparent:!0,depthWrite:!1,fog:!1}));u.position.copy(Fr).multiplyScalar(h),u.lookAt(0,0,0),u.renderOrder=-19,l.add(u);let p=[];[[360,0,8.2],[310,1,6]].forEach(([he,re,b])=>{let v=he*Math.tan(Un.degToRad(b)),B=ku(re);B.wrapS=ei,B.repeat.set(re?1.3:1.7,1);let se=new _t(he,he,v,64,1,!0,Math.PI-1.25,2.5),ne=new Ce(se,new ut({map:B,transparent:!0,depthWrite:!1,fog:!1,side:yn,color:re?16777215:15255784}));ne.position.y=v/2-he*Math.tan(Un.degToRad(1.6)),ne.renderOrder=-18+re,l.add(ne),p.push(ne)});let d=[ro(3),ro(11),ro(29)],x=[];[[-.34,2,280,170,11561626,.85],[.42,1.2,270,190,10508940,.8],[.05,.4,250,220,9059952,.7],[-.7,6.5,300,150,4858968,.5],[.75,8.5,320,160,3807820,.45],[.3,11.5,340,110,9067128,.32],[-.15,15.5,360,140,2757688,.4]].forEach((he,re)=>{let b=he[3],v=new Ce(new Ot(b,b*.42),new ut({map:d[re%3],transparent:!0,depthWrite:!1,fog:!1,color:he[4],opacity:he[5]})),B=he[0],se=Un.degToRad(he[1]);v.userData={az:B,el:se,dist:he[2],drift:(re%2?1:-1)*(.0016+re*3e-4)},v.renderOrder=-16+(he[2]<300?2:0),l.add(v),x.push(v)});let m=Gu(),f=[];[[-.5,4.2,190,34],[.55,6.5,200,28],[-.2,9.5,230,24]].forEach((he,re)=>{let b=new Ce(new Ot(he[3],he[3]*.5),new ut({map:m,transparent:!0,depthWrite:!1,fog:!1,opacity:.7}));b.userData={az:he[0],el:Un.degToRad(he[1]),dist:he[2],drift:(re%2?-1:1)*.004},b.renderOrder=-13,l.add(b),f.push(b)});function S(he,re){let b=he.userData,v=b.az+Math.sin(re*b.drift*6)*.03+re*b.drift*.2,B=new I(Math.sin(v),Math.tan(b.el),-Math.cos(v));he.position.copy(B).multiplyScalar(b.dist),he.lookAt(0,he.position.y,0)}x.concat(f).forEach(he=>S(he,0));let _=new Mt({vertexShader:Vx,fragmentShader:Wx,uniforms:{uNoise:{value:zu()},uTime:{value:0},uFog:{value:rc},uMoonDir:{value:Fr}},fog:!1}),E=new Ce(new Ot(900,900,1,1),_);E.rotation.x=-Math.PI/2,E.position.y=-16,E.renderOrder=-12,n.add(E);let P=new _t(.55,.4,1.1,6,1),T=new ut({color:new ye(1.25,.42,.12),fog:!1}),A=46,H=new un(P,T,A);H.frustumCulled=!1;let y=[];for(let he=0;he<A;he++){let re=he%2?1:-1;y.push({x:re*(9+Math.random()*40),y:2+Math.random()*32,z:20-Math.random()*240,s:.6+Math.random()*.9,ph:Math.random()*6.28,v:.35+Math.random()*.5})}n.add(H);let M=Yi(),C=new un(new Ot(1,1),new ut({map:M,color:16747072,transparent:!0,blending:Gt,depthWrite:!1,fog:!1,opacity:.42}),A);C.frustumCulled=!1,n.add(C);let N=Hu();N.anisotropy=i;let Z=new bt({map:N,roughness:.55,metalness:.08}),R=new bt({color:5899796,roughness:.7}),L=new bt({color:16761418,metalness:.7,roughness:.34,emissive:2757120,emissiveIntensity:.5}),F=new bt({color:12062751,roughness:.42,metalness:.1}),D=new bt({color:16726570,emissive:new ye(1,.28,.08),emissiveIntensity:1.25,roughness:.6}),X=new bt({color:14721072,metalness:.35,roughness:.55});t.mats={goldMat:L,lacquer:F,lampMat:D};let W=new wt;n.add(W);let j=new Rt(.16,.6,.16),ee=new Rt(.14,.12,1),le=new _t(.16,.2,2.6,8),q=new _t(.3,.22,.18,8),te=new fn(.42,16,12);te.scale(1,.85,1);let k=new _t(.22,.22,.1,10),Q=new Rt(.7,.08,.08),ae=new Lt(.08,.4,6),ue=new wt,ge=new bt({map:Xx(),roughness:.5,metalness:.1});ge.map.anisotropy=i;let be=new Ce(new _t(10.5,10,.8,64),[R,ge,R]);be.position.y=-.4,ue.add(be);let Ne=new Ce(new Xt(10.45,.16,8,96),new ut({color:new ye(1.5,.95,.35),fog:!0}));Ne.rotation.x=Math.PI/2,Ne.position.y=.02,ue.add(Ne);let V=new Ce(new Lt(10,6,32,1,!0),R);V.rotation.x=Math.PI,V.position.y=-3.8,ue.add(V);for(let he=0;he<10;he++){let re=he/10*Math.PI*2+Math.PI/10;if(Math.abs(Math.sin(re))<.35&&Math.cos(re)>0)continue;let b=new wt,v=new Ce(le,F);v.position.y=1.3,b.add(v);let B=new Ce(q,L);B.position.y=2.65,b.add(B);let se=new Ce(te,D);se.position.y=3.2,b.add(se),b.position.set(Math.sin(re)*10,0,Math.cos(re)*10),ue.add(b)}n.add(ue),t.arena=ue,t.buildTrack=function(he){for(;W.children.length;){let Re=W.children.pop();Re.isInstancedMesh&&Re.dispose(),Re.geometry&&Re.userData.own&&Re.geometry.dispose()}let re=-(he.bossD+5);t.arenaZ=re,ue.position.set(0,0,re);let b=34,v=re+9,B=b-v,se=new Rt(8,.6,B),ne=new Ce(se,[R,R,Z,R,R,R]);ne.userData.own=!0,N.repeat.set(1,B/8),ne.position.set(0,-.3,(b+v)/2),W.add(ne);let ie=new Rt(.12,.12,B);[-1,1].forEach(Re=>{let je=new Ce(ie,X);je.userData.own=!0,je.position.set(Re*(4+.02),-.06,(b+v)/2),W.add(je);let lt=new Ce(ie,X);lt.position.set(Re*(4+.02),-.58,(b+v)/2),W.add(lt)});let ve=2.4,de=Math.floor(B/ve),Se=new un(j,F,de*2),Le=new un(ee,X,de*2),Fe=new ft,oe=0;for(let Re=0;Re<de;Re++){let je=b-Re*ve;for(let lt of[-1,1])Fe.makeTranslation(lt*(4-.1),.3,je),Se.setMatrixAt(oe,Fe),Fe.makeScale(1,1,ve).setPosition(lt*(4-.1),.62,je-ve/2),Le.setMatrixAt(oe,Fe),oe++}W.add(Se,Le);let ht=16,Ze=Math.floor(B/ht);[[le,F,0,1.3,0],[q,L,0,2.65,0],[Q,L,-.3,2.55,0],[k,L,-.6,2.32,0],[te,D,-.6,1.92,0],[k,L,-.6,1.55,0],[ae,L,-.6,1.3,0]].forEach(([Re,je,lt,Ke,fe],U)=>{let xe=new un(Re,je,Ze*2),_e=0;for(let ze=0;ze<Ze;ze++){let Oe=b-6-ze*ht;for(let gt of[-1,1]){let xt=gt*(4+.35)+gt*lt;U===6?Fe.makeRotationX(Math.PI).setPosition(xt,Ke,Oe+fe):Fe.makeTranslation(xt,Ke,Oe+fe),xe.setMatrixAt(_e++,Fe)}}W.add(xe)});let Ue=new un(new Ot(1,1),new ut({map:M,color:16738858,transparent:!0,blending:Gt,depthWrite:!1,opacity:.32}),Ze*2),Te=0;for(let Re=0;Re<Ze;Re++){let je=b-6-Re*ht;for(let lt of[-1,1])Fe.makeScale(2,2,1).setPosition(lt*(4+.35)-lt*.6,1.92,je+.5),Ue.setMatrixAt(Te++,Fe)}W.add(Ue)};let $=new ft,O=new cn,z=new I,ce=new I;return t.update=function(he,re){a.uniforms.uTime.value=he,_.uniforms.uTime.value=he,o.position.copy(re.position),l.position.set(re.position.x,re.position.y,re.position.z),E.position.x=re.position.x,E.position.z=re.position.z-200,x.forEach(b=>S(b,he)),f.forEach(b=>S(b,he)),s.position.set(re.position.x-5,12,re.position.z+6),s.target.position.set(re.position.x,0,re.position.z-12),r.position.copy(Fr).multiplyScalar(60).add(re.position),r.target.position.set(re.position.x,0,re.position.z-10);for(let b=0;b<A;b++){let v=y[b];v.y+=v.v*.016,v.y>40&&(v.y=1),v.z>re.position.z+10&&(v.z-=250);let B=Math.sin(he*.8+v.ph)*.4;ce.set(v.x+B,v.y,v.z),O.setFromAxisAngle(z.set(0,0,1),Math.sin(he+v.ph)*.12),z.setScalar(v.s),$.compose(ce,O,z),H.setMatrixAt(b,$),z.setScalar(v.s*4.2),O.copy(re.quaternion),$.compose(ce,O,z),C.setMatrixAt(b,$)}H.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0},t.moon=u,t}function tr(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new zt,h=0;for(let c=0;c<n.length;++c){let u=n[c],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(t){let c=0,u=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+c);c+=n[p].attributes.position.count}l.setIndex(u)}for(let c in r){let u=Xu(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let p=0;p<u;++p){let d=[];for(let g=0;g<a[c].length;++g)d.push(a[c][g][p]);let x=Xu(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(x)}}return l}function Xu(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.array.length}let a=new e(r),o=0;for(let h=0;h<n.length;++h)a.set(n[h].array,o),o+=n[h].array.length;let l=new It(a,t,i);return s!==void 0&&(l.gpuType=s),l}var _s=new Vi,Ti=new cn,Or=new I,nr=new I,ri=new ft,xs=new ft().makeScale(0,0,0);function Ve(n,e,t,i,s,r,a,o,l,h,c){let u=n.index?n.toNonIndexed():n.clone();u.deleteAttribute("uv"),_s.set(r||0,a||0,o||0),Ti.setFromEuler(_s),ri.compose(Or.set(t,i,s),Ti,nr.set(l||1,h||l||1,c||l||1)),u.applyMatrix4(ri);let p=new ye(e),d=u.attributes.position.count,x=new Float32Array(d*3);for(let g=0;g<d;g++)x[g*3]=p.r,x[g*3+1]=p.g,x[g*3+2]=p.b;return u.setAttribute("color",new It(x,3)),u}var wi=(n,e)=>new Va(n,e??1),bn=(n,e,t)=>new fn(n,e||10,t||8);function oc(n){let e=n.wool,t=n.wool2;return[Ve(wi(.36,2),e,0,.5,.02,0,0,0,1,.86,1.15),Ve(wi(.17),t,.17,.74,.1),Ve(wi(.17),t,-.17,.74,.1),Ve(wi(.18),t,0,.8,-.06),Ve(wi(.17),t,0,.72,.27),Ve(wi(.15),t,.24,.58,.24),Ve(wi(.15),t,-.24,.58,.24),Ve(wi(.1),t,0,.56,.44),Ve(bn(.2,14,10),n.face,0,.66,-.37,0,0,0,.9,.95,1.05),Ve(wi(.14),t,0,.83,-.32),Ve(bn(.08,8,6),n.ear,.21,.7,-.33,0,0,.5,1.8,.55,.9),Ve(bn(.08,8,6),n.ear,-.21,.7,-.33,0,0,-.5,1.8,.55,.9),Ve(bn(.036,6,5),1705992,.085,.71,-.535),Ve(bn(.036,6,5),1705992,-.085,.71,-.535),Ve(bn(.04,6,4),16747146,.13,.62,-.5,0,0,0,1,.6,.5),Ve(bn(.04,6,4),16747146,-.13,.62,-.5,0,0,0,1,.6,.5),Ve(new Xt(.08,.034,6,12,Math.PI*1.45),n.horn,.16,.82,-.3,0,Math.PI/2,.4),Ve(new Xt(.08,.034,6,12,Math.PI*1.45),n.horn,-.16,.82,-.3,0,-Math.PI/2,-.4),Ve(new Xt(.2,.058,6,18),n.scarf,0,.56,-.22,Math.PI/2-.25,0,0),Ve(new Rt(.1,.035,.3),n.scarf,.13,.55,.02,.35,.25,0),Ve(new Rt(.1,.035,.22),n.scarf2,.2,.5,.12,.6,.5,0),Ve(new _t(.052,.046,.26,6),n.leg,.15,.13,-.17),Ve(new _t(.052,.046,.26,6),n.leg,-.15,.13,-.17),Ve(new _t(.052,.046,.26,6),n.leg,.15,.13,.19),Ve(new _t(.052,.046,.26,6),n.leg,-.15,.13,.19)]}function qx(){return tr(oc({wool:16249576,wool2:16579058,face:16769740,ear:15976110,horn:16760878,scarf:14882858,scarf2:13110816,leg:3810340}))}function Yx(){let n=oc({wool:16761402,wool2:16767344,face:16766632,ear:15245914,horn:16773280,scarf:14882858,scarf2:16760878,leg:5904912});n.push(Ve(bn(.31,16,12),14949420,0,.86,-.4,0,0,0,1.05,.92,1.05),Ve(new Xt(.22,.06,6,16,Math.PI),16765770,0,.98,-.62,0,0,0),Ve(bn(.095,10,8),16777215,.13,.9,-.66),Ve(bn(.095,10,8),16777215,-.13,.9,-.66),Ve(bn(.05,8,6),1118481,.13,.9,-.745),Ve(bn(.05,8,6),1118481,-.13,.9,-.745),Ve(new Lt(.06,.24,8),16769658,0,1.2,-.52,-.5,0,0),Ve(bn(.09,8,6),16726586,0,1.2,-.25),Ve(new Rt(.36,.08,.2),12062236,0,.66,-.66,.2,0,0),Ve(new Rt(.3,.05,.05),16777215,0,.71,-.75,0,0,0));for(let e=0;e<12;e++){let t=e/12*Math.PI*2;n.push(Ve(new Lt(.05,.2,5),e%2?16777215:16764730,Math.cos(t)*.3,.68,-.4+Math.sin(t)*.3,Math.sin(t)*1.8,0,-Math.cos(t)*1.8))}for(let e=0;e<9;e++){let t=(e/8-.5)*2.2,i=e%3===1?16765770:e%3===2?16777215:14949420;n.push(Ve(new Lt(.075,.42,6),i,Math.sin(t)*.26,.95-Math.abs(t)*.08,-.12+Math.cos(t)*.06+.2,-2.2,0,-t*.5))}return n.push(Ve(new Lt(.3,.55,12,1,!0),14161450,0,.78,.22,-1.25,0,0,1.1,1,.5)),n.push(Ve(new Xt(.24,.035,6,16),16765770,0,.62,.42,-.3,0,0,1.25,1,1)),tr(n)}function Zx(){let n=oc({wool:16775138,wool2:16777215,face:16770767,ear:16173478,horn:16758814,scarf:16760878,scarf2:14882858,leg:3810340});n.push(Ve(new Xt(.13,.05,8,16,Math.PI*1.6),16758814,.2,.86,-.28,0,Math.PI/2,.5),Ve(new Xt(.13,.05,8,16,Math.PI*1.6),16758814,-.2,.86,-.28,0,-Math.PI/2,-.5)),n.push(Ve(new _t(.17,.19,.13,12,1,!0),16764730,0,.98,-.33));for(let e=0;e<6;e++){let t=e/6*Math.PI*2;n.push(Ve(new Lt(.045,.14,5),16769658,Math.sin(t)*.17,1.1,-.33+Math.cos(t)*.17)),n.push(Ve(bn(.026,6,4),16724032,Math.sin(t)*.17,1.18,-.33+Math.cos(t)*.17))}return n.push(Ve(bn(.05,8,6),16719920,0,.98,-.52)),n.push(Ve(new Lt(.42,.72,16,1,!0,Math.PI*.5,Math.PI),13635626,0,.52,.12,0,0,0,1,1,.9)),n.push(Ve(new Xt(.41,.03,6,20,Math.PI),16764730,0,.17,.12,Math.PI/2,0,0,1,.9,1)),tr(n)}var ac={white:{scale:1,cap:Mn.MAX_WHITE_VIS,flyers:44},lion:{scale:1.45,cap:Mn.MAX_LION_VIS,flyers:6},king:{scale:1.95,cap:1,flyers:1}};function qu(n){let e={n:0,golden:0,tiers:{king:0,lions:0,white:0},x:0,z:0,mode:"idle",facing:Math.PI,squash:1,lean:0,onMerge:null,onSplit:null},t={white:new bt({vertexColors:!0,roughness:.78,metalness:0}),lion:new bt({vertexColors:!0,roughness:.38,metalness:.42,emissive:4858880,emissiveIntensity:.55}),king:new bt({vertexColors:!0,roughness:.42,metalness:.3,emissive:3809280,emissiveIntensity:.45})};t.white.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float aGold;
varying float vGold;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGold = aGold;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vGold;`).replace("#include <color_fragment>",`#include <color_fragment>
        float gl = dot(diffuseColor.rgb, vec3(0.333));
        vec3 redGold = mix(vec3(0.5, 0.06, 0.01), vec3(1.0, 0.5, 0.06), smoothstep(0.2, 0.9, gl));
        diffuseColor.rgb = mix(diffuseColor.rgb, redGold, vGold);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.3, vGold);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 0.55, vGold);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(0.42, 0.14, 0.0) * vGold;`)};let i={white:qx(),lion:Yx(),king:Zx()},s=ac.white.cap+ac.white.flyers,r=new cs(new Float32Array(s),1);r.setUsage(Si),i.white.setAttribute("aGold",r);let a=(g,m)=>{r.setX(g,m?1:0),r.needsUpdate=!0},o={};["white","lion","king"].forEach(g=>{let m=ac[g],f=m.cap+m.flyers,S=new un(i[g],t[g],f);S.instanceMatrix.setUsage(Si),S.frustumCulled=!1;let _=new ye(1,1,1);for(let T=0;T<f;T++)S.setMatrixAt(T,xs),S.setColorAt(T,_);n.add(S);let E=[];for(let T=0;T<m.cap;T++)E.push({x:0,z:0,tx:0,tz:0,pop:0,ph:Math.random()*6.28,active:!1,turn:0,delay:Math.random()*.12,gold:!1,y:0});let P=[];for(let T=0;T<m.flyers;T++)P.push({active:!1,idx:m.cap+T});o[g]={mesh:S,slots:E,flyers:P,spec:m,vis:0,colorDirty:!0}}),e.meshes=o;let l=Mn.MAX_WHITE_VIS+Mn.MAX_LION_VIS+1,h=new un(new Ot(1,1),new ut({map:Bu(),transparent:!0,depthWrite:!1}),l);h.frustumCulled=!1,h.renderOrder=1,n.add(h);let c=new un(new Ot(1,1),new ut({map:Yi(),color:new ye(1.4,.95,.35),transparent:!0,depthWrite:!1,blending:Gt}),Mn.MAX_LION_VIS+1);c.frustumCulled=!1,c.renderOrder=2,n.add(c);function u(g){return Un.clamp(1-(g-8)*.0042,.52,1)}function p(){let g=o.white,m=o.lion,f=o.king,S=g.vis,_=u(S),E=e.mode==="battle",P=E?1.45:1,T=E?.9:1.45,A=Math.min(.36*_,1.55/Math.sqrt(Math.max(1,S))),H=0;for(let C=0;C<S;C++){let N=C*2.39996,Z=A*Math.sqrt(C+.5),R=g.slots[C];R.tx=Math.cos(N)*Z*P,R.tz=Math.sin(N)*Z*T+(m.vis?.25:0),H=Math.max(H,Z)}let y=-(H*T)-.35,M=4;for(let C=0;C<m.vis;C++){let N=Math.floor(C/M),Z=Math.min(M,m.vis-N*M),R=C-N*M,L=m.slots[C];L.tx=(R-(Z-1)/2)*.86*P,L.tz=y-N*.9+R%2*.12}if(f.vis){let C=f.slots[0];C.tx=0,C.tz=y-Math.ceil(m.vis/M)*.9-.55}e.radius=Math.max(.45,H*P),e.frontZ=f.vis?f.slots[0].tz:m.vis?y-Math.floor((m.vis-1)/M)*.9:-(H*T),e.scaleW=_}function d(g,m,f){let S=o[g],_=S.vis;S.vis=m;for(let E=0;E<S.slots.length;E++){let P=S.slots[E];E<m&&!P.active?(P.active=!0,P.pop=0,P.turn=e.facing,f?(P.x=f.x+(Math.random()-.5)*.3,P.z=f.z+(Math.random()-.5)*.3,P.fromSpawn=!0):P.fromSpawn=!1):E>=m&&P.active&&(P.active=!1,S.mesh.setMatrixAt(E,xs))}return _}function x(g,m,f){return f.set(e.x+g,0,e.z+m)}return e.setCount=function(g,m,f){f=f||{};let S=e.tiers;e.n=Math.max(0,Math.round(g)),e.golden=Math.min(e.n,Math.max(0,Math.round(m||0)));let _=Ou(e.n);e.tiers=_;let E=Math.min(_.white,Mn.MAX_WHITE_VIS),P=Math.min(_.lions,Mn.MAX_LION_VIS),T=_.king,A=o.white.vis,H=[];for(let F=E;F<A;F++){let D=o.white.slots[F];H.push({x:D.x,z:D.z,sc:u(A)})}let y=P>o.lion.vis,M=P<o.lion.vis,C=T>o.king.vis,N=T<o.king.vis,Z=null;if((M||N)&&!f.instant){let F=N?o.king.slots[0]:o.lion.slots[o.lion.vis-1];Z={x:F.x,z:F.z}}if(d("king",T),d("lion",P),d("white",E,Z),p(),f.instant)["white","lion","king"].forEach(F=>o[F].slots.forEach(D=>{D.active&&(D.x=D.tx,D.z=D.tz,D.pop=1,D.turn=e.facing)}));else if(!f.quiet){if(y||C){let F=C?o.king.slots[0]:o.lion.slots[P-1];F.pop=0,H.slice(0,14).forEach((X,W)=>{e.fly("white",x(X.x,X.z,new I),null,{dur:.28+W*.012,arc:.6,scale0:X.sc,scale1:.1,follow:F,spin:0})}),e.onMerge&&e.onMerge(C?"king":"lion",x(F.tx,F.tz,new I))}(M||N)&&e.onSplit&&Z&&e.onSplit(N?"king":"lion",x(Z.x,Z.z,new I))}let R=e.n>0?Math.round(E*e.golden/e.n):0,L=o.white;for(let F=0;F<E;F++){let D=F<R;(L.slots[F].gold!==D||L.colorDirty)&&(L.slots[F].gold=D,a(F,D))}return L.colorDirty=!1,S},e.fly=function(g,m,f,S){let E=o[g].flyers.find(P=>!P.active);return E?(E.active=!0,E.t=0,E.dur=S.dur||.4,E.from=m.clone(),E.to=f?f.clone():new I,E.follow=S.follow||null,E.arc=S.arc==null?1:S.arc,E.scale0=S.scale0==null?1:S.scale0,E.scale1=S.scale1==null?E.scale0:S.scale1,E.spin=S.spin==null?8:S.spin,E.gold=!!S.gold,E.fall=!!S.fall,E.onArrive=S.onArrive||null,g==="white"&&a(E.idx,E.gold),E):null},e.flying=function(){for(let g in o)for(let m of o[g].flyers)if(m.active)return!0;return!1},e.clearFlyers=function(){for(let g in o)for(let m of o[g].flyers)m.active=!1,o[g].mesh.setMatrixAt(m.idx,xs)},e.forEachUnit=function(g){for(let m of["king","lion","white"]){let f=o[m];for(let S=0;S<f.vis;S++){let _=f.slots[S];g(m,e.x+_.x,e.z+_.z,S,_)}}},e.unitWorld=function(g,m,f){let S=o[g].slots[m];return f.set(e.x+S.x,S.y||0,e.z+S.z)},e.update=function(g,m){p();let f=e.mode==="run"||e.mode==="battle",S=Math.min(1,g*(f?9:6)),_=0,E=0,P=e.facing;for(let T of["white","lion","king"]){let A=o[T],H=T==="white"?e.scaleW:A.spec.scale;for(let y=0;y<A.vis;y++){let M=A.slots[y],C=M.fromSpawn?Math.min(1,g*5):S;M.x+=(M.tx-M.x)*C,M.z+=(M.tz-M.z)*C,Math.abs(M.tx-M.x)+Math.abs(M.tz-M.z)<.05&&(M.fromSpawn=!1),M.pop=Math.min(1,M.pop+g*(T==="white"?5:2.6));let N=M.pop,Z=N>=1?1:1+Math.sin(N*Math.PI*1.6)*(1-N)*.9-(1-N)*.9,R=Math.max(.01,Z*Math.min(1,N*3));M.delay>0&&Math.abs(M.turn-P)>.01&&e.turning?M.delay-=g:M.turn+=(P-M.turn)*Math.min(1,g*14);let L=0,F=0,D=0,X=1;if(f){let ee=Math.abs(Math.sin(m*(T==="white"?12:8.5)+M.ph));L=ee*(T==="white"?.16:.12)*H,F=-.12-e.lean,D=Math.sin(m*6+M.ph)*.06,X=1+(ee-.5)*.08}else X=1+Math.sin(m*2.6+M.ph)*.035,L=Math.max(0,Math.sin(m*1.3+M.ph*3))>.97?.08:0,D=Math.sin(m*1.1+M.ph)*.05;M.y=L,_s.set(F,M.turn+Math.sin(m*.9+M.ph)*(f?.05:.18),D),Ti.setFromEuler(_s);let W=H*R;nr.set(W*(2-X)*(2-e.squash),W*X*e.squash,W),ri.compose(Or.set(e.x+M.x,L,e.z+M.z),Ti,nr),A.mesh.setMatrixAt(y,ri),Ti.setFromEuler(_s.set(-Math.PI/2,0,0));let j=H*.95*R*(1-L*.8);if(ri.compose(Or.set(e.x+M.x,.03,e.z+M.z+.02),Ti,nr.set(j,j*1.2,1)),h.setMatrixAt(_++,ri),T!=="white"){let ee=H*(2.2+Math.sin(m*4+M.ph)*.2)*R;ri.compose(Or.set(e.x+M.x,.05,e.z+M.z),Ti,nr.set(ee,ee,1)),c.setMatrixAt(E++,ri)}}for(let y of A.flyers){if(!y.active)continue;if(y.t+=g/y.dur,y.follow&&y.to.set(e.x+y.follow.x,.4,e.z+y.follow.z),y.t>=1){y.active=!1,A.mesh.setMatrixAt(y.idx,xs),y.onArrive&&y.onArrive(y);continue}let M=y.t,C=y.from.x+(y.to.x-y.from.x)*M,N=y.from.z+(y.to.z-y.from.z)*M,Z=y.from.y+(y.to.y-y.from.y)*M+Math.sin(M*Math.PI)*y.arc;y.fall&&(Z=y.from.y+Math.sin(M*Math.PI*.6)*y.arc-M*M*9);let R=(y.scale0+(y.scale1-y.scale0)*M)*(T==="white"?1:A.spec.scale);_s.set(M*y.spin,e.facing,M*y.spin*.5),Ti.setFromEuler(_s),ri.compose(Or.set(C,Z,N),Ti,nr.set(R,R,R)),A.mesh.setMatrixAt(y.idx,ri)}A.mesh.instanceMatrix.needsUpdate=!0}for(let T=_;T<l;T++)h.setMatrixAt(T,xs);for(let T=E;T<Mn.MAX_LION_VIS+1;T++)c.setMatrixAt(T,xs);h.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0},e.hideAll=function(){for(let g in o){let m=o[g];m.vis=0,m.slots.forEach((f,S)=>{f.active=!1,m.mesh.setMatrixAt(S,xs)})}e.clearFlyers()},e}var Kx=`
#include <fog_pars_vertex>
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,$x=`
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
}`,ao={good:[new ye(.01,.1,.45),new ye(.06,.42,.85)],bad:[new ye(.32,0,.02),new ye(.8,.06,.06)],gold:[new ye(.5,.18,0),new ye(.95,.62,.08)]};function Yu(n,e){return n==="add"?e>0?"good":"bad":n==="mul"?e>=3?"gold":"good":"bad"}function lc(n,e){return n==="add"?(e>0?"+":e<0?"-":"")+Math.abs(e):n==="mul"?"\xD7"+e:"\xF7"+e}function Qx(){let n=Sn(256,256),e=n.getContext("2d");return e.fillStyle="#b30f1f",e.fillRect(0,0,256,256),e.save(),e.translate(128,128),e.rotate(Math.PI/4),e.fillStyle="#ffcc4a",e.fillRect(-62,-62,124,124),e.fillStyle="#d4142a",e.fillRect(-54,-54,108,108),e.restore(),e.fillStyle="#ffd86a",e.font="900 96px "+gs,e.textAlign="center",e.textBaseline="middle",e.fillText("\u8D22",128,134),An(n)}function Zu(n,e,t){let i={rows:[],barrels:[]},s=t.lacquer,r=t.goldMat,a=new bt({color:3802640,roughness:.6,metalness:.2}),o=new _t(.2,.24,3.4,10),l=new Xt(.24,.05,6,14),h=new _t(.36,.42,.3,10),c=new Rt(1,.34,.36),u=new Rt(1,.14,.8),p=new Lt(.12,.5,5),d=new fn(.16,12,8),x=new Ot(1,1),g=new Ot(1,1);function m(C){let N=ti.merge([pe.fog,{uA:{value:ao[C][0].clone()},uB:{value:ao[C][1].clone()},uTime:{value:0},uOpacity:{value:1},uFlash:{value:0}}]);return new Mt({vertexShader:Kx,fragmentShader:$x,uniforms:N,transparent:!0,depthWrite:!1,fog:!0,side:yn})}function f(C,N){let[Z,R,L]=C,F=3.7,D={op:Z,v:R,w:F,row:N,jelly:0,fade:0,used:!1,hitCount:0,flash:0,baseX:L*2,x:L*2,kind:Yu(Z,R),dirty:!0,kindT:1},X=new wt,W=3.4;for(let ge of[-1,1]){let be=new Ce(o,s);be.position.set(ge*F/2,W/2,0),X.add(be);let Ne=new Ce(h,r);Ne.position.set(ge*F/2,.15,0),X.add(Ne);for(let $ of[.9,2.6]){let O=new Ce(l,r);O.rotation.x=Math.PI/2,O.position.set(ge*F/2,$,0),X.add(O)}let V=new Ce(p,r);V.position.set(ge*(F/2+.42),W+.42,0),V.rotation.z=ge*-1.1,X.add(V)}let j=new Ce(c,s);j.scale.x=F+.5,j.position.y=W,X.add(j);let ee=new Ce(c,r);ee.scale.set(F+.55,.25,1.08),ee.position.y=W-.18,X.add(ee);let le=new Ce(u,a);le.scale.x=F+1.1,le.position.y=W+.27,X.add(le);let q=new Ce(c,r);q.scale.set(F+.3,.3,.3),q.position.y=W+.4,X.add(q);let te=new Ce(d,r);te.position.y=W+.6,X.add(te);let k=m(D.kind),Q=new Ce(x,k);Q.scale.set(F-.36,W-.55,1),Q.position.y=(W-.55)/2+.12,Q.renderOrder=3,X.add(Q),X.position.set(D.x,0,-N.d),n.add(X),D.group=X,D.panel=Q,D.mat=k;let ae=Sn(512,256);D.canvas=ae,D.tex=An(ae),D.tex.anisotropy=8,D.tex.generateMipmaps=!0;let ue=new Ce(g,new ut({map:D.tex,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return ue.scale.set(F*.96,F*.48,1),e.add(ue),D.label=ue,S(D),D}function S(C){Vu(C.canvas,lc(C.op,C.v),C.kind),C.tex.needsUpdate=!0,C.dirty=!1}i.setValue=function(C,N){C.v=N;let Z=Yu(C.op,N);Z!==C.kind&&(C.kind=Z,C.kindT=0,C.fromA=C.mat.uniforms.uA.value.clone(),C.fromB=C.mat.uniforms.uB.value.clone()),C.dirty=!0};let _=Qx(),E=new _t(.78,.78,1.25,20,1),P=new bt({map:_,roughness:.45,metalness:.1});P.map.wrapS=ei,P.map.repeat.set(3,1);let T=new Xt(.8,.07,6,24),A=new _t(.82,.82,.08,20);function H(C){let N={d:C.d,x:C.x*2,hp:C.hp,maxHp:C.hp,alive:!0,jelly:0,shownHp:-1},Z=new wt,R=new wt,L=new Ce(E,[P,r,r]);L.position.y=.72,R.add(L);for(let X of[.16,1.28]){let W=new Ce(T,r);W.rotation.x=Math.PI/2,W.position.y=X,R.add(W);let j=new Ce(A,s);j.position.y=X<1?.06:1.38,R.add(j)}Z.add(R),Z.position.set(N.x,0,-N.d),n.add(Z),N.group=Z,N.body=R;let F=Sn(256,128);N.canvas=F,N.tex=An(F);let D=new Ce(g,new ut({map:N.tex,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return D.scale.set(1.6,.8,1),e.add(D),N.label=D,sc(F,N.hp),N.tex.needsUpdate=!0,N}i.redrawBarrel=function(C){let N=Math.max(0,Math.ceil(C.hp));N!==C.shownHp&&(C.shownHp=N,sc(C.canvas,N),C.tex.needsUpdate=!0)};function y(C){n.remove(C.group),e.remove(C.label),C.mat.dispose(),C.tex.dispose(),C.label.material.dispose()}i.clear=function(){i.rows.forEach(C=>C.gates.forEach(y)),i.barrels.forEach(C=>{n.remove(C.group),e.remove(C.label),C.tex.dispose(),C.label.material.dispose()}),i.rows=[],i.barrels=[]},i.build=function(C){i.clear(),C.items.forEach(N=>{if(N.t==="g"){let Z={d:N.d,swing:N.swing||0,spd:N.spd||0,phase:Math.random()*6.28,passed:!1,gates:[]};N.g.forEach(R=>Z.gates.push(f(R,Z))),i.rows.push(Z)}else i.barrels.push(H(N))})};let M=new I;return i.update=function(C,N,Z,R){for(let L of i.rows)for(let F=0;F<L.gates.length;F++){let D=L.gates[F];L.swing&&(D.x=D.baseX+Math.sin(Z*L.spd+L.phase)*L.swing),D.group.position.x=D.x,D.jelly=Math.max(0,D.jelly-C*4),D.flash=Math.max(0,D.flash-C*6);let X=Math.sin(D.jelly*18)*D.jelly*.08,W=1+X,j=1-X,ee=1;if(L.passed){D.fade=Math.min(1,D.fade+C*4.2);let Q=D.fade;W=j=1-Q*.25,ee=Math.max(0,1-Q*2.2),D.group.position.y=-Q*Q*5,Q>=1&&(D.group.visible=!1)}D.group.scale.set(W,j,1);let le=D.mat.uniforms;le.uTime.value=N+F*.3,le.uOpacity.value=ee,le.uFlash.value=D.flash,D.kindT<1&&(D.kindT=Math.min(1,D.kindT+C*5),le.uA.value.copy(D.fromA).lerp(ao[D.kind][0],D.kindT),le.uB.value.copy(D.fromB).lerp(ao[D.kind][1],D.kindT)),D.dirty&&S(D);let q=D.label;q.position.set(D.x,1.55*j+.1,-L.d+.08);let te=D.kind==="gold"||D.op==="mul"?1+Math.max(0,Math.sin(N*7.8))*.05:1;q.scale.set(D.w*.96*W*te,D.w*.48*j*te,1),M.set(D.x,1.5,-L.d);let k=M.distanceTo(R.position);q.material.opacity=ee*(1-Un.smoothstep(k,62,92)),q.visible=!L.passed&&D.group.visible&&q.material.opacity>.01}for(let L of i.barrels){if(!L.alive){L.label.visible=!1;continue}L.jelly=Math.max(0,L.jelly-C*5);let F=Math.sin(L.jelly*14)*L.jelly*.16;L.body.scale.set(1+F,1-F,1+F),L.body.rotation.y+=C*.9,L.label.position.set(L.x,2.15,-L.d+.2),L.label.scale.set(1.6*(1+F),.8*(1+F),1),M.set(L.x,1,-L.d);let D=M.distanceTo(R.position);L.label.material.opacity=1-Un.smoothstep(D,60,90),L.label.visible=!0}},i}function jx(){let n=Sn(256,256),e=n.getContext("2d");e.translate(128,128),e.fillStyle="rgba(255,214,90,0.25)",e.beginPath(),e.arc(0,0,122,0,Math.PI*2),e.fill(),e.lineWidth=12,e.strokeStyle="#fff2b0",e.beginPath(),e.arc(0,0,100,0,Math.PI*2),e.stroke(),e.lineWidth=5,e.strokeStyle="#ffcc3a";for(let t=0;t<8;t++)e.save(),e.rotate(t/8*Math.PI*2),e.beginPath(),e.moveTo(0,-112),e.lineTo(0,-126),e.stroke(),e.restore();return e.fillStyle="#ffd23a",e.beginPath(),e.arc(0,0,80,0,Math.PI*2),e.fill(),e.fillStyle="#a00818",e.font="900 104px "+gs,e.textAlign="center",e.textBaseline="middle",e.fillText("\u7834",0,6),An(n)}function Ju(n,e){let t={scale:1,z:-180,hp:100,maxHp:100,alive:!0,armorLeft:3},i=new wt,s=new wt;i.add(s),n.add(i),t.root=i;let r=new bt({color:13112362,roughness:.5,metalness:.05,emissive:0}),a=new bt({color:16751690,roughness:.6,emissive:0}),o=new bt({color:2753544,roughness:.7}),l=new bt({color:16761402,metalness:.85,roughness:.25,emissive:4858880,emissiveIntensity:.5}),h=new bt({color:16774880,roughness:.4}),c=new ut({color:new ye(2.2,1.7,.4)}),u=new ut({color:2228224}),p=new ut({color:new ye(2.4,1,.2),transparent:!0,opacity:0});t.mats={skin:r,skin2:a};let d=(k,Q,ae,ue,ge,be,Ne,V,$,O,z,ce)=>{let he=new Ce(Q,ae);return he.position.set(ue,ge,be),he.scale.set(Ne||1,V||Ne||1,$||Ne||1),he.rotation.set(O||0,z||0,ce||0),k.add(he),he},x=(k,Q,ae)=>new fn(k,Q||20,ae||16);for(let k of[-1,1]){d(s,new _t(.62,.75,1.7,12),r,k*1.15,.85,0),d(s,x(.8,14,10),r,k*1.2,.35,.3,1,.55,1.2);for(let Q=-1;Q<=1;Q++)d(s,new Lt(.12,.38,6),l,k*1.2+Q*.28,.22,1.18,1,1,1,Math.PI/2,0,0)}d(s,x(1.7),r,0,2.7,0,1.2,1.1,1),d(s,x(1.2),a,0,2.4,.95,1.05,1.1,.55);for(let k=0;k<3;k++)d(s,new Xt(.75-k*.12,.05,6,20,Math.PI),o,0,2.1+k*.45,1.5-k*.05,1,.6,1,0,0,Math.PI);let g={};for(let k of[-1,1]){let Q=new wt;Q.position.set(k*1.9,3.5,.2),s.add(Q),d(Q,x(.6,14,10),r,k*.3,-.5,.3,.9,1.4,.9,.5,0,k*.3);let ae=new wt;ae.position.set(k*.55,-1.3,.95),Q.add(ae),d(ae,x(.55,14,10),r,0,0,0,1,.85,1);for(let ue=-1;ue<=1;ue++)d(ae,new Lt(.1,.42,6),l,ue*.25,-.15,.5,1,1,1,Math.PI/2+.3,0,0);g[k]={arm:Q,paw:ae}}t.paws=g;let m=new wt;m.position.set(0,5.1,.55),s.add(m),d(m,x(1.4),r,0,0,0,1.15,1,1),d(m,x(.9),a,0,-.42,1,1.15,.72,.85);let f=new wt;f.position.set(0,-.82,.95),m.add(f),d(f,new Rt(1.6,.32,.9),r,0,0,0);for(let k=-3;k<=3;k++)d(f,new Lt(.09,.26,5),h,k*.21,.26,.38);for(let k of[-1,1])d(m,new Lt(.13,.5,6),h,k*.62,-.6,1.5,1,1,1,Math.PI,0,0);let S=d(m,x(.5,12,8),p,0,-.62,1.45,1.4,.4,.4);t.jaw=f,t.mouthGlow=p,t.mouthMesh=S;for(let k of[-1,1])d(m,x(.11,8,6),o,k*.22,-.2,1.78);let _=[];for(let k of[-1,1]){let Q=d(m,x(.3,14,10),c,k*.55,.32,1.1,1,.8,.6);d(m,new Rt(.08,.36,.05),u,k*.55,.32,1.29),d(m,new Rt(.8,.18,.3),o,k*.55,.72,1.12,1,1,1,0,0,k*-.38),_.push(Q)}t.eyes=_;for(let k of[-1,1]){let Q=new Ce(new Xt(.75,.2,8,18,Math.PI*.95),l);Q.position.set(k*.85,1,-.1),Q.rotation.set(0,k*.35,k>0?.15:Math.PI-.15),m.add(Q)}d(m,new Lt(.2,.9,8),l,0,1.45,.25,1,1,1,-.25,0,0);for(let k=0;k<18;k++){let Q=k/18*Math.PI*2,ae=k%3===0?l:k%3===1?a:r;d(m,new Lt(.28,1,6),ae,Math.cos(Q)*1.35,Math.sin(Q)*1.15,-.55,1,1,1,0,0,Q-Math.PI/2)}for(let k of[-1,1])d(m,x(.35,10,8),a,k*1.45,.5,0,.5,1,.7,0,0,k*.6);t.head=m;let E=[[],[],[]];for(let k of[-1,1]){let Q=d(s,new fn(.95,16,10,0,Math.PI*2,0,Math.PI/2),l,k*1.75,3.95,.2,1.1,.8,1.1,0,0,k*-.5),ae=d(s,x(.2,10,8),c,k*1.95,4.3,.6);E[0].push(Q,ae)}let P=d(s,new _t(1.3,1.1,1.3,16,1,!0,-1.1,2.2),l,0,3.2,.15,1,1,1),T=d(s,new _t(.42,.42,.12,20),l,0,3.25,1.45,1,1,1,Math.PI/2,0,0),A=d(s,x(.18,10,8),c,0,3.25,1.54);E[1].push(P,T,A);let H=d(m,new _t(.95,1.1,.5,14,1,!0,-1.2,2.4),l,0,.95,.2),y=d(m,new Lt(.35,.7,4),l,0,1.35,1,1,1,.4),M=d(m,x(.16,10,8),c,0,1.05,1.15);E[2].push(H,y,M),t.armor=E;let C=E.map(k=>k.map(Q=>({m:Q,parent:Q.parent,p:Q.position.clone(),r:Q.rotation.clone(),s:Q.scale.clone()}))),N=Yi(),Z=new Ce(new Ot(1,1),new ut({map:N,color:new ye(1.3,.85,.25),transparent:!0,blending:Gt,depthWrite:!1,depthTest:!1}));Z.visible=!1,Z.renderOrder=20,n.add(Z);let R=new Ce(new Ot(1,1),new ut({map:jx(),transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));R.visible=!1,e.add(R),t.weakGlow=Z,t.weakSeal=R;let L={paw:()=>g[-1].paw,head:()=>m,belly:()=>s},F={paw:new I(0,0,.5),head:new I(0,.75,1.25),belly:new I(.95,2.35,1.3)};t.anchorWorld=function(k,Q){let ae=L[k]();return ae.updateWorldMatrix(!0,!1),Q.copy(F[k]).applyMatrix4(ae.matrixWorld)};let D=0,X=0,W=-1,j=null,ee=-1,le=-1,q=-1,te=[];return t.reset=function(k,Q,ae){t.scale=1+Math.min(.45,(Q-1)*.07),t.z=ae,t.maxHp=t.hp=k.hp,t.alive=!0,t.armorLeft=3,i.position.set(0,0,ae),i.scale.setScalar(t.scale),i.visible=!0,s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1),D=X=0,W=ee=le=q=-1,Z.visible=R.visible=!1,te.forEach(ue=>{ue.m.visible=!1}),te.length=0,C.forEach(ue=>ue.forEach(ge=>{ge.parent.add(ge.m),ge.m.position.copy(ge.p),ge.m.rotation.copy(ge.r),ge.m.scale.copy(ge.s),ge.m.visible=!0}))},t.hit=function(k){D=Math.min(k>.3?1:.45,D+(k||.4)),X=Math.max(X,k||.3)},t.cast=function(k){W=0,j=k},t.stopCast=function(){W=-1,j=null},t.stagger=function(){t.stopCast(),ee=0,X=1.2,D=1},t.taunt=function(){t.stopCast(),le=0},t.breakArmor=function(){if(t.armorLeft<=0)return null;let k=3-t.armorLeft;t.armorLeft--;let Q=new I;return E[k].forEach(ae=>{let ue=new I;ae.getWorldPosition(ue);let ge=new cn;ae.getWorldQuaternion(ge);let be=new I;ae.getWorldScale(be),n.add(ae),ae.position.copy(ue),ae.quaternion.copy(ge),ae.scale.copy(be),Q.add(ue),te.push({m:ae,t:0,v:new I((ue.x-i.position.x)*1.8+(Math.random()-.5)*4,6+Math.random()*4,4+Math.random()*5),w:new I(Math.random()*8,Math.random()*8,Math.random()*8),home:be.clone()})}),Q.divideScalar(E[k].length),X=1.4,D=1,Q},t.die=function(){t.alive=!1,q=0,t.stopCast(),Z.visible=R.visible=!1},t.showWeak=function(k,Q,ae){if(!k){Z.visible=R.visible=!1;return}let ue=t.anchorWorld(k,new I);Z.visible=R.visible=!0,Z.position.copy(ue),R.position.copy(ue).add(new I(0,0,.3));let ge=t.scale*(1.6+(1-Q)*.6);R.scale.set(ge,ge,1),R.material.opacity=Math.min(1,Q*4);let be=t.scale*(3.2+Math.sin(performance.now()*.02)*.4)*(ae?1.3:1);Z.scale.set(be,be,1)},t.faceCamera=function(k){Z.quaternion.copy(k.quaternion),R.quaternion.copy(k.quaternion)},t.update=function(k,Q){D=Math.max(0,D-k*5),X=Math.max(0,X-k*3);let ae=Math.min(1,D);r.emissive.setRGB(ae*.75,ae*.22,ae*.08),a.emissive.setRGB(ae*.6,ae*.32,ae*.08);let ue=Math.sin(X*16)*X*.07,ge=0,be=0,Ne=0,V=0,$=.05+Math.max(0,Math.sin(Q*1.7))*.08,O=Math.sin(Q*2.2)*.025;if(W>=0){W+=k;let z=Math.min(1,W/.9);ge=-.18*z,$=.1+z*.45,p.opacity=z,t.mouthMesh.scale.set(1.4+z*.6,.4+z*.6,.4+z*.4),s.position.x=Math.sin(Q*60)*.05*z,j==="paw"&&(g[-1].arm.rotation.x=-1.2*z)}else p.opacity=Math.max(0,p.opacity-k*4),s.position.x*=.8,g[-1].arm.rotation.x*=.85;if(ee>=0){ee+=k;let z=ee/.7;ge=Math.sin(Math.min(1,z)*Math.PI)*.35,be=-Math.sin(Math.min(1,z)*Math.PI)*.9,Ne=Math.sin(ee*22)*.15*Math.max(0,1-z),$=.5*Math.max(0,1-z),z>=1&&(ee=-1)}if(le>=0){le+=k;let z=le/1.1;Ne=Math.sin(le*18)*.18*Math.max(0,1-z),V=-.15*Math.sin(Math.min(1,z)*Math.PI),$=.25+Math.abs(Math.sin(le*16))*.3,g[1].arm.rotation.z=Math.sin(Math.min(1,z)*Math.PI)*.9,z>=1&&(le=-1)}else g[1].arm.rotation.z*=.85;if(q>=0){q+=k;let z=Math.min(1,q/.9),ce=1+Math.sin(z*Math.PI*.5)*.25;s.scale.set(ce,ce*(1-z*.2),ce),s.rotation.z=Math.sin(q*30)*.06*(1-z),r.emissive.setRGB(.5+z*.4,.12+z*.2,.02),q>.9&&(i.visible=!1)}else s.scale.set(1+ue,1-ue+O,1+ue),s.rotation.x=ge,s.position.z=be;m.rotation.set(V+Math.sin(Q*1.3)*.04,Math.sin(Q*.7)*.08,Ne),t.jaw.rotation.x=$,t.jaw.position.y=-.82-$*.4,_.forEach(z=>{z.scale.y=.8*(Math.sin(Q*.9)>.985?.15:1)});for(let z of te){z.t+=k,z.v.y-=22*k,z.m.position.addScaledVector(z.v,k),z.m.rotation.x+=z.w.x*k,z.m.rotation.y+=z.w.y*k,z.m.position.y<.2&&z.v.y<0&&(z.m.position.y=.2,z.v.y*=-.35,z.v.x*=.6,z.v.z*=.6);let ce=Math.max(0,1-Math.max(0,z.t-1.6)/.5);z.m.scale.copy(z.home).multiplyScalar(ce),z.m.visible=ce>.01}},t}var Ee={gold:[1.6,1.1,.35],gold2:[1.2,.7,.12],white:[1.4,1.35,1.25],red:[1.3,.12,.1],orange:[1.5,.5,.1],blue:[.35,.8,1.6],cyan:[.4,1.4,1.5],wool:[1.1,1.08,1],pink:[1.4,.5,.7]},e_=`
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
}`,t_=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p);
  float a = smoothstep(0.5, 0.1, d);
  float core = smoothstep(0.22, 0.0, d);
  gl_FragColor = vec4(vColor * (0.6 + core * 0.8), a * vAlpha);
}`;function n_(){let n=[],e=new fn(.5,16,10);e.scale(1,.42,.62),n.push(e);let t=new fn(.27,12,8);t.translate(0,.16,0),n.push(t);for(let i of[-1,1]){let s=new fn(.2,10,8);s.scale(1,.75,1.1),s.translate(i*.4,.13,0),n.push(s)}return tr(n.map(i=>(i.deleteAttribute("uv"),i.toNonIndexed())))}function Ku(n,e,t){let i={},s=Yi(),r=1800,a=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r),h=new Float32Array(r),c=[];for(let $=0;$<r;$++)c.push({life:0,max:1,vx:0,vy:0,vz:0,s:1,g:0,drag:0});let u=new zt;u.setAttribute("position",new It(a,3).setUsage(Si)),u.setAttribute("aColor",new It(o,3).setUsage(Si)),u.setAttribute("aSize",new It(l,1).setUsage(Si)),u.setAttribute("aAlpha",new It(h,1).setUsage(Si));let p=new Mt({vertexShader:e_,fragmentShader:t_,uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,blending:Gt}),d=new ka(u,p);d.frustumCulled=!1,d.renderOrder=10,n.add(d);let x=0;i.burst=function($,O,z,ce,he,re,b,v,B,se){for(let ne=0;ne<ce;ne++){let ie=x;x=(x+1)%r;let ve=c[ie],de=Math.random()*Math.PI*2,Se=(Math.random()-.2)*Math.PI*.6,Le=re*(.35+Math.random()*.65);ve.vx=Math.cos(de)*Math.cos(Se)*Le,ve.vz=Math.sin(de)*Math.cos(Se)*Le,ve.vy=Math.sin(Se)*Le+(B||0)*(.5+Math.random()),ve.life=ve.max=v*(.6+Math.random()*.4),ve.s=b*(.6+Math.random()*.6),ve.g=9,ve.drag=1.6;let Fe=he[Math.random()*he.length|0];a[ie*3]=$+(Math.random()-.5)*(se||.2),a[ie*3+1]=O+(Math.random()-.5)*(se||.2),a[ie*3+2]=z+(Math.random()-.5)*(se||.2),o[ie*3]=Fe[0],o[ie*3+1]=Fe[1],o[ie*3+2]=Fe[2]}},i.stream=function($,O,z,ce,he,re,b,v,B){for(let se=0;se<b;se++){let ne=x;x=(x+1)%r;let ie=c[ne],ve=B*(.6+Math.random()*.4),de=$+(Math.random()-.5)*1.2,Se=z+(Math.random()-.5)*1.2;ie.vx=(ce-de)/ve,ie.vy=(he-O)/ve+2.5,ie.vz=(re-Se)/ve,ie.life=ie.max=ve,ie.s=.3+Math.random()*.25,ie.g=5,ie.drag=0,a[ne*3]=de,a[ne*3+1]=O,a[ne*3+2]=Se,o[ne*3]=v[0],o[ne*3+1]=v[1],o[ne*3+2]=v[2]}};function g($){for(let O=0;O<r;O++){let z=c[O];if(z.life<=0){h[O]=0;continue}z.life-=$;let ce=Math.max(0,1-z.drag*$);z.vx*=ce,z.vz*=ce,z.vy=z.vy*ce-z.g*$,a[O*3]+=z.vx*$,a[O*3+1]+=z.vy*$,a[O*3+2]+=z.vz*$;let he=Math.max(0,z.life/z.max);h[O]=Math.min(1,he*2.2),l[O]=z.s*(.4+he*.6)}u.attributes.position.needsUpdate=!0,u.attributes.aColor.needsUpdate=!0,u.attributes.aSize.needsUpdate=!0,u.attributes.aAlpha.needsUpdate=!0}let m=420,f=n_(),S=new bt({color:16762938,metalness:.8,roughness:.22,emissive:new ye(.75,.42,.04),emissiveIntensity:.85}),_=new un(f,S,m);_.instanceMatrix.setUsage(Si),_.frustumCulled=!1;let E=new ft().makeScale(0,0,0),P=new ye(1,1,1),T=new ye(1.5,1.2,.8);for(let $=0;$<m;$++)_.setMatrixAt($,E),_.setColorAt($,P);n.add(_);let A=[];for(let $=0;$<m;$++)A.push({alive:!1});let H=0;i.bullets=A,i.spawnBullet=function($){let O=A[H],z=H;return H=(H+1)%m,O.alive=!0,O.idx=z,O.x=$.x,O.y=$.y,O.z=$.z,O.vx=$.vx||0,O.vy=$.vy||0,O.vz=$.vz,O.dmg=$.dmg||1,O.big=$.big||0,O.pierce=$.pierce||0,O.range=$.range||34,O.travel=0,O.age=0,O.spin=Math.random()*6,O.scale=$.scale||.42,O.crit=!!$.crit,O.hitSet=null,_.setColorAt(z,O.crit?T:P),_.instanceColor.needsUpdate=!0,O},i.killBullet=function($){$.alive=!1,_.setMatrixAt($.idx,E)},i.clearBullets=function(){A.forEach($=>{$.alive&&i.killBullet($)})};let y=new ft,M=new cn,C=new Vi,N=new I,Z=new I;i.moveBullets=function($,O){for(let z of A){if(!z.alive)continue;let ce=z.z;z.x+=z.vx*$,z.y+=z.vy*$,z.z+=z.vz*$;let he=Math.hypot(z.vx,z.vy,z.vz)*$;if(z.travel+=he,z.age+=$,z.spin+=$*12,O(z,ce)||z.travel>z.range){i.killBullet(z);continue}C.set(.35,z.spin,0),M.setFromEuler(C);let re=z.scale*(z.crit?1.25:1);y.compose(N.set(z.x,z.y+Math.sin(z.age*20)*.04,z.z),M,Z.set(re,re,re)),_.setMatrixAt(z.idx,y)}_.instanceMatrix.needsUpdate=!0};let R=220,L=new _t(.24,.24,.06,14),F=new bt({color:16765002,metalness:.9,roughness:.2,emissive:new ye(.6,.35,0),emissiveIntensity:.9}),D=new un(L,F,R);D.frustumCulled=!1;for(let $=0;$<R;$++)D.setMatrixAt($,E);n.add(D);let X=[];for(let $=0;$<R;$++)X.push({alive:!1});let W=0;i.coinRain=function($,O,z,ce,he){for(let re=0;re<ce;re++){let b=X[W];b.idx=W,W=(W+1)%R;let v=Math.random()*Math.PI*2,B=(he||6)*(.4+Math.random()*.6);b.alive=!0,b.x=$,b.y=O,b.z=z,b.vx=Math.cos(v)*B,b.vz=Math.sin(v)*B*.7+2,b.vy=6+Math.random()*7,b.rx=Math.random()*6,b.ry=Math.random()*6,b.wx=(Math.random()-.5)*20,b.wy=(Math.random()-.5)*20,b.life=1.6+Math.random()*.8}};function j($){for(let O of X){if(!O.alive)continue;if(O.life-=$,O.life<=0){O.alive=!1,D.setMatrixAt(O.idx,E);continue}O.vy-=20*$,O.x+=O.vx*$,O.y+=O.vy*$,O.z+=O.vz*$,O.y<.1&&O.vy<0&&(O.y=.1,O.vy*=-.42,O.vx*=.7,O.vz*=.7,O.wx*=.6),O.rx+=O.wx*$,O.ry+=O.wy*$,C.set(O.rx,O.ry,0),M.setFromEuler(C);let z=Math.min(1,O.life*2.5);y.compose(N.set(O.x,O.y,O.z),M,Z.set(z,z,z)),D.setMatrixAt(O.idx,y)}D.instanceMatrix.needsUpdate=!0}let ee=new Ks(.86,1,64);ee.rotateX(-Math.PI/2);let le=[];for(let $=0;$<10;$++){let O=new Ce(ee,new ut({color:16777215,transparent:!0,blending:Gt,depthWrite:!1,opacity:0}));O.visible=!1,O.renderOrder=5,n.add(O),le.push({m:O,t:1,dur:.5,r0:.5,r1:4})}i.ring=function($,O,z,ce,he,re,b){let v=le.find(B=>B.t>=1)||le[0];v.t=0,v.dur=re||.5,v.r0=ce,v.r1=he,v.m.position.set($,b||.06,O),v.m.material.color.setRGB(z[0]*.6,z[1]*.6,z[2]*.6),v.m.visible=!0};function q($){for(let O of le){if(O.t>=1)continue;O.t=Math.min(1,O.t+$/O.dur);let z=1-Math.pow(1-O.t,3),ce=O.r0+(O.r1-O.r0)*z;O.m.scale.set(ce,1,ce),O.m.material.opacity=(1-O.t)*.9,O.t>=1&&(O.m.visible=!1)}}let te=new _t(1,1,1,24,1,!0);te.translate(0,.5,0);let k=new Mt({uniforms:{uColor:{value:new ye(1.1,.68,.18)},uA:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uA; varying vec2 vUv; void main(){ float a = (1.0 - vUv.y) * (1.0 - vUv.y) * uA; gl_FragColor = vec4(uColor * a, a); }",transparent:!0,depthWrite:!1,blending:Gt,side:yn}),Q=[];for(let $=0;$<4;$++){let O=new Ce(te,k.clone());O.visible=!1,O.renderOrder=6,n.add(O),Q.push({m:O,t:1,dur:.8,r:1,h:6})}i.pillar=function($,O,z,ce,he){let re=Q.find(b=>b.t>=1)||Q[0];return re.t=0,re.dur=he||.8,re.r=z,re.h=ce,re.m.position.set($,0,O),re.m.visible=!0,re.follow=null,re};function ae($){for(let O of Q){if(O.t>=1)continue;O.t=Math.min(1,O.t+$/O.dur);let z=O.t,ce=O.r*(.4+Math.sin(Math.min(1,z*2)*Math.PI*.5)*.6)*(1-z*.4);O.m.scale.set(ce,O.h*(.3+Math.min(1,z*4)*.7),ce),O.m.material.uniforms.uA.value=Math.sin(z*Math.PI)*.5,O.follow&&O.m.position.set(O.follow.x,0,O.follow.z),O.t>=1&&(O.m.visible=!1)}}let ue=new wt,ge=new Ce(new Ks(.85,1,72).rotateX(-Math.PI/2),new ut({color:new ye(1.8,1.25,.4),transparent:!0,blending:Gt,depthWrite:!1})),be=new Ce(new Ga(1,48).rotateX(-Math.PI/2),new ut({color:new ye(.7,.4,.08),transparent:!0,opacity:.3,blending:Gt,depthWrite:!1})),Ne=new Ce(new Ks(.78,1,48).rotateX(-Math.PI/2),new ut({color:new ye(1.6,1.5,1.1),transparent:!0,blending:Gt,depthWrite:!1})),V=new Ce(new Ot(1,1),new ut({map:s,color:new ye(.9,.55,.15),transparent:!0,blending:Gt,depthWrite:!1,opacity:.32}));return V.rotation.x=-Math.PI/2,ge.position.y=.09,be.position.y=.07,Ne.position.y=.1,V.position.y=.05,ue.add(V,be,ge,Ne),ue.visible=!1,ue.renderOrder=7,[ge,be,Ne,V].forEach($=>{$.renderOrder=15,$.material.depthTest=!1}),n.add(ue),i.weak={group:ue,outer:ge,hitZone:be,perfect:Ne,beam:V},i.update=function($){p.uniforms.uScale.value=e.domElement.height/(2*Math.tan(Un.degToRad(t.fov/2))),g($),j($),q($),ae($)},i.clearAll=function(){i.clearBullets(),c.forEach($=>{$.life=0}),X.forEach($=>{$.alive&&($.alive=!1,D.setMatrixAt($.idx,E))}),D.instanceMatrix.needsUpdate=!0,ue.visible=!1},i}var oo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},i_=new Js(-1,1,1,-1,0,1),cc=class extends zt{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}},s_=new cc,Ji=class{constructor(e){this._mesh=new Ce(s_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,i_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ir=class extends Dn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ti.clone(e.uniforms),this.material=new Mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ji(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Br=class extends Dn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},lo=class extends Dn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var co=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Be);this._width=i.width,this._height=i.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ir(oo),this.copyPass.material.blending=jn,this.clock=new Ya}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Br!==void 0&&(a instanceof Br?i=!0:a instanceof lo&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ho=class extends Dn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ye}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var $u={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var sr=class n extends Dn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Be(e.x,e.y):new Be(256,256),this.clearColor=new ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:Ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new tn(r,a,{type:Ln});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new tn(r,a,{type:Ln});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=$u;this.highPassUniforms=ti.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=oo;this.copyUniforms=ti.clone(c.uniforms),this.blendMaterial=new Mt({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Gt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ye,this.oldClearAlpha=1,this.basic=new ut,this.fsQuad=new Ji(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Be(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Mt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Be(.5,.5)},direction:{value:new Be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};sr.BlurDirectionX=new Be(1,0);sr.BlurDirectionY=new Be(0,1);var Qu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var uo=class extends Dn{constructor(){super();let e=Qu;this.uniforms=ti.clone(e.uniforms),this.material=new Wa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ol?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hl&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var r_={uniforms:{tDiffuse:{value:null},uStrength:{value:0},uCenter:{value:new Be(.5,.56)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
    }`};function ju(n,e,t,i){let s={quality:2,zoom:0},r=n.capabilities.isWebGL2,a=new tn(2,2,{type:Ln,samples:r?4:0}),o=new co(n,a);o.addPass(new ho(e,t));let l=new sr(new Be(256,256),.48,.32,.92);o.addPass(l);let h=new ir(r_);h.enabled=!1,o.addPass(h),o.addPass(new uo),s.bloom=l;let c=1,u=1,p=d=>Math.min(window.devicePixelRatio||1,d>=2?2:d===1?1.6:1.25);return s.resize=function(d,x){c=d,u=x;let g=p(s.quality);n.setPixelRatio(g),n.setSize(d,x,!1),o.setPixelRatio(g),o.setSize(d,x)},s.setQuality=function(d){d!==s.quality&&(s.quality=d,s.resize(c,u))},s.render=function(){let d=s.zoom;h.enabled=d>.004,h.uniforms.uStrength.value=d,s.quality>0?o.render():(n.setRenderTarget(null),n.render(e,t)),n.autoClear=!1,n.clearDepth(),n.render(i,t),n.autoClear=!0},s}var En=(n,e)=>'<svg class="ico-svg" viewBox="'+(e||"0 0 48 48")+'" aria-hidden="true">'+n+"</svg>",ef='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset=".5" stop-color="#ffcf4a"/><stop offset="1" stop-color="#d98a12"/></linearGradient><linearGradient id="gR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a4a"/><stop offset="1" stop-color="#b30c1e"/></linearGradient></defs></svg>';var hc={sheep:En('<path d="M10 20c-4-1-6-6-2-9 2-1.6 5-1 6 1M38 20c4-1 6-6 2-9-2-1.6-5-1-6 1" fill="none" stroke="url(#gG)" stroke-width="4" stroke-linecap="round"/><circle cx="15" cy="17" r="6" fill="#fff"/><circle cx="24" cy="13" r="7" fill="#fff"/><circle cx="33" cy="17" r="6" fill="#fff"/><ellipse cx="24" cy="28" rx="11" ry="12" fill="#ffe4cf"/><circle cx="19.5" cy="27" r="2.2" fill="#2a0a0a"/><circle cx="28.5" cy="27" r="2.2" fill="#2a0a0a"/><ellipse cx="17" cy="32" rx="2.4" ry="1.5" fill="#ff9a9a"/><ellipse cx="31" cy="32" rx="2.4" ry="1.5" fill="#ff9a9a"/><path d="M21 34q3 2.4 6 0" fill="none" stroke="#7a2a1a" stroke-width="1.8" stroke-linecap="round"/><path d="M12 39q12 6 24 0l-1 4q-11 4-22 0z" fill="url(#gR)"/>'),coin:En('<circle cx="24" cy="24" r="19" fill="url(#gG)" stroke="#8a4a00" stroke-width="2"/><circle cx="24" cy="24" r="14" fill="none" stroke="#a85a00" stroke-width="1.6" opacity=".7"/><rect x="18.5" y="18.5" width="11" height="11" fill="#7a0c16" stroke="#8a4a00" stroke-width="1.5"/><path d="M12 14q4-4 9-5" stroke="#fffbe0" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>'),lantern:En('<path d="M24 3v5" stroke="#ffcf4a" stroke-width="2.4"/><rect x="15" y="7" width="18" height="5" rx="1.5" fill="url(#gG)"/><ellipse cx="24" cy="24" rx="15" ry="13" fill="url(#gR)"/><path d="M24 11c-6 4-6 22 0 26M24 11c6 4 6 22 0 26M24 11v26" stroke="#ffcf4a" stroke-width="1.5" fill="none" opacity=".8"/><rect x="15" y="36" width="18" height="5" rx="1.5" fill="url(#gG)"/><path d="M21 41l-1 5M24 41v6M27 41l1 5" stroke="#ffcf4a" stroke-width="1.8" stroke-linecap="round"/>'),gong:En('<circle cx="21" cy="25" r="14" fill="url(#gG)" stroke="#8a4a00" stroke-width="2"/><circle cx="21" cy="25" r="6" fill="#ffe27a" stroke="#a85a00" stroke-width="1.5"/><path d="M21 4v7" stroke="#ffcf4a" stroke-width="2.4"/><path d="M38 17q4 8 0 16M42 13q6 12 0 24" fill="none" stroke="#ffe7a8" stroke-width="2.6" stroke-linecap="round"/>'),gongOff:En('<circle cx="21" cy="25" r="14" fill="url(#gG)" stroke="#8a4a00" stroke-width="2" opacity=".55"/><circle cx="21" cy="25" r="6" fill="#ffe27a" stroke="#a85a00" stroke-width="1.5" opacity=".55"/><path d="M21 4v7" stroke="#ffcf4a" stroke-width="2.4"/><path d="M36 17l9 14M45 17l-9 14" stroke="#ffe7a8" stroke-width="3.4" stroke-linecap="round"/>'),ingot:En('<path d="M4 24q2 14 20 14t20-14q-6 3-10 2-2-8-10-8t-10 8q-4 1-10-2z" fill="url(#gG)" stroke="#8a4a00" stroke-width="1.8"/><ellipse cx="24" cy="21" rx="7" ry="5" fill="#ffe37a" stroke="#a85a00" stroke-width="1.4"/><path d="M10 31q14 6 28 0" stroke="#fff6c8" stroke-width="2" fill="none" opacity=".7"/>'),boost:En('<path d="M24 2l3.5 9 9.5-3-4 9 9 4-9 4 4 9-9.5-3L24 40l-3.5-9-9.5 3 4-9-9-4 9-4-4-9 9.5 3z" fill="url(#gG)" opacity=".9"/><circle cx="24" cy="21" r="9" fill="#fff7dc"/><circle cx="20.6" cy="20.5" r="1.6" fill="#2a0a0a"/><circle cx="27.4" cy="20.5" r="1.6" fill="#2a0a0a"/><path d="M21.5 25q2.5 2 5 0" stroke="#7a2a1a" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M14 15q-3-5 2-6M34 15q3-5-2-6" stroke="#ffb81e" stroke-width="2.6" fill="none" stroke-linecap="round"/>'),play:En('<rect x="3" y="7" width="42" height="34" rx="9" fill="#fff3d0"/><path d="M19 15l14 9-14 9z" fill="#c8102a"/>'),scroll:En('<rect x="9" y="10" width="30" height="28" fill="#fff3d6" stroke="#c99a4a" stroke-width="1.5"/><rect x="5" y="6" width="38" height="6" rx="3" fill="url(#gR)"/><rect x="5" y="36" width="38" height="6" rx="3" fill="url(#gR)"/><path d="M15 19h18M15 25h18M15 31h11" stroke="#b30c1e" stroke-width="2.4" stroke-linecap="round"/>'),check:En('<circle cx="24" cy="24" r="20" fill="url(#gG)"/><path d="M14 25l7 7 13-15" fill="none" stroke="#7a0c16" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),hand:En('<path d="M19 26V9.5a3.5 3.5 0 0 1 7 0V22l9.5 2.2c3 .7 4.8 3.6 4.1 6.6L37.5 40c-.6 2.4-2.7 4-5.2 4H23c-1.8 0-3.5-.9-4.5-2.4L11.2 31a3.4 3.4 0 0 1 5.3-4.2z" fill="#fff8ec" stroke="#b30c1e" stroke-width="2.4" stroke-linejoin="round"/><path d="M26 22v8M31 23v7" stroke="#e7b9a5" stroke-width="2" stroke-linecap="round"/>'),nian:En('<path d="M9 16Q4 6 11 3q-1 6 5 9M39 16q5-10-2-13 1 6-5 9" fill="url(#gG)"/><ellipse cx="24" cy="26" rx="17" ry="16" fill="url(#gR)"/><path d="M13 19l7 3M35 19l-7 3" stroke="#2a0408" stroke-width="3" stroke-linecap="round"/><circle cx="17.5" cy="25" r="3.6" fill="#ffe27a"/><circle cx="30.5" cy="25" r="3.6" fill="#ffe27a"/><rect x="16.8" y="22.5" width="1.4" height="5" fill="#2a0408"/><rect x="29.8" y="22.5" width="1.4" height="5" fill="#2a0408"/><path d="M14 33q10 9 20 0z" fill="#3a0408"/><path d="M17 33.5l2 3 2-2.6 3 3 3-3 2 2.6 2-3" fill="#fff" />'),envelope:En('<rect x="8" y="4" width="32" height="40" rx="4" fill="url(#gR)"/><path d="M8 8q16 14 32 0V4H8z" fill="#8e0a18"/><circle cx="24" cy="17" r="7" fill="url(#gG)"/><path d="M21 17h6M24 14v6" stroke="#8e0a18" stroke-width="2"/>'),camera:En('<rect x="4" y="13" width="40" height="27" rx="5" fill="url(#gG)"/><path d="M16 13l3-6h10l3 6z" fill="url(#gG)"/><circle cx="24" cy="26" r="9" fill="#7a0c16"/><circle cx="24" cy="26" r="5" fill="#ffcf4a"/>'),plus:En('<circle cx="24" cy="24" r="20" fill="#ffd34a"/><path d="M24 14v20M14 24h20" stroke="#8e0a18" stroke-width="5" stroke-linecap="round"/>')};var a_=n=>document.getElementById(n);function tf(){let n={};document.body.insertAdjacentHTML("afterbegin",ef),document.querySelectorAll("[data-icon]").forEach(c=>{let u=hc[c.getAttribute("data-icon")];u&&(c.classList.contains("ico")?c.innerHTML=u:c.innerHTML='<span class="ico">'+u+"</span>")}),n.setIcon=function(c,u){c.innerHTML='<span class="ico">'+hc[u]+"</span>"};let e=["app","game-canvas","fx-layer","flash-layer","speed-lines","vignette","hud-stage-num","hud-coins","hud-energy","hud-energy-timer","hud-energy-btn","btn-mute","mute-ico","hud-progress","hud-progress-fill","progress-sheep","boss-bar","boss-name","boss-hp-text","boss-bar-fill","boss-bar-lag","squad-badge","sheep-count","stage-banner","stage-banner-t1","stage-banner-t2","callout","callout-t1","callout-t2","crit-banner","hint","hint-text","bottom-bar","btn-up-sheep","up-sheep-lv","up-sheep-cost","btn-up-fire","up-fire-lv","up-fire-cost","btn-boost","boost-ico","boost-name","boost-sub","boost-cta","modal-win","win-title","win-sheep","win-reward","btn-triple","triple-amount","btn-single","btn-poster","modal-fail","fail-title","fail-desc","btn-revive","btn-retry","modal-energy","energy-desc","btn-energy-ad","btn-energy-close","modal-poster","poster-img","btn-save-poster","btn-close-poster","toast"],t={};e.forEach(c=>{t[c.replace(/-([a-z])/g,(u,p)=>p.toUpperCase())]=a_(c)}),n.el=t;let i=0;n.toast=function(c){t.toast.textContent=c,t.toast.classList.add("show"),clearTimeout(i),i=setTimeout(()=>t.toast.classList.remove("show"),1600)};let s=[];for(let c=0;c<36;c++){let u=document.createElement("div");u.className="ftxt",t.fxLayer.appendChild(u),s.push(u)}let r=0,a=new I;n.camera=null,n.project=function(c,u,p,d){return a.set(c,u,p).project(n.camera),d.x=(a.x+1)/2*t.app.clientWidth,d.y=(1-a.y)/2*t.app.clientHeight,d.z=a.z,d};let o={x:0,y:0,z:0};n.float=function(c,u,p,d,x){if(n.project(u,p,d,o),o.z>1)return;let g=s[r];r=(r+1)%s.length,g.textContent=c,g.className="ftxt",g.style.left=o.x+"px",g.style.top=o.y+"px",g.offsetWidth,g.className="ftxt run "+(x||"")},n.callout=function(c,u,p){t.calloutT1.textContent=c,t.calloutT2.textContent=u||"",t.callout.className="",t.callout.offsetWidth,t.callout.className="run "+(p||"")};let l=0;n.flash=function(c){t.flashLayer.className=c+" on",clearTimeout(l),l=setTimeout(()=>{t.flashLayer.className=c},60)},n.speedLines=function(){t.speedLines.classList.remove("on"),t.speedLines.offsetWidth,t.speedLines.classList.add("on")};let h=-1;return n.setCount=function(c){if(c===h)return;let u=c>h;t.sheepCount.textContent=String(c),h>=0&&(t.squadBadge.classList.remove("pop","up","down"),t.squadBadge.offsetWidth,t.squadBadge.classList.add("pop",u?"up":"down")),h=c},n.placeBadge=function(c,u,p,d){if(!d){t.squadBadge.style.opacity="0";return}n.project(c,u,p,o),t.squadBadge.style.opacity="1";let x=t.squadBadge.offsetWidth;t.squadBadge.style.transform="translate("+Math.round(o.x-x/2)+"px,"+Math.round(o.y-34)+"px)"},n.setProgress=function(c){let u=Math.max(0,Math.min(1,c));t.hudProgressFill.style.width=(u*100).toFixed(1)+"%",t.progressSheep.style.left="calc(6px + (100% - 24px) * "+u.toFixed(3)+")"},n.setBoss=function(c,u,p){let d=Math.max(0,u/p);t.bossName.textContent=c,t.bossHpText.textContent=Math.max(0,Math.ceil(u))+" / "+p,t.bossBarFill.style.width=(d*100).toFixed(1)+"%",t.bossBarLag.style.width=(d*100).toFixed(1)+"%"},n.showBoss=function(c){t.bossBar.classList.toggle("hidden",!c),t.hudProgress.style.opacity=c?"0":"1"},n.banner=function(c,u){t.stageBannerT1.textContent=c,t.stageBannerT2.textContent=u||"",t.stageBanner.classList.add("show"),clearTimeout(n._bt),n._bt=setTimeout(()=>t.stageBanner.classList.remove("show"),1900)},n.crit=function(c,u){u&&(t.critBanner.textContent=u),t.critBanner.classList.toggle("show",c)},n.open=c=>c.classList.remove("hidden"),n.close=c=>c.classList.add("hidden"),n.anyModal=()=>["modalWin","modalFail","modalEnergy","modalPoster"].some(c=>!t[c].classList.contains("hidden"))||!document.getElementById("modal-mock-ad").classList.contains("hidden"),n}var pt=720,ai=960;function sf(n){return n>=500?"\u4E01\u672A\u7F8A\u5E74 \xB7 \u8D22\u795E\u7EDF\u5E05":n>=200?"\u4E07\u7F8A\u5927\u5143\u5E05":n>=100?"\u5343\u7F8A\u603B\u5175":n>=50?"\u767E\u7F8A\u5148\u950B\u5B98":"\u798F\u7F8A\u5C0F\u961F\u957F"}function Ai(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function o_(n,e,t,i,s){n.save(),n.translate(e,t),n.scale(i,i),n.strokeStyle=s,n.lineWidth=5,n.lineCap="round",n.beginPath(),n.arc(0,0,18,Math.PI*.2,Math.PI*1.9),n.arc(-8,2,8,Math.PI*1.9,Math.PI*.9,!0),n.stroke(),n.beginPath(),n.arc(34,6,14,Math.PI*1.1,Math.PI*2.4),n.stroke(),n.beginPath(),n.moveTo(-30,22),n.quadraticCurveTo(10,30,56,20),n.stroke(),n.restore()}function nf(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i),n.strokeStyle="#ffd36a",n.lineWidth=3,n.beginPath(),n.moveTo(0,-70),n.lineTo(0,-40),n.stroke();var s=n.createRadialGradient(-10,-10,6,0,0,50);s.addColorStop(0,"#ff6a4a"),s.addColorStop(1,"#b80e1c"),n.fillStyle=s,n.beginPath(),n.ellipse(0,0,44,38,0,0,Math.PI*2),n.fill(),n.fillStyle="#ffcf4a",n.fillRect(-22,-44,44,10),n.fillRect(-22,34,44,10),n.strokeStyle="rgba(255,210,110,0.6)",n.lineWidth=2;for(var r=-2;r<=2;r++)n.beginPath(),n.ellipse(0,0,Math.abs(r)*10+2,37,0,0,Math.PI*2),n.stroke();n.fillStyle="#ffe27a",n.font='bold 30px "PingFang SC","Microsoft YaHei",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("\u798F",0,2),n.strokeStyle="#ffcf4a",n.lineWidth=3;for(var a=-1;a<=1;a++)n.beginPath(),n.moveTo(a*8,44),n.lineTo(a*8,76),n.stroke();n.restore()}function uc(n,e,t,i,s){n.save(),n.translate(e,t),n.scale(i,i),n.fillStyle="rgba(60,0,10,0.35)",n.beginPath(),n.ellipse(0,112,120,22,0,0,Math.PI*2),n.fill(),n.fillStyle="#5a3a2e",[-60,-24,24,60].forEach(function(l){Ai(n,l-10,50,20,60,9),n.fill()});var r=s?"#ffd447":"#ffffff",a=s?"#e8a91a":"#efe6dc",o=[[-70,0,46],[-30,-30,50],[20,-34,50],[66,-6,46],[-48,36,44],[6,30,52],[56,34,42]];n.fillStyle=a,o.forEach(function(l){n.beginPath(),n.arc(l[0]+4,l[1]+6,l[2],0,Math.PI*2),n.fill()}),n.fillStyle=r,o.forEach(function(l){n.beginPath(),n.arc(l[0],l[1],l[2],0,Math.PI*2),n.fill()}),n.fillStyle="#e0192c",Ai(n,-70,6,140,26,13),n.fill(),Ai(n,30,20,26,56,10),n.fill(),n.fillStyle="#ffcf4a",n.fillRect(30,66,26,6),n.fillStyle="#f6dcc6",n.beginPath(),n.ellipse(0,-60,56,50,0,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(-66,-58,24,11,-.4,0,Math.PI*2),n.ellipse(66,-58,24,11,.4,0,Math.PI*2),n.fill(),n.strokeStyle="#ffc531",n.lineWidth=16,n.lineCap="round",n.beginPath(),n.arc(-46,-96,24,Math.PI*.1,Math.PI*1.6,!0),n.stroke(),n.beginPath(),n.arc(46,-96,24,Math.PI*.9,Math.PI*1.4),n.stroke(),n.fillStyle=r,[[-18,-110,20],[8,-116,22],[30,-106,16]].forEach(function(l){n.beginPath(),n.arc(l[0],l[1],l[2],0,Math.PI*2),n.fill()}),n.fillStyle="#1a0a0a",n.beginPath(),n.ellipse(-20,-58,9,12,0,0,Math.PI*2),n.ellipse(20,-58,9,12,0,0,Math.PI*2),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(-17,-62,3.5,0,Math.PI*2),n.arc(23,-62,3.5,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,110,130,0.55)",n.beginPath(),n.ellipse(-36,-38,11,7,0,0,Math.PI*2),n.ellipse(36,-38,11,7,0,0,Math.PI*2),n.fill(),n.strokeStyle="#8a3a2a",n.lineWidth=3.5,n.beginPath(),n.arc(-6,-36,6,.1*Math.PI,.9*Math.PI),n.arc(6,-36,6,.1*Math.PI,.9*Math.PI),n.stroke(),n.restore()}function fo(n,e,t,i){n.save(),n.translate(e,t),n.scale(i,i);var s=n.createLinearGradient(0,-20,0,20);s.addColorStop(0,"#fff2a8"),s.addColorStop(.5,"#ffc531"),s.addColorStop(1,"#c47a00"),n.fillStyle=s,n.beginPath(),n.moveTo(-34,-8),n.quadraticCurveTo(-30,18,0,20),n.quadraticCurveTo(30,18,34,-8),n.quadraticCurveTo(16,2,0,2),n.quadraticCurveTo(-16,2,-34,-8),n.fill(),n.beginPath(),n.ellipse(0,-4,14,11,0,0,Math.PI*2),n.fill(),n.restore()}function l_(n){n=n||{};var e=n.stage||1,t=n.maxSheep||0,i=n.coins||0,s=n.title||sf(t),r=document.createElement("canvas");r.width=pt,r.height=ai;var a=r.getContext("2d"),o=a.createRadialGradient(pt/2,ai*.42,60,pt/2,ai*.5,ai*.75);o.addColorStop(0,"#e8323f"),o.addColorStop(.55,"#a80f1f"),o.addColorStop(1,"#4a0410"),a.fillStyle=o,a.fillRect(0,0,pt,ai),a.save(),a.translate(pt/2,470);for(var l=0;l<24;l++)a.rotate(Math.PI*2/24),a.fillStyle=l%2?"rgba(255,210,110,0.07)":"rgba(255,240,180,0.03)",a.beginPath(),a.moveTo(0,0),a.lineTo(-60,-620),a.lineTo(60,-620),a.closePath(),a.fill();a.restore();for(var h=0;h<9;h++)o_(a,60+h*97%640,250+h*173%520,.9+h%3*.3,"rgba(255,200,110,0.16)");a.strokeStyle="#f6c65b",a.lineWidth=10,Ai(a,22,22,pt-44,ai-44,34),a.stroke(),a.strokeStyle="rgba(255,220,140,0.55)",a.lineWidth=3,Ai(a,40,40,pt-80,ai-80,26),a.stroke(),a.fillStyle="#f6c65b",[[40,40],[pt-40,40],[40,ai-40],[pt-40,ai-40]].forEach(function(R){a.save(),a.translate(R[0],R[1]),a.rotate(Math.PI/4),a.fillRect(-14,-14,28,28),a.fillStyle="#a80f1f",a.fillRect(-7,-7,14,14),a.fillStyle="#f6c65b",a.restore()}),nf(a,110,150,.9),nf(a,pt-110,150,.9),a.textAlign="center",a.textBaseline="middle",a.fillStyle="#ffe9a8",a.font='bold 30px "PingFang SC","Microsoft YaHei",sans-serif',a.fillText("2027 \u4E01\u672A\u7F8A\u5E74 \xB7 \u65B0\u6625\u6218\u62A5",pt/2,96);var c=a.createLinearGradient(0,130,0,200);c.addColorStop(0,"#fff6c8"),c.addColorStop(.5,"#ffd24a"),c.addColorStop(1,"#e88a12"),a.font='900 68px "PingFang SC","Microsoft YaHei",sans-serif',a.lineWidth=10,a.strokeStyle="#5a0610",a.strokeText("\u538B\u5C81\u94B1\u500D\u589E\u95E8",pt/2,168),a.fillStyle=c,a.fillText("\u538B\u5C81\u94B1\u500D\u589E\u95E8",pt/2,168);var u=a.createRadialGradient(pt/2,430,20,pt/2,430,230);if(u.addColorStop(0,"rgba(255,230,140,0.55)"),u.addColorStop(1,"rgba(255,200,80,0)"),a.fillStyle=u,a.beginPath(),a.arc(pt/2,430,230,0,Math.PI*2),a.fill(),n.snapshot){var p=96,d=236,x=pt-192,g=330,m=n.snapshot,f=Math.max(x/m.width,g/m.height),S=m.width*f,_=m.height*f;a.save(),Ai(a,p,d,x,g,26),a.clip(),a.drawImage(m,p+(x-S)/2,d+(g-_)*.58,S,_),a.restore(),a.strokeStyle="#ffd56a",a.lineWidth=7,Ai(a,p,d,x,g,26),a.stroke()}else uc(a,pt/2-170,470,.62,!1),uc(a,pt/2+170,470,.62,!1),uc(a,pt/2,430,1.05,t>=100);fo(a,140,610,1.1),fo(a,pt-140,600,1.2),fo(a,pt/2-230,330,.8),fo(a,pt/2+230,320,.8),a.save();var E=600,P=a.createLinearGradient(0,E-34,0,E+34);P.addColorStop(0,"#ffe48a"),P.addColorStop(1,"#e09a1c"),a.fillStyle=P,a.beginPath(),a.moveTo(150,E-34),a.lineTo(pt-150,E-34),a.lineTo(pt-120,E),a.lineTo(pt-150,E+34),a.lineTo(150,E+34),a.lineTo(120,E),a.closePath(),a.fill(),a.fillStyle="#7a1200",a.font='900 34px "PingFang SC","Microsoft YaHei",sans-serif',a.fillText("\u7F8A\u5E74\u7EDF\u5E05\u79F0\u53F7\uFF1A"+s,pt/2,E+2),a.restore();for(var T=[["\u901A\u5173\u5173\u6570","\u7B2C "+e+" \u5173"],["\u6700\u9AD8\u96C6\u7ED3\u798F\u7F8A",t+" \u53EA"],["\u7D2F\u8BA1\u538B\u5C81\u91D1\u5E01",String(i)]],A=196,H=16,y=(pt-(A*3+H*2))/2,M=0;M<T.length;M++){var C=y+M*(A+H),N=668;a.fillStyle="rgba(60,0,10,0.45)",Ai(a,C,N,A,128,20),a.fill(),a.strokeStyle="rgba(255,210,120,0.75)",a.lineWidth=3,Ai(a,C,N,A,128,20),a.stroke(),a.fillStyle="#ffd9b0",a.font='bold 24px "PingFang SC","Microsoft YaHei",sans-serif',a.fillText(T[M][0],C+A/2,N+36),a.fillStyle="#ffe27a",a.font='900 40px "Arial Black","PingFang SC",sans-serif',a.fillText(T[M][1],C+A/2,N+86)}a.fillStyle="#ffe9c0",a.font='bold 26px "PingFang SC","Microsoft YaHei",sans-serif',a.fillText("\u5C04\u7FFB\u8D1F\u53F7\u95E8 \xB7 \u51B2\u8FC7\u500D\u589E\u95E8 \xB7 \u767E\u7F8A\u8F70\u788E\u5E74\u517D",pt/2,846),a.fillStyle="rgba(255,233,192,0.7)",a.font='22px "PingFang SC","Microsoft YaHei",sans-serif';var Z=new Date;return a.fillText("\u798F\u7F8A\u51B2\u51B2\u51B2 \xB7 \u65B0\u6625\u5927\u5409  "+Z.getFullYear()+"."+(Z.getMonth()+1)+"."+Z.getDate(),pt/2,890),r.toDataURL("image/png")}var fc={width:pt,height:ai,titleFor:sf,render:l_};var vs=window.PlatformAdapter||{isFeedFirstScreen:!1,unlockFullInteraction(){},saveImageDataUrl(){return!1}},lr=window.AdBridge||{isEnabled:()=>!1,showRewarded:(n,e)=>e&&e({slot:n})},jt=/[?&]qa=1/.test(location.search),h_=/[?&]hq=1/.test(location.search),me=tf(),Me=me.el;lr.isEnabled()||document.body.classList.add("ads-off");vs.isFeedFirstScreen&&document.body.classList.add("feed-first");var Gn=Me.gameCanvas,Ci=new Er({canvas:Gn,antialias:!0,powerPreference:"high-performance"});Ci.outputColorSpace=Ft;Ci.toneMapping=Cr;Ci.toneMappingExposure=.92;var cr=new wr,_c=new wr,of=56,vt=new vn(of,9/16,.1,700);me.camera=vt;var xo=Wu(cr,Ci),Ae=qu(cr),li=Zu(cr,_c,xo.mats),Pe=Ju(cr,_c),ke=Ku(cr,Ci,vt),kt=ju(Ci,cr,vt,_c);function lf(){let n=Me.app.clientWidth||window.innerWidth,e=Me.app.clientHeight||window.innerHeight;vt.aspect=n/e,vt.userData.fovAdj=n/e>.75?-8:0,vt.updateProjectionMatrix(),kt.resize(n,e)}window.addEventListener("resize",lf);lf();var De="idle",Wn=ot.get().stage||1,wn=nc(Wn),it=0,Ye=0,en=0,Qe=5,Nn=0,Pi=0,hi=!1,Vn=0,vc=!1,Zt=0,gc=0,zr=0,rr=0,Hr=0,u_=1,ys=0,_o=!0,kr=!1,oi=0,ar=0,or=0,Xe={t:0,cast:0,weak:null,dmgAcc:0,dmgPopT:0,finale:!1,finaleTake:0,chargeT:0},Yt={pos:new I(0,6.4,11.2),look:new I(0,.8,-12),fovKick:0,fovVel:0,dip:0},go=0,rf=!1,Gr=()=>ot.fireStats();function vo(n){Wn=n,wn=nc(n),ke.clearAll(),Ae.clearFlyers(),xo.buildTrack(wn),li.build(wn),Pe.reset(wn,n,xo.arenaZ-2.5),zr=wn.bossD-1.5,it=0,Ye=en=0,Qe=ot.startSheep(),Nn=0,hi=!1,ot.get().boostReady&&(hi=!0,Qe+=Dr,Nn=Dr),Pi=Qe,Vn=0,vc=!1,gc=0,De="idle",Zt=0,kr=!1,Xe.weak=null,Xe.finale=!1,Ae.mode="idle",Ae.facing=Math.PI,Ae.turning=!1,Ae.x=0,Ae.z=0,Ae.squash=1,Ae.setCount(Qe,Nn,{instant:!0}),Yt.pos.set(0,6.4,11.2),Yt.look.set(0,.8,-12),Yt.fovKick=Yt.fovVel=0,me.showBoss(!1),me.setBoss(wn.boss,Pe.hp,Pe.maxHp),me.crit(!1),me.setProgress(0),Me.vignette.classList.remove("on"),Me.hint.classList.remove("hidden"),Me.bottomBar.classList.remove("gone"),me.banner("\u7B2C "+n+" \u5173",wn.name+" \xB7 "+wn.boss+" HP "+wn.hp),Vr(),jt&&nt.events.push("build:"+n)}function Vr(){let n=ot.get();Me.hudStageNum.textContent=String(Wn),Me.hudCoins.textContent=String(n.coins),Me.hudEnergy.textContent=n.energy+"/"+ot.ENERGY_MAX,cf();let e=ot.upgradeCost("sheep"),t=ot.upgradeCost("fire");Me.upSheepLv.textContent="Lv."+n.sheepLvl,Me.upFireLv.textContent="Lv."+n.fireLvl,Me.upSheepCost.textContent=ot.isMaxLevel("sheep")?"\u6EE1\u7EA7":String(e),Me.upFireCost.textContent=ot.isMaxLevel("fire")?"\u6EE1\u7EA7":String(t),Me.btnUpSheep.classList.toggle("poor",n.coins<e),Me.btnUpFire.classList.toggle("poor",n.coins<t);let i=n.boostReady||hi;Me.btnBoost.classList.toggle("ready",i),me.setIcon(Me.boostIco,i?"check":"boost"),Me.boostName.textContent=i?"\u795E\u88C5\u5DF2\u5C31\u7EEA":"\u9EC4\u91D1\u795E\u88C5",Me.boostCta.textContent=i?"\u672C\u5C40\u751F\u6548":lr.isEnabled()?"\u514D\u8D39\u8BD5\u7528":"\u514D\u8D39\u9886\u53D6",Me.boostCta.parentNode.classList.toggle("ad",!i)}function cf(){let n=ot.nextEnergyInSec();Me.hudEnergyTimer.textContent=n>0?Math.floor(n/60)+":"+String(n%60).padStart(2,"0"):""}setInterval(()=>{Me.hudEnergy.textContent=ot.get().energy+"/"+ot.ENERGY_MAX,cf()},1e3);function Wr(n,e,t,i){n=Math.round(n),!(n<=0)&&(ot.addCoins(n),Me.hudCoins.textContent=String(ot.get().coins),e!=null&&me.float("+"+n+" \u91D1\u5E01",e,t,i,"mid gold"),He("coin"))}var Rn=n=>{rr=Math.min(.5,Math.max(rr,n))},Ki=n=>{Yt.fovVel+=n*16};Ae.onMerge=function(n,e){let t=n==="king";ke.pillar(e.x,e.z,t?2.4:1.4,t?14:8,t?1.2:.8),ke.ring(e.x,e.z,Ee.gold,.4,t?7:4,t?.9:.6),ke.burst(e.x,1.2,e.z,t?90:46,[Ee.gold,Ee.gold2,Ee.white],t?10:7,.55,.9,4),He(t?"kingMerge":"merge"),t?(me.callout("\u91D1\u51A0\u7F8A\u738B\u964D\u4E34","\u767E\u7F8A\u5408\u4E00 \xB7 \u6247\u5F62\u5143\u5B9D\u96E8","gold"),Rn(.25),Ki(6),kt.zoom=Math.max(kt.zoom,.35)):(me.float("\u9192\u72EE\u5408\u4F53\uFF01",e.x,2.8,e.z,"big gold"),Rn(.1),Ki(2.5)),jt&&nt.events.push("merge:"+n)};Ae.onSplit=function(n,e){Xe.finale||(ke.burst(e.x,1,e.z,30,[Ee.white,Ee.wool,Ee.gold],6,.5,.6,3),ke.ring(e.x,e.z,Ee.white,.3,2.6,.4),He("puff"),me.float("\u562D\uFF01",e.x,2.4,e.z,"mid"))};function ci(n,e){Qe=Math.max(0,Math.round(n)),Nn>Qe&&(Nn=Qe),Qe>Pi&&(Pi=Qe),Ae.setCount(Qe,Nn,e)}var sn=null,hf=()=>!vs.isFeedFirstScreen;Gn.addEventListener("pointerdown",n=>{if(ps(),me.anyModal())return;let e=vs.isFeedFirstScreen;if(!(De==="idle"&&!Mc())&&(sn={id:n.pointerId,xLast:n.clientX,t0:performance.now(),moved:0,feedTap:e},hf()))try{Gn.setPointerCapture(n.pointerId)}catch{}});Gn.addEventListener("pointermove",n=>{if(!sn||sn.id!==n.pointerId)return;let e=n.clientX-sn.xLast;sn.xLast=n.clientX,sn.moved+=Math.abs(e),hf()&&(De==="run"||De==="battle"||De==="launch")&&(en+=e*(8/Gn.clientWidth)*1.3)});function f_(n){if(!sn||sn.id!==n.pointerId)return;let e=performance.now()-sn.t0;if(sn.moved<12&&e<380&&(De==="run"||De==="battle"||De==="launch")&&(sn.started||sn.feedTap)){let t=n.clientX<Gn.clientWidth/2;if(De==="battle"){let i=yc(Ye);en=kn[Math.max(0,Math.min(2,i+(t?-1:1)))].x}else en=t?-2:2;He("whoosh")}sn=null}Gn.addEventListener("pointerup",f_);Gn.addEventListener("pointercancel",()=>{sn=null});Gn.addEventListener("pointerdown",()=>{sn&&sn.started==null&&(sn.started=De!=="launch")});window.addEventListener("keydown",n=>{if(me.anyModal())return;let e=n.key;if(!(De==="idle"&&[" ","Enter","ArrowUp","ArrowLeft","ArrowRight","a","d"].includes(e)&&(ps(),!Mc()))){if(De==="run")(e==="ArrowLeft"||e==="a"||e==="A")&&(en=-2),(e==="ArrowRight"||e==="d"||e==="D")&&(en=2);else if(De==="battle"){let t=yc(Ye);(e==="ArrowLeft"||e==="a"||e==="A")&&(en=kn[Math.max(0,t-1)].x),(e==="ArrowRight"||e==="d"||e==="D")&&(en=kn[Math.min(2,t+1)].x)}}});function yc(n){let e=0;for(let t=1;t<3;t++)Math.abs(kn[t].x-n)<Math.abs(kn[e].x-n)&&(e=t);return e}function Mc(){return ot.useEnergy()?(De="launch",Zt=0,Me.hint.classList.add("hidden"),Me.bottomBar.classList.add("gone"),Me.stageBanner.classList.remove("show"),vs.isFeedFirstScreen&&vs.unlockFullInteraction(),document.body.classList.remove("feed-first"),ot.get().boostReady&&ot.setBoost(!1),Ql(),Vr(),!0):(ff("\u6311\u6218\u4F53\u529B\u7528\u5B8C\u5566\uFF01\u8865\u5145\u4F53\u529B\u7EE7\u7EED\u51B2\u950B\uFF5E"),!1)}function d_(){De="run",Zt=0,Ae.mode="run",Ae.facing=0,Ae.turning=!0,Ae.forEachUnit((n,e,t,i,s)=>{s.delay=Math.random()*.14}),go=7,Ki(11),me.speedLines(),He("launch"),ke.ring(Ye,-it,Ee.gold,.5,5,.5),ke.burst(Ye,.3,-it+.6,30,[Ee.white,Ee.gold],5,.4,.5,1),jt&&nt.events.push("launch")}function p_(n){let e=Qe,t=lc(n.op,n.v);n.op==="add"?ci(Qe+n.v):n.op==="mul"?(Nn*=n.v,ci(Qe*n.v)):(Nn=Math.ceil(Nn/n.v),ci(Math.ceil(Qe/n.v)));let i=-it;Qe>e?(me.float(t,Ye,3.2,i-2,"big "+(n.kind==="gold"?"gold":"blue")),ke.burst(Ye,1.4,i-1,46,[Ee.blue,Ee.cyan,Ee.gold,Ee.white],8,.5,.8,4),me.flash(n.kind==="gold"?"gold":"blue"),n.op==="mul"&&n.v>=3?(Hr=.09,Ki(9),kt.zoom=.38,Rn(.2),me.speedLines(),He("mulBig"),me.callout("\xD7"+n.v+" \u500D\u589E","\u798F\u7F8A "+e+" \u2192 "+Qe,"gold"),jt&&nt.events.push("mul3")):n.op==="mul"?(Ki(4.5),kt.zoom=Math.max(kt.zoom,.22),Rn(.1),He("gateGood")):He("gateGood")):(me.float(t,Ye,3.2,i-2,"big red"),ke.burst(Ye,1.2,i-1,26,[Ee.red,Ee.orange],6,.45,.6,3),He("gateBad"),me.flash("red"),Rn(.18)),Qe<=0&&Xr(!1)}function m_(n,e){if(n.jelly=Math.max(n.jelly,.6),n.hitCount++,n.op!=="add"){ke.burst(e.x,e.y+.8,-n.row.d+.2,2,[Ee.white,Ee.gold],3,.25,.25,0,.4),He("tink");return}let t=n.v<=0;li.setValue(n,n.v+1),n.flash=.5,ke.burst(e.x,e.y+.8,-n.row.d+.2,3,[Ee.gold,Ee.white],4,.3,.3,1,.5),He("hit",{step:Math.min(9,Math.max(0,Math.floor((n.v+6)/3)))}),n.hitCount%3===0&&me.float("+1",n.x+(Math.random()-.5)*1.4,3.2,-n.row.d,"small"),t&&n.v>0&&(n.jelly=1.6,ke.burst(n.x,1.8,-n.row.d+.2,50,[Ee.blue,Ee.cyan,Ee.gold,Ee.white],8,.55,.9,3),me.float("\u7FFB\u6B63\uFF01",n.x,4.2,-n.row.d,"mid blue"),He("flip"),me.flash("blue"),Rn(.1),Wr(2))}function Sc(n,e){n.alive=!1,n.group.visible=!1;let t=-n.d;ke.burst(n.x,.9,t,46,e?[Ee.gold,Ee.gold2,Ee.red,Ee.white]:[Ee.red,Ee.orange,Ee.gold],8,.55,.9,5),ke.ring(n.x,t,Ee.gold,.4,3,.4),He("barrel"),Rn(.14),e&&(ke.coinRain(n.x,1,t,10,4),Wr(n.maxHp*2,n.x,2.2,t))}function g_(n){if(Qe<=0)return;let e=Gr(),t=hi?2:1,i=Vn>0;if(oi-=n,oi<=0){oi+=e.interval*(i?.7:1),oi<0&&(oi=0);let r=e.perVolley*t;i&&(r=Math.min(6,r*2+1));let a=Math.min(Ae.radius*1.1,.35*(r-1)),o=-it+Math.min(-.3,Ae.frontZ*.5);for(let l=0;l<r;l++){let h=r===1?0:(l/(r-1)-.5)*a*2;ke.spawnBullet({x:Ye+h+(Math.random()-.5)*.1,y:.75+Math.random()*.2,z:o,vz:-34,dmg:e.bulletDmg*t*(i?2:1),crit:i,range:34})}He("shoot")}let s=Ae.tiers;if(s.lions>0&&(ar-=n,ar<=0)){ar+=.42/Math.min(3,Ae.meshes.lion.vis);let r=Math.floor(Math.random()*Ae.meshes.lion.vis),a=Ae.unitWorld("lion",r,new I);ke.spawnBullet({x:a.x,y:1.3,z:a.z-.8,vz:-34*.9,dmg:e.bulletDmg*4*t,big:1,pierce:2,scale:.95,crit:!0,range:38}),He("bigShot",{vol:.5})}if(s.king>0&&(or-=n,or<=0)){or+=.55;let r=Ae.unitWorld("king",0,new I);for(let a=-2;a<=2;a++)ke.spawnBullet({x:r.x,y:2,z:r.z-1.2,vx:a*2.6,vz:-34*.95,dmg:e.bulletDmg*3*t,big:1,pierce:1,scale:.6,crit:!0,range:40})}}function x_(n,e){if(De==="battle"||De==="finale"||De==="win"){let t=Pe.z+1.4*Pe.scale;return n.z<=t?(ke.burst(n.x,n.y,t,n.big?5:2,[Ee.gold,Ee.orange,Ee.white],4,.3,.3,1,.4),Pe.hit(n.big?.06:.02),He("bossHit",{vol:.6}),!0):!1}for(let t of li.rows){if(t.passed)continue;let i=-t.d;if(e>i&&n.z<=i){for(let s of t.gates)if(Math.abs(n.x-s.x)<s.w/2)return m_(s,n),!0}}for(let t of li.barrels){if(!t.alive)continue;let i=-t.d+.75;if(!(!(e>i&&n.z<=i)||Math.abs(n.x-t.x)>.9)&&!(n.hitSet&&n.hitSet.has(t))){if(t.hp-=n.dmg,t.jelly=1,ke.burst(n.x,n.y+.4,i,3,[Ee.gold,Ee.red],4,.3,.3,1,.4),He("hit",{step:1}),t.hp<=0?Sc(t,!0):li.redrawBarrel(t),n.pierce>0){n.pierce--,n.hitSet=n.hitSet||new Set,n.hitSet.add(t);continue}return!0}}return!1}function __(){De="intro",Zt=0,it=zr,en=0,Ae.mode="battle",ke.clearBullets(),me.showBoss(!0),me.setBoss(wn.boss,Pe.hp,Pe.maxHp),Me.vignette.classList.add("on"),He("roar"),Iu(.4,1.2),Pe.hit(.5),Rn(.25),me.callout(wn.boss+"\u73B0\u8EAB","\u8F70\u788E\u91D1\u7532 \xB7 \u8FFD\u91D1\u8272\u7834\u7EFD",""),jt&&nt.events.push("intro")}function v_(){De="battle",Zt=0,Xe.t=0,Xe.cast=0,Xe.weak=null,Xe.dmgAcc=0,Xe.dmgPopT=0,Xe.finale=!1,jt&&nt.events.push("battle")}function y_(){let n=Gr();return .9*Math.pow(Math.max(0,Qe),.85)*n.bulletDmg*(hi?2:1)*(Vn>0?2:1)}var M_=[.75,.5,.25];function bc(n,e,t,i,s){if(!Pe.alive)return;Pe.hp-=n,Pe.hit(.05);let r=Pe.hp/Pe.maxHp;for(;Pe.armorLeft>0&&r<=M_[3-Pe.armorLeft];){let a=Pe.breakArmor();a&&(ke.burst(a.x,a.y,a.z,60,[Ee.gold,Ee.gold2,Ee.white],9,.55,1,4,1.5),ke.coinRain(a.x,a.y,a.z,14,6),He("crack"),Rn(.22),me.float("\u91D1\u7532\u5D29\u843D\uFF01",a.x,a.y+1.4,a.z,"mid gold"))}e!=null&&me.float("-"+Math.round(n),e,t,i,s||"dmg"),me.setBoss(wn.boss,Pe.hp,Pe.maxHp),Pe.hp<=0&&A_()}var Dt=new I,Ri=new I;function S_(n){let e=Gr(),t=Vn>0;oi-=n;let i=Pe.scale,s=()=>Ri.set((Math.random()-.5)*3.2*i,(1.8+Math.random()*3.6)*i,Pe.z+1.2*i);if(oi<=0&&Ae.meshes.white.vis>0){oi+=e.interval*(t?.6:1),oi<0&&(oi=0);let r=Ae.meshes.white.vis,a=Math.min(7,1+Math.floor(r/14))*(hi?2:1);for(let o=0;o<a;o++){Ae.unitWorld("white",Math.floor(Math.random()*r),Dt),s();let l=Ri.sub(Dt.setY(.7)).normalize().multiplyScalar(30);ke.spawnBullet({x:Dt.x,y:.7,z:Dt.z-.3,vx:l.x,vy:l.y,vz:l.z,crit:t,range:60})}He("shoot",{vol:.7})}if(Ae.tiers.lions>0&&(ar-=n,ar<=0)){ar+=.36/Math.min(3,Ae.meshes.lion.vis),Ae.unitWorld("lion",Math.floor(Math.random()*Ae.meshes.lion.vis),Dt),s();let r=Ri.sub(Dt.setY(1.3)).normalize().multiplyScalar(28);ke.spawnBullet({x:Dt.x,y:1.3,z:Dt.z-.6,vx:r.x,vy:r.y,vz:r.z,big:1,scale:.95,crit:!0,range:60}),He("bigShot",{vol:.45})}if(Ae.tiers.king>0&&(or-=n,or<=0)){or+=.5,Ae.unitWorld("king",0,Dt);for(let r=-2;r<=2;r++){s(),Ri.x=r*1.1*i;let a=Ri.sub(Dt.setY(2)).normalize().multiplyScalar(28);ke.spawnBullet({x:Dt.x,y:2,z:Dt.z-1,vx:a.x,vy:a.y,vz:a.z,big:1,scale:.6,crit:!0,range:60})}}}function b_(){let n=yc(Ye),e=[0,1,2].filter(i=>i!==n),t=jt&&nt.forceLane!=null?nt.forceLane:e[Math.floor(Math.random()*e.length)];Xe.weak={lane:t,t:0,perfectZone:!1},Pe.cast(kn[t].part),He("telegraph"),ke.weak.group.visible=!0,ke.weak.group.position.set(kn[t].x,0,-it+Ae.frontZ-2.6),rf?me.callout(kn[t].name,"","gold low"):(rf=!0,me.callout("\u6ED1\u5411\u91D1\u8272\u7834\u7EFD","\u91D1\u73AF\u6536\u62E2\u65F6\u7AD9\u8FDB\u5708\u5185 \xB7 \u6B63\u4E2D\u5FC3\u5224\u5B8C\u7F8E","low")),jt&&nt.events.push("weak:"+t)}function E_(){let n=Xe.weak;Xe.weak=null,ke.weak.group.visible=!1,Pe.showWeak(null);let e=kn[n.lane],t=Math.abs(Ye-e.x),i=Pe.anchorWorld(e.part,new I);if(t<=ms){let s=t<=no,r=Gr(),a=(.08*Pe.maxHp+Qe*.6*r.bulletDmg)*(s?2:1)*(hi?1.5:1);Pe.stagger(),Hr=.12,Rn(s?.45:.3),Ki(s?10:6),kt.zoom=s?.4:.26,me.flash("gold"),me.speedLines(),He(s?"perfect":"weakHit"),me.callout(s?"\u5B8C\u7F8E\u7834\u7EFD":"\u7834\u7EFD",s?"\u4F24\u5BB3 \xD72 \xB7 \u5168\u519B\u91D1\u8272\u8D2F\u901A\u66B4\u51FB":"\u6253\u65AD\u65BD\u6CD5 \xB7 \u5168\u519B\u66B4\u51FB","gold"),ke.burst(i.x,i.y,i.z,s?140:80,[Ee.gold,Ee.gold2,Ee.white,Ee.orange],s?13:10,.7,1.1,5,1),ke.coinRain(i.x,i.y,i.z,s?46:22,s?9:6),ke.ring(e.x,-it,Ee.gold,.5,s?9:6,.6),Vn=Math.max(Vn,s?2.6:1.6),me.crit(!0,s?"\u5B8C\u7F8E\u7834\u7EFD \xB7 \u5168\u519B\u91D1\u8272\u8D2F\u901A\u66B4\u51FB":"\u5168\u519B\u91D1\u8272\u8D2F\u901A\u66B4\u51FB"),Ae.forEachUnit((o,l,h)=>{if(Math.random()>.35)return;let c=Ri.copy(i).sub(Dt.set(l,1,h)).normalize().multiplyScalar(36);ke.spawnBullet({x:l,y:1,z:h,vx:c.x,vy:c.y,vz:c.z,big:1,scale:o==="white"?.55:.9,crit:!0,range:60})}),bc(a,i.x,i.y+1,i.z,"dmg crit"),Wr(s?12:5),jt&&nt.events.push(s?"perfect":"hit")}else{Pe.taunt();let s=Math.min(3,Math.max(1,Math.round(Qe*.05)));ke.ring(0,Pe.z+2,Ee.red,1,14,.7),He("taunt"),Rn(.2),me.float("\u563F\u563F\uFF5E",i.x,i.y+1.5,i.z,"mid red");for(let r=0;r<s;r++)Ae.unitWorld("white",Math.max(0,Ae.meshes.white.vis-1-r),Dt),Ae.fly("white",Dt.setY(.4),Ri.set(Dt.x+(Math.random()-.5)*8,0,Dt.z+6),{dur:.7,arc:3,spin:10,fall:!0});ci(Qe-s),me.float("-"+s,Ye,2.4,-it,"mid red"),Qe<=0&&Xr(!0),jt&&nt.events.push("miss")}}function w_(){De="finale",Zt=0,Xe.finale=!0,Xe.chargeT=0,Xe.finaleTake=Math.max(1,Math.ceil(Qe/40)),me.callout("\u5168\u519B\u51B2\u950B","\u798F\u7F8A\u5316\u4F5C\u5143\u5B9D\u70AE\u5F39\u8F70\u5411\u5E74\u517D","gold"),He("launch"),Ki(5),jt&&nt.events.push("finale")}function T_(n){let e=Gr();for(Xe.chargeT-=n;Xe.chargeT<=0&&Qe>0&&Pe.alive;){Xe.chargeT+=1/30;let t=Math.min(Xe.finaleTake,Qe),i=Ae.tiers,s=i.king&&Qe-t<140?"king":i.lions&&Math.random()<.2?"lion":"white",r=Ae.meshes[s].vis;r>0?Ae.unitWorld(s,Math.floor(Math.random()*r),Dt):Dt.set(Ye,0,-it);let a=Ri.set((Math.random()-.5)*3*Pe.scale,(1.8+Math.random()*3)*Pe.scale,Pe.z+1.3*Pe.scale),o=t*e.sheepDmg*(hi?2:1)*(Vn>0?2:1),l=Nn>0;ci(Qe-t,{quiet:!0}),Ae.fly(s==="king"?"king":s==="lion"?"lion":"white",Dt.setY(.3),a,{dur:.42+Math.random()*.1,arc:2.8,spin:9,gold:l,onArrive:h=>{ke.burst(h.to.x,h.to.y,h.to.z,10,[Ee.gold,Ee.white,Ee.orange],7,.4,.5,2),Rn(.06),He("bossHit"),bc(o,h.to.x,h.to.y+.6,h.to.z)}}),He("pop",{step:Math.min(9,Math.floor(Zt*6))})}Qe<=0&&!Ae.flying()&&Pe.alive&&De==="finale"&&Xr(!0)}function A_(){if(De==="win")return;De="win",Zt=0,Xe.weak=null,ke.weak.group.visible=!1,Pe.die(),He("explode"),setTimeout(()=>He("win"),420),Hr=.15,Rn(.5),Ki(8),kt.zoom=.32,me.flash("gold");let n=Dt.set(0,3*Pe.scale,Pe.z);ke.burst(n.x,n.y,n.z,220,[Ee.gold,Ee.gold2,Ee.red,Ee.white,Ee.orange],16,.8,1.6,6,2),ke.coinRain(n.x,n.y,n.z,120,10),ke.ring(0,Pe.z,Ee.gold,1,16,.9),ke.pillar(0,Pe.z,3,16,1.2),me.crit(!1),Ae.mode="idle",Ae.facing=Math.PI,Ae.turning=!1,ot.refundEnergy(),ot.recordSheep(Pi),ys=60+Wn*40+Math.min(200,Pi),_o=!1,me.callout("\u5927\u83B7\u5168\u80DC",wn.boss+"\u88AB\u8F70\u788E\u4E86","gold"),jt&&nt.events.push("win"),setTimeout(R_,1700)}function Xr(n){De==="fail"||De==="win"||(De="fail",Zt=0,kr=n,Qe=0,Nn=0,Ae.setCount(0,0,{quiet:!0}),Xe.weak=null,ke.weak.group.visible=!1,Pe.showWeak(null),me.crit(!1),He("fail"),n&&Pe.taunt(),ot.recordSheep(Pi),jt&&nt.events.push("fail"),setTimeout(C_,n?900:500))}function R_(){Me.winTitle.textContent="\u7B2C "+Wn+" \u5173 \xB7 "+wn.boss+"\u88AB\u8F70\u788E\uFF01",Me.winSheep.textContent=String(Pi),Me.winReward.textContent="+"+ys,Me.tripleAmount.textContent="+"+ys*3,Me.btnTriple.disabled=!1,Me.btnSingle.disabled=!1,me.open(Me.modalWin)}function C_(){let n=Math.max(0,Pe.hp/Pe.maxHp);kr?(Me.failTitle.textContent="\u5DEE\u4E00\u70B9\u70B9\uFF01",Me.failDesc.innerHTML=wn.boss+"\u4EC5\u5269 <b>"+Math.max(1,Math.ceil(n*100))+"%</b> \u8840\u91CF<br>\u518D\u6765\u4E00\u6CE2\u5C31\u80FD\u8F70\u788E\u5B83\uFF5E"):(Me.failTitle.textContent="\u798F\u7F8A\u519B\u56E2\u88AB\u6253\u6563\u4E86",Me.failDesc.innerHTML="\u8D1F\u53F7\u95E8\u592A\u51F6\uFF01\u5148\u5C04\u7FFB\u7EA2\u95E8\u518D\u51B2\u8FC7\u53BB<br>\u5DF2\u51B2\u5230 <b>"+Math.round(it/zr*100)+"%</b> \u8DEF\u7A0B"),Me.btnRevive.classList.toggle("hidden",vc),me.open(Me.modalFail)}function uf(){me.close(Me.modalWin),ot.setStage(Wn+1),vo(Wn+1)}Me.btnSingle.addEventListener("click",()=>{He("click"),Me.btnSingle.disabled=Me.btnTriple.disabled=!0,_o=!0,Wr(ys),He("upgrade"),uf()});Me.btnTriple.addEventListener("click",()=>{He("click"),Me.btnTriple.disabled=!0,lr.showRewarded("triple_coins",()=>{_o=!0,Wr(ys*3),He("upgrade"),me.toast("\u66B4\u51FB\u5230\u8D26 +"+ys*3+" \u538B\u5C81\u91D1\u5E01\uFF01"),uf()},()=>{Me.btnTriple.disabled=!1,me.toast("\u770B\u5B8C\u624D\u80FD\u9886 3 \u500D\u54E6\uFF5E")})});Me.btnPoster.addEventListener("click",()=>{He("click");let n={p:vt.position.clone(),q:vt.quaternion.clone(),fov:vt.fov};vt.position.set(Ye,3.1,-it+7.8),vt.lookAt(Ye,1.8,-it-5),vt.fov=50,vt.updateProjectionMatrix(),vt.updateMatrixWorld();let e=Ci.toneMappingExposure,t=kt.bloom.strength;Ci.toneMappingExposure=e*.78,kt.bloom.strength=t*.5,kt.render(),Ci.toneMappingExposure=e,kt.bloom.strength=t;let i=document.createElement("canvas");i.width=Gn.width,i.height=Gn.height,i.getContext("2d").drawImage(Gn,0,0),vt.position.copy(n.p),vt.quaternion.copy(n.q),vt.fov=n.fov,vt.updateProjectionMatrix();let s=ot.get(),r=Math.max(Pi,s.bestSheep||0);Me.posterImg.src=fc.render({stage:Wn,maxSheep:r,coins:s.coins+(_o?0:ys),title:fc.titleFor(r),snapshot:i}),me.open(Me.modalPoster)});Me.btnSavePoster.addEventListener("click",()=>{He("click");let n=vs.saveImageDataUrl(Me.posterImg.src,"2027\u7F8A\u5E74\u6218\u7EE9\u5361-\u7B2C"+Wn+"\u5173.png");me.toast(n===!1?"\u4FDD\u5B58\u5931\u8D25\uFF0C\u53EF\u957F\u6309\u56FE\u7247\u4FDD\u5B58":"\u6218\u7EE9\u5361\u5DF2\u4FDD\u5B58\uFF0C\u5FEB\u53BB\u6652\u56FE\uFF01")});Me.btnClosePoster.addEventListener("click",()=>{He("click"),me.close(Me.modalPoster)});Me.btnRevive.addEventListener("click",()=>{He("click"),lr.showRewarded("revive",()=>{me.close(Me.modalFail),P_()},()=>me.toast("\u770B\u5B8C\u624D\u80FD\u7A7A\u964D\u795E\u7F8A\u54E6\uFF5E"))});Me.btnRetry.addEventListener("click",()=>{He("click"),me.close(Me.modalFail),vo(Wn)});function P_(){vc=!0,Nn=to,ci(to,{instant:!0}),Vn=3,me.crit(!0,"\u5168\u519B\u91D1\u8272\u8D2F\u901A\u66B4\u51FB \xD72"),He("revive"),me.flash("gold"),Rn(.25),ke.pillar(Ye,-it,2.2,12,1),ke.burst(Ye,1,-it,70,[Ee.gold,Ee.white,Ee.gold2],9,.55,1,6),me.float("+"+to+" \u9EC4\u91D1\u795E\u7F8A",Ye,3,-it-1,"big gold"),li.barrels.forEach(n=>{n.alive&&n.d>it&&n.d<it+40&&Sc(n,!0)}),kr?(De="battle",Xe.t=0,Xe.cast=0,Xe.finale=!1,Ae.mode="battle",Ae.facing=0):De="run",Zt=0}function ff(n){Me.energyDesc.textContent=n||"\u4F53\u529B\u7528\u4E8E\u5F00\u542F\u6311\u6218\uFF0C\u6BCF 6 \u5206\u949F\u81EA\u52A8\u56DE\u590D 1 \u70B9\u3002",me.open(Me.modalEnergy)}Me.hudEnergyBtn.addEventListener("click",()=>{ps(),He("click"),ff("\u8865\u5145\u4F53\u529B\uFF0C\u7EE7\u7EED\u51B2\u51FB\u5E74\u517D\u5927\u5B9D\u7BB1\uFF01")});Me.btnEnergyAd.addEventListener("click",()=>{He("click"),lr.showRewarded("extra_energy",()=>{ot.addEnergy(3),me.close(Me.modalEnergy),Vr(),He("upgrade"),me.toast("\u4F53\u529B +3 \u5DF2\u5230\u8D26\uFF01")},()=>me.toast("\u770B\u5B8C\u624D\u80FD\u8865\u5145\u4F53\u529B\u54E6\uFF5E"))});Me.btnEnergyClose.addEventListener("click",()=>{He("click"),me.close(Me.modalEnergy)});function df(n){if(ps(),De!=="idle")return;if(ot.isMaxLevel(n)){me.toast("\u5DF2\u7ECF\u6EE1\u7EA7\u5566\uFF01");return}let e=ot.upgradeCost(n);if(!ot.upgrade(n)){He("tink"),me.toast("\u538B\u5C81\u91D1\u5E01\u4E0D\u8DB3\uFF0C\u8FD8\u5DEE "+(e-ot.get().coins));return}He("upgrade"),n==="sheep"?(ci(Qe+2),me.float("+2 \u798F\u7F8A",Ye,2.6,-it,"mid blue"),ke.burst(Ye,1,-it,24,[Ee.white,Ee.gold],5,.4,.7,3)):(me.float("\u706B\u529B\u5347\u7EA7\uFF01",Ye,2.6,-it,"mid gold"),ke.burst(Ye,1.2,-it-.5,30,[Ee.gold,Ee.gold2,Ee.white],6,.45,.7,4)),Vr()}Me.btnUpSheep.addEventListener("click",()=>df("sheep"));Me.btnUpFire.addEventListener("click",()=>df("fire"));Me.btnBoost.addEventListener("click",()=>{if(ps(),He("click"),De==="idle"){if(hi||ot.get().boostReady){me.toast("\u9EC4\u91D1\u795E\u88C5\u5DF2\u5C31\u7EEA\uFF0C\u70B9\u5C4F\u5E55\u51B2\u950B\uFF01");return}lr.showRewarded("start_boost",()=>{ot.setBoost(!0),hi=!0,Nn+=Dr,ci(Qe+Dr),He("revive"),me.flash("gold"),me.float("+12 \u9EC4\u91D1\u795E\u7F8A",Ye,3,-it,"big gold"),ke.burst(Ye,1,-it,50,[Ee.gold,Ee.white,Ee.gold2],8,.5,1,5),Vr()},()=>me.toast("\u770B\u5B8C\u624D\u80FD\u9886\u53D6\u795E\u88C5\u54E6\uFF5E"))}});Me.btnMute.addEventListener("click",()=>{ps();let n=!Uu();jl(n),ot.setMuted(n),me.setIcon(Me.muteIco,n?"gongOff":"gong")});ot.get().muted&&(jl(!0),me.setIcon(Me.muteIco,"gongOff"));Me.hintText.textContent=vs.isFeedFirstScreen?"\u70B9\u51FB\u5C4F\u5E55 \xB7 \u798F\u7F8A\u51B2\u950B\uFF01":"\u6309\u4F4F\u5DE6\u53F3\u62D6\u52A8 \xB7 \u51B2\u950B\uFF01";function I_(n){it+=11*n;let e=4-.25-Ae.radius;en=Math.max(-e,Math.min(e,en)),Ye+=(en-Ye)*Math.min(1,n*12),g_(n);for(let t of li.rows){if(t.passed||it+.3<t.d)continue;t.passed=!0;let i=null,s=999;for(let r of t.gates){let a=Math.abs(Ye-r.x);a<=r.w/2+.25&&a<s&&(i=r,s=a)}if(i){if(i.used=!0,p_(i),De!=="run")return}else me.float("\u9519\u8FC7~",Ye,2.4,-t.d,"small")}for(let t of li.barrels)if(t.alive&&it-Ae.frontZ*.6>=t.d-.8&&Math.abs(Ye-t.x)<.75+Ae.radius*.6){let i=Math.ceil(t.hp);if(Sc(t,!1),ci(Qe-i),me.float("-"+i,Ye,2.6,-it-1,"big red"),He("gateBad"),me.flash("red"),Qe<=0){Xr(!1);return}}me.setProgress(it/zr),it>=zr&&__()}function L_(n){Xe.t+=n;let e=3.3;en=Math.max(-e,Math.min(e,en)),Ye+=(en-Ye)*Math.min(1,n*12),S_(n);let t=y_()*n;if(Xe.dmgAcc+=t,Xe.dmgPopT-=n,Xe.dmgPopT<=0&&Xe.dmgAcc>0){Xe.dmgPopT=.16;let i=Xe.dmgAcc;Xe.dmgAcc=0;let s=Pe.scale;if(bc(i,(Math.random()-.5)*3*s,(2.5+Math.random()*3)*s,Pe.z+1.5*s,Vn>0?"dmg crit":"dmg"),De!=="battle")return}if(!Xe.weak&&Xe.cast<io.length&&Xe.t>=io[Xe.cast]&&(Xe.cast++,b_()),Xe.weak){let i=Xe.weak;i.t+=n;let s=Math.min(1,i.t/tc),r=kn[i.lane],a=Math.abs(Ye-r.x);i.perfectZone=a<=no;let o=a<=ms,l=ms+(3.4-ms)*(1-s)*(1-s),h=ke.weak;h.group.position.set(r.x,0,-it+Ae.frontZ-2.6),h.outer.scale.set(l,1,l),h.outer.material.opacity=.5+s*.5,h.hitZone.scale.set(ms,1,ms),h.hitZone.material.opacity=o?.42+Math.sin(Zt*30)*.08:.2;let c=no*(i.perfectZone?1.12+Math.sin(Zt*40)*.06:1);if(h.perfect.scale.set(c,1,c),h.perfect.material.color.setRGB(i.perfectZone?2.2:1.4,i.perfectZone?2:1.2,i.perfectZone?1.3:.8),h.beam.scale.set(3.2,7.5,1),h.beam.position.z=-3.2,Pe.showWeak(r.part,1-s,i.perfectZone),i.t>=tc&&(E_(),De!=="battle"))return}!Xe.weak&&Xe.cast>=io.length&&Xe.t>=Fu&&w_()}function U_(n,e){let t=Pe.scale,i=Dt,s=Ri,r=5;if(De==="idle")i.set(Math.sin(e*.45)*.25,6.4-Yt.dip,11.2),s.set(0,.8,-12),r=8;else if(De==="launch"||De==="run"||De==="fail"&&!kr)i.set(Ye*.32,6.4-Yt.dip,-it+11.2),s.set(Ye*.22,.8,-it-12),r=9;else if(De==="intro"){let l=Math.min(1,Zt/.85);i.set(-1.3+l*.3,4.6*t-.3+l*.2,-it+6.2-l*1.4),s.set(0,4.1*t,Pe.z),r=5}else i.set(Ye*.3,8.6,-it+11.8),s.set(Ye*.1,2*t,Pe.z+1.5),De==="win"&&(i.set(Math.sin(Zt*.4)*2.4,6.2,-it+9.6-Math.min(2,Zt)),s.set(0,2.2,Pe.z+2)),r=4;let a=1-Math.exp(-n*r);Yt.pos.lerp(i,a),Yt.look.lerp(s,a);let o=-70*Yt.fovKick-11*Yt.fovVel;Yt.fovVel+=o*n,Yt.fovKick+=Yt.fovVel*n,vt.fov=of+(vt.userData.fovAdj||0)+Yt.fovKick,vt.updateProjectionMatrix(),vt.position.copy(Yt.pos),rr>.001&&(vt.position.x+=(Math.random()-.5)*rr,vt.position.y+=(Math.random()-.5)*rr,rr*=Math.pow(.002,n)),vt.lookAt(Yt.look),vt.updateMatrixWorld()}var xc=performance.now(),af=0,po=0,mc=0,mo=0;function pf(n){requestAnimationFrame(pf);let e=Math.min(.05,(n-xc)/1e3);xc=n,jt&&nt.fixedDt&&(e=nt.fixedDt),h_||(po+=e,mc++,po>2&&(po/mc>1/45?mo++:mo=0,mo>=1&&kt.quality>0&&(kt.setQuality(kt.quality-1),mo=0),po=mc=0));let t=e*u_*(jt?nt.speed:1);jt&&nt.paused&&(t=0),Hr>0&&(Hr-=e,t=0),af+=t;let i=af;if(Zt+=t,gc+=t,Vn>0&&(Vn-=t,Vn<=0&&De!=="idle"&&me.crit(!1)),jt&&(nt.avgDt=(nt.avgDt||e)*.95+e*.05,nt.tick(t)),De==="launch"){let r=Math.min(1,Zt/.09);Ae.squash=1-.22*r,Yt.dip=.3*r,Zt>=.09&&d_()}else{let r=-260*(Ae.squash-1)-14*go;go+=r*t,Ae.squash+=go*t,Yt.dip*=Math.pow(.001,t)}De==="run"?I_(t):De==="intro"?(Ye+=(0-Ye)*Math.min(1,t*6),Zt>=.85&&v_()):De==="battle"?L_(t):De==="finale"&&T_(t),Ae.x=Ye,Ae.z=-it,Ae.lean=De==="run"?Math.min(.12,Math.abs(en-Ye)*.05):0,Ae.update(t,i),ke.moveBullets(t,x_),ke.update(t),Pe.update(t,i),kt.zoom*=Math.pow(.02,t),kt.zoom<.004&&(kt.zoom=0),U_(t>0?t:e*1e-4,i),xo.update(i,vt),li.update(t,i,gc,vt),Pe.faceCamera(vt),me.setCount(Qe);let s=Ae.tiers.king?3.4:Ae.tiers.lions?2.6:1.7;me.placeBadge(Ye,s,-it+Ae.frontZ*.4,Qe>0&&De!=="win"&&De!=="intro"),kt.render()}var nt={events:[],speed:1,paused:!1,autopilot:!1,perfect:!0,fixedDt:0,forceLane:null,freezeOn:null,freezeDelay:0,freezeT:-1,state:()=>({bt:+Xe.t.toFixed(2),fps:Math.round(1/Math.max(.001,nt.avgDt||.016)),phase:De,stage:Wn,n:Qe,runD:it,squadX:Ye,hp:Pe.hp,maxHp:Pe.maxHp,tiers:Ae.tiers,quality:kt.quality,events:nt.events.slice(-12)}),tick(n){if(nt.freezeT>=0&&(nt.freezeT-=n,nt.freezeT<0&&(nt.paused=!0)),nt.freezeOn&&nt.events.some(e=>e.startsWith(nt.freezeOn))&&nt.freezeT<0&&!nt.paused&&(nt.freezeT=nt.freezeDelay,nt.freezeOn=null),!!nt.autopilot){if(De==="run"){let e=li.rows.find(t=>!t.passed&&t.d>it-.3);if(e){let t=e.gates[0],i=-1e9;for(let s of e.gates){let r=s.op==="add"?Qe+s.v+6:s.op==="mul"?Qe*s.v:Qe/s.v;r>i&&(i=r,t=s)}en=t.x}}else if(De==="battle"&&Xe.weak){let e=kn[Xe.weak.lane];nt.perfect&&(en=e.x)}}},start(){De==="idle"&&Mc()},build(n){vo(n)},kill(){Xr(De==="battle")},audio:()=>Lu(),bossInfo:()=>({hp:Pe.hp,max:Pe.maxHp,n:Qe,maxSheepRun:Pi}),freeze(n,e){nt.freezeOn=n,nt.freezeDelay=e||0},setN(n){ci(n)}};jt&&(window.__qa=nt);vo(Wn);requestAnimationFrame(n=>{xc=n,pf(n)});setTimeout(()=>Pu(),60);})();
