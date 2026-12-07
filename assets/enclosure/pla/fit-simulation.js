var X$="179",l8={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},d8={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},K$=0,lQ=1,U$=2;var dQ=1,G$=2,U8=3,m8=0,p0=1,y0=2,u8=0,F6=1,mQ=2,uQ=3,cQ=4,q$=5,x9=100,E$=101,N$=102,O$=103,F$=104,R$=200,k$=201,M$=202,D$=203,L$=204,V$=205,z$=206,B$=207,C$=208,_$=209,w$=210,I$=211,P$=212,T$=213,A$=214,R7=0,k7=1,M7=2,R6=3,D7=4,L7=5,V7=6,z7=7,S$=0,j$=1,y$=2,w8=0,v$=1,f$=2,h$=3,b$=4,x$=5,g$=6,p$=7;var g9=301,G9=302,B7=303,C7=304,k6=306,p9=1000,_7=1001,w7=1002,I8=1003,I7=1004;var q9=1005;var $8=1006,l9=1007;var P8=1008;var c8=1009,l$=1010,d$=1011,M6=1012,nQ=1013,d9=1014,n8=1015,D6=1016,sQ=1017,oQ=1018,m9=1020,m$=35902,u$=1021,c$=1022,G8=1023,P7=1026,L6=1027,n$=1028,iQ=1029,s$=1030,aQ=1031;var rQ=1033,T7=33776,A7=33777,S7=33778,j7=33779,tQ=35840,eQ=35841,JZ=35842,QZ=35843,ZZ=36196,WZ=37492,$Z=37496,HZ=37808,YZ=37809,XZ=37810,KZ=37811,UZ=37812,GZ=37813,qZ=37814,EZ=37815,NZ=37816,OZ=37817,FZ=37818,RZ=37819,kZ=37820,MZ=37821,y7=36492,DZ=36494,LZ=36495,o$=36283,VZ=36284,zZ=36285,BZ=36286;var CZ=2300,v7=2301;var _Z=0,V6=1,u9=2;var i$=3201;var a$=0,r$=1,E9="",q8="srgb",T0="srgb-linear",wZ="linear",$0="srgb";var t$=512,e$=513,JH=514,IZ=515,QH=516,ZH=517,WH=518,$H=519;var PZ="300 es",TZ=2000;class T8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return!1;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return;let W=Z[J];if(W!==void 0){let $=W.indexOf(Q);if($!==-1)W.splice($,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let Z=Q[J.type];if(Z!==void 0){J.target=this;let W=Z.slice(0);for(let $=0,H=W.length;$<H;$++)W[$].call(this,J);J.target=null}}}var C0=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_W=1234567,N6=Math.PI/180,X9=180/Math.PI;function Z8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(C0[J&255]+C0[J>>8&255]+C0[J>>16&255]+C0[J>>24&255]+"-"+C0[Q&255]+C0[Q>>8&255]+"-"+C0[Q>>16&15|64]+C0[Q>>24&255]+"-"+C0[Z&63|128]+C0[Z>>8&255]+"-"+C0[Z>>16&255]+C0[Z>>24&255]+C0[W&255]+C0[W>>8&255]+C0[W>>16&255]+C0[W>>24&255]).toLowerCase()}function xJ(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function AZ(J,Q){return(J%Q+Q)%Q}function dY(J,Q,Z,W,$){return W+(J-Q)*($-W)/(Z-Q)}function mY(J,Q,Z){if(J!==Q)return(Z-J)/(Q-J);else return 0}function O6(J,Q,Z){return(1-Z)*J+Z*Q}function uY(J,Q,Z,W){return O6(J,Q,1-Math.exp(-Z*W))}function cY(J,Q=1){return Q-Math.abs(AZ(J,Q*2)-Q)}function nY(J,Q,Z){if(J<=Q)return 0;if(J>=Z)return 1;return J=(J-Q)/(Z-Q),J*J*(3-2*J)}function sY(J,Q,Z){if(J<=Q)return 0;if(J>=Z)return 1;return J=(J-Q)/(Z-Q),J*J*J*(J*(J*6-15)+10)}function oY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function iY(J,Q){return J+Math.random()*(Q-J)}function aY(J){return J*(0.5-Math.random())}function rY(J){if(J!==void 0)_W=J;let Q=_W+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function tY(J){return J*N6}function eY(J){return J*X9}function JX(J){return(J&J-1)===0&&J!==0}function QX(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function ZX(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function WX(J,Q,Z,W,$){let{cos:H,sin:X}=Math,Y=H(Z/2),K=X(Z/2),U=H((Q+W)/2),G=X((Q+W)/2),q=H((Q-W)/2),E=X((Q-W)/2),F=H((W-Q)/2),k=X((W-Q)/2);switch($){case"XYX":J.set(Y*G,K*q,K*E,Y*U);break;case"YZY":J.set(K*E,Y*G,K*q,Y*U);break;case"ZXZ":J.set(K*q,K*E,Y*G,Y*U);break;case"XZX":J.set(Y*G,K*k,K*F,Y*U);break;case"YXY":J.set(K*F,Y*G,K*k,Y*U);break;case"ZYZ":J.set(K*k,K*F,Y*G,Y*U);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+$)}}function Q8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function aJ(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var z6={DEG2RAD:N6,RAD2DEG:X9,generateUUID:Z8,clamp:xJ,euclideanModulo:AZ,mapLinear:dY,inverseLerp:mY,lerp:O6,damp:uY,pingpong:cY,smoothstep:nY,smootherstep:sY,randInt:oY,randFloat:iY,randFloatSpread:aY,seededRandom:rY,degToRad:tY,radToDeg:eY,isPowerOfTwo:JX,ceilPowerOfTwo:QX,floorPowerOfTwo:ZX,setQuaternionFromProperEuler:WX,normalize:aJ,denormalize:Q8};class PJ{constructor(J=0,Q=0){PJ.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*Z+W[6],this.y=W[1]*Q+W[4]*Z+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=xJ(this.x,J.x,Q.x),this.y=xJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=xJ(this.x,J,Q),this.y=xJ(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(xJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(xJ(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),W=Math.sin(Q),$=this.x-J.x,H=this.y-J.y;return this.x=$*Z-H*W+J.x,this.y=$*W+H*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class v0{constructor(J=0,Q=0,Z=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=W}static slerpFlat(J,Q,Z,W,$,H,X){let Y=Z[W+0],K=Z[W+1],U=Z[W+2],G=Z[W+3],q=$[H+0],E=$[H+1],F=$[H+2],k=$[H+3];if(X===0){J[Q+0]=Y,J[Q+1]=K,J[Q+2]=U,J[Q+3]=G;return}if(X===1){J[Q+0]=q,J[Q+1]=E,J[Q+2]=F,J[Q+3]=k;return}if(G!==k||Y!==q||K!==E||U!==F){let M=1-X,N=Y*q+K*E+U*F+G*k,O=N>=0?1:-1,C=1-N*N;if(C>Number.EPSILON){let _=Math.sqrt(C),v=Math.atan2(_,N*O);M=Math.sin(M*v)/_,X=Math.sin(X*v)/_}let L=X*O;if(Y=Y*M+q*L,K=K*M+E*L,U=U*M+F*L,G=G*M+k*L,M===1-X){let _=1/Math.sqrt(Y*Y+K*K+U*U+G*G);Y*=_,K*=_,U*=_,G*=_}}J[Q]=Y,J[Q+1]=K,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,Z,W,$,H){let X=Z[W],Y=Z[W+1],K=Z[W+2],U=Z[W+3],G=$[H],q=$[H+1],E=$[H+2],F=$[H+3];return J[Q]=X*F+U*G+Y*E-K*q,J[Q+1]=Y*F+U*q+K*G-X*E,J[Q+2]=K*F+U*E+X*q-Y*G,J[Q+3]=U*F-X*G-Y*q-K*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,W){return this._x=J,this._y=Q,this._z=Z,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:W,_z:$,_order:H}=J,X=Math.cos,Y=Math.sin,K=X(Z/2),U=X(W/2),G=X($/2),q=Y(Z/2),E=Y(W/2),F=Y($/2);switch(H){case"XYZ":this._x=q*U*G+K*E*F,this._y=K*E*G-q*U*F,this._z=K*U*F+q*E*G,this._w=K*U*G-q*E*F;break;case"YXZ":this._x=q*U*G+K*E*F,this._y=K*E*G-q*U*F,this._z=K*U*F-q*E*G,this._w=K*U*G+q*E*F;break;case"ZXY":this._x=q*U*G-K*E*F,this._y=K*E*G+q*U*F,this._z=K*U*F+q*E*G,this._w=K*U*G-q*E*F;break;case"ZYX":this._x=q*U*G-K*E*F,this._y=K*E*G+q*U*F,this._z=K*U*F-q*E*G,this._w=K*U*G+q*E*F;break;case"YZX":this._x=q*U*G+K*E*F,this._y=K*E*G+q*U*F,this._z=K*U*F-q*E*G,this._w=K*U*G-q*E*F;break;case"XZY":this._x=q*U*G-K*E*F,this._y=K*E*G-q*U*F,this._z=K*U*F+q*E*G,this._w=K*U*G+q*E*F;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+H)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,W=Math.sin(Z);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],W=Q[4],$=Q[8],H=Q[1],X=Q[5],Y=Q[9],K=Q[2],U=Q[6],G=Q[10],q=Z+X+G;if(q>0){let E=0.5/Math.sqrt(q+1);this._w=0.25/E,this._x=(U-Y)*E,this._y=($-K)*E,this._z=(H-W)*E}else if(Z>X&&Z>G){let E=2*Math.sqrt(1+Z-X-G);this._w=(U-Y)/E,this._x=0.25*E,this._y=(W+H)/E,this._z=($+K)/E}else if(X>G){let E=2*Math.sqrt(1+X-Z-G);this._w=($-K)/E,this._x=(W+H)/E,this._y=0.25*E,this._z=(Y+U)/E}else{let E=2*Math.sqrt(1+G-Z-X);this._w=(H-W)/E,this._x=($+K)/E,this._y=(Y+U)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<0.00000001)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(xJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let W=Math.min(1,Q/Z);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:W,_z:$,_w:H}=J,X=Q._x,Y=Q._y,K=Q._z,U=Q._w;return this._x=Z*U+H*X+W*K-$*Y,this._y=W*U+H*Y+$*X-Z*K,this._z=$*U+H*K+Z*Y-W*X,this._w=H*U-Z*X-W*Y-$*K,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let Z=this._x,W=this._y,$=this._z,H=this._w,X=H*J._w+Z*J._x+W*J._y+$*J._z;if(X<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,X=-X;else this.copy(J);if(X>=1)return this._w=H,this._x=Z,this._y=W,this._z=$,this;let Y=1-X*X;if(Y<=Number.EPSILON){let E=1-Q;return this._w=E*H+Q*this._w,this._x=E*Z+Q*this._x,this._y=E*W+Q*this._y,this._z=E*$+Q*this._z,this.normalize(),this}let K=Math.sqrt(Y),U=Math.atan2(K,X),G=Math.sin((1-Q)*U)/K,q=Math.sin(Q*U)/K;return this._w=H*G+this._w*q,this._x=Z*G+this._x*q,this._y=W*G+this._y*q,this._z=$*G+this._z*q,this._onChangeCallback(),this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),W=Math.sqrt(1-Z),$=Math.sqrt(Z);return this.set(W*Math.sin(J),W*Math.cos(J),$*Math.sin(Q),$*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(J=0,Q=0,Z=0){A.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(wW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(wW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,W=this.z,$=J.elements;return this.x=$[0]*Q+$[3]*Z+$[6]*W,this.y=$[1]*Q+$[4]*Z+$[7]*W,this.z=$[2]*Q+$[5]*Z+$[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,W=this.z,$=J.elements,H=1/($[3]*Q+$[7]*Z+$[11]*W+$[15]);return this.x=($[0]*Q+$[4]*Z+$[8]*W+$[12])*H,this.y=($[1]*Q+$[5]*Z+$[9]*W+$[13])*H,this.z=($[2]*Q+$[6]*Z+$[10]*W+$[14])*H,this}applyQuaternion(J){let Q=this.x,Z=this.y,W=this.z,$=J.x,H=J.y,X=J.z,Y=J.w,K=2*(H*W-X*Z),U=2*(X*Q-$*W),G=2*($*Z-H*Q);return this.x=Q+Y*K+H*G-X*U,this.y=Z+Y*U+X*K-$*G,this.z=W+Y*G+$*U-H*K,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,W=this.z,$=J.elements;return this.x=$[0]*Q+$[4]*Z+$[8]*W,this.y=$[1]*Q+$[5]*Z+$[9]*W,this.z=$[2]*Q+$[6]*Z+$[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=xJ(this.x,J.x,Q.x),this.y=xJ(this.y,J.y,Q.y),this.z=xJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=xJ(this.x,J,Q),this.y=xJ(this.y,J,Q),this.z=xJ(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(xJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:W,z:$}=J,H=Q.x,X=Q.y,Y=Q.z;return this.x=W*Y-$*X,this.y=$*H-Z*Y,this.z=Z*X-W*H,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return NQ.copy(this).projectOnVector(J),this.sub(NQ)}reflect(J){return this.sub(NQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(xJ(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,W=this.z-J.z;return Q*Q+Z*Z+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let W=Math.sin(Q)*J;return this.x=W*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=W*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var NQ=new A,wW=new v0;class fJ{constructor(J,Q,Z,W,$,H,X,Y,K){if(fJ.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,W,$,H,X,Y,K)}set(J,Q,Z,W,$,H,X,Y,K){let U=this.elements;return U[0]=J,U[1]=W,U[2]=X,U[3]=Q,U[4]=$,U[5]=Y,U[6]=Z,U[7]=H,U[8]=K,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,W=Q.elements,$=this.elements,H=Z[0],X=Z[3],Y=Z[6],K=Z[1],U=Z[4],G=Z[7],q=Z[2],E=Z[5],F=Z[8],k=W[0],M=W[3],N=W[6],O=W[1],C=W[4],L=W[7],_=W[2],v=W[5],w=W[8];return $[0]=H*k+X*O+Y*_,$[3]=H*M+X*C+Y*v,$[6]=H*N+X*L+Y*w,$[1]=K*k+U*O+G*_,$[4]=K*M+U*C+G*v,$[7]=K*N+U*L+G*w,$[2]=q*k+E*O+F*_,$[5]=q*M+E*C+F*v,$[8]=q*N+E*L+F*w,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],$=J[3],H=J[4],X=J[5],Y=J[6],K=J[7],U=J[8];return Q*H*U-Q*X*K-Z*$*U+Z*X*Y+W*$*K-W*H*Y}invert(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],$=J[3],H=J[4],X=J[5],Y=J[6],K=J[7],U=J[8],G=U*H-X*K,q=X*Y-U*$,E=K*$-H*Y,F=Q*G+Z*q+W*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let k=1/F;return J[0]=G*k,J[1]=(W*K-U*Z)*k,J[2]=(X*Z-W*H)*k,J[3]=q*k,J[4]=(U*Q-W*Y)*k,J[5]=(W*$-X*Q)*k,J[6]=E*k,J[7]=(Z*Y-K*Q)*k,J[8]=(H*Q-Z*$)*k,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,W,$,H,X){let Y=Math.cos($),K=Math.sin($);return this.set(Z*Y,Z*K,-Z*(Y*H+K*X)+H+J,-W*K,W*Y,-W*(-K*H+Y*X)+X+Q,0,0,1),this}scale(J,Q){return this.premultiply(OQ.makeScale(J,Q)),this}rotate(J){return this.premultiply(OQ.makeRotation(-J)),this}translate(J,Q){return this.premultiply(OQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let W=0;W<9;W++)if(Q[W]!==Z[W])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var OQ=new fJ;function SZ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function b9(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function HH(){let J=b9("canvas");return J.style.display="block",J}var IW={};function K9(J){if(J in IW)return;IW[J]=!0,console.warn(J)}function YH(J,Q,Z){return new Promise(function(W,$){function H(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:$();break;case J.TIMEOUT_EXPIRED:setTimeout(H,Z);break;default:W()}}setTimeout(H,Z)})}var PW=new fJ().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),TW=new fJ().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function $X(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,H,X){if(this.enabled===!1||H===X||!H||!X)return $;if(this.spaces[H].transfer==="srgb")$.r=B8($.r),$.g=B8($.g),$.b=B8($.b);if(this.spaces[H].primaries!==this.spaces[X].primaries)$.applyMatrix3(this.spaces[H].toXYZ),$.applyMatrix3(this.spaces[X].fromXYZ);if(this.spaces[X].transfer==="srgb")$.r=h9($.r),$.g=h9($.g),$.b=h9($.b);return $},workingToColorSpace:function($,H){return this.convert($,this.workingColorSpace,H)},colorSpaceToWorking:function($,H){return this.convert($,H,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getLuminanceCoefficients:function($,H=this.workingColorSpace){return $.fromArray(this.spaces[H].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,H,X){return $.copy(this.spaces[H].toXYZ).multiply(this.spaces[X].fromXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function($,H){return K9("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),J.workingToColorSpace($,H)},toWorkingColorSpace:function($,H){return K9("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),J.colorSpaceToWorking($,H)}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:PW,fromXYZ:TW,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:PW,fromXYZ:TW,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var lJ=$X();function B8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function h9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var z9;class jZ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(z9===void 0)z9=b9("canvas");z9.width=J.width,z9.height=J.height;let W=z9.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);Z=z9}return Z.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=b9("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let W=Z.getImageData(0,0,J.width,J.height),$=W.data;for(let H=0;H<$.length;H++)$[H]=B8($[H]/255)*255;return Z.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(B8(Q[Z]/255)*255);else Q[Z]=B8(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var HX=0;class B6{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:HX++}),this.uuid=Z8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(Q instanceof VideoFrame)J.set(Q.displayHeight,Q.displayWidth,0);else if(Q!==null)J.set(Q.width,Q.height,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},W=this.data;if(W!==null){let $;if(Array.isArray(W)){$=[];for(let H=0,X=W.length;H<X;H++)if(W[H].isDataTexture)$.push(FQ(W[H].image));else $.push(FQ(W[H]))}else $=FQ(W);Z.url=$}if(!Q)J.images[this.uuid]=Z;return Z}}function FQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return jZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var YX=0,RQ=new A;class E0 extends T8{constructor(J=E0.DEFAULT_IMAGE,Q=E0.DEFAULT_MAPPING,Z=1001,W=1001,$=1006,H=1008,X=1023,Y=1009,K=E0.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:YX++}),this.uuid=Z8(),this.name="",this.source=new B6(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=W,this.magFilter=$,this.minFilter=H,this.anisotropy=K,this.format=X,this.internalFormat=null,this.type=Y,this.offset=new PJ(0,0),this.repeat=new PJ(1,1),this.center=new PJ(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fJ,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(RQ).x}get height(){return this.source.getSize(RQ).y}get depth(){return this.source.getSize(RQ).z}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let Z=J[Q];if(Z===void 0){console.warn(`THREE.Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&Z&&(W.isVector2&&Z.isVector2))W.copy(Z);else if(W&&Z&&(W.isVector3&&Z.isVector3))W.copy(Z);else if(W&&Z&&(W.isMatrix3&&Z.isMatrix3))W.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}E0.DEFAULT_IMAGE=null;E0.DEFAULT_MAPPING=300;E0.DEFAULT_ANISOTROPY=1;class sJ{constructor(J=0,Q=0,Z=0,W=1){sJ.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=Z,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,W){return this.x=J,this.y=Q,this.z=Z,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,W=this.z,$=this.w,H=J.elements;return this.x=H[0]*Q+H[4]*Z+H[8]*W+H[12]*$,this.y=H[1]*Q+H[5]*Z+H[9]*W+H[13]*$,this.z=H[2]*Q+H[6]*Z+H[10]*W+H[14]*$,this.w=H[3]*Q+H[7]*Z+H[11]*W+H[15]*$,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,W,$,H=0.01,X=0.1,Y=J.elements,K=Y[0],U=Y[4],G=Y[8],q=Y[1],E=Y[5],F=Y[9],k=Y[2],M=Y[6],N=Y[10];if(Math.abs(U-q)<0.01&&Math.abs(G-k)<0.01&&Math.abs(F-M)<0.01){if(Math.abs(U+q)<0.1&&Math.abs(G+k)<0.1&&Math.abs(F+M)<0.1&&Math.abs(K+E+N-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let C=(K+1)/2,L=(E+1)/2,_=(N+1)/2,v=(U+q)/4,w=(G+k)/4,T=(F+M)/4;if(C>L&&C>_)if(C<0.01)Z=0,W=0.707106781,$=0.707106781;else Z=Math.sqrt(C),W=v/Z,$=w/Z;else if(L>_)if(L<0.01)Z=0.707106781,W=0,$=0.707106781;else W=Math.sqrt(L),Z=v/W,$=T/W;else if(_<0.01)Z=0.707106781,W=0.707106781,$=0;else $=Math.sqrt(_),Z=w/$,W=T/$;return this.set(Z,W,$,Q),this}let O=Math.sqrt((M-F)*(M-F)+(G-k)*(G-k)+(q-U)*(q-U));if(Math.abs(O)<0.001)O=1;return this.x=(M-F)/O,this.y=(G-k)/O,this.z=(q-U)/O,this.w=Math.acos((K+E+N-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=xJ(this.x,J.x,Q.x),this.y=xJ(this.y,J.y,Q.y),this.z=xJ(this.z,J.z,Q.z),this.w=xJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=xJ(this.x,J,Q),this.y=xJ(this.y,J,Q),this.z=xJ(this.z,J,Q),this.w=xJ(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(xJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yZ extends T8{constructor(J=1,Q=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},Z),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=Z.depth,this.scissor=new sJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new sJ(0,0,J,Q);let W={width:J,height:Q,depth:Z.depth},$=new E0(W);this.textures=[];let H=Z.count;for(let X=0;X<H;X++)this.textures[X]=$.clone(),this.textures[X].isRenderTargetTexture=!0,this.textures[X].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let W=0,$=this.textures.length;W<$;W++)this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=Z,this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,Z=J.textures.length;Q<Z;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new B6(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class A8 extends yZ{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class f7 extends E0{constructor(J=null,Q=1,Z=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class vZ extends E0{constructor(J=null,Q=1,Z=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class i0{constructor(J=new A(1/0,1/0,1/0),Q=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(r0.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(r0.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=r0.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let $=Z.getAttribute("position");if(Q===!0&&$!==void 0&&J.isInstancedMesh!==!0)for(let H=0,X=$.count;H<X;H++){if(J.isMesh===!0)J.getVertexPosition(H,r0);else r0.fromBufferAttribute($,H);r0.applyMatrix4(J.matrixWorld),this.expandByPoint(r0)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();u6.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();u6.copy(Z.boundingBox)}u6.applyMatrix4(J.matrixWorld),this.union(u6)}}let W=J.children;for(let $=0,H=W.length;$<H;$++)this.expandByObject(W[$],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,r0),r0.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(H6),c6.subVectors(this.max,H6),B9.subVectors(J.a,H6),C9.subVectors(J.b,H6),_9.subVectors(J.c,H6),f8.subVectors(C9,B9),h8.subVectors(_9,C9),W9.subVectors(B9,_9);let Q=[0,-f8.z,f8.y,0,-h8.z,h8.y,0,-W9.z,W9.y,f8.z,0,-f8.x,h8.z,0,-h8.x,W9.z,0,-W9.x,-f8.y,f8.x,0,-h8.y,h8.x,0,-W9.y,W9.x,0];if(!kQ(Q,B9,C9,_9,c6))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!kQ(Q,B9,C9,_9,c6))return!1;return n6.crossVectors(f8,h8),Q=[n6.x,n6.y,n6.z],kQ(Q,B9,C9,_9,c6)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,r0).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(r0).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return k8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),k8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),k8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),k8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),k8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),k8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),k8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),k8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(k8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var k8=[new A,new A,new A,new A,new A,new A,new A,new A],r0=new A,u6=new i0,B9=new A,C9=new A,_9=new A,f8=new A,h8=new A,W9=new A,H6=new A,c6=new A,n6=new A,$9=new A;function kQ(J,Q,Z,W,$){for(let H=0,X=J.length-3;H<=X;H+=3){$9.fromArray(J,H);let Y=$.x*Math.abs($9.x)+$.y*Math.abs($9.y)+$.z*Math.abs($9.z),K=Q.dot($9),U=Z.dot($9),G=W.dot($9);if(Math.max(-Math.max(K,U,G),Math.min(K,U,G))>Y)return!1}return!0}var XX=new i0,Y6=new A,MQ=new A;class l0{constructor(J=new A,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else XX.setFromPoints(J).getCenter(Z);let W=0;for(let $=0,H=J.length;$<H;$++)W=Math.max(W,Z.distanceToSquared(J[$]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;Y6.subVectors(J,this.center);let Q=Y6.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),W=(Z-this.radius)*0.5;this.center.addScaledVector(Y6,W/Z),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else MQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(Y6.copy(J.center).add(MQ)),this.expandByPoint(Y6.copy(J.center).sub(MQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var M8=new A,DQ=new A,s6=new A,b8=new A,LQ=new A,o6=new A,VQ=new A;class s8{constructor(J=new A,Q=new A(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,M8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=M8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return M8.copy(this.origin).addScaledVector(this.direction,Q),M8.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,W){DQ.copy(J).add(Q).multiplyScalar(0.5),s6.copy(Q).sub(J).normalize(),b8.copy(this.origin).sub(DQ);let $=J.distanceTo(Q)*0.5,H=-this.direction.dot(s6),X=b8.dot(this.direction),Y=-b8.dot(s6),K=b8.lengthSq(),U=Math.abs(1-H*H),G,q,E,F;if(U>0)if(G=H*Y-X,q=H*X-Y,F=$*U,G>=0)if(q>=-F)if(q<=F){let k=1/U;G*=k,q*=k,E=G*(G+H*q+2*X)+q*(H*G+q+2*Y)+K}else q=$,G=Math.max(0,-(H*q+X)),E=-G*G+q*(q+2*Y)+K;else q=-$,G=Math.max(0,-(H*q+X)),E=-G*G+q*(q+2*Y)+K;else if(q<=-F)G=Math.max(0,-(-H*$+X)),q=G>0?-$:Math.min(Math.max(-$,-Y),$),E=-G*G+q*(q+2*Y)+K;else if(q<=F)G=0,q=Math.min(Math.max(-$,-Y),$),E=q*(q+2*Y)+K;else G=Math.max(0,-(H*$+X)),q=G>0?$:Math.min(Math.max(-$,-Y),$),E=-G*G+q*(q+2*Y)+K;else q=H>0?-$:$,G=Math.max(0,-(H*q+X)),E=-G*G+q*(q+2*Y)+K;if(Z)Z.copy(this.origin).addScaledVector(this.direction,G);if(W)W.copy(DQ).addScaledVector(s6,q);return E}intersectSphere(J,Q){M8.subVectors(J.center,this.origin);let Z=M8.dot(this.direction),W=M8.dot(M8)-Z*Z,$=J.radius*J.radius;if(W>$)return null;let H=Math.sqrt($-W),X=Z-H,Y=Z+H;if(Y<0)return null;if(X<0)return this.at(Y,Q);return this.at(X,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,W,$,H,X,Y,K=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,q=this.origin;if(K>=0)Z=(J.min.x-q.x)*K,W=(J.max.x-q.x)*K;else Z=(J.max.x-q.x)*K,W=(J.min.x-q.x)*K;if(U>=0)$=(J.min.y-q.y)*U,H=(J.max.y-q.y)*U;else $=(J.max.y-q.y)*U,H=(J.min.y-q.y)*U;if(Z>H||$>W)return null;if($>Z||isNaN(Z))Z=$;if(H<W||isNaN(W))W=H;if(G>=0)X=(J.min.z-q.z)*G,Y=(J.max.z-q.z)*G;else X=(J.max.z-q.z)*G,Y=(J.min.z-q.z)*G;if(Z>Y||X>W)return null;if(X>Z||Z!==Z)Z=X;if(Y<W||W!==W)W=Y;if(W<0)return null;return this.at(Z>=0?Z:W,Q)}intersectsBox(J){return this.intersectBox(J,M8)!==null}intersectTriangle(J,Q,Z,W,$){LQ.subVectors(Q,J),o6.subVectors(Z,J),VQ.crossVectors(LQ,o6);let H=this.direction.dot(VQ),X;if(H>0){if(W)return null;X=1}else if(H<0)X=-1,H=-H;else return null;b8.subVectors(this.origin,J);let Y=X*this.direction.dot(o6.crossVectors(b8,o6));if(Y<0)return null;let K=X*this.direction.dot(LQ.cross(b8));if(K<0)return null;if(Y+K>H)return null;let U=-X*b8.dot(VQ);if(U<0)return null;return this.at(U/H,$)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vJ{constructor(J,Q,Z,W,$,H,X,Y,K,U,G,q,E,F,k,M){if(vJ.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,W,$,H,X,Y,K,U,G,q,E,F,k,M)}set(J,Q,Z,W,$,H,X,Y,K,U,G,q,E,F,k,M){let N=this.elements;return N[0]=J,N[4]=Q,N[8]=Z,N[12]=W,N[1]=$,N[5]=H,N[9]=X,N[13]=Y,N[2]=K,N[6]=U,N[10]=G,N[14]=q,N[3]=E,N[7]=F,N[11]=k,N[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vJ().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,Z=J.elements,W=1/w9.setFromMatrixColumn(J,0).length(),$=1/w9.setFromMatrixColumn(J,1).length(),H=1/w9.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*W,Q[1]=Z[1]*W,Q[2]=Z[2]*W,Q[3]=0,Q[4]=Z[4]*$,Q[5]=Z[5]*$,Q[6]=Z[6]*$,Q[7]=0,Q[8]=Z[8]*H,Q[9]=Z[9]*H,Q[10]=Z[10]*H,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,W=J.y,$=J.z,H=Math.cos(Z),X=Math.sin(Z),Y=Math.cos(W),K=Math.sin(W),U=Math.cos($),G=Math.sin($);if(J.order==="XYZ"){let q=H*U,E=H*G,F=X*U,k=X*G;Q[0]=Y*U,Q[4]=-Y*G,Q[8]=K,Q[1]=E+F*K,Q[5]=q-k*K,Q[9]=-X*Y,Q[2]=k-q*K,Q[6]=F+E*K,Q[10]=H*Y}else if(J.order==="YXZ"){let q=Y*U,E=Y*G,F=K*U,k=K*G;Q[0]=q+k*X,Q[4]=F*X-E,Q[8]=H*K,Q[1]=H*G,Q[5]=H*U,Q[9]=-X,Q[2]=E*X-F,Q[6]=k+q*X,Q[10]=H*Y}else if(J.order==="ZXY"){let q=Y*U,E=Y*G,F=K*U,k=K*G;Q[0]=q-k*X,Q[4]=-H*G,Q[8]=F+E*X,Q[1]=E+F*X,Q[5]=H*U,Q[9]=k-q*X,Q[2]=-H*K,Q[6]=X,Q[10]=H*Y}else if(J.order==="ZYX"){let q=H*U,E=H*G,F=X*U,k=X*G;Q[0]=Y*U,Q[4]=F*K-E,Q[8]=q*K+k,Q[1]=Y*G,Q[5]=k*K+q,Q[9]=E*K-F,Q[2]=-K,Q[6]=X*Y,Q[10]=H*Y}else if(J.order==="YZX"){let q=H*Y,E=H*K,F=X*Y,k=X*K;Q[0]=Y*U,Q[4]=k-q*G,Q[8]=F*G+E,Q[1]=G,Q[5]=H*U,Q[9]=-X*U,Q[2]=-K*U,Q[6]=E*G+F,Q[10]=q-k*G}else if(J.order==="XZY"){let q=H*Y,E=H*K,F=X*Y,k=X*K;Q[0]=Y*U,Q[4]=-G,Q[8]=K*U,Q[1]=q*G+k,Q[5]=H*U,Q[9]=E*G-F,Q[2]=F*G-E,Q[6]=X*U,Q[10]=k*G+q}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(KX,J,UX)}lookAt(J,Q,Z){let W=this.elements;if(x0.subVectors(J,Q),x0.lengthSq()===0)x0.z=1;if(x0.normalize(),x8.crossVectors(Z,x0),x8.lengthSq()===0){if(Math.abs(Z.z)===1)x0.x+=0.0001;else x0.z+=0.0001;x0.normalize(),x8.crossVectors(Z,x0)}return x8.normalize(),i6.crossVectors(x0,x8),W[0]=x8.x,W[4]=i6.x,W[8]=x0.x,W[1]=x8.y,W[5]=i6.y,W[9]=x0.y,W[2]=x8.z,W[6]=i6.z,W[10]=x0.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,W=Q.elements,$=this.elements,H=Z[0],X=Z[4],Y=Z[8],K=Z[12],U=Z[1],G=Z[5],q=Z[9],E=Z[13],F=Z[2],k=Z[6],M=Z[10],N=Z[14],O=Z[3],C=Z[7],L=Z[11],_=Z[15],v=W[0],w=W[4],T=W[8],x=W[12],z=W[1],V=W[5],j=W[9],m=W[13],l=W[2],c=W[6],i=W[10],u=W[14],r=W[3],g=W[7],WJ=W[11],UJ=W[15];return $[0]=H*v+X*z+Y*l+K*r,$[4]=H*w+X*V+Y*c+K*g,$[8]=H*T+X*j+Y*i+K*WJ,$[12]=H*x+X*m+Y*u+K*UJ,$[1]=U*v+G*z+q*l+E*r,$[5]=U*w+G*V+q*c+E*g,$[9]=U*T+G*j+q*i+E*WJ,$[13]=U*x+G*m+q*u+E*UJ,$[2]=F*v+k*z+M*l+N*r,$[6]=F*w+k*V+M*c+N*g,$[10]=F*T+k*j+M*i+N*WJ,$[14]=F*x+k*m+M*u+N*UJ,$[3]=O*v+C*z+L*l+_*r,$[7]=O*w+C*V+L*c+_*g,$[11]=O*T+C*j+L*i+_*WJ,$[15]=O*x+C*m+L*u+_*UJ,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],W=J[8],$=J[12],H=J[1],X=J[5],Y=J[9],K=J[13],U=J[2],G=J[6],q=J[10],E=J[14],F=J[3],k=J[7],M=J[11],N=J[15];return F*(+$*Y*G-W*K*G-$*X*q+Z*K*q+W*X*E-Z*Y*E)+k*(+Q*Y*E-Q*K*q+$*H*q-W*H*E+W*K*U-$*Y*U)+M*(+Q*K*G-Q*X*E-$*H*G+Z*H*E+$*X*U-Z*K*U)+N*(-W*X*U-Q*Y*G+Q*X*q+W*H*G-Z*H*q+Z*Y*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],$=J[3],H=J[4],X=J[5],Y=J[6],K=J[7],U=J[8],G=J[9],q=J[10],E=J[11],F=J[12],k=J[13],M=J[14],N=J[15],O=G*M*K-k*q*K+k*Y*E-X*M*E-G*Y*N+X*q*N,C=F*q*K-U*M*K-F*Y*E+H*M*E+U*Y*N-H*q*N,L=U*k*K-F*G*K+F*X*E-H*k*E-U*X*N+H*G*N,_=F*G*Y-U*k*Y-F*X*q+H*k*q+U*X*M-H*G*M,v=Q*O+Z*C+W*L+$*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/v;return J[0]=O*w,J[1]=(k*q*$-G*M*$-k*W*E+Z*M*E+G*W*N-Z*q*N)*w,J[2]=(X*M*$-k*Y*$+k*W*K-Z*M*K-X*W*N+Z*Y*N)*w,J[3]=(G*Y*$-X*q*$-G*W*K+Z*q*K+X*W*E-Z*Y*E)*w,J[4]=C*w,J[5]=(U*M*$-F*q*$+F*W*E-Q*M*E-U*W*N+Q*q*N)*w,J[6]=(F*Y*$-H*M*$-F*W*K+Q*M*K+H*W*N-Q*Y*N)*w,J[7]=(H*q*$-U*Y*$+U*W*K-Q*q*K-H*W*E+Q*Y*E)*w,J[8]=L*w,J[9]=(F*G*$-U*k*$-F*Z*E+Q*k*E+U*Z*N-Q*G*N)*w,J[10]=(H*k*$-F*X*$+F*Z*K-Q*k*K-H*Z*N+Q*X*N)*w,J[11]=(U*X*$-H*G*$-U*Z*K+Q*G*K+H*Z*E-Q*X*E)*w,J[12]=_*w,J[13]=(U*k*W-F*G*W+F*Z*q-Q*k*q-U*Z*M+Q*G*M)*w,J[14]=(F*X*W-H*k*W-F*Z*Y+Q*k*Y+H*Z*M-Q*X*M)*w,J[15]=(H*G*W-U*X*W+U*Z*Y-Q*G*Y-H*Z*q+Q*X*q)*w,this}scale(J){let Q=this.elements,Z=J.x,W=J.y,$=J.z;return Q[0]*=Z,Q[4]*=W,Q[8]*=$,Q[1]*=Z,Q[5]*=W,Q[9]*=$,Q[2]*=Z,Q[6]*=W,Q[10]*=$,Q[3]*=Z,Q[7]*=W,Q[11]*=$,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,W))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),W=Math.sin(Q),$=1-Z,H=J.x,X=J.y,Y=J.z,K=$*H,U=$*X;return this.set(K*H+Z,K*X-W*Y,K*Y+W*X,0,K*X+W*Y,U*X+Z,U*Y-W*H,0,K*Y-W*X,U*Y+W*H,$*Y*Y+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,W,$,H){return this.set(1,Z,$,0,J,1,H,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,Z){let W=this.elements,$=Q._x,H=Q._y,X=Q._z,Y=Q._w,K=$+$,U=H+H,G=X+X,q=$*K,E=$*U,F=$*G,k=H*U,M=H*G,N=X*G,O=Y*K,C=Y*U,L=Y*G,_=Z.x,v=Z.y,w=Z.z;return W[0]=(1-(k+N))*_,W[1]=(E+L)*_,W[2]=(F-C)*_,W[3]=0,W[4]=(E-L)*v,W[5]=(1-(q+N))*v,W[6]=(M+O)*v,W[7]=0,W[8]=(F+C)*w,W[9]=(M-O)*w,W[10]=(1-(q+k))*w,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,Z){let W=this.elements,$=w9.set(W[0],W[1],W[2]).length(),H=w9.set(W[4],W[5],W[6]).length(),X=w9.set(W[8],W[9],W[10]).length();if(this.determinant()<0)$=-$;J.x=W[12],J.y=W[13],J.z=W[14],t0.copy(this);let K=1/$,U=1/H,G=1/X;return t0.elements[0]*=K,t0.elements[1]*=K,t0.elements[2]*=K,t0.elements[4]*=U,t0.elements[5]*=U,t0.elements[6]*=U,t0.elements[8]*=G,t0.elements[9]*=G,t0.elements[10]*=G,Q.setFromRotationMatrix(t0),Z.x=$,Z.y=H,Z.z=X,this}makePerspective(J,Q,Z,W,$,H,X=2000,Y=!1){let K=this.elements,U=2*$/(Q-J),G=2*$/(Z-W),q=(Q+J)/(Q-J),E=(Z+W)/(Z-W),F,k;if(Y)F=$/(H-$),k=H*$/(H-$);else if(X===2000)F=-(H+$)/(H-$),k=-2*H*$/(H-$);else if(X===2001)F=-H/(H-$),k=-H*$/(H-$);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return K[0]=U,K[4]=0,K[8]=q,K[12]=0,K[1]=0,K[5]=G,K[9]=E,K[13]=0,K[2]=0,K[6]=0,K[10]=F,K[14]=k,K[3]=0,K[7]=0,K[11]=-1,K[15]=0,this}makeOrthographic(J,Q,Z,W,$,H,X=2000,Y=!1){let K=this.elements,U=2/(Q-J),G=2/(Z-W),q=-(Q+J)/(Q-J),E=-(Z+W)/(Z-W),F,k;if(Y)F=1/(H-$),k=H/(H-$);else if(X===2000)F=-2/(H-$),k=-(H+$)/(H-$);else if(X===2001)F=-1/(H-$),k=-$/(H-$);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return K[0]=U,K[4]=0,K[8]=0,K[12]=q,K[1]=0,K[5]=G,K[9]=0,K[13]=E,K[2]=0,K[6]=0,K[10]=F,K[14]=k,K[3]=0,K[7]=0,K[11]=0,K[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let W=0;W<16;W++)if(Q[W]!==Z[W])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var w9=new A,t0=new vJ,KX=new A(0,0,0),UX=new A(1,1,1),x8=new A,i6=new A,x0=new A,AW=new vJ,SW=new v0;class W8{constructor(J=0,Q=0,Z=0,W=W8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,W=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let W=J.elements,$=W[0],H=W[4],X=W[8],Y=W[1],K=W[5],U=W[9],G=W[2],q=W[6],E=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(xJ(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,E),this._z=Math.atan2(-H,$);else this._x=Math.atan2(q,K),this._z=0;break;case"YXZ":if(this._x=Math.asin(-xJ(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(X,E),this._z=Math.atan2(Y,K);else this._y=Math.atan2(-G,$),this._z=0;break;case"ZXY":if(this._x=Math.asin(xJ(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-G,E),this._z=Math.atan2(-H,K);else this._y=0,this._z=Math.atan2(Y,$);break;case"ZYX":if(this._y=Math.asin(-xJ(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(q,E),this._z=Math.atan2(Y,$);else this._x=0,this._z=Math.atan2(-H,K);break;case"YZX":if(this._z=Math.asin(xJ(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,K),this._y=Math.atan2(-G,$);else this._x=0,this._y=Math.atan2(X,E);break;case"XZY":if(this._z=Math.asin(-xJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(q,K),this._y=Math.atan2(X,$);else this._x=Math.atan2(-U,E),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return AW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(AW,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return SW.setFromEuler(this),this.setFromQuaternion(SW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}W8.DEFAULT_ORDER="XYZ";class h7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var GX=0,jW=new A,I9=new v0,D8=new vJ,a6=new A,X6=new A,qX=new A,EX=new v0,yW=new A(1,0,0),vW=new A(0,1,0),fW=new A(0,0,1),hW={type:"added"},NX={type:"removed"},P9={type:"childadded",child:null},zQ={type:"childremoved",child:null};class W0 extends T8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:GX++}),this.uuid=Z8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=W0.DEFAULT_UP.clone();let J=new A,Q=new W8,Z=new v0,W=new A(1,1,1);function $(){Z.setFromEuler(Q,!1)}function H(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange($),Z._onChange(H),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new vJ},normalMatrix:{value:new fJ}}),this.matrix=new vJ,this.matrixWorld=new vJ,this.matrixAutoUpdate=W0.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=W0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new h7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return I9.setFromAxisAngle(J,Q),this.quaternion.multiply(I9),this}rotateOnWorldAxis(J,Q){return I9.setFromAxisAngle(J,Q),this.quaternion.premultiply(I9),this}rotateX(J){return this.rotateOnAxis(yW,J)}rotateY(J){return this.rotateOnAxis(vW,J)}rotateZ(J){return this.rotateOnAxis(fW,J)}translateOnAxis(J,Q){return jW.copy(J).applyQuaternion(this.quaternion),this.position.add(jW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(yW,J)}translateY(J){return this.translateOnAxis(vW,J)}translateZ(J){return this.translateOnAxis(fW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(D8.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)a6.copy(J);else a6.set(J,Q,Z);let W=this.parent;if(this.updateWorldMatrix(!0,!1),X6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)D8.lookAt(X6,a6,this.up);else D8.lookAt(a6,X6,this.up);if(this.quaternion.setFromRotationMatrix(D8),W)D8.extractRotation(W.matrixWorld),I9.setFromRotationMatrix(D8),this.quaternion.premultiply(I9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(hW),P9.child=J,this.dispatchEvent(P9),P9.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(NX),zQ.child=J,this.dispatchEvent(zQ),zQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),D8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),D8.multiply(J.parent.matrixWorld);return J.applyMatrix4(D8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(hW),P9.child=J,this.dispatchEvent(P9),P9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,W=this.children.length;Z<W;Z++){let H=this.children[Z].getObjectByProperty(J,Q);if(H!==void 0)return H}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let W=this.children;for(let $=0,H=W.length;$<H;$++)W[$].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X6,J,qX),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X6,EX,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let Z=this.parent;if(J===!0&&Z!==null)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let W=this.children;for(let $=0,H=W.length;$<H;$++)W[$].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,this.name!=="")W.name=this.name;if(this.castShadow===!0)W.castShadow=!0;if(this.receiveShadow===!0)W.receiveShadow=!0;if(this.visible===!1)W.visible=!1;if(this.frustumCulled===!1)W.frustumCulled=!1;if(this.renderOrder!==0)W.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.matrixAutoUpdate===!1)W.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((X)=>({...X,boundingBox:X.boundingBox?X.boundingBox.toJSON():void 0,boundingSphere:X.boundingSphere?X.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((X)=>({...X})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function $(X,Y){if(X[Y.uuid]===void 0)X[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=$(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let Y=X.shapes;if(Array.isArray(Y))for(let K=0,U=Y.length;K<U;K++){let G=Y[K];$(J.shapes,G)}else $(J.shapes,Y)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)$(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let Y=0,K=this.material.length;Y<K;Y++)X.push($(J.materials,this.material[Y]));W.material=X}else W.material=$(J.materials,this.material);if(this.children.length>0){W.children=[];for(let X=0;X<this.children.length;X++)W.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let X=0;X<this.animations.length;X++){let Y=this.animations[X];W.animations.push($(J.animations,Y))}}if(Q){let X=H(J.geometries),Y=H(J.materials),K=H(J.textures),U=H(J.images),G=H(J.shapes),q=H(J.skeletons),E=H(J.animations),F=H(J.nodes);if(X.length>0)Z.geometries=X;if(Y.length>0)Z.materials=Y;if(K.length>0)Z.textures=K;if(U.length>0)Z.images=U;if(G.length>0)Z.shapes=G;if(q.length>0)Z.skeletons=q;if(E.length>0)Z.animations=E;if(F.length>0)Z.nodes=F}return Z.object=W,Z;function H(X){let Y=[];for(let K in X){let U=X[K];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let W=J.children[Z];this.add(W.clone())}return this}}W0.DEFAULT_UP=new A(0,1,0);W0.DEFAULT_MATRIX_AUTO_UPDATE=!0;W0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var e0=new A,L8=new A,BQ=new A,V8=new A,T9=new A,A9=new A,bW=new A,CQ=new A,_Q=new A,wQ=new A,IQ=new sJ,PQ=new sJ,TQ=new sJ;class o0{constructor(J=new A,Q=new A,Z=new A){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,W){W.subVectors(Z,Q),e0.subVectors(J,Q),W.cross(e0);let $=W.lengthSq();if($>0)return W.multiplyScalar(1/Math.sqrt($));return W.set(0,0,0)}static getBarycoord(J,Q,Z,W,$){e0.subVectors(W,Q),L8.subVectors(Z,Q),BQ.subVectors(J,Q);let H=e0.dot(e0),X=e0.dot(L8),Y=e0.dot(BQ),K=L8.dot(L8),U=L8.dot(BQ),G=H*K-X*X;if(G===0)return $.set(0,0,0),null;let q=1/G,E=(K*Y-X*U)*q,F=(H*U-X*Y)*q;return $.set(1-E-F,F,E)}static containsPoint(J,Q,Z,W){if(this.getBarycoord(J,Q,Z,W,V8)===null)return!1;return V8.x>=0&&V8.y>=0&&V8.x+V8.y<=1}static getInterpolation(J,Q,Z,W,$,H,X,Y){if(this.getBarycoord(J,Q,Z,W,V8)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector($,V8.x),Y.addScaledVector(H,V8.y),Y.addScaledVector(X,V8.z),Y}static getInterpolatedAttribute(J,Q,Z,W,$,H){return IQ.setScalar(0),PQ.setScalar(0),TQ.setScalar(0),IQ.fromBufferAttribute(J,Q),PQ.fromBufferAttribute(J,Z),TQ.fromBufferAttribute(J,W),H.setScalar(0),H.addScaledVector(IQ,$.x),H.addScaledVector(PQ,$.y),H.addScaledVector(TQ,$.z),H}static isFrontFacing(J,Q,Z,W){return e0.subVectors(Z,Q),L8.subVectors(J,Q),e0.cross(L8).dot(W)<0?!0:!1}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,W){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,Z,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return e0.subVectors(this.c,this.b),L8.subVectors(this.a,this.b),e0.cross(L8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return o0.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return o0.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,W,$){return o0.getInterpolation(J,this.a,this.b,this.c,Q,Z,W,$)}containsPoint(J){return o0.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return o0.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,W=this.b,$=this.c,H,X;T9.subVectors(W,Z),A9.subVectors($,Z),CQ.subVectors(J,Z);let Y=T9.dot(CQ),K=A9.dot(CQ);if(Y<=0&&K<=0)return Q.copy(Z);_Q.subVectors(J,W);let U=T9.dot(_Q),G=A9.dot(_Q);if(U>=0&&G<=U)return Q.copy(W);let q=Y*G-U*K;if(q<=0&&Y>=0&&U<=0)return H=Y/(Y-U),Q.copy(Z).addScaledVector(T9,H);wQ.subVectors(J,$);let E=T9.dot(wQ),F=A9.dot(wQ);if(F>=0&&E<=F)return Q.copy($);let k=E*K-Y*F;if(k<=0&&K>=0&&F<=0)return X=K/(K-F),Q.copy(Z).addScaledVector(A9,X);let M=U*F-E*G;if(M<=0&&G-U>=0&&E-F>=0)return bW.subVectors($,W),X=(G-U)/(G-U+(E-F)),Q.copy(W).addScaledVector(bW,X);let N=1/(M+k+q);return H=k*N,X=q*N,Q.copy(Z).addScaledVector(T9,H).addScaledVector(A9,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var XH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},g8={h:0,s:0,l:0},r6={h:0,s:0,l:0};function AQ(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class TJ{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,lJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,Z,W=lJ.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,lJ.colorSpaceToWorking(this,W),this}setHSL(J,Q,Z,W=lJ.workingColorSpace){if(J=AZ(J,1),Q=xJ(Q,0,1),Z=xJ(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let $=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,H=2*Z-$;this.r=AQ(H,$,J+0.3333333333333333),this.g=AQ(H,$,J),this.b=AQ(H,$,J-0.3333333333333333)}return lJ.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function Z($){if($===void 0)return;if(parseFloat($)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let $,H=W[1],X=W[2];switch(H){case"rgb":case"rgba":if($=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Z($[4]),this.setRGB(Math.min(255,parseInt($[1],10))/255,Math.min(255,parseInt($[2],10))/255,Math.min(255,parseInt($[3],10))/255,Q);if($=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Z($[4]),this.setRGB(Math.min(100,parseInt($[1],10))/100,Math.min(100,parseInt($[2],10))/100,Math.min(100,parseInt($[3],10))/100,Q);break;case"hsl":case"hsla":if($=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Z($[4]),this.setHSL(parseFloat($[1])/360,parseFloat($[2])/100,parseFloat($[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let $=W[1],H=$.length;if(H===3)return this.setRGB(parseInt($.charAt(0),16)/15,parseInt($.charAt(1),16)/15,parseInt($.charAt(2),16)/15,Q);else if(H===6)return this.setHex(parseInt($,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=XH[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=B8(J.r),this.g=B8(J.g),this.b=B8(J.b),this}copyLinearToSRGB(J){return this.r=h9(J.r),this.g=h9(J.g),this.b=h9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return lJ.workingToColorSpace(_0.copy(this),J),Math.round(xJ(_0.r*255,0,255))*65536+Math.round(xJ(_0.g*255,0,255))*256+Math.round(xJ(_0.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=lJ.workingColorSpace){lJ.workingToColorSpace(_0.copy(this),Q);let{r:Z,g:W,b:$}=_0,H=Math.max(Z,W,$),X=Math.min(Z,W,$),Y,K,U=(X+H)/2;if(X===H)Y=0,K=0;else{let G=H-X;switch(K=U<=0.5?G/(H+X):G/(2-H-X),H){case Z:Y=(W-$)/G+(W<$?6:0);break;case W:Y=($-Z)/G+2;break;case $:Y=(Z-W)/G+4;break}Y/=6}return J.h=Y,J.s=K,J.l=U,J}getRGB(J,Q=lJ.workingColorSpace){return lJ.workingToColorSpace(_0.copy(this),Q),J.r=_0.r,J.g=_0.g,J.b=_0.b,J}getStyle(J="srgb"){lJ.workingToColorSpace(_0.copy(this),J);let{r:Q,g:Z,b:W}=_0;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round(W*255)})`}offsetHSL(J,Q,Z){return this.getHSL(g8),this.setHSL(g8.h+J,g8.s+Q,g8.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){this.getHSL(g8),J.getHSL(r6);let Z=O6(g8.h,r6.h,Q),W=O6(g8.s,r6.s,Q),$=O6(g8.l,r6.l,Q);return this.setHSL(Z,W,$),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,W=this.b,$=J.elements;return this.r=$[0]*Q+$[3]*Z+$[6]*W,this.g=$[1]*Q+$[4]*Z+$[7]*W,this.b=$[2]*Q+$[5]*Z+$[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var _0=new TJ;TJ.NAMES=XH;var OX=0;class d0 extends T8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:OX++}),this.uuid=Z8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new TJ(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set(Z);else if(W&&W.isVector3&&(Z&&Z.isVector3))W.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Z.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.shadowSide!==null)Z.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Z.blending=this.blending;if(this.side!==0)Z.side=this.side;if(this.vertexColors===!0)Z.vertexColors=!0;if(this.opacity<1)Z.opacity=this.opacity;if(this.transparent===!0)Z.transparent=!0;if(this.blendSrc!==204)Z.blendSrc=this.blendSrc;if(this.blendDst!==205)Z.blendDst=this.blendDst;if(this.blendEquation!==100)Z.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Z.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Z.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Z.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Z.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Z.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Z.depthFunc=this.depthFunc;if(this.depthTest===!1)Z.depthTest=this.depthTest;if(this.depthWrite===!1)Z.depthWrite=this.depthWrite;if(this.colorWrite===!1)Z.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Z.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Z.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Z.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Z.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Z.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Z.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Z.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Z.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Z.rotation=this.rotation;if(this.polygonOffset===!0)Z.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Z.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Z.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Z.linewidth=this.linewidth;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.dithering===!0)Z.dithering=!0;if(this.alphaTest>0)Z.alphaTest=this.alphaTest;if(this.alphaHash===!0)Z.alphaHash=!0;if(this.alphaToCoverage===!0)Z.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Z.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Z.forceSinglePass=!0;if(this.wireframe===!0)Z.wireframe=!0;if(this.wireframeLinewidth>1)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Z.flatShading=!0;if(this.visible===!1)Z.visible=!1;if(this.toneMapped===!1)Z.toneMapped=!1;if(this.fog===!1)Z.fog=!1;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function W($){let H=[];for(let X in $){let Y=$[X];delete Y.metadata,H.push(Y)}return H}if(Q){let $=W(J.textures),H=W(J.images);if($.length>0)Z.textures=$;if(H.length>0)Z.images=H}return Z}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let W=Q.length;Z=Array(W);for(let $=0;$!==W;++$)Z[$]=Q[$].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class E8 extends d0{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new TJ(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new W8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var q0=new A,t6=new PJ,FX=0;class F0{constructor(J,Q,Z=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:FX++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let W=0,$=this.itemSize;W<$;W++)this.array[J+W]=Q.array[Z+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)t6.fromBufferAttribute(this,Q),t6.applyMatrix3(J),this.setXY(Q,t6.x,t6.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)q0.fromBufferAttribute(this,Q),q0.applyMatrix3(J),this.setXYZ(Q,q0.x,q0.y,q0.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)q0.fromBufferAttribute(this,Q),q0.applyMatrix4(J),this.setXYZ(Q,q0.x,q0.y,q0.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)q0.fromBufferAttribute(this,Q),q0.applyNormalMatrix(J),this.setXYZ(Q,q0.x,q0.y,q0.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)q0.fromBufferAttribute(this,Q),q0.transformDirection(J),this.setXYZ(Q,q0.x,q0.y,q0.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=Q8(Z,this.array);return Z}setComponent(J,Q,Z){if(this.normalized)Z=aJ(Z,this.array);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=Q8(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=aJ(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=Q8(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=aJ(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=Q8(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=aJ(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=Q8(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=aJ(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=aJ(Q,this.array),Z=aJ(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,W){if(J*=this.itemSize,this.normalized)Q=aJ(Q,this.array),Z=aJ(Z,this.array),W=aJ(W,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=W,this}setXYZW(J,Q,Z,W,$){if(J*=this.itemSize,this.normalized)Q=aJ(Q,this.array),Z=aJ(Z,this.array),W=aJ(W,this.array),$=aJ($,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=W,this.array[J+3]=$,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class b7 extends F0{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class x7 extends F0{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class j0 extends F0{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var RX=0,s0=new vJ,SQ=new W0,S9=new A,g0=new i0,K6=new i0,V0=new A;class A0 extends T8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RX++}),this.uuid=Z8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((SZ(J))?x7:b7)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let $=new fJ().getNormalMatrix(J);Z.applyNormalMatrix($),Z.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return s0.makeRotationFromQuaternion(J),this.applyMatrix4(s0),this}rotateX(J){return s0.makeRotationX(J),this.applyMatrix4(s0),this}rotateY(J){return s0.makeRotationY(J),this.applyMatrix4(s0),this}rotateZ(J){return s0.makeRotationZ(J),this.applyMatrix4(s0),this}translate(J,Q,Z){return s0.makeTranslation(J,Q,Z),this.applyMatrix4(s0),this}scale(J,Q,Z){return s0.makeScale(J,Q,Z),this.applyMatrix4(s0),this}lookAt(J){return SQ.lookAt(J),SQ.updateMatrix(),this.applyMatrix4(SQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(S9).negate(),this.translate(S9.x,S9.y,S9.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let W=0,$=J.length;W<$;W++){let H=J[W];Z.push(H.x,H.y,H.z||0)}this.setAttribute("position",new j0(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let W=0;W<Z;W++){let $=J[W];Q.setXYZ(W,$.x,$.y,$.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new i0;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,W=Q.length;Z<W;Z++){let $=Q[Z];if(g0.setFromBufferAttribute($),this.morphTargetsRelative)V0.addVectors(this.boundingBox.min,g0.min),this.boundingBox.expandByPoint(V0),V0.addVectors(this.boundingBox.max,g0.max),this.boundingBox.expandByPoint(V0);else this.boundingBox.expandByPoint(g0.min),this.boundingBox.expandByPoint(g0.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new l0;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(J){let Z=this.boundingSphere.center;if(g0.setFromBufferAttribute(J),Q)for(let $=0,H=Q.length;$<H;$++){let X=Q[$];if(K6.setFromBufferAttribute(X),this.morphTargetsRelative)V0.addVectors(g0.min,K6.min),g0.expandByPoint(V0),V0.addVectors(g0.max,K6.max),g0.expandByPoint(V0);else g0.expandByPoint(K6.min),g0.expandByPoint(K6.max)}g0.getCenter(Z);let W=0;for(let $=0,H=J.count;$<H;$++)V0.fromBufferAttribute(J,$),W=Math.max(W,Z.distanceToSquared(V0));if(Q)for(let $=0,H=Q.length;$<H;$++){let X=Q[$],Y=this.morphTargetsRelative;for(let K=0,U=X.count;K<U;K++){if(V0.fromBufferAttribute(X,K),Y)S9.fromBufferAttribute(J,K),V0.add(S9);W=Math.max(W,Z.distanceToSquared(V0))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:W,uv:$}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new F0(new Float32Array(4*Z.count),4));let H=this.getAttribute("tangent"),X=[],Y=[];for(let T=0;T<Z.count;T++)X[T]=new A,Y[T]=new A;let K=new A,U=new A,G=new A,q=new PJ,E=new PJ,F=new PJ,k=new A,M=new A;function N(T,x,z){K.fromBufferAttribute(Z,T),U.fromBufferAttribute(Z,x),G.fromBufferAttribute(Z,z),q.fromBufferAttribute($,T),E.fromBufferAttribute($,x),F.fromBufferAttribute($,z),U.sub(K),G.sub(K),E.sub(q),F.sub(q);let V=1/(E.x*F.y-F.x*E.y);if(!isFinite(V))return;k.copy(U).multiplyScalar(F.y).addScaledVector(G,-E.y).multiplyScalar(V),M.copy(G).multiplyScalar(E.x).addScaledVector(U,-F.x).multiplyScalar(V),X[T].add(k),X[x].add(k),X[z].add(k),Y[T].add(M),Y[x].add(M),Y[z].add(M)}let O=this.groups;if(O.length===0)O=[{start:0,count:J.count}];for(let T=0,x=O.length;T<x;++T){let z=O[T],V=z.start,j=z.count;for(let m=V,l=V+j;m<l;m+=3)N(J.getX(m+0),J.getX(m+1),J.getX(m+2))}let C=new A,L=new A,_=new A,v=new A;function w(T){_.fromBufferAttribute(W,T),v.copy(_);let x=X[T];C.copy(x),C.sub(_.multiplyScalar(_.dot(x))).normalize(),L.crossVectors(v,x);let V=L.dot(Y[T])<0?-1:1;H.setXYZW(T,C.x,C.y,C.z,V)}for(let T=0,x=O.length;T<x;++T){let z=O[T],V=z.start,j=z.count;for(let m=V,l=V+j;m<l;m+=3)w(J.getX(m+0)),w(J.getX(m+1)),w(J.getX(m+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0)Z=new F0(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let q=0,E=Z.count;q<E;q++)Z.setXYZ(q,0,0,0);let W=new A,$=new A,H=new A,X=new A,Y=new A,K=new A,U=new A,G=new A;if(J)for(let q=0,E=J.count;q<E;q+=3){let F=J.getX(q+0),k=J.getX(q+1),M=J.getX(q+2);W.fromBufferAttribute(Q,F),$.fromBufferAttribute(Q,k),H.fromBufferAttribute(Q,M),U.subVectors(H,$),G.subVectors(W,$),U.cross(G),X.fromBufferAttribute(Z,F),Y.fromBufferAttribute(Z,k),K.fromBufferAttribute(Z,M),X.add(U),Y.add(U),K.add(U),Z.setXYZ(F,X.x,X.y,X.z),Z.setXYZ(k,Y.x,Y.y,Y.z),Z.setXYZ(M,K.x,K.y,K.z)}else for(let q=0,E=Q.count;q<E;q+=3)W.fromBufferAttribute(Q,q+0),$.fromBufferAttribute(Q,q+1),H.fromBufferAttribute(Q,q+2),U.subVectors(H,$),G.subVectors(W,$),U.cross(G),Z.setXYZ(q+0,U.x,U.y,U.z),Z.setXYZ(q+1,U.x,U.y,U.z),Z.setXYZ(q+2,U.x,U.y,U.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)V0.fromBufferAttribute(J,Q),V0.normalize(),J.setXYZ(Q,V0.x,V0.y,V0.z)}toNonIndexed(){function J(X,Y){let{array:K,itemSize:U,normalized:G}=X,q=new K.constructor(Y.length*U),E=0,F=0;for(let k=0,M=Y.length;k<M;k++){if(X.isInterleavedBufferAttribute)E=Y[k]*X.data.stride+X.offset;else E=Y[k]*U;for(let N=0;N<U;N++)q[F++]=K[E++]}return new F0(q,U,G)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new A0,Z=this.index.array,W=this.attributes;for(let X in W){let Y=W[X],K=J(Y,Z);Q.setAttribute(X,K)}let $=this.morphAttributes;for(let X in $){let Y=[],K=$[X];for(let U=0,G=K.length;U<G;U++){let q=K[U],E=J(q,Z);Y.push(E)}Q.morphAttributes[X]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;for(let X=0,Y=H.length;X<Y;X++){let K=H[X];Q.addGroup(K.start,K.count,K.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let Y=this.parameters;for(let K in Y)if(Y[K]!==void 0)J[K]=Y[K];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let Y in Z){let K=Z[Y];J.data.attributes[Y]=K.toJSON(J.data)}let W={},$=!1;for(let Y in this.morphAttributes){let K=this.morphAttributes[Y],U=[];for(let G=0,q=K.length;G<q;G++){let E=K[G];U.push(E.toJSON(J.data))}if(U.length>0)W[Y]=U,$=!0}if($)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;if(H.length>0)J.data.groups=JSON.parse(JSON.stringify(H));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere=X.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone());let W=J.attributes;for(let K in W){let U=W[K];this.setAttribute(K,U.clone(Q))}let $=J.morphAttributes;for(let K in $){let U=[],G=$[K];for(let q=0,E=G.length;q<E;q++)U.push(G[q].clone(Q));this.morphAttributes[K]=U}this.morphTargetsRelative=J.morphTargetsRelative;let H=J.groups;for(let K=0,U=H.length;K<U;K++){let G=H[K];this.addGroup(G.start,G.count,G.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var xW=new vJ,H9=new s8,e6=new l0,gW=new A,J7=new A,Q7=new A,Z7=new A,jQ=new A,W7=new A,pW=new A,$7=new A;class R0 extends W0{constructor(J=new A0,Q=new E8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let W=Q[Z[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,H=W.length;$<H;$++){let X=W[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=$}}}}getVertexPosition(J,Q){let Z=this.geometry,W=Z.attributes.position,$=Z.morphAttributes.position,H=Z.morphTargetsRelative;Q.fromBufferAttribute(W,J);let X=this.morphTargetInfluences;if($&&X){W7.set(0,0,0);for(let Y=0,K=$.length;Y<K;Y++){let U=X[Y],G=$[Y];if(U===0)continue;if(jQ.fromBufferAttribute(G,J),H)W7.addScaledVector(jQ,U);else W7.addScaledVector(jQ.sub(Q),U)}Q.add(W7)}return Q}raycast(J,Q){let Z=this.geometry,W=this.material,$=this.matrixWorld;if(W===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(e6.copy(Z.boundingSphere),e6.applyMatrix4($),H9.copy(J.ray).recast(J.near),e6.containsPoint(H9.origin)===!1){if(H9.intersectSphere(e6,gW)===null)return;if(H9.origin.distanceToSquared(gW)>(J.far-J.near)**2)return}if(xW.copy($).invert(),H9.copy(J.ray).applyMatrix4(xW),Z.boundingBox!==null){if(H9.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,H9)}_computeIntersections(J,Q,Z){let W,$=this.geometry,H=this.material,X=$.index,Y=$.attributes.position,K=$.attributes.uv,U=$.attributes.uv1,G=$.attributes.normal,q=$.groups,E=$.drawRange;if(X!==null)if(Array.isArray(H))for(let F=0,k=q.length;F<k;F++){let M=q[F],N=H[M.materialIndex],O=Math.max(M.start,E.start),C=Math.min(X.count,Math.min(M.start+M.count,E.start+E.count));for(let L=O,_=C;L<_;L+=3){let v=X.getX(L),w=X.getX(L+1),T=X.getX(L+2);if(W=H7(this,N,J,Z,K,U,G,v,w,T),W)W.faceIndex=Math.floor(L/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let F=Math.max(0,E.start),k=Math.min(X.count,E.start+E.count);for(let M=F,N=k;M<N;M+=3){let O=X.getX(M),C=X.getX(M+1),L=X.getX(M+2);if(W=H7(this,H,J,Z,K,U,G,O,C,L),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}else if(Y!==void 0)if(Array.isArray(H))for(let F=0,k=q.length;F<k;F++){let M=q[F],N=H[M.materialIndex],O=Math.max(M.start,E.start),C=Math.min(Y.count,Math.min(M.start+M.count,E.start+E.count));for(let L=O,_=C;L<_;L+=3){let v=L,w=L+1,T=L+2;if(W=H7(this,N,J,Z,K,U,G,v,w,T),W)W.faceIndex=Math.floor(L/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let F=Math.max(0,E.start),k=Math.min(Y.count,E.start+E.count);for(let M=F,N=k;M<N;M+=3){let O=M,C=M+1,L=M+2;if(W=H7(this,H,J,Z,K,U,G,O,C,L),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}}}function kX(J,Q,Z,W,$,H,X,Y){let K;if(Q.side===1)K=W.intersectTriangle(X,H,$,!0,Y);else K=W.intersectTriangle($,H,X,Q.side===0,Y);if(K===null)return null;$7.copy(Y),$7.applyMatrix4(J.matrixWorld);let U=Z.ray.origin.distanceTo($7);if(U<Z.near||U>Z.far)return null;return{distance:U,point:$7.clone(),object:J}}function H7(J,Q,Z,W,$,H,X,Y,K,U){J.getVertexPosition(Y,J7),J.getVertexPosition(K,Q7),J.getVertexPosition(U,Z7);let G=kX(J,Q,Z,W,J7,Q7,Z7,pW);if(G){let q=new A;if(o0.getBarycoord(pW,J7,Q7,Z7,q),$)G.uv=o0.getInterpolatedAttribute($,Y,K,U,q,new PJ);if(H)G.uv1=o0.getInterpolatedAttribute(H,Y,K,U,q,new PJ);if(X){if(G.normal=o0.getInterpolatedAttribute(X,Y,K,U,q,new A),G.normal.dot(W.direction)>0)G.normal.multiplyScalar(-1)}let E={a:Y,b:K,c:U,normal:new A,materialIndex:0};o0.getNormal(J7,Q7,Z7,E.normal),G.face=E,G.barycoord=q}return G}class o8 extends A0{constructor(J=1,Q=1,Z=1,W=1,$=1,H=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:W,heightSegments:$,depthSegments:H};let X=this;W=Math.floor(W),$=Math.floor($),H=Math.floor(H);let Y=[],K=[],U=[],G=[],q=0,E=0;F("z","y","x",-1,-1,Z,Q,J,H,$,0),F("z","y","x",1,-1,Z,Q,-J,H,$,1),F("x","z","y",1,1,J,Z,Q,W,H,2),F("x","z","y",1,-1,J,Z,-Q,W,H,3),F("x","y","z",1,-1,J,Q,Z,W,$,4),F("x","y","z",-1,-1,J,Q,-Z,W,$,5),this.setIndex(Y),this.setAttribute("position",new j0(K,3)),this.setAttribute("normal",new j0(U,3)),this.setAttribute("uv",new j0(G,2));function F(k,M,N,O,C,L,_,v,w,T,x){let z=L/w,V=_/T,j=L/2,m=_/2,l=v/2,c=w+1,i=T+1,u=0,r=0,g=new A;for(let WJ=0;WJ<i;WJ++){let UJ=WJ*V-m;for(let AJ=0;AJ<c;AJ++){let mJ=AJ*z-j;g[k]=mJ*O,g[M]=UJ*C,g[N]=l,K.push(g.x,g.y,g.z),g[k]=0,g[M]=0,g[N]=v>0?1:-1,U.push(g.x,g.y,g.z),G.push(AJ/w),G.push(1-WJ/T),u+=1}}for(let WJ=0;WJ<T;WJ++)for(let UJ=0;UJ<w;UJ++){let AJ=q+UJ+c*WJ,mJ=q+UJ+c*(WJ+1),Y0=q+(UJ+1)+c*(WJ+1),d=q+(UJ+1)+c*WJ;Y.push(AJ,mJ,d),Y.push(mJ,Y0,d),r+=6}X.addGroup(E,r,x),E+=r,q+=u}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new o8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function N9(J){let Q={};for(let Z in J){Q[Z]={};for(let W in J[Z]){let $=J[Z][W];if($&&($.isColor||$.isMatrix3||$.isMatrix4||$.isVector2||$.isVector3||$.isVector4||$.isTexture||$.isQuaternion))if($.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][W]=null;else Q[Z][W]=$.clone();else if(Array.isArray($))Q[Z][W]=$.slice();else Q[Z][W]=$}}return Q}function w0(J){let Q={};for(let Z=0;Z<J.length;Z++){let W=N9(J[Z]);for(let $ in W)Q[$]=W[$]}return Q}function MX(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function fZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return lJ.workingColorSpace}var KH={clone:N9,merge:w0},DX=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LX=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class N8 extends d0{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DX,this.fragmentShader=LX,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=N9(J.uniforms),this.uniformsGroups=MX(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let H=this.uniforms[W].value;if(H&&H.isTexture)Q.uniforms[W]={type:"t",value:H.toJSON(J).uuid};else if(H&&H.isColor)Q.uniforms[W]={type:"c",value:H.getHex()};else if(H&&H.isVector2)Q.uniforms[W]={type:"v2",value:H.toArray()};else if(H&&H.isVector3)Q.uniforms[W]={type:"v3",value:H.toArray()};else if(H&&H.isVector4)Q.uniforms[W]={type:"v4",value:H.toArray()};else if(H&&H.isMatrix3)Q.uniforms[W]={type:"m3",value:H.toArray()};else if(H&&H.isMatrix4)Q.uniforms[W]={type:"m4",value:H.toArray()};else Q.uniforms[W]={value:H}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let W in this.extensions)if(this.extensions[W]===!0)Z[W]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}}class g7 extends W0{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vJ,this.projectionMatrix=new vJ,this.projectionMatrixInverse=new vJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var p8=new A,lW=new PJ,dW=new PJ;class O0 extends g7{constructor(J=50,Q=1,Z=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=X9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(N6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return X9*2*Math.atan(Math.tan(N6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){p8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(p8.x,p8.y).multiplyScalar(-J/p8.z),p8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(p8.x,p8.y).multiplyScalar(-J/p8.z)}getViewSize(J,Q){return this.getViewBounds(J,lW,dW),Q.subVectors(dW,lW)}setViewOffset(J,Q,Z,W,$,H){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=W,this.view.width=$,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(N6*0.5*this.fov)/this.zoom,Z=2*Q,W=this.aspect*Z,$=-0.5*W,H=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:K}=H;$+=H.offsetX*W/Y,Q-=H.offsetY*Z/K,W*=H.width/Y,Z*=H.height/K}let X=this.filmOffset;if(X!==0)$+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective($,$+W,Q,Q-Z,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var j9=-90,y9=1;class hZ extends W0{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new O0(j9,y9,J,Q);W.layers=this.layers,this.add(W);let $=new O0(j9,y9,J,Q);$.layers=this.layers,this.add($);let H=new O0(j9,y9,J,Q);H.layers=this.layers,this.add(H);let X=new O0(j9,y9,J,Q);X.layers=this.layers,this.add(X);let Y=new O0(j9,y9,J,Q);Y.layers=this.layers,this.add(Y);let K=new O0(j9,y9,J,Q);K.layers=this.layers,this.add(K)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,W,$,H,X,Y]=Q;for(let K of Q)this.remove(K);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),$.up.set(0,0,-1),$.lookAt(0,1,0),H.up.set(0,0,1),H.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),$.up.set(0,0,1),$.lookAt(0,1,0),H.up.set(0,0,-1),H.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let K of Q)this.add(K),K.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[$,H,X,Y,K,U]=this.children,G=J.getRenderTarget(),q=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let k=Z.texture.generateMipmaps;Z.texture.generateMipmaps=!1,J.setRenderTarget(Z,0,W),J.render(Q,$),J.setRenderTarget(Z,1,W),J.render(Q,H),J.setRenderTarget(Z,2,W),J.render(Q,X),J.setRenderTarget(Z,3,W),J.render(Q,Y),J.setRenderTarget(Z,4,W),J.render(Q,K),Z.texture.generateMipmaps=k,J.setRenderTarget(Z,5,W),J.render(Q,U),J.setRenderTarget(G,q,E),J.xr.enabled=F,Z.texture.needsPMREMUpdate=!0}}class p7 extends E0{constructor(J=[],Q=301,Z,W,$,H,X,Y,K,U){super(J,Q,Z,W,$,H,X,Y,K,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class bZ extends A8{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},W=[Z,Z,Z,Z,Z,Z];this.texture=new p7(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new o8(5,5,5),$=new N8({name:"CubemapFromEquirect",uniforms:N9(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:1,blending:0});$.uniforms.tEquirect.value=Q;let H=new R0(W,$),X=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new hZ(1,10,this).update(J,H),Q.minFilter=X,H.geometry.dispose(),H.material.dispose(),this}clear(J,Q=!0,Z=!0,W=!0){let $=J.getRenderTarget();for(let H=0;H<6;H++)J.setRenderTarget(this,H),J.clear(Q,Z,W);J.setRenderTarget($)}}class X8 extends W0{constructor(){super();this.isGroup=!0,this.type="Group"}}var VX={type:"move"};class C6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new X8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new X8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new X8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let W=null,$=null,H=null,X=this._targetRay,Y=this._grip,K=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(K&&J.hand){H=!0;for(let k of J.hand.values()){let M=Q.getJointPose(k,Z),N=this._getHandJoint(K,k);if(M!==null)N.matrix.fromArray(M.transform.matrix),N.matrix.decompose(N.position,N.rotation,N.scale),N.matrixWorldNeedsUpdate=!0,N.jointRadius=M.radius;N.visible=M!==null}let U=K.joints["index-finger-tip"],G=K.joints["thumb-tip"],q=U.position.distanceTo(G.position),E=0.02,F=0.005;if(K.inputState.pinching&&q>E+F)K.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!K.inputState.pinching&&q<=E-F)K.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if($=Q.getPose(J.gripSpace,Z),$!==null){if(Y.matrix.fromArray($.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,$.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy($.linearVelocity);else Y.hasLinearVelocity=!1;if($.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy($.angularVelocity);else Y.hasAngularVelocity=!1}}if(X!==null){if(W=Q.getPose(J.targetRaySpace,Z),W===null&&$!==null)W=$;if(W!==null){if(X.matrix.fromArray(W.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,W.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(W.linearVelocity);else X.hasLinearVelocity=!1;if(W.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(W.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(VX)}}}if(X!==null)X.visible=W!==null;if(Y!==null)Y.visible=$!==null;if(K!==null)K.visible=H!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new X8;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}class l7 extends W0{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new W8,this.environmentIntensity=1,this.environmentRotation=new W8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class _6{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Z8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,Z){J*=this.stride,Z*=Q.stride;for(let W=0,$=this.stride;W<$;W++)this.array[J+W]=Q.array[Z+W];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Z8();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Q=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),Z=new this.constructor(Q,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Z8();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var P0=new A;class c9{constructor(J,Q,Z,W=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=Z,this.normalized=W}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,Z=this.data.count;Q<Z;Q++)P0.fromBufferAttribute(this,Q),P0.applyMatrix4(J),this.setXYZ(Q,P0.x,P0.y,P0.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)P0.fromBufferAttribute(this,Q),P0.applyNormalMatrix(J),this.setXYZ(Q,P0.x,P0.y,P0.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)P0.fromBufferAttribute(this,Q),P0.transformDirection(J),this.setXYZ(Q,P0.x,P0.y,P0.z);return this}getComponent(J,Q){let Z=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)Z=Q8(Z,this.array);return Z}setComponent(J,Q,Z){if(this.normalized)Z=aJ(Z,this.array);return this.data.array[J*this.data.stride+this.offset+Q]=Z,this}setX(J,Q){if(this.normalized)Q=aJ(Q,this.array);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=aJ(Q,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=aJ(Q,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=aJ(Q,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=Q8(Q,this.array);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=Q8(Q,this.array);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=Q8(Q,this.array);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=Q8(Q,this.array);return Q}setXY(J,Q,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=aJ(Q,this.array),Z=aJ(Z,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this}setXYZ(J,Q,Z,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=aJ(Q,this.array),Z=aJ(Z,this.array),W=aJ(W,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this.data.array[J+2]=W,this}setXYZW(J,Q,Z,W,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=aJ(Q,this.array),Z=aJ(Z,this.array),W=aJ(W,this.array),$=aJ($,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this.data.array[J+2]=W,this.data.array[J+3]=$,this}clone(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let Z=0;Z<this.count;Z++){let W=Z*this.data.stride+this.offset;for(let $=0;$<this.itemSize;$++)Q.push(this.data.array[W+$])}return new F0(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new c9(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let Z=0;Z<this.count;Z++){let W=Z*this.data.stride+this.offset;for(let $=0;$<this.itemSize;$++)Q.push(this.data.array[W+$])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}var mW=new A,uW=new sJ,cW=new sJ,zX=new A,nW=new vJ,Y7=new A,yQ=new l0,sW=new vJ,vQ=new s8;class d7 extends R0{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new vJ,this.bindMatrixInverse=new vJ,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new i0;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let Z=0;Z<Q.count;Z++)this.getVertexPosition(Z,Y7),this.boundingBox.expandByPoint(Y7)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new l0;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let Z=0;Z<Q.count;Z++)this.getVertexPosition(Z,Y7),this.boundingSphere.expandByPoint(Y7)}copy(J,Q){if(super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}raycast(J,Q){let Z=this.material,W=this.matrixWorld;if(Z===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(yQ.copy(this.boundingSphere),yQ.applyMatrix4(W),J.ray.intersectsSphere(yQ)===!1)return;if(sW.copy(W).invert(),vQ.copy(J.ray).applyMatrix4(sW),this.boundingBox!==null){if(vQ.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,vQ)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new sJ,Q=this.geometry.attributes.skinWeight;for(let Z=0,W=Q.count;Z<W;Z++){J.fromBufferAttribute(Q,Z);let $=1/J.manhattanLength();if($!==1/0)J.multiplyScalar($);else J.set(1,0,0,0);Q.setXYZW(Z,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let Z=this.skeleton,W=this.geometry;uW.fromBufferAttribute(W.attributes.skinIndex,J),cW.fromBufferAttribute(W.attributes.skinWeight,J),mW.copy(Q).applyMatrix4(this.bindMatrix),Q.set(0,0,0);for(let $=0;$<4;$++){let H=cW.getComponent($);if(H!==0){let X=uW.getComponent($);nW.multiplyMatrices(Z.bones[X].matrixWorld,Z.boneInverses[X]),Q.addScaledVector(zX.copy(mW).applyMatrix4(nW),H)}}return Q.applyMatrix4(this.bindMatrixInverse)}}class w6 extends W0{constructor(){super();this.isBone=!0,this.type="Bone"}}class m7 extends E0{constructor(J=null,Q=1,Z=1,W,$,H,X,Y,K=1003,U=1003,G,q){super(null,H,X,Y,K,U,W,$,G,q);this.isDataTexture=!0,this.image={data:J,width:Q,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var oW=new vJ,BX=new vJ;class I6{constructor(J=[],Q=[]){this.uuid=Z8(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let Z=0,W=this.bones.length;Z<W;Z++)this.boneInverses.push(new vJ)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let Z=new vJ;if(this.bones[J])Z.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push(Z)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let Z=this.bones[J];if(Z)Z.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let Z=this.bones[J];if(Z){if(Z.parent&&Z.parent.isBone)Z.matrix.copy(Z.parent.matrixWorld).invert(),Z.matrix.multiply(Z.matrixWorld);else Z.matrix.copy(Z.matrixWorld);Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)}}}update(){let J=this.bones,Q=this.boneInverses,Z=this.boneMatrices,W=this.boneTexture;for(let $=0,H=J.length;$<H;$++){let X=J[$]?J[$].matrixWorld:BX;oW.multiplyMatrices(X,Q[$]),oW.toArray(Z,$*16)}if(W!==null)W.needsUpdate=!0}clone(){return new I6(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let Z=new m7(Q,J,J,1023,1015);return Z.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=Z,this}getBoneByName(J){for(let Q=0,Z=this.bones.length;Q<Z;Q++){let W=this.bones[Q];if(W.name===J)return W}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let Z=0,W=J.bones.length;Z<W;Z++){let $=J.bones[Z],H=Q[$];if(H===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",$),H=new w6;this.bones.push(H),this.boneInverses.push(new vJ().fromArray(J.boneInverses[Z]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,Z=this.boneInverses;for(let W=0,$=Q.length;W<$;W++){let H=Q[W];J.bones.push(H.uuid);let X=Z[W];J.boneInverses.push(X.toArray())}return J}}class U9 extends F0{constructor(J,Q,Z,W=1){super(J,Q,Z);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var v9=new vJ,iW=new vJ,X7=[],aW=new i0,CX=new vJ,U6=new R0,G6=new l0;class u7 extends R0{constructor(J,Q,Z){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new U9(new Float32Array(Z*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Z,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<Z;W++)this.setMatrixAt(W,CX)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new i0;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,v9),aW.copy(J.boundingBox).applyMatrix4(v9),this.boundingBox.union(aW)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new l0;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,v9),G6.copy(J.boundingSphere).applyMatrix4(v9),this.boundingSphere.union(G6)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let Z=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,$=Z.length+1,H=J*$+1;for(let X=0;X<Z.length;X++)Z[X]=W[H+X]}raycast(J,Q){let Z=this.matrixWorld,W=this.count;if(U6.geometry=this.geometry,U6.material=this.material,U6.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(G6.copy(this.boundingSphere),G6.applyMatrix4(Z),J.ray.intersectsSphere(G6)===!1)return;for(let $=0;$<W;$++){this.getMatrixAt($,v9),iW.multiplyMatrices(Z,v9),U6.matrixWorld=iW,U6.raycast(J,X7);for(let H=0,X=X7.length;H<X;H++){let Y=X7[H];Y.instanceId=$,Y.object=this,Q.push(Y)}X7.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new U9(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Q.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Q){Q.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Q){let Z=Q.morphTargetInfluences,W=Z.length+1;if(this.morphTexture===null)this.morphTexture=new m7(new Float32Array(W*this.count),W,this.count,1028,1015);let $=this.morphTexture.source.data.data,H=0;for(let K=0;K<Z.length;K++)H+=Z[K];let X=this.geometry.morphTargetsRelative?1:1-H,Y=W*J;$[Y]=X,$.set(Z,Y+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var fQ=new A,_X=new A,wX=new fJ;class J8{constructor(J=new A(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,W){return this.normal.set(J,Q,Z),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let W=fQ.subVectors(Z,Q).cross(_X.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let Z=J.delta(fQ),W=this.normal.dot(Z);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let $=-(J.start.dot(this.normal)+this.constant)/W;if($<0||$>1)return null;return Q.copy(J.start).addScaledVector(Z,$)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||wX.getNormalMatrix(J),W=this.coplanarPoint(fQ).applyMatrix4(J),$=this.normal.applyMatrix3(Z).normalize();return this.constant=-W.dot($),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Y9=new l0,IX=new PJ(0.5,0.5),K7=new A;class P6{constructor(J=new J8,Q=new J8,Z=new J8,W=new J8,$=new J8,H=new J8){this.planes=[J,Q,Z,W,$,H]}set(J,Q,Z,W,$,H){let X=this.planes;return X[0].copy(J),X[1].copy(Q),X[2].copy(Z),X[3].copy(W),X[4].copy($),X[5].copy(H),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000,Z=!1){let W=this.planes,$=J.elements,H=$[0],X=$[1],Y=$[2],K=$[3],U=$[4],G=$[5],q=$[6],E=$[7],F=$[8],k=$[9],M=$[10],N=$[11],O=$[12],C=$[13],L=$[14],_=$[15];if(W[0].setComponents(K-H,E-U,N-F,_-O).normalize(),W[1].setComponents(K+H,E+U,N+F,_+O).normalize(),W[2].setComponents(K+X,E+G,N+k,_+C).normalize(),W[3].setComponents(K-X,E-G,N-k,_-C).normalize(),Z)W[4].setComponents(Y,q,M,L).normalize(),W[5].setComponents(K-Y,E-q,N-M,_-L).normalize();else if(W[4].setComponents(K-Y,E-q,N-M,_-L).normalize(),Q===2000)W[5].setComponents(K+Y,E+q,N+M,_+L).normalize();else if(Q===2001)W[5].setComponents(Y,q,M,L).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();Y9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();Y9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(Y9)}intersectsSprite(J){Y9.center.set(0,0,0);let Q=IX.distanceTo(J.center);return Y9.radius=0.7071067811865476+Q,Y9.applyMatrix4(J.matrixWorld),this.intersectsSphere(Y9)}intersectsSphere(J){let Q=this.planes,Z=J.center,W=-J.radius;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(Z)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let W=Q[Z];if(K7.x=W.normal.x>0?J.max.x:J.min.x,K7.y=W.normal.y>0?J.max.y:J.min.y,K7.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(K7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class T6 extends d0{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new TJ(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var O7=new A,F7=new A,rW=new vJ,q6=new s8,U7=new l0,hQ=new A,tW=new A;class n9 extends W0{constructor(J=new A0,Q=new T6){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,Z=[0];for(let W=1,$=Q.count;W<$;W++)O7.fromBufferAttribute(Q,W-1),F7.fromBufferAttribute(Q,W),Z[W]=Z[W-1],Z[W]+=O7.distanceTo(F7);J.setAttribute("lineDistance",new j0(Z,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Q){let Z=this.geometry,W=this.matrixWorld,$=J.params.Line.threshold,H=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(U7.copy(Z.boundingSphere),U7.applyMatrix4(W),U7.radius+=$,J.ray.intersectsSphere(U7)===!1)return;rW.copy(W).invert(),q6.copy(J.ray).applyMatrix4(rW);let X=$/((this.scale.x+this.scale.y+this.scale.z)/3),Y=X*X,K=this.isLineSegments?2:1,U=Z.index,q=Z.attributes.position;if(U!==null){let E=Math.max(0,H.start),F=Math.min(U.count,H.start+H.count);for(let k=E,M=F-1;k<M;k+=K){let N=U.getX(k),O=U.getX(k+1),C=G7(this,J,q6,Y,N,O,k);if(C)Q.push(C)}if(this.isLineLoop){let k=U.getX(F-1),M=U.getX(E),N=G7(this,J,q6,Y,k,M,F-1);if(N)Q.push(N)}}else{let E=Math.max(0,H.start),F=Math.min(q.count,H.start+H.count);for(let k=E,M=F-1;k<M;k+=K){let N=G7(this,J,q6,Y,k,k+1,k);if(N)Q.push(N)}if(this.isLineLoop){let k=G7(this,J,q6,Y,F-1,E,F-1);if(k)Q.push(k)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let W=Q[Z[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,H=W.length;$<H;$++){let X=W[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=$}}}}}function G7(J,Q,Z,W,$,H,X){let Y=J.geometry.attributes.position;if(O7.fromBufferAttribute(Y,$),F7.fromBufferAttribute(Y,H),Z.distanceSqToSegment(O7,F7,hQ,tW)>W)return;hQ.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(hQ);if(U<Q.near||U>Q.far)return;return{distance:U,point:tW.clone().applyMatrix4(J.matrixWorld),index:X,face:null,faceIndex:null,barycoord:null,object:J}}var eW=new A,J$=new A;class c7 extends n9{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,Z=[];for(let W=0,$=Q.count;W<$;W+=2)eW.fromBufferAttribute(Q,W),J$.fromBufferAttribute(Q,W+1),Z[W]=W===0?0:Z[W-1],Z[W+1]=Z[W]+eW.distanceTo(J$);J.setAttribute("lineDistance",new j0(Z,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class n7 extends n9{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class A6 extends d0{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new TJ(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var Q$=new vJ,pQ=new s8,q7=new l0,E7=new A;class s7 extends W0{constructor(J=new A0,Q=new A6){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Q){let Z=this.geometry,W=this.matrixWorld,$=J.params.Points.threshold,H=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(q7.copy(Z.boundingSphere),q7.applyMatrix4(W),q7.radius+=$,J.ray.intersectsSphere(q7)===!1)return;Q$.copy(W).invert(),pQ.copy(J.ray).applyMatrix4(Q$);let X=$/((this.scale.x+this.scale.y+this.scale.z)/3),Y=X*X,K=Z.index,G=Z.attributes.position;if(K!==null){let q=Math.max(0,H.start),E=Math.min(K.count,H.start+H.count);for(let F=q,k=E;F<k;F++){let M=K.getX(F);E7.fromBufferAttribute(G,M),Z$(E7,M,Y,W,J,Q,this)}}else{let q=Math.max(0,H.start),E=Math.min(G.count,H.start+H.count);for(let F=q,k=E;F<k;F++)E7.fromBufferAttribute(G,F),Z$(E7,F,Y,W,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let W=Q[Z[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,H=W.length;$<H;$++){let X=W[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=$}}}}}function Z$(J,Q,Z,W,$,H,X){let Y=pQ.distanceSqToPoint(J);if(Y<Z){let K=new A;pQ.closestPointToPoint(J,K),K.applyMatrix4(W);let U=$.ray.origin.distanceTo(K);if(U<$.near||U>$.far)return;H.push({distance:U,distanceToRay:Math.sqrt(Y),point:K,index:Q,face:null,faceIndex:null,barycoord:null,object:X})}}class o7 extends E0{constructor(J,Q,Z=1014,W,$,H,X=1003,Y=1003,K,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let q={width:J,height:Q,depth:G};super(q,W,$,H,X,Y,U,Z,K);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new B6(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class S6 extends A0{constructor(J=1,Q=1,Z=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:W};let $=J/2,H=Q/2,X=Math.floor(Z),Y=Math.floor(W),K=X+1,U=Y+1,G=J/X,q=Q/Y,E=[],F=[],k=[],M=[];for(let N=0;N<U;N++){let O=N*q-H;for(let C=0;C<K;C++){let L=C*G-$;F.push(L,-O,0),k.push(0,0,1),M.push(C/X),M.push(1-N/Y)}}for(let N=0;N<Y;N++)for(let O=0;O<X;O++){let C=O+K*N,L=O+K*(N+1),_=O+1+K*(N+1),v=O+1+K*N;E.push(C,L,v),E.push(L,_,v)}this.setIndex(E),this.setAttribute("position",new j0(F,3)),this.setAttribute("normal",new j0(k,3)),this.setAttribute("uv",new j0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new S6(J.width,J.height,J.widthSegments,J.heightSegments)}}class S8 extends d0{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new TJ(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new TJ(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new PJ(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new W8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class m0 extends S8{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new PJ(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xJ(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new TJ(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new TJ(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new TJ(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessRange=[...J.iridescenceThicknessRange],this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class xZ extends d0{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class gZ extends d0{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function N7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function PX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function TX(J){function Q($,H){return J[$]-J[H]}let Z=J.length,W=Array(Z);for(let $=0;$!==Z;++$)W[$]=$;return W.sort(Q),W}function W$(J,Q,Z){let W=J.length,$=new J.constructor(W);for(let H=0,X=0;X!==W;++H){let Y=Z[H]*Q;for(let K=0;K!==Q;++K)$[X++]=J[Y+K]}return $}function UH(J,Q,Z,W){let $=1,H=J[0];while(H!==void 0&&H[W]===void 0)H=J[$++];if(H===void 0)return;let X=H[W];if(X===void 0)return;if(Array.isArray(X))do{if(X=H[W],X!==void 0)Q.push(H.time),Z.push(...X);H=J[$++]}while(H!==void 0);else if(X.toArray!==void 0)do{if(X=H[W],X!==void 0)Q.push(H.time),X.toArray(Z,Z.length);H=J[$++]}while(H!==void 0);else do{if(X=H[W],X!==void 0)Q.push(H.time),Z.push(X);H=J[$++]}while(H!==void 0)}class i8{constructor(J,Q,Z,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,W=Q[Z],$=Q[Z-1];Z:{J:{let H;Q:{W:if(!(J<W)){for(let X=Z+2;;){if(W===void 0){if(J<$)break W;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===X)break;if($=W,W=Q[++Z],J<W)break J}H=Q.length;break Q}if(!(J>=$)){let X=Q[1];if(J<X)Z=2,$=X;for(let Y=Z-2;;){if($===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===Y)break;if(W=$,$=Q[--Z-1],J>=$)break J}H=Z,Z=0;break Q}break Z}while(Z<H){let X=Z+H>>>1;if(J<Q[X])H=X;else Z=X+1}if(W=Q[Z],$=Q[Z-1],$===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,$,W)}return this.interpolate_(Z,$,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,W=this.valueSize,$=J*W;for(let H=0;H!==W;++H)Q[H]=Z[$+H];return Q}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class pZ extends i8{constructor(J,Q,Z,W){super(J,Q,Z,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let W=this.parameterPositions,$=J-2,H=J+1,X=W[$],Y=W[H];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:$=J,X=2*Q-Z;break;case 2402:$=W.length-2,X=Q+W[$]-W[$+1];break;default:$=J,X=Z}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:H=J,Y=2*Z-Q;break;case 2402:H=1,Y=Z+W[1]-W[0];break;default:H=J-1,Y=Q}let K=(Z-Q)*0.5,U=this.valueSize;this._weightPrev=K/(Q-X),this._weightNext=K/(Y-Z),this._offsetPrev=$*U,this._offsetNext=H*U}interpolate_(J,Q,Z,W){let $=this.resultBuffer,H=this.sampleValues,X=this.valueSize,Y=J*X,K=Y-X,U=this._offsetPrev,G=this._offsetNext,q=this._weightPrev,E=this._weightNext,F=(Z-Q)/(W-Q),k=F*F,M=k*F,N=-q*M+2*q*k-q*F,O=(1+q)*M+(-1.5-2*q)*k+(-0.5+q)*F+1,C=(-1-E)*M+(1.5+E)*k+0.5*F,L=E*M-E*k;for(let _=0;_!==X;++_)$[_]=N*H[U+_]+O*H[K+_]+C*H[Y+_]+L*H[G+_];return $}}class lZ extends i8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J,Q,Z,W){let $=this.resultBuffer,H=this.sampleValues,X=this.valueSize,Y=J*X,K=Y-X,U=(Z-Q)/(W-Q),G=1-U;for(let q=0;q!==X;++q)$[q]=H[K+q]*G+H[Y+q]*U;return $}}class dZ extends i8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class u0{constructor(J,Q,Z,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=N7(Q,this.TimeBufferType),this.values=N7(Z,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:N7(J.times,Array),values:N7(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)Z.interpolation=W}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new dZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new lZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new pZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return console.warn("THREE.KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,W=Q.length;Z!==W;++Z)Q[Z]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,W=Q.length;Z!==W;++Z)Q[Z]*=J}return this}trim(J,Q){let Z=this.times,W=Z.length,$=0,H=W-1;while($!==W&&Z[$]<J)++$;while(H!==-1&&Z[H]>Q)--H;if(++H,$!==0||H!==W){if($>=H)H=Math.max(H,1),$=H-1;let X=this.getValueSize();this.times=Z.slice($,H),this.values=this.values.slice($*X,H*X)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,W=this.values,$=Z.length;if($===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let H=null;for(let X=0;X!==$;X++){let Y=Z[X];if(typeof Y==="number"&&isNaN(Y)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,X,Y),J=!1;break}if(H!==null&&H>Y){console.error("THREE.KeyframeTrack: Out of order keys.",this,X,Y,H),J=!1;break}H=Y}if(W!==void 0){if(PX(W))for(let X=0,Y=W.length;X!==Y;++X){let K=W[X];if(isNaN(K)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,X,K),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),W=this.getInterpolation()===2302,$=J.length-1,H=1;for(let X=1;X<$;++X){let Y=!1,K=J[X],U=J[X+1];if(K!==U&&(X!==1||K!==J[0]))if(!W){let G=X*Z,q=G-Z,E=G+Z;for(let F=0;F!==Z;++F){let k=Q[G+F];if(k!==Q[q+F]||k!==Q[E+F]){Y=!0;break}}}else Y=!0;if(Y){if(X!==H){J[H]=J[X];let G=X*Z,q=H*Z;for(let E=0;E!==Z;++E)Q[q+E]=Q[G+E]}++H}}if($>0){J[H]=J[$];for(let X=$*Z,Y=H*Z,K=0;K!==Z;++K)Q[Y+K]=Q[X+K];++H}if(H!==J.length)this.times=J.slice(0,H),this.values=Q.slice(0,H*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);return W.createInterpolant=this.createInterpolant,W}}u0.prototype.ValueTypeName="";u0.prototype.TimeBufferType=Float32Array;u0.prototype.ValueBufferType=Float32Array;u0.prototype.DefaultInterpolation=2301;class a8 extends u0{constructor(J,Q,Z){super(J,Q,Z)}}a8.prototype.ValueTypeName="bool";a8.prototype.ValueBufferType=Array;a8.prototype.DefaultInterpolation=2300;a8.prototype.InterpolantFactoryMethodLinear=void 0;a8.prototype.InterpolantFactoryMethodSmooth=void 0;class i7 extends u0{constructor(J,Q,Z,W){super(J,Q,Z,W)}}i7.prototype.ValueTypeName="color";class C8 extends u0{constructor(J,Q,Z,W){super(J,Q,Z,W)}}C8.prototype.ValueTypeName="number";class mZ extends i8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J,Q,Z,W){let $=this.resultBuffer,H=this.sampleValues,X=this.valueSize,Y=(Z-Q)/(W-Q),K=J*X;for(let U=K+X;K!==U;K+=4)v0.slerpFlat($,0,H,K-X,H,K,Y);return $}}class j8 extends u0{constructor(J,Q,Z,W){super(J,Q,Z,W)}InterpolantFactoryMethodLinear(J){return new mZ(this.times,this.values,this.getValueSize(),J)}}j8.prototype.ValueTypeName="quaternion";j8.prototype.InterpolantFactoryMethodSmooth=void 0;class r8 extends u0{constructor(J,Q,Z){super(J,Q,Z)}}r8.prototype.ValueTypeName="string";r8.prototype.ValueBufferType=Array;r8.prototype.DefaultInterpolation=2300;r8.prototype.InterpolantFactoryMethodLinear=void 0;r8.prototype.InterpolantFactoryMethodSmooth=void 0;class _8 extends u0{constructor(J,Q,Z,W){super(J,Q,Z,W)}}_8.prototype.ValueTypeName="vector";class a7{constructor(J="",Q=-1,Z=[],W=2500){if(this.name=J,this.tracks=Z,this.duration=Q,this.blendMode=W,this.uuid=Z8(),this.duration<0)this.resetDuration()}static parse(J){let Q=[],Z=J.tracks,W=1/(J.fps||1);for(let H=0,X=Z.length;H!==X;++H)Q.push(SX(Z[H]).scale(W));let $=new this(J.name,J.duration,Q,J.blendMode);return $.uuid=J.uuid,$}static toJSON(J){let Q=[],Z=J.tracks,W={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode};for(let $=0,H=Z.length;$!==H;++$)Q.push(u0.toJSON(Z[$]));return W}static CreateFromMorphTargetSequence(J,Q,Z,W){let $=Q.length,H=[];for(let X=0;X<$;X++){let Y=[],K=[];Y.push((X+$-1)%$,X,(X+1)%$),K.push(0,1,0);let U=TX(Y);if(Y=W$(Y,1,U),K=W$(K,1,U),!W&&Y[0]===0)Y.push($),K.push(K[0]);H.push(new C8(".morphTargetInfluences["+Q[X].name+"]",Y,K).scale(1/Z))}return new this(J,-1,H)}static findByName(J,Q){let Z=J;if(!Array.isArray(J)){let W=J;Z=W.geometry&&W.geometry.animations||W.animations}for(let W=0;W<Z.length;W++)if(Z[W].name===Q)return Z[W];return null}static CreateClipsFromMorphTargetSequences(J,Q,Z){let W={},$=/^([\w-]*?)([\d]+)$/;for(let X=0,Y=J.length;X<Y;X++){let K=J[X],U=K.name.match($);if(U&&U.length>1){let G=U[1],q=W[G];if(!q)W[G]=q=[];q.push(K)}}let H=[];for(let X in W)H.push(this.CreateFromMorphTargetSequence(X,W[X],Q,Z));return H}static parseAnimation(J,Q){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!J)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let Z=function(G,q,E,F,k){if(E.length!==0){let M=[],N=[];if(UH(E,M,N,F),M.length!==0)k.push(new G(q,M,N))}},W=[],$=J.name||"default",H=J.fps||30,X=J.blendMode,Y=J.length||-1,K=J.hierarchy||[];for(let G=0;G<K.length;G++){let q=K[G].keys;if(!q||q.length===0)continue;if(q[0].morphTargets){let E={},F;for(F=0;F<q.length;F++)if(q[F].morphTargets)for(let k=0;k<q[F].morphTargets.length;k++)E[q[F].morphTargets[k]]=-1;for(let k in E){let M=[],N=[];for(let O=0;O!==q[F].morphTargets.length;++O){let C=q[F];M.push(C.time),N.push(C.morphTarget===k?1:0)}W.push(new C8(".morphTargetInfluence["+k+"]",M,N))}Y=E.length*H}else{let E=".bones["+Q[G].name+"]";Z(_8,E+".position",q,"pos",W),Z(j8,E+".quaternion",q,"rot",W),Z(_8,E+".scale",q,"scl",W)}}if(W.length===0)return null;return new this($,Y,W,X)}resetDuration(){let J=this.tracks,Q=0;for(let Z=0,W=J.length;Z!==W;++Z){let $=this.tracks[Z];Q=Math.max(Q,$.times[$.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let Q=0;Q<this.tracks.length;Q++)J.push(this.tracks[Q].clone());return new this.constructor(this.name,this.duration,J,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function AX(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return C8;case"vector":case"vector2":case"vector3":case"vector4":return _8;case"color":return i7;case"quaternion":return j8;case"bool":case"boolean":return a8;case"string":return r8}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function SX(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=AX(J.type);if(J.times===void 0){let Z=[],W=[];UH(J.keys,Z,W,"value"),J.times=Z,J.values=W}if(Q.parse!==void 0)return Q.parse(J);else return new Q(J.name,J.times,J.values,J.interpolation)}var K8={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};class uZ{constructor(J,Q,Z){let W=this,$=!1,H=0,X=0,Y=void 0,K=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this.abortController=new AbortController,this.itemStart=function(U){if(X++,$===!1){if(W.onStart!==void 0)W.onStart(U,H,X)}$=!0},this.itemEnd=function(U){if(H++,W.onProgress!==void 0)W.onProgress(U,H,X);if(H===X){if($=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,G){return K.push(U,G),this},this.removeHandler=function(U){let G=K.indexOf(U);if(G!==-1)K.splice(G,2);return this},this.getHandler=function(U){for(let G=0,q=K.length;G<q;G+=2){let E=K[G],F=K[G+1];if(E.global)E.lastIndex=0;if(E.test(U))return F}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var GH=new uZ;class y8{constructor(J){this.manager=J!==void 0?J:GH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let Z=this;return new Promise(function(W,$){Z.load(J,W,Q,$)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}abort(){return this}}y8.DEFAULT_MATERIAL_NAME="__DEFAULT";var z8={};class qH extends Error{constructor(J,Q){super(J);this.response=Q}}class j6 extends y8{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,Z,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let $=K8.get(`file:${J}`);if($!==void 0)return this.manager.itemStart(J),setTimeout(()=>{if(Q)Q($);this.manager.itemEnd(J)},0),$;if(z8[J]!==void 0){z8[J].push({onLoad:Q,onProgress:Z,onError:W});return}z8[J]=[],z8[J].push({onLoad:Q,onProgress:Z,onError:W});let H=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),X=this.mimeType,Y=this.responseType;fetch(H).then((K)=>{if(K.status===200||K.status===0){if(K.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||K.body===void 0||K.body.getReader===void 0)return K;let U=z8[J],G=K.body.getReader(),q=K.headers.get("X-File-Size")||K.headers.get("Content-Length"),E=q?parseInt(q):0,F=E!==0,k=0,M=new ReadableStream({start(N){O();function O(){G.read().then(({done:C,value:L})=>{if(C)N.close();else{k+=L.byteLength;let _=new ProgressEvent("progress",{lengthComputable:F,loaded:k,total:E});for(let v=0,w=U.length;v<w;v++){let T=U[v];if(T.onProgress)T.onProgress(_)}N.enqueue(L),O()}},(C)=>{N.error(C)})}}});return new Response(M)}else throw new qH(`fetch for "${K.url}" responded with ${K.status}: ${K.statusText}`,K)}).then((K)=>{switch(Y){case"arraybuffer":return K.arrayBuffer();case"blob":return K.blob();case"document":return K.text().then((U)=>{return new DOMParser().parseFromString(U,X)});case"json":return K.json();default:if(X==="")return K.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(X),q=G&&G[1]?G[1].toLowerCase():void 0,E=new TextDecoder(q);return K.arrayBuffer().then((F)=>E.decode(F))}}}).then((K)=>{K8.add(`file:${J}`,K);let U=z8[J];delete z8[J];for(let G=0,q=U.length;G<q;G++){let E=U[G];if(E.onLoad)E.onLoad(K)}}).catch((K)=>{let U=z8[J];if(U===void 0)throw this.manager.itemError(J),K;delete z8[J];for(let G=0,q=U.length;G<q;G++){let E=U[G];if(E.onError)E.onError(K)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var f9=new WeakMap;class cZ extends y8{constructor(J){super(J)}load(J,Q,Z,W){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let $=this,H=K8.get(`image:${J}`);if(H!==void 0){if(H.complete===!0)$.manager.itemStart(J),setTimeout(function(){if(Q)Q(H);$.manager.itemEnd(J)},0);else{let G=f9.get(H);if(G===void 0)G=[],f9.set(H,G);G.push({onLoad:Q,onError:W})}return H}let X=b9("img");function Y(){if(U(),Q)Q(this);let G=f9.get(this)||[];for(let q=0;q<G.length;q++){let E=G[q];if(E.onLoad)E.onLoad(this)}f9.delete(this),$.manager.itemEnd(J)}function K(G){if(U(),W)W(G);K8.remove(`image:${J}`);let q=f9.get(this)||[];for(let E=0;E<q.length;E++){let F=q[E];if(F.onError)F.onError(G)}f9.delete(this),$.manager.itemError(J),$.manager.itemEnd(J)}function U(){X.removeEventListener("load",Y,!1),X.removeEventListener("error",K,!1)}if(X.addEventListener("load",Y,!1),X.addEventListener("error",K,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)X.crossOrigin=this.crossOrigin}return K8.add(`image:${J}`,X),$.manager.itemStart(J),X.src=J,X}}class r7 extends y8{constructor(J){super(J)}load(J,Q,Z,W){let $=new E0,H=new cZ(this.manager);return H.setCrossOrigin(this.crossOrigin),H.setPath(this.path),H.load(J,function(X){if($.image=X,$.needsUpdate=!0,Q!==void 0)Q($)},Z,W),$}}class s9 extends W0{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new TJ(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class t7 extends s9{constructor(J,Q,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(W0.DEFAULT_UP),this.updateMatrix(),this.groundColor=new TJ(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var bQ=new vJ,$$=new A,H$=new A;class e7{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new PJ(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new vJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new P6,this._frameExtents=new PJ(1,1),this._viewportCount=1,this._viewports=[new sJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,Z=this.matrix;if($$.setFromMatrixPosition(J.matrixWorld),Q.position.copy($$),H$.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(H$),Q.updateMatrixWorld(),bQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bQ,Q.coordinateSystem,Q.reversedDepth),Q.reversedDepth)Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);Z.multiply(bQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class EH extends e7{constructor(){super(new O0(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,Z=X9*2*J.angle*this.focus,W=this.mapSize.width/this.mapSize.height*this.aspect,$=J.distance||Q.far;if(Z!==Q.fov||W!==Q.aspect||$!==Q.far)Q.fov=Z,Q.aspect=W,Q.far=$,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class JQ extends s9{constructor(J,Q,Z=0,W=Math.PI/3,$=0,H=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(W0.DEFAULT_UP),this.updateMatrix(),this.target=new W0,this.distance=Z,this.angle=W,this.penumbra=$,this.decay=H,this.map=null,this.shadow=new EH}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var Y$=new vJ,E6=new A,xQ=new A;class NH extends e7{constructor(){super(new O0(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new PJ(4,2),this._viewportCount=6,this._viewports=[new sJ(2,1,1,1),new sJ(0,1,1,1),new sJ(3,1,1,1),new sJ(1,1,1,1),new sJ(3,0,1,1),new sJ(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(J,Q=0){let Z=this.camera,W=this.matrix,$=J.distance||Z.far;if($!==Z.far)Z.far=$,Z.updateProjectionMatrix();E6.setFromMatrixPosition(J.matrixWorld),Z.position.copy(E6),xQ.copy(Z.position),xQ.add(this._cubeDirections[Q]),Z.up.copy(this._cubeUps[Q]),Z.lookAt(xQ),Z.updateMatrixWorld(),W.makeTranslation(-E6.x,-E6.y,-E6.z),Y$.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Y$,Z.coordinateSystem,Z.reversedDepth)}}class QQ extends s9{constructor(J,Q,Z=0,W=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=Z,this.decay=W,this.shadow=new NH}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class o9 extends g7{constructor(J=-1,Q=1,Z=1,W=-1,$=0.1,H=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=W,this.near=$,this.far=H,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,W,$,H){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=W,this.view.width=$,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,W=(this.top+this.bottom)/2,$=Z-J,H=Z+J,X=W+Q,Y=W-Q;if(this.view!==null&&this.view.enabled){let K=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;$+=K*this.view.offsetX,H=$+K*this.view.width,X-=U*this.view.offsetY,Y=X-U*this.view.height}this.projectionMatrix.makeOrthographic($,H,X,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class OH extends e7{constructor(){super(new o9(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class i9 extends s9{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(W0.DEFAULT_UP),this.updateMatrix(),this.target=new W0,this.shadow=new OH}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class t8{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}var gQ=new WeakMap;class ZQ extends y8{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,Z,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let $=this,H=K8.get(`image-bitmap:${J}`);if(H!==void 0){if($.manager.itemStart(J),H.then){H.then((K)=>{if(gQ.has(H)===!0){if(W)W(gQ.get(H));$.manager.itemError(J),$.manager.itemEnd(J)}else{if(Q)Q(K);return $.manager.itemEnd(J),K}});return}return setTimeout(function(){if(Q)Q(H);$.manager.itemEnd(J)},0),H}let X={};X.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",X.headers=this.requestHeader,X.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Y=fetch(J,X).then(function(K){return K.blob()}).then(function(K){return createImageBitmap(K,Object.assign($.options,{colorSpaceConversion:"none"}))}).then(function(K){if(K8.add(`image-bitmap:${J}`,K),Q)Q(K);return $.manager.itemEnd(J),K}).catch(function(K){if(W)W(K);gQ.set(Y,K),K8.remove(`image-bitmap:${J}`),$.manager.itemError(J),$.manager.itemEnd(J)});K8.add(`image-bitmap:${J}`,Y),$.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class nZ extends O0{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J}}var sZ="\\[\\]\\.:\\/",jX=new RegExp("["+sZ+"]","g"),oZ="[^"+sZ+"]",yX="[^"+sZ.replace("\\.","")+"]",vX=/((?:WC+[\/:])*)/.source.replace("WC",oZ),fX=/(WCOD+)?/.source.replace("WCOD",yX),hX=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oZ),bX=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oZ),xX=new RegExp("^"+vX+fX+hX+bX+"$"),gX=["material","materials","bones","map"];class FH{constructor(J,Q,Z){let W=Z||oJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,W=this._bindings[Z];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let W=this._targetGroup.nCachedObjects_,$=Z.length;W!==$;++W)Z[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class oJ{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||oJ.parseTrackName(Q),this.node=oJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new oJ(J,Q,Z);else return new oJ.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(jX,"")}static parseTrackName(J){let Q=xX.exec(J);if(Q===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let $=Z.nodeName.substring(W+1);if(gX.indexOf($)!==-1)Z.nodeName=Z.nodeName.substring(0,W),Z.objectName=$}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function($){for(let H=0;H<$.length;H++){let X=$[H];if(X.name===Q||X.uuid===Q)return X;let Y=Z(X.children);if(Y)return Y}return null},W=Z(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let W=0,$=Z.length;W!==$;++W)J[Q++]=Z[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let W=0,$=Z.length;W!==$;++W)Z[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let W=0,$=Z.length;W!==$;++W)Z[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let W=0,$=Z.length;W!==$;++W)Z[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,W=Q.propertyName,$=Q.propertyIndex;if(!J)J=oJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let K=Q.objectIndex;switch(Z){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===K){K=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(K!==void 0){if(J[K]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[K]}}let H=J[W];if(H===void 0){let K=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+K+"."+W+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)X=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)X=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if($!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[$]!==void 0)$=J.morphTargetDictionary[$]}Y=this.BindingType.ArrayElement,this.resolvedProperty=H,this.propertyIndex=$}else if(H.fromArray!==void 0&&H.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=H;else if(Array.isArray(H))Y=this.BindingType.EntireArray,this.resolvedProperty=H;else this.propertyName=W;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}oJ.Composite=FH;oJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oJ.prototype.GetterByBindingType=[oJ.prototype._getValue_direct,oJ.prototype._getValue_array,oJ.prototype._getValue_arrayElement,oJ.prototype._getValue_toArray];oJ.prototype.SetterByBindingTypeAndVersioning=[[oJ.prototype._setValue_direct,oJ.prototype._setValue_direct_setNeedsUpdate,oJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oJ.prototype._setValue_array,oJ.prototype._setValue_array_setNeedsUpdate,oJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oJ.prototype._setValue_arrayElement,oJ.prototype._setValue_arrayElement_setNeedsUpdate,oJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oJ.prototype._setValue_fromArray,oJ.prototype._setValue_fromArray_setNeedsUpdate,oJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mq=new Float32Array(1);class y6{constructor(J=1,Q=0,Z=0){this.radius=J,this.phi=Q,this.theta=Z}set(J,Q,Z){return this.radius=J,this.phi=Q,this.theta=Z,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=xJ(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,Q,Z){if(this.radius=Math.sqrt(J*J+Q*Q+Z*Z),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,Z),this.phi=Math.acos(xJ(Q/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class WQ extends T8{constructor(J,Q=null){super();this.object=J,this.domElement=Q,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(J){if(J===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=J}disconnect(){}dispose(){}update(){}}function iZ(J,Q,Z,W){let $=pX(W);switch(Z){case 1021:return J*Q;case 1028:return J*Q/$.components*$.byteLength;case 1029:return J*Q/$.components*$.byteLength;case 1030:return J*Q*2/$.components*$.byteLength;case 1031:return J*Q*2/$.components*$.byteLength;case 1022:return J*Q*3/$.components*$.byteLength;case 1023:return J*Q*4/$.components*$.byteLength;case 1033:return J*Q*4/$.components*$.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${Z} format.`)}function pX(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="179";function gH(){let J=null,Q=!1,Z=null,W=null;function $(H,X){Z(H,X),W=J.requestAnimationFrame($)}return{start:function(){if(Q===!0)return;if(Z===null)return;W=J.requestAnimationFrame($),Q=!0},stop:function(){J.cancelAnimationFrame(W),Q=!1},setAnimationLoop:function(H){Z=H},setContext:function(H){J=H}}}function lX(J){let Q=new WeakMap;function Z(Y,K){let{array:U,usage:G}=Y,q=U.byteLength,E=J.createBuffer();J.bindBuffer(K,E),J.bufferData(K,U,G),Y.onUploadCallback();let F;if(U instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)F=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(Y.isFloat16BufferAttribute)F=J.HALF_FLOAT;else F=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)F=J.SHORT;else if(U instanceof Uint32Array)F=J.UNSIGNED_INT;else if(U instanceof Int32Array)F=J.INT;else if(U instanceof Int8Array)F=J.BYTE;else if(U instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:E,type:F,bytesPerElement:U.BYTES_PER_ELEMENT,version:Y.version,size:q}}function W(Y,K,U){let{array:G,updateRanges:q}=K;if(J.bindBuffer(U,Y),q.length===0)J.bufferSubData(U,0,G);else{q.sort((F,k)=>F.start-k.start);let E=0;for(let F=1;F<q.length;F++){let k=q[E],M=q[F];if(M.start<=k.start+k.count+1)k.count=Math.max(k.count,M.start+M.count-k.start);else++E,q[E]=M}q.length=E+1;for(let F=0,k=q.length;F<k;F++){let M=q[F];J.bufferSubData(U,M.start*G.BYTES_PER_ELEMENT,G,M.start,M.count)}K.clearUpdateRanges()}K.onUploadCallback()}function $(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function H(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let K=Q.get(Y);if(K)J.deleteBuffer(K.buffer),Q.delete(Y)}function X(Y,K){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let G=Q.get(Y);if(!G||G.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let U=Q.get(Y);if(U===void 0)Q.set(Y,Z(Y,K));else if(U.version<Y.version){if(U.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(U.buffer,Y,K),U.version=Y.version}}return{get:$,remove:H,update:X}}var dX=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mX=`#ifdef USE_ALPHAHASH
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
#endif`,uX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,oX=`#ifdef USE_AOMAP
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
#endif`,iX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aX=`#ifdef USE_BATCHING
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
#endif`,rX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JK=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,QK=`#ifdef USE_IRIDESCENCE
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
#endif`,ZK=`#ifdef USE_BUMPMAP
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
#endif`,WK=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$K=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HK=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YK=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,XK=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,KK=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,UK=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,GK=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qK=`#define PI 3.141592653589793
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
} // validated`,EK=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,NK=`vec3 transformedNormal = objectNormal;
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
#endif`,OK=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FK=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RK=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kK=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MK="gl_FragColor = linearToOutputTexel( gl_FragColor );",DK=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,LK=`#ifdef USE_ENVMAP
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
#endif`,VK=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,zK=`#ifdef USE_ENVMAP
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
#endif`,BK=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CK=`#ifdef USE_ENVMAP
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
#endif`,_K=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wK=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,IK=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,PK=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,TK=`#ifdef USE_GRADIENTMAP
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
}`,AK=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,SK=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yK=`uniform bool receiveShadow;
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
#endif`,vK=`#ifdef USE_ENVMAP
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
#endif`,fK=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bK=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gK=`PhysicalMaterial material;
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
#endif`,pK=`struct PhysicalMaterial {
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
}`,lK=`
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
#endif`,dK=`#if defined( RE_IndirectDiffuse )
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
#endif`,mK=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uK=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cK=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nK=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sK=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oK=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iK=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aK=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rK=`#if defined( USE_POINTS_UV )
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
#endif`,tK=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eK=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,QU=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ZU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WU=`#ifdef USE_MORPHTARGETS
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
#endif`,$U=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,XU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,GU=`#ifdef USE_NORMALMAP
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
#endif`,qU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,EU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,NU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,FU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RU=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,BU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,CU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_U=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wU=`float getShadowMask() {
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
}`,IU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PU=`#ifdef USE_SKINNING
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
#endif`,TU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AU=`#ifdef USE_SKINNING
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
#endif`,SU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fU=`#ifdef USE_TRANSMISSION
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
#endif`,hU=`#ifdef USE_TRANSMISSION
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
#endif`,bU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dU=`uniform sampler2D t2D;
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
}`,mU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uU=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sU=`#include <common>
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
}`,oU=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,iU=`#define DISTANCE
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
}`,aU=`#define DISTANCE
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
}`,rU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eU=`uniform float scale;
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
}`,JG=`uniform vec3 diffuse;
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
}`,QG=`#include <common>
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
}`,ZG=`uniform vec3 diffuse;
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
}`,WG=`#define LAMBERT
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
}`,$G=`#define LAMBERT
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
}`,HG=`#define MATCAP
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
}`,YG=`#define MATCAP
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
}`,XG=`#define NORMAL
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
}`,KG=`#define NORMAL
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
}`,UG=`#define PHONG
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
}`,GG=`#define PHONG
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
}`,qG=`#define STANDARD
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
}`,EG=`#define STANDARD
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
}`,NG=`#define TOON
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
}`,OG=`#define TOON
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
}`,FG=`uniform float size;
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
}`,RG=`uniform vec3 diffuse;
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
}`,kG=`#include <common>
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
}`,MG=`uniform vec3 color;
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
}`,DG=`uniform float rotation;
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
}`,LG=`uniform vec3 diffuse;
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
}`,hJ={alphahash_fragment:dX,alphahash_pars_fragment:mX,alphamap_fragment:uX,alphamap_pars_fragment:cX,alphatest_fragment:nX,alphatest_pars_fragment:sX,aomap_fragment:oX,aomap_pars_fragment:iX,batching_pars_vertex:aX,batching_vertex:rX,begin_vertex:tX,beginnormal_vertex:eX,bsdfs:JK,iridescence_fragment:QK,bumpmap_pars_fragment:ZK,clipping_planes_fragment:WK,clipping_planes_pars_fragment:$K,clipping_planes_pars_vertex:HK,clipping_planes_vertex:YK,color_fragment:XK,color_pars_fragment:KK,color_pars_vertex:UK,color_vertex:GK,common:qK,cube_uv_reflection_fragment:EK,defaultnormal_vertex:NK,displacementmap_pars_vertex:OK,displacementmap_vertex:FK,emissivemap_fragment:RK,emissivemap_pars_fragment:kK,colorspace_fragment:MK,colorspace_pars_fragment:DK,envmap_fragment:LK,envmap_common_pars_fragment:VK,envmap_pars_fragment:zK,envmap_pars_vertex:BK,envmap_physical_pars_fragment:vK,envmap_vertex:CK,fog_vertex:_K,fog_pars_vertex:wK,fog_fragment:IK,fog_pars_fragment:PK,gradientmap_pars_fragment:TK,lightmap_pars_fragment:AK,lights_lambert_fragment:SK,lights_lambert_pars_fragment:jK,lights_pars_begin:yK,lights_toon_fragment:fK,lights_toon_pars_fragment:hK,lights_phong_fragment:bK,lights_phong_pars_fragment:xK,lights_physical_fragment:gK,lights_physical_pars_fragment:pK,lights_fragment_begin:lK,lights_fragment_maps:dK,lights_fragment_end:mK,logdepthbuf_fragment:uK,logdepthbuf_pars_fragment:cK,logdepthbuf_pars_vertex:nK,logdepthbuf_vertex:sK,map_fragment:oK,map_pars_fragment:iK,map_particle_fragment:aK,map_particle_pars_fragment:rK,metalnessmap_fragment:tK,metalnessmap_pars_fragment:eK,morphinstance_vertex:JU,morphcolor_vertex:QU,morphnormal_vertex:ZU,morphtarget_pars_vertex:WU,morphtarget_vertex:$U,normal_fragment_begin:HU,normal_fragment_maps:YU,normal_pars_fragment:XU,normal_pars_vertex:KU,normal_vertex:UU,normalmap_pars_fragment:GU,clearcoat_normal_fragment_begin:qU,clearcoat_normal_fragment_maps:EU,clearcoat_pars_fragment:NU,iridescence_pars_fragment:OU,opaque_fragment:FU,packing:RU,premultiplied_alpha_fragment:kU,project_vertex:MU,dithering_fragment:DU,dithering_pars_fragment:LU,roughnessmap_fragment:VU,roughnessmap_pars_fragment:zU,shadowmap_pars_fragment:BU,shadowmap_pars_vertex:CU,shadowmap_vertex:_U,shadowmask_pars_fragment:wU,skinbase_vertex:IU,skinning_pars_vertex:PU,skinning_vertex:TU,skinnormal_vertex:AU,specularmap_fragment:SU,specularmap_pars_fragment:jU,tonemapping_fragment:yU,tonemapping_pars_fragment:vU,transmission_fragment:fU,transmission_pars_fragment:hU,uv_pars_fragment:bU,uv_pars_vertex:xU,uv_vertex:gU,worldpos_vertex:pU,background_vert:lU,background_frag:dU,backgroundCube_vert:mU,backgroundCube_frag:uU,cube_vert:cU,cube_frag:nU,depth_vert:sU,depth_frag:oU,distanceRGBA_vert:iU,distanceRGBA_frag:aU,equirect_vert:rU,equirect_frag:tU,linedashed_vert:eU,linedashed_frag:JG,meshbasic_vert:QG,meshbasic_frag:ZG,meshlambert_vert:WG,meshlambert_frag:$G,meshmatcap_vert:HG,meshmatcap_frag:YG,meshnormal_vert:XG,meshnormal_frag:KG,meshphong_vert:UG,meshphong_frag:GG,meshphysical_vert:qG,meshphysical_frag:EG,meshtoon_vert:NG,meshtoon_frag:OG,points_vert:FG,points_frag:RG,shadow_vert:kG,shadow_frag:MG,sprite_vert:DG,sprite_frag:LG},ZJ={common:{diffuse:{value:new TJ(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fJ},alphaMap:{value:null},alphaMapTransform:{value:new fJ},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fJ}},envmap:{envMap:{value:null},envMapRotation:{value:new fJ},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fJ}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fJ}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fJ},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fJ},normalScale:{value:new PJ(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fJ},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fJ}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fJ}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fJ}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new TJ(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new TJ(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fJ},alphaTest:{value:0},uvTransform:{value:new fJ}},sprite:{diffuse:{value:new TJ(16777215)},opacity:{value:1},center:{value:new PJ(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fJ},alphaMap:{value:null},alphaMapTransform:{value:new fJ},alphaTest:{value:0}}},O8={basic:{uniforms:w0([ZJ.common,ZJ.specularmap,ZJ.envmap,ZJ.aomap,ZJ.lightmap,ZJ.fog]),vertexShader:hJ.meshbasic_vert,fragmentShader:hJ.meshbasic_frag},lambert:{uniforms:w0([ZJ.common,ZJ.specularmap,ZJ.envmap,ZJ.aomap,ZJ.lightmap,ZJ.emissivemap,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,ZJ.fog,ZJ.lights,{emissive:{value:new TJ(0)}}]),vertexShader:hJ.meshlambert_vert,fragmentShader:hJ.meshlambert_frag},phong:{uniforms:w0([ZJ.common,ZJ.specularmap,ZJ.envmap,ZJ.aomap,ZJ.lightmap,ZJ.emissivemap,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,ZJ.fog,ZJ.lights,{emissive:{value:new TJ(0)},specular:{value:new TJ(1118481)},shininess:{value:30}}]),vertexShader:hJ.meshphong_vert,fragmentShader:hJ.meshphong_frag},standard:{uniforms:w0([ZJ.common,ZJ.envmap,ZJ.aomap,ZJ.lightmap,ZJ.emissivemap,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,ZJ.roughnessmap,ZJ.metalnessmap,ZJ.fog,ZJ.lights,{emissive:{value:new TJ(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hJ.meshphysical_vert,fragmentShader:hJ.meshphysical_frag},toon:{uniforms:w0([ZJ.common,ZJ.aomap,ZJ.lightmap,ZJ.emissivemap,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,ZJ.gradientmap,ZJ.fog,ZJ.lights,{emissive:{value:new TJ(0)}}]),vertexShader:hJ.meshtoon_vert,fragmentShader:hJ.meshtoon_frag},matcap:{uniforms:w0([ZJ.common,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,ZJ.fog,{matcap:{value:null}}]),vertexShader:hJ.meshmatcap_vert,fragmentShader:hJ.meshmatcap_frag},points:{uniforms:w0([ZJ.points,ZJ.fog]),vertexShader:hJ.points_vert,fragmentShader:hJ.points_frag},dashed:{uniforms:w0([ZJ.common,ZJ.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hJ.linedashed_vert,fragmentShader:hJ.linedashed_frag},depth:{uniforms:w0([ZJ.common,ZJ.displacementmap]),vertexShader:hJ.depth_vert,fragmentShader:hJ.depth_frag},normal:{uniforms:w0([ZJ.common,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,{opacity:{value:1}}]),vertexShader:hJ.meshnormal_vert,fragmentShader:hJ.meshnormal_frag},sprite:{uniforms:w0([ZJ.sprite,ZJ.fog]),vertexShader:hJ.sprite_vert,fragmentShader:hJ.sprite_frag},background:{uniforms:{uvTransform:{value:new fJ},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hJ.background_vert,fragmentShader:hJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fJ}},vertexShader:hJ.backgroundCube_vert,fragmentShader:hJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hJ.cube_vert,fragmentShader:hJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hJ.equirect_vert,fragmentShader:hJ.equirect_frag},distanceRGBA:{uniforms:w0([ZJ.common,ZJ.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:hJ.distanceRGBA_vert,fragmentShader:hJ.distanceRGBA_frag},shadow:{uniforms:w0([ZJ.lights,ZJ.fog,{color:{value:new TJ(0)},opacity:{value:1}}]),vertexShader:hJ.shadow_vert,fragmentShader:hJ.shadow_frag}};O8.physical={uniforms:w0([O8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fJ},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fJ},clearcoatNormalScale:{value:new PJ(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fJ},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fJ},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fJ},sheen:{value:0},sheenColor:{value:new TJ(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fJ},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fJ},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fJ},transmissionSamplerSize:{value:new PJ},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fJ},attenuationDistance:{value:0},attenuationColor:{value:new TJ(0)},specularColor:{value:new TJ(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fJ},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fJ},anisotropyVector:{value:new PJ},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fJ}}]),vertexShader:hJ.meshphysical_vert,fragmentShader:hJ.meshphysical_frag};var $Q={r:0,b:0,g:0},O9=new W8,VG=new vJ;function zG(J,Q,Z,W,$,H,X){let Y=new TJ(0),K=H===!0?0:1,U,G,q=null,E=0,F=null;function k(L){let _=L.isScene===!0?L.background:null;if(_&&_.isTexture)_=(L.backgroundBlurriness>0?Z:Q).get(_);return _}function M(L){let _=!1,v=k(L);if(v===null)O(Y,K);else if(v&&v.isColor)O(v,1),_=!0;let w=J.xr.getEnvironmentBlendMode();if(w==="additive")W.buffers.color.setClear(0,0,0,1,X);else if(w==="alpha-blend")W.buffers.color.setClear(0,0,0,0,X);if(J.autoClear||_)W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function N(L,_){let v=k(_);if(v&&(v.isCubeTexture||v.mapping===k6)){if(G===void 0)G=new R0(new o8(1,1,1),new N8({name:"BackgroundCubeMaterial",uniforms:N9(O8.backgroundCube.uniforms),vertexShader:O8.backgroundCube.vertexShader,fragmentShader:O8.backgroundCube.fragmentShader,side:p0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(w,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),$.update(G);if(O9.copy(_.backgroundRotation),O9.x*=-1,O9.y*=-1,O9.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1)O9.y*=-1,O9.z*=-1;if(G.material.uniforms.envMap.value=v,G.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,G.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(VG.makeRotationFromEuler(O9)),G.material.toneMapped=lJ.getTransfer(v.colorSpace)!==$0,q!==v||E!==v.version||F!==J.toneMapping)G.material.needsUpdate=!0,q=v,E=v.version,F=J.toneMapping;G.layers.enableAll(),L.unshift(G,G.geometry,G.material,0,0,null)}else if(v&&v.isTexture){if(U===void 0)U=new R0(new S6(2,2),new N8({name:"BackgroundMaterial",uniforms:N9(O8.background.uniforms),vertexShader:O8.background.vertexShader,fragmentShader:O8.background.fragmentShader,side:m8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),$.update(U);if(U.material.uniforms.t2D.value=v,U.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,U.material.toneMapped=lJ.getTransfer(v.colorSpace)!==$0,v.matrixAutoUpdate===!0)v.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(v.matrix),q!==v||E!==v.version||F!==J.toneMapping)U.material.needsUpdate=!0,q=v,E=v.version,F=J.toneMapping;U.layers.enableAll(),L.unshift(U,U.geometry,U.material,0,0,null)}}function O(L,_){L.getRGB($Q,fZ(J)),W.buffers.color.setClear($Q.r,$Q.g,$Q.b,_,X)}function C(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0}return{getClearColor:function(){return Y},setClearColor:function(L,_=1){Y.set(L),K=_,O(Y,K)},getClearAlpha:function(){return K},setClearAlpha:function(L){K=L,O(Y,K)},render:M,addToRenderList:N,dispose:C}}function BG(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},$=E(null),H=$,X=!1;function Y(V,j,m,l,c){let i=!1,u=q(l,m,j);if(H!==u)H=u,U(H.object);if(i=F(V,l,m,c),i)k(V,l,m,c);if(c!==null)Q.update(c,J.ELEMENT_ARRAY_BUFFER);if(i||X){if(X=!1,_(V,j,m,l),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(c).buffer)}}function K(){return J.createVertexArray()}function U(V){return J.bindVertexArray(V)}function G(V){return J.deleteVertexArray(V)}function q(V,j,m){let l=m.wireframe===!0,c=W[V.id];if(c===void 0)c={},W[V.id]=c;let i=c[j.id];if(i===void 0)i={},c[j.id]=i;let u=i[l];if(u===void 0)u=E(K()),i[l]=u;return u}function E(V){let j=[],m=[],l=[];for(let c=0;c<Z;c++)j[c]=0,m[c]=0,l[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:m,attributeDivisors:l,object:V,attributes:{},index:null}}function F(V,j,m,l){let c=H.attributes,i=j.attributes,u=0,r=m.getAttributes();for(let g in r)if(r[g].location>=0){let UJ=c[g],AJ=i[g];if(AJ===void 0){if(g==="instanceMatrix"&&V.instanceMatrix)AJ=V.instanceMatrix;if(g==="instanceColor"&&V.instanceColor)AJ=V.instanceColor}if(UJ===void 0)return!0;if(UJ.attribute!==AJ)return!0;if(AJ&&UJ.data!==AJ.data)return!0;u++}if(H.attributesNum!==u)return!0;if(H.index!==l)return!0;return!1}function k(V,j,m,l){let c={},i=j.attributes,u=0,r=m.getAttributes();for(let g in r)if(r[g].location>=0){let UJ=i[g];if(UJ===void 0){if(g==="instanceMatrix"&&V.instanceMatrix)UJ=V.instanceMatrix;if(g==="instanceColor"&&V.instanceColor)UJ=V.instanceColor}let AJ={};if(AJ.attribute=UJ,UJ&&UJ.data)AJ.data=UJ.data;c[g]=AJ,u++}H.attributes=c,H.attributesNum=u,H.index=l}function M(){let V=H.newAttributes;for(let j=0,m=V.length;j<m;j++)V[j]=0}function N(V){O(V,0)}function O(V,j){let{newAttributes:m,enabledAttributes:l,attributeDivisors:c}=H;if(m[V]=1,l[V]===0)J.enableVertexAttribArray(V),l[V]=1;if(c[V]!==j)J.vertexAttribDivisor(V,j),c[V]=j}function C(){let{newAttributes:V,enabledAttributes:j}=H;for(let m=0,l=j.length;m<l;m++)if(j[m]!==V[m])J.disableVertexAttribArray(m),j[m]=0}function L(V,j,m,l,c,i,u){if(u===!0)J.vertexAttribIPointer(V,j,m,c,i);else J.vertexAttribPointer(V,j,m,l,c,i)}function _(V,j,m,l){M();let c=l.attributes,i=m.getAttributes(),u=j.defaultAttributeValues;for(let r in i){let g=i[r];if(g.location>=0){let WJ=c[r];if(WJ===void 0){if(r==="instanceMatrix"&&V.instanceMatrix)WJ=V.instanceMatrix;if(r==="instanceColor"&&V.instanceColor)WJ=V.instanceColor}if(WJ!==void 0){let{normalized:UJ,itemSize:AJ}=WJ,mJ=Q.get(WJ);if(mJ===void 0)continue;let{buffer:Y0,type:d,bytesPerElement:$J}=mJ,MJ=d===J.INT||d===J.UNSIGNED_INT||WJ.gpuType===nQ;if(WJ.isInterleavedBufferAttribute){let GJ=WJ.data,RJ=GJ.stride,uJ=WJ.offset;if(GJ.isInstancedInterleavedBuffer){for(let cJ=0;cJ<g.locationSize;cJ++)O(g.location+cJ,GJ.meshPerAttribute);if(V.isInstancedMesh!==!0&&l._maxInstanceCount===void 0)l._maxInstanceCount=GJ.meshPerAttribute*GJ.count}else for(let cJ=0;cJ<g.locationSize;cJ++)N(g.location+cJ);J.bindBuffer(J.ARRAY_BUFFER,Y0);for(let cJ=0;cJ<g.locationSize;cJ++)L(g.location+cJ,AJ/g.locationSize,d,UJ,RJ*$J,(uJ+AJ/g.locationSize*cJ)*$J,MJ)}else{if(WJ.isInstancedBufferAttribute){for(let GJ=0;GJ<g.locationSize;GJ++)O(g.location+GJ,WJ.meshPerAttribute);if(V.isInstancedMesh!==!0&&l._maxInstanceCount===void 0)l._maxInstanceCount=WJ.meshPerAttribute*WJ.count}else for(let GJ=0;GJ<g.locationSize;GJ++)N(g.location+GJ);J.bindBuffer(J.ARRAY_BUFFER,Y0);for(let GJ=0;GJ<g.locationSize;GJ++)L(g.location+GJ,AJ/g.locationSize,d,UJ,AJ*$J,AJ/g.locationSize*GJ*$J,MJ)}}else if(u!==void 0){let UJ=u[r];if(UJ!==void 0)switch(UJ.length){case 2:J.vertexAttrib2fv(g.location,UJ);break;case 3:J.vertexAttrib3fv(g.location,UJ);break;case 4:J.vertexAttrib4fv(g.location,UJ);break;default:J.vertexAttrib1fv(g.location,UJ)}}}}C()}function v(){x();for(let V in W){let j=W[V];for(let m in j){let l=j[m];for(let c in l)G(l[c].object),delete l[c];delete j[m]}delete W[V]}}function w(V){if(W[V.id]===void 0)return;let j=W[V.id];for(let m in j){let l=j[m];for(let c in l)G(l[c].object),delete l[c];delete j[m]}delete W[V.id]}function T(V){for(let j in W){let m=W[j];if(m[V.id]===void 0)continue;let l=m[V.id];for(let c in l)G(l[c].object),delete l[c];delete m[V.id]}}function x(){if(z(),X=!0,H===$)return;H=$,U(H.object)}function z(){$.geometry=null,$.program=null,$.wireframe=!1}return{setup:Y,reset:x,resetDefaultState:z,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:N,disableUnusedAttributes:C}}function CG(J,Q,Z){let W;function $(U){W=U}function H(U,G){J.drawArrays(W,U,G),Z.update(G,W,1)}function X(U,G,q){if(q===0)return;J.drawArraysInstanced(W,U,G,q),Z.update(G,W,q)}function Y(U,G,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,U,0,G,0,q);let F=0;for(let k=0;k<q;k++)F+=G[k];Z.update(F,W,1)}function K(U,G,q,E){if(q===0)return;let F=Q.get("WEBGL_multi_draw");if(F===null)for(let k=0;k<U.length;k++)X(U[k],G[k],E[k]);else{F.multiDrawArraysInstancedWEBGL(W,U,0,G,0,E,0,q);let k=0;for(let M=0;M<q;M++)k+=G[M]*E[M];Z.update(k,W,1)}}this.setMode=$,this.render=H,this.renderInstances=X,this.renderMultiDraw=Y,this.renderMultiDrawInstances=K}function _G(J,Q,Z,W){let $;function H(){if($!==void 0)return $;if(Q.has("EXT_texture_filter_anisotropic")===!0){let T=Q.get("EXT_texture_filter_anisotropic");$=J.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else $=0;return $}function X(T){if(T!==G8&&W.convert(T)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(T){let x=T===D6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(T!==c8&&W.convert(T)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==n8&&!x)return!1;return!0}function K(T){if(T==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";T="mediump"}if(T==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=Z.precision!==void 0?Z.precision:"highp",G=K(U);if(G!==U)console.warn("THREE.WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let q=Z.logarithmicDepthBuffer===!0,E=Z.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),k=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),N=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),C=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),L=J.getParameter(J.MAX_VARYING_VECTORS),_=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),v=k>0,w=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:H,getMaxPrecision:K,textureFormatReadable:X,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:q,reversedDepthBuffer:E,maxTextures:F,maxVertexTextures:k,maxTextureSize:M,maxCubemapSize:N,maxAttributes:O,maxVertexUniforms:C,maxVaryings:L,maxFragmentUniforms:_,vertexTextures:v,maxSamples:w}}function wG(J){let Q=this,Z=null,W=0,$=!1,H=!1,X=new J8,Y=new fJ,K={value:null,needsUpdate:!1};this.uniform=K,this.numPlanes=0,this.numIntersection=0,this.init=function(q,E){let F=q.length!==0||E||W!==0||$;return $=E,W=q.length,F},this.beginShadows=function(){H=!0,G(null)},this.endShadows=function(){H=!1},this.setGlobalState=function(q,E){Z=G(q,E,0)},this.setState=function(q,E,F){let{clippingPlanes:k,clipIntersection:M,clipShadows:N}=q,O=J.get(q);if(!$||k===null||k.length===0||H&&!N)if(H)G(null);else U();else{let C=H?0:W,L=C*4,_=O.clippingState||null;K.value=_,_=G(k,E,L,F);for(let v=0;v!==L;++v)_[v]=Z[v];O.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=C}};function U(){if(K.value!==Z)K.value=Z,K.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function G(q,E,F,k){let M=q!==null?q.length:0,N=null;if(M!==0){if(N=K.value,k!==!0||N===null){let O=F+M*4,C=E.matrixWorldInverse;if(Y.getNormalMatrix(C),N===null||N.length<O)N=new Float32Array(O);for(let L=0,_=F;L!==M;++L,_+=4)X.copy(q[L]).applyMatrix4(C,Y),X.normal.toArray(N,_),N[_+3]=X.constant}K.value=N,K.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,N}}function IG(J){let Q=new WeakMap;function Z(X,Y){if(Y===B7)X.mapping=g9;else if(Y===C7)X.mapping=G9;return X}function W(X){if(X&&X.isTexture){let Y=X.mapping;if(Y===B7||Y===C7)if(Q.has(X)){let K=Q.get(X).texture;return Z(K,X.mapping)}else{let K=X.image;if(K&&K.height>0){let U=new bZ(K.height);return U.fromEquirectangularTexture(J,X),Q.set(X,U),X.addEventListener("dispose",$),Z(U.texture,X.mapping)}else return null}}return X}function $(X){let Y=X.target;Y.removeEventListener("dispose",$);let K=Q.get(Y);if(K!==void 0)Q.delete(Y),K.dispose()}function H(){Q=new WeakMap}return{get:W,dispose:H}}var r9=4,RH=[0.125,0.215,0.35,0.446,0.526,0.582],k9=20,aZ=new o9,kH=new TJ,rZ=null,tZ=0,eZ=0,JW=!1,R9=(1+Math.sqrt(5))/2,a9=1/R9,MH=[new A(-R9,a9,0),new A(R9,a9,0),new A(-a9,0,R9),new A(a9,0,R9),new A(0,R9,-a9),new A(0,R9,a9),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],PG=new A;class ZW{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,Z=0.1,W=100,$={}){let{size:H=256,position:X=PG}=$;rZ=this._renderer.getRenderTarget(),tZ=this._renderer.getActiveCubeFace(),eZ=this._renderer.getActiveMipmapLevel(),JW=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(H);let Y=this._allocateTargets();if(Y.depthBuffer=!0,this._sceneToCubeUV(J,Z,W,Y,X),Q>0)this._blur(Y,0,0,Q);return this._applyPMREM(Y),this._cleanup(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=VH(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=LH(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(rZ,tZ,eZ),this._renderer.xr.enabled=JW,J.scissorTest=!1,HQ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===g9||J.mapping===G9)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);rZ=this._renderer.getRenderTarget(),tZ=this._renderer.getActiveCubeFace(),eZ=this._renderer.getActiveMipmapLevel(),JW=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Z=Q||this._allocateTargets();return this._textureToCubeUV(J,Z),this._applyPMREM(Z),this._cleanup(Z),Z}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,Z={magFilter:$8,minFilter:$8,generateMipmaps:!1,type:D6,format:G8,colorSpace:T0,depthBuffer:!1},W=DH(J,Q,Z);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=DH(J,Q,Z);let{_lodMax:$}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=TG($)),this._blurMaterial=AG($,J,Q)}return W}_compileMaterial(J){let Q=new R0(this._lodPlanes[0],J);this._renderer.compile(Q,aZ)}_sceneToCubeUV(J,Q,Z,W,$){let Y=new O0(90,1,Q,Z),K=[1,-1,1,1,1,1],U=[1,1,1,-1,-1,-1],G=this._renderer,q=G.autoClear,E=G.toneMapping;if(G.getClearColor(kH),G.toneMapping=w8,G.autoClear=!1,G.state.buffers.depth.getReversed())G.setRenderTarget(W),G.clearDepth(),G.setRenderTarget(null);let k=new E8({name:"PMREM.Background",side:p0,depthWrite:!1,depthTest:!1}),M=new R0(new o8,k),N=!1,O=J.background;if(O){if(O.isColor)k.color.copy(O),J.background=null,N=!0}else k.color.copy(kH),N=!0;for(let C=0;C<6;C++){let L=C%3;if(L===0)Y.up.set(0,K[C],0),Y.position.set($.x,$.y,$.z),Y.lookAt($.x+U[C],$.y,$.z);else if(L===1)Y.up.set(0,0,K[C]),Y.position.set($.x,$.y,$.z),Y.lookAt($.x,$.y+U[C],$.z);else Y.up.set(0,K[C],0),Y.position.set($.x,$.y,$.z),Y.lookAt($.x,$.y,$.z+U[C]);let _=this._cubeSize;if(HQ(W,L*_,C>2?_:0,_,_),G.setRenderTarget(W),N)G.render(M,Y);G.render(J,Y)}M.geometry.dispose(),M.material.dispose(),G.toneMapping=E,G.autoClear=q,J.background=O}_textureToCubeUV(J,Q){let Z=this._renderer,W=J.mapping===g9||J.mapping===G9;if(W){if(this._cubemapMaterial===null)this._cubemapMaterial=VH();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=LH();let $=W?this._cubemapMaterial:this._equirectMaterial,H=new R0(this._lodPlanes[0],$),X=$.uniforms;X.envMap.value=J;let Y=this._cubeSize;HQ(Q,0,0,3*Y,2*Y),Z.setRenderTarget(Q),Z.render(H,aZ)}_applyPMREM(J){let Q=this._renderer,Z=Q.autoClear;Q.autoClear=!1;let W=this._lodPlanes.length;for(let $=1;$<W;$++){let H=Math.sqrt(this._sigmas[$]*this._sigmas[$]-this._sigmas[$-1]*this._sigmas[$-1]),X=MH[(W-$-1)%MH.length];this._blur(J,$-1,$,H,X)}Q.autoClear=Z}_blur(J,Q,Z,W,$){let H=this._pingPongRenderTarget;this._halfBlur(J,H,Q,Z,W,"latitudinal",$),this._halfBlur(H,J,Z,Z,W,"longitudinal",$)}_halfBlur(J,Q,Z,W,$,H,X){let Y=this._renderer,K=this._blurMaterial;if(H!=="latitudinal"&&H!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let U=3,G=new R0(this._lodPlanes[W],K),q=K.uniforms,E=this._sizeLods[Z]-1,F=isFinite($)?Math.PI/(2*E):2*Math.PI/(2*k9-1),k=$/F,M=isFinite($)?1+Math.floor(U*k):k9;if(M>k9)console.warn(`sigmaRadians, ${$}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${k9}`);let N=[],O=0;for(let w=0;w<k9;++w){let T=w/k,x=Math.exp(-T*T/2);if(N.push(x),w===0)O+=x;else if(w<M)O+=2*x}for(let w=0;w<N.length;w++)N[w]=N[w]/O;if(q.envMap.value=J.texture,q.samples.value=M,q.weights.value=N,q.latitudinal.value=H==="latitudinal",X)q.poleAxis.value=X;let{_lodMax:C}=this;q.dTheta.value=F,q.mipInt.value=C-Z;let L=this._sizeLods[W],_=3*L*(W>C-r9?W-C+r9:0),v=4*(this._cubeSize-L);HQ(Q,_,v,3*L,2*L),Y.setRenderTarget(Q),Y.render(G,aZ)}}function TG(J){let Q=[],Z=[],W=[],$=J,H=J-r9+1+RH.length;for(let X=0;X<H;X++){let Y=Math.pow(2,$);Z.push(Y);let K=1/Y;if(X>J-r9)K=RH[X-J+r9-1];else if(X===0)K=0;W.push(K);let U=1/(Y-2),G=-U,q=1+U,E=[G,G,q,G,q,q,G,G,q,q,G,q],F=6,k=6,M=3,N=2,O=1,C=new Float32Array(M*k*F),L=new Float32Array(N*k*F),_=new Float32Array(O*k*F);for(let w=0;w<F;w++){let T=w%3*2/3-1,x=w>2?0:-1,z=[T,x,0,T+0.6666666666666666,x,0,T+0.6666666666666666,x+1,0,T,x,0,T+0.6666666666666666,x+1,0,T,x+1,0];C.set(z,M*k*w),L.set(E,N*k*w);let V=[w,w,w,w,w,w];_.set(V,O*k*w)}let v=new A0;if(v.setAttribute("position",new F0(C,M)),v.setAttribute("uv",new F0(L,N)),v.setAttribute("faceIndex",new F0(_,O)),Q.push(v),$>r9)$--}return{lodPlanes:Q,sizeLods:Z,sigmas:W}}function DH(J,Q,Z){let W=new A8(J,Q,Z);return W.texture.mapping=k6,W.texture.name="PMREM.cubeUv",W.scissorTest=!0,W}function HQ(J,Q,Z,W,$){J.viewport.set(Q,Z,W,$),J.scissor.set(Q,Z,W,$)}function AG(J,Q,Z){let W=new Float32Array(k9),$=new A(0,1,0);return new N8({name:"SphericalGaussianBlur",defines:{n:k9,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/Z,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:W},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:$}},vertexShader:$W(),fragmentShader:`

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
		`,blending:u8,depthTest:!1,depthWrite:!1})}function LH(){return new N8({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$W(),fragmentShader:`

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
		`,blending:u8,depthTest:!1,depthWrite:!1})}function VH(){return new N8({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$W(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:u8,depthTest:!1,depthWrite:!1})}function $W(){return`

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
	`}function SG(J){let Q=new WeakMap,Z=null;function W(Y){if(Y&&Y.isTexture){let K=Y.mapping,U=K===B7||K===C7,G=K===g9||K===G9;if(U||G){let q=Q.get(Y),E=q!==void 0?q.texture.pmremVersion:0;if(Y.isRenderTargetTexture&&Y.pmremVersion!==E){if(Z===null)Z=new ZW(J);return q=U?Z.fromEquirectangular(Y,q):Z.fromCubemap(Y,q),q.texture.pmremVersion=Y.pmremVersion,Q.set(Y,q),q.texture}else if(q!==void 0)return q.texture;else{let F=Y.image;if(U&&F&&F.height>0||G&&F&&$(F)){if(Z===null)Z=new ZW(J);return q=U?Z.fromEquirectangular(Y):Z.fromCubemap(Y),q.texture.pmremVersion=Y.pmremVersion,Q.set(Y,q),Y.addEventListener("dispose",H),q.texture}else return null}}}return Y}function $(Y){let K=0,U=6;for(let G=0;G<U;G++)if(Y[G]!==void 0)K++;return K===U}function H(Y){let K=Y.target;K.removeEventListener("dispose",H);let U=Q.get(K);if(U!==void 0)Q.delete(K),U.dispose()}function X(){if(Q=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:W,dispose:X}}function jG(J){let Q={};function Z(W){if(Q[W]!==void 0)return Q[W];let $;switch(W){case"WEBGL_depth_texture":$=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":$=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":$=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":$=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:$=J.getExtension(W)}return Q[W]=$,$}return{has:function(W){return Z(W)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(W){let $=Z(W);if($===null)K9("THREE.WebGLRenderer: "+W+" extension not supported.");return $}}}function yG(J,Q,Z,W){let $={},H=new WeakMap;function X(q){let E=q.target;if(E.index!==null)Q.remove(E.index);for(let k in E.attributes)Q.remove(E.attributes[k]);E.removeEventListener("dispose",X),delete $[E.id];let F=H.get(E);if(F)Q.remove(F),H.delete(E);if(W.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;Z.memory.geometries--}function Y(q,E){if($[E.id]===!0)return E;return E.addEventListener("dispose",X),$[E.id]=!0,Z.memory.geometries++,E}function K(q){let E=q.attributes;for(let F in E)Q.update(E[F],J.ARRAY_BUFFER)}function U(q){let E=[],F=q.index,k=q.attributes.position,M=0;if(F!==null){let C=F.array;M=F.version;for(let L=0,_=C.length;L<_;L+=3){let v=C[L+0],w=C[L+1],T=C[L+2];E.push(v,w,w,T,T,v)}}else if(k!==void 0){let C=k.array;M=k.version;for(let L=0,_=C.length/3-1;L<_;L+=3){let v=L+0,w=L+1,T=L+2;E.push(v,w,w,T,T,v)}}else return;let N=new((SZ(E))?x7:b7)(E,1);N.version=M;let O=H.get(q);if(O)Q.remove(O);H.set(q,N)}function G(q){let E=H.get(q);if(E){let F=q.index;if(F!==null){if(E.version<F.version)U(q)}}else U(q);return H.get(q)}return{get:Y,update:K,getWireframeAttribute:G}}function vG(J,Q,Z){let W;function $(E){W=E}let H,X;function Y(E){H=E.type,X=E.bytesPerElement}function K(E,F){J.drawElements(W,F,H,E*X),Z.update(F,W,1)}function U(E,F,k){if(k===0)return;J.drawElementsInstanced(W,F,H,E*X,k),Z.update(F,W,k)}function G(E,F,k){if(k===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,F,0,H,E,0,k);let N=0;for(let O=0;O<k;O++)N+=F[O];Z.update(N,W,1)}function q(E,F,k,M){if(k===0)return;let N=Q.get("WEBGL_multi_draw");if(N===null)for(let O=0;O<E.length;O++)U(E[O]/X,F[O],M[O]);else{N.multiDrawElementsInstancedWEBGL(W,F,0,H,E,0,M,0,k);let O=0;for(let C=0;C<k;C++)O+=F[C]*M[C];Z.update(O,W,1)}}this.setMode=$,this.setIndex=Y,this.render=K,this.renderInstances=U,this.renderMultiDraw=G,this.renderMultiDrawInstances=q}function fG(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function W(H,X,Y){switch(Z.calls++,X){case J.TRIANGLES:Z.triangles+=Y*(H/3);break;case J.LINES:Z.lines+=Y*(H/2);break;case J.LINE_STRIP:Z.lines+=Y*(H-1);break;case J.LINE_LOOP:Z.lines+=Y*H;break;case J.POINTS:Z.points+=Y*H;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",X);break}}function $(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:$,update:W}}function hG(J,Q,Z){let W=new WeakMap,$=new sJ;function H(X,Y,K){let U=X.morphTargetInfluences,G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,q=G!==void 0?G.length:0,E=W.get(Y);if(E===void 0||E.count!==q){let z=function(){T.dispose(),W.delete(Y),Y.removeEventListener("dispose",z)};if(E!==void 0)E.texture.dispose();let F=Y.morphAttributes.position!==void 0,k=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,N=Y.morphAttributes.position||[],O=Y.morphAttributes.normal||[],C=Y.morphAttributes.color||[],L=0;if(F===!0)L=1;if(k===!0)L=2;if(M===!0)L=3;let _=Y.attributes.position.count*L,v=1;if(_>Q.maxTextureSize)v=Math.ceil(_/Q.maxTextureSize),_=Q.maxTextureSize;let w=new Float32Array(_*v*4*q),T=new f7(w,_,v,q);T.type=n8,T.needsUpdate=!0;let x=L*4;for(let V=0;V<q;V++){let j=N[V],m=O[V],l=C[V],c=_*v*4*V;for(let i=0;i<j.count;i++){let u=i*x;if(F===!0)$.fromBufferAttribute(j,i),w[c+u+0]=$.x,w[c+u+1]=$.y,w[c+u+2]=$.z,w[c+u+3]=0;if(k===!0)$.fromBufferAttribute(m,i),w[c+u+4]=$.x,w[c+u+5]=$.y,w[c+u+6]=$.z,w[c+u+7]=0;if(M===!0)$.fromBufferAttribute(l,i),w[c+u+8]=$.x,w[c+u+9]=$.y,w[c+u+10]=$.z,w[c+u+11]=l.itemSize===4?$.w:1}}E={count:q,texture:T,size:new PJ(_,v)},W.set(Y,E),Y.addEventListener("dispose",z)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)K.getUniforms().setValue(J,"morphTexture",X.morphTexture,Z);else{let F=0;for(let M=0;M<U.length;M++)F+=U[M];let k=Y.morphTargetsRelative?1:1-F;K.getUniforms().setValue(J,"morphTargetBaseInfluence",k),K.getUniforms().setValue(J,"morphTargetInfluences",U)}K.getUniforms().setValue(J,"morphTargetsTexture",E.texture,Z),K.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:H}}function bG(J,Q,Z,W){let $=new WeakMap;function H(K){let U=W.render.frame,G=K.geometry,q=Q.get(K,G);if($.get(q)!==U)Q.update(q),$.set(q,U);if(K.isInstancedMesh){if(K.hasEventListener("dispose",Y)===!1)K.addEventListener("dispose",Y);if($.get(K)!==U){if(Z.update(K.instanceMatrix,J.ARRAY_BUFFER),K.instanceColor!==null)Z.update(K.instanceColor,J.ARRAY_BUFFER);$.set(K,U)}}if(K.isSkinnedMesh){let E=K.skeleton;if($.get(E)!==U)E.update(),$.set(E,U)}return q}function X(){$=new WeakMap}function Y(K){let U=K.target;if(U.removeEventListener("dispose",Y),Z.remove(U.instanceMatrix),U.instanceColor!==null)Z.remove(U.instanceColor)}return{update:H,dispose:X}}var pH=new E0,zH=new o7(1,1),lH=new f7,dH=new vZ,mH=new p7,BH=[],CH=[],_H=new Float32Array(16),wH=new Float32Array(9),IH=new Float32Array(4);function t9(J,Q,Z){let W=J[0];if(W<=0||W>0)return J;let $=Q*Z,H=BH[$];if(H===void 0)H=new Float32Array($),BH[$]=H;if(Q!==0){W.toArray(H,0);for(let X=1,Y=0;X!==Q;++X)Y+=Z,J[X].toArray(H,Y)}return H}function k0(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,W=J.length;Z<W;Z++)if(J[Z]!==Q[Z])return!1;return!0}function M0(J,Q){for(let Z=0,W=Q.length;Z<W;Z++)J[Z]=Q[Z]}function XQ(J,Q){let Z=CH[Q];if(Z===void 0)Z=new Int32Array(Q),CH[Q]=Z;for(let W=0;W!==Q;++W)Z[W]=J.allocateTextureUnit();return Z}function xG(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function gG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(k0(Z,Q))return;J.uniform2fv(this.addr,Q),M0(Z,Q)}}function pG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(k0(Z,Q))return;J.uniform3fv(this.addr,Q),M0(Z,Q)}}function lG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(k0(Z,Q))return;J.uniform4fv(this.addr,Q),M0(Z,Q)}}function dG(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(k0(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),M0(Z,Q)}else{if(k0(Z,W))return;IH.set(W),J.uniformMatrix2fv(this.addr,!1,IH),M0(Z,W)}}function mG(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(k0(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),M0(Z,Q)}else{if(k0(Z,W))return;wH.set(W),J.uniformMatrix3fv(this.addr,!1,wH),M0(Z,W)}}function uG(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(k0(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),M0(Z,Q)}else{if(k0(Z,W))return;_H.set(W),J.uniformMatrix4fv(this.addr,!1,_H),M0(Z,W)}}function cG(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function nG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(k0(Z,Q))return;J.uniform2iv(this.addr,Q),M0(Z,Q)}}function sG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(k0(Z,Q))return;J.uniform3iv(this.addr,Q),M0(Z,Q)}}function oG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(k0(Z,Q))return;J.uniform4iv(this.addr,Q),M0(Z,Q)}}function iG(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function aG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(k0(Z,Q))return;J.uniform2uiv(this.addr,Q),M0(Z,Q)}}function rG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(k0(Z,Q))return;J.uniform3uiv(this.addr,Q),M0(Z,Q)}}function tG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(k0(Z,Q))return;J.uniform4uiv(this.addr,Q),M0(Z,Q)}}function eG(J,Q,Z){let W=this.cache,$=Z.allocateTextureUnit();if(W[0]!==$)J.uniform1i(this.addr,$),W[0]=$;let H;if(this.type===J.SAMPLER_2D_SHADOW)zH.compareFunction=IZ,H=zH;else H=pH;Z.setTexture2D(Q||H,$)}function J1(J,Q,Z){let W=this.cache,$=Z.allocateTextureUnit();if(W[0]!==$)J.uniform1i(this.addr,$),W[0]=$;Z.setTexture3D(Q||dH,$)}function Q1(J,Q,Z){let W=this.cache,$=Z.allocateTextureUnit();if(W[0]!==$)J.uniform1i(this.addr,$),W[0]=$;Z.setTextureCube(Q||mH,$)}function Z1(J,Q,Z){let W=this.cache,$=Z.allocateTextureUnit();if(W[0]!==$)J.uniform1i(this.addr,$),W[0]=$;Z.setTexture2DArray(Q||lH,$)}function W1(J){switch(J){case 5126:return xG;case 35664:return gG;case 35665:return pG;case 35666:return lG;case 35674:return dG;case 35675:return mG;case 35676:return uG;case 5124:case 35670:return cG;case 35667:case 35671:return nG;case 35668:case 35672:return sG;case 35669:case 35673:return oG;case 5125:return iG;case 36294:return aG;case 36295:return rG;case 36296:return tG;case 35678:case 36198:case 36298:case 36306:case 35682:return eG;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return Z1}}function $1(J,Q){J.uniform1fv(this.addr,Q)}function H1(J,Q){let Z=t9(Q,this.size,2);J.uniform2fv(this.addr,Z)}function Y1(J,Q){let Z=t9(Q,this.size,3);J.uniform3fv(this.addr,Z)}function X1(J,Q){let Z=t9(Q,this.size,4);J.uniform4fv(this.addr,Z)}function K1(J,Q){let Z=t9(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function U1(J,Q){let Z=t9(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function G1(J,Q){let Z=t9(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function q1(J,Q){J.uniform1iv(this.addr,Q)}function E1(J,Q){J.uniform2iv(this.addr,Q)}function N1(J,Q){J.uniform3iv(this.addr,Q)}function O1(J,Q){J.uniform4iv(this.addr,Q)}function F1(J,Q){J.uniform1uiv(this.addr,Q)}function R1(J,Q){J.uniform2uiv(this.addr,Q)}function k1(J,Q){J.uniform3uiv(this.addr,Q)}function M1(J,Q){J.uniform4uiv(this.addr,Q)}function D1(J,Q,Z){let W=this.cache,$=Q.length,H=XQ(Z,$);if(!k0(W,H))J.uniform1iv(this.addr,H),M0(W,H);for(let X=0;X!==$;++X)Z.setTexture2D(Q[X]||pH,H[X])}function L1(J,Q,Z){let W=this.cache,$=Q.length,H=XQ(Z,$);if(!k0(W,H))J.uniform1iv(this.addr,H),M0(W,H);for(let X=0;X!==$;++X)Z.setTexture3D(Q[X]||dH,H[X])}function V1(J,Q,Z){let W=this.cache,$=Q.length,H=XQ(Z,$);if(!k0(W,H))J.uniform1iv(this.addr,H),M0(W,H);for(let X=0;X!==$;++X)Z.setTextureCube(Q[X]||mH,H[X])}function z1(J,Q,Z){let W=this.cache,$=Q.length,H=XQ(Z,$);if(!k0(W,H))J.uniform1iv(this.addr,H),M0(W,H);for(let X=0;X!==$;++X)Z.setTexture2DArray(Q[X]||lH,H[X])}function B1(J){switch(J){case 5126:return $1;case 35664:return H1;case 35665:return Y1;case 35666:return X1;case 35674:return K1;case 35675:return U1;case 35676:return G1;case 5124:case 35670:return q1;case 35667:case 35671:return E1;case 35668:case 35672:return N1;case 35669:case 35673:return O1;case 5125:return F1;case 36294:return R1;case 36295:return k1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return z1}}class uH{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=W1(Q.type)}}class cH{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=B1(Q.type)}}class nH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let W=this.seq;for(let $=0,H=W.length;$!==H;++$){let X=W[$];X.setValue(J,Q[X.id],Z)}}}var QW=/(\w+)(\])?(\[|\.)?/g;function PH(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function C1(J,Q,Z){let W=J.name,$=W.length;QW.lastIndex=0;while(!0){let H=QW.exec(W),X=QW.lastIndex,Y=H[1],K=H[2]==="]",U=H[3];if(K)Y=Y|0;if(U===void 0||U==="["&&X+2===$){PH(Z,U===void 0?new uH(Y,J,Q):new cH(Y,J,Q));break}else{let q=Z.map[Y];if(q===void 0)q=new nH(Y),PH(Z,q);Z=q}}}class f6{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<Z;++W){let $=J.getActiveUniform(Q,W),H=J.getUniformLocation(Q,$.name);C1($,H,this)}}setValue(J,Q,Z,W){let $=this.map[Q];if($!==void 0)$.setValue(J,Z,W)}setOptional(J,Q,Z){let W=Q[Z];if(W!==void 0)this.setValue(J,Z,W)}static upload(J,Q,Z,W){for(let $=0,H=Q.length;$!==H;++$){let X=Q[$],Y=Z[X.id];if(Y.needsUpdate!==!1)X.setValue(J,Y.value,W)}}static seqWithValue(J,Q){let Z=[];for(let W=0,$=J.length;W!==$;++W){let H=J[W];if(H.id in Q)Z.push(H)}return Z}}function TH(J,Q,Z){let W=J.createShader(Q);return J.shaderSource(W,Z),J.compileShader(W),W}var _1=37297,w1=0;function I1(J,Q){let Z=J.split(`
`),W=[],$=Math.max(Q-6,0),H=Math.min(Q+6,Z.length);for(let X=$;X<H;X++){let Y=X+1;W.push(`${Y===Q?">":" "} ${Y}: ${Z[X]}`)}return W.join(`
`)}var AH=new fJ;function P1(J){lJ._getMatrix(AH,lJ.workingColorSpace,J);let Q=`mat3( ${AH.elements.map((Z)=>Z.toFixed(4))} )`;switch(lJ.getTransfer(J)){case wZ:return[Q,"LinearTransferOETF"];case $0:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function SH(J,Q,Z){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),H=(J.getShaderInfoLog(Q)||"").trim();if(W&&H==="")return"";let X=/ERROR: 0:(\d+)/.exec(H);if(X){let Y=parseInt(X[1]);return Z.toUpperCase()+`

`+H+`

`+I1(J.getShaderSource(Q),Y)}else return H}function T1(J,Q){let Z=P1(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( value.rgb * ${Z[0]}, value.a ) );`,"}"].join(`
`)}function A1(J,Q){let Z;switch(Q){case v$:Z="Linear";break;case f$:Z="Reinhard";break;case h$:Z="Cineon";break;case b$:Z="ACESFilmic";break;case g$:Z="AgX";break;case p$:Z="Neutral";break;case x$:Z="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),Z="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var YQ=new A;function S1(){lJ.getLuminanceCoefficients(YQ);let J=YQ.x.toFixed(4),Q=YQ.y.toFixed(4),Z=YQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function j1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(v6).join(`
`)}function y1(J){let Q=[];for(let Z in J){let W=J[Z];if(W===!1)continue;Q.push("#define "+Z+" "+W)}return Q.join(`
`)}function v1(J,Q){let Z={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let $=0;$<W;$++){let H=J.getActiveAttrib(Q,$),X=H.name,Y=1;if(H.type===J.FLOAT_MAT2)Y=2;if(H.type===J.FLOAT_MAT3)Y=3;if(H.type===J.FLOAT_MAT4)Y=4;Z[X]={type:H.type,location:J.getAttribLocation(Q,X),locationSize:Y}}return Z}function v6(J){return J!==""}function jH(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function yH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function WW(J){return J.replace(f1,b1)}var h1=new Map;function b1(J,Q){let Z=hJ[Q];if(Z===void 0){let W=h1.get(Q);if(W!==void 0)Z=hJ[W],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,W);else throw Error("Can not resolve #include <"+Q+">")}return WW(Z)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vH(J){return J.replace(x1,g1)}function g1(J,Q,Z,W){let $="";for(let H=parseInt(Q);H<parseInt(Z);H++)$+=W.replace(/\[\s*i\s*\]/g,"[ "+H+" ]").replace(/UNROLLED_LOOP_INDEX/g,H);return $}function fH(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}function p1(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===dQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===G$)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===U8)Q="SHADOWMAP_TYPE_VSM";return Q}function l1(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case g9:case G9:Q="ENVMAP_TYPE_CUBE";break;case k6:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function d1(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case G9:Q="ENVMAP_MODE_REFRACTION";break}return Q}function m1(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case S$:Q="ENVMAP_BLENDING_MULTIPLY";break;case j$:Q="ENVMAP_BLENDING_MIX";break;case y$:Q="ENVMAP_BLENDING_ADD";break}return Q}function u1(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let Z=Math.log2(Q)-2,W=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:W,maxMip:Z}}function c1(J,Q,Z,W){let $=J.getContext(),H=Z.defines,X=Z.vertexShader,Y=Z.fragmentShader,K=p1(Z),U=l1(Z),G=d1(Z),q=m1(Z),E=u1(Z),F=j1(Z),k=y1(H),M=$.createProgram(),N,O,C=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(N=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,k].filter(v6).join(`
`),N.length>0)N+=`
`;if(O=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,k].filter(v6).join(`
`),O.length>0)O+=`
`}else N=[fH(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,k,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+G:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+K:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Z.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(v6).join(`
`),O=[fH(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,k,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+U:"",Z.envMap?"#define "+G:"",Z.envMap?"#define "+q:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor||Z.batchingColor?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+K:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Z.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==w8?"#define TONE_MAPPING":"",Z.toneMapping!==w8?hJ.tonemapping_pars_fragment:"",Z.toneMapping!==w8?A1("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",hJ.colorspace_pars_fragment,T1("linearToOutputTexel",Z.outputColorSpace),S1(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(v6).join(`
`);if(X=WW(X),X=jH(X,Z),X=yH(X,Z),Y=WW(Y),Y=jH(Y,Z),Y=yH(Y,Z),X=vH(X),Y=vH(Y),Z.isRawShaderMaterial!==!0)C=`#version 300 es
`,N=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,O=["#define varying in",Z.glslVersion===PZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===PZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let L=C+N+X,_=C+O+Y,v=TH($,$.VERTEX_SHADER,L),w=TH($,$.FRAGMENT_SHADER,_);if($.attachShader(M,v),$.attachShader(M,w),Z.index0AttributeName!==void 0)$.bindAttribLocation(M,0,Z.index0AttributeName);else if(Z.morphTargets===!0)$.bindAttribLocation(M,0,"position");$.linkProgram(M);function T(j){if(J.debug.checkShaderErrors){let m=$.getProgramInfoLog(M)||"",l=$.getShaderInfoLog(v)||"",c=$.getShaderInfoLog(w)||"",i=m.trim(),u=l.trim(),r=c.trim(),g=!0,WJ=!0;if($.getProgramParameter(M,$.LINK_STATUS)===!1)if(g=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError($,M,v,w);else{let UJ=SH($,v,"vertex"),AJ=SH($,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+$.getError()+" - VALIDATE_STATUS "+$.getProgramParameter(M,$.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+i+`
`+UJ+`
`+AJ)}else if(i!=="")console.warn("THREE.WebGLProgram: Program Info Log:",i);else if(u===""||r==="")WJ=!1;if(WJ)j.diagnostics={runnable:g,programLog:i,vertexShader:{log:u,prefix:N},fragmentShader:{log:r,prefix:O}}}$.deleteShader(v),$.deleteShader(w),x=new f6($,M),z=v1($,M)}let x;this.getUniforms=function(){if(x===void 0)T(this);return x};let z;this.getAttributes=function(){if(z===void 0)T(this);return z};let V=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(V===!1)V=$.getProgramParameter(M,_1);return V},this.destroy=function(){W.releaseStatesOfProgram(this),$.deleteProgram(M),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=w1++,this.cacheKey=Q,this.usedTimes=1,this.program=M,this.vertexShader=v,this.fragmentShader=w,this}var n1=0;class sH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:Z}=J,W=this._getShaderStage(Q),$=this._getShaderStage(Z),H=this._getShaderCacheForMaterial(J);if(H.has(W)===!1)H.add(W),W.usedTimes++;if(H.has($)===!1)H.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new oH(J),Q.set(J,Z);return Z}}class oH{constructor(J){this.id=n1++,this.code=J,this.usedTimes=0}}function s1(J,Q,Z,W,$,H,X){let Y=new h7,K=new sH,U=new Set,G=[],q=$.logarithmicDepthBuffer,E=$.vertexTextures,F=$.precision,k={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(z){if(U.add(z),z===0)return"uv";return`uv${z}`}function N(z,V,j,m,l){let c=m.fog,i=l.geometry,u=z.isMeshStandardMaterial?m.environment:null,r=(z.isMeshStandardMaterial?Z:Q).get(z.envMap||u),g=!!r&&r.mapping===k6?r.image.height:null,WJ=k[z.type];if(z.precision!==null){if(F=$.getMaxPrecision(z.precision),F!==z.precision)console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",F,"instead.")}let UJ=i.morphAttributes.position||i.morphAttributes.normal||i.morphAttributes.color,AJ=UJ!==void 0?UJ.length:0,mJ=0;if(i.morphAttributes.position!==void 0)mJ=1;if(i.morphAttributes.normal!==void 0)mJ=2;if(i.morphAttributes.color!==void 0)mJ=3;let Y0,d,$J,MJ;if(WJ){let rJ=O8[WJ];Y0=rJ.vertexShader,d=rJ.fragmentShader}else Y0=z.vertexShader,d=z.fragmentShader,K.update(z),$J=K.getVertexShaderID(z),MJ=K.getFragmentShaderID(z);let GJ=J.getRenderTarget(),RJ=J.state.buffers.depth.getReversed(),uJ=l.isInstancedMesh===!0,cJ=l.isBatchedMesh===!0,dJ=!!z.map,I=!!z.matcap,Z0=!!r,CJ=!!z.aoMap,iJ=!!z.lightMap,zJ=!!z.bumpMap,X0=!!z.normalMap,DJ=!!z.displacementMap,wJ=!!z.emissiveMap,z0=!!z.metalnessMap,L0=!!z.roughnessMap,N0=z.anisotropy>0,B=z.clearcoat>0,R=z.dispersion>0,f=z.iridescence>0,n=z.sheen>0,o=z.transmission>0,p=N0&&!!z.anisotropyMap,EJ=B&&!!z.clearcoatMap,JJ=B&&!!z.clearcoatNormalMap,kJ=B&&!!z.clearcoatRoughnessMap,SJ=f&&!!z.iridescenceMap,e=f&&!!z.iridescenceThicknessMap,XJ=n&&!!z.sheenColorMap,LJ=n&&!!z.sheenRoughnessMap,VJ=!!z.specularMap,KJ=!!z.specularColorMap,bJ=!!z.specularIntensityMap,P=o&&!!z.transmissionMap,HJ=o&&!!z.thicknessMap,QJ=!!z.gradientMap,NJ=!!z.alphaMap,a=z.alphaTest>0,s=!!z.alphaHash,FJ=!!z.extensions,yJ=w8;if(z.toneMapped){if(GJ===null||GJ.isXRRenderTarget===!0)yJ=J.toneMapping}let J0={shaderID:WJ,shaderType:z.type,shaderName:z.name,vertexShader:Y0,fragmentShader:d,defines:z.defines,customVertexShaderID:$J,customFragmentShaderID:MJ,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:F,batching:cJ,batchingColor:cJ&&l._colorsTexture!==null,instancing:uJ,instancingColor:uJ&&l.instanceColor!==null,instancingMorph:uJ&&l.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:GJ===null?J.outputColorSpace:GJ.isXRRenderTarget===!0?GJ.texture.colorSpace:T0,alphaToCoverage:!!z.alphaToCoverage,map:dJ,matcap:I,envMap:Z0,envMapMode:Z0&&r.mapping,envMapCubeUVHeight:g,aoMap:CJ,lightMap:iJ,bumpMap:zJ,normalMap:X0,displacementMap:E&&DJ,emissiveMap:wJ,normalMapObjectSpace:X0&&z.normalMapType===r$,normalMapTangentSpace:X0&&z.normalMapType===a$,metalnessMap:z0,roughnessMap:L0,anisotropy:N0,anisotropyMap:p,clearcoat:B,clearcoatMap:EJ,clearcoatNormalMap:JJ,clearcoatRoughnessMap:kJ,dispersion:R,iridescence:f,iridescenceMap:SJ,iridescenceThicknessMap:e,sheen:n,sheenColorMap:XJ,sheenRoughnessMap:LJ,specularMap:VJ,specularColorMap:KJ,specularIntensityMap:bJ,transmission:o,transmissionMap:P,thicknessMap:HJ,gradientMap:QJ,opaque:z.transparent===!1&&z.blending===F6&&z.alphaToCoverage===!1,alphaMap:NJ,alphaTest:a,alphaHash:s,combine:z.combine,mapUv:dJ&&M(z.map.channel),aoMapUv:CJ&&M(z.aoMap.channel),lightMapUv:iJ&&M(z.lightMap.channel),bumpMapUv:zJ&&M(z.bumpMap.channel),normalMapUv:X0&&M(z.normalMap.channel),displacementMapUv:DJ&&M(z.displacementMap.channel),emissiveMapUv:wJ&&M(z.emissiveMap.channel),metalnessMapUv:z0&&M(z.metalnessMap.channel),roughnessMapUv:L0&&M(z.roughnessMap.channel),anisotropyMapUv:p&&M(z.anisotropyMap.channel),clearcoatMapUv:EJ&&M(z.clearcoatMap.channel),clearcoatNormalMapUv:JJ&&M(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kJ&&M(z.clearcoatRoughnessMap.channel),iridescenceMapUv:SJ&&M(z.iridescenceMap.channel),iridescenceThicknessMapUv:e&&M(z.iridescenceThicknessMap.channel),sheenColorMapUv:XJ&&M(z.sheenColorMap.channel),sheenRoughnessMapUv:LJ&&M(z.sheenRoughnessMap.channel),specularMapUv:VJ&&M(z.specularMap.channel),specularColorMapUv:KJ&&M(z.specularColorMap.channel),specularIntensityMapUv:bJ&&M(z.specularIntensityMap.channel),transmissionMapUv:P&&M(z.transmissionMap.channel),thicknessMapUv:HJ&&M(z.thicknessMap.channel),alphaMapUv:NJ&&M(z.alphaMap.channel),vertexTangents:!!i.attributes.tangent&&(X0||N0),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!i.attributes.color&&i.attributes.color.itemSize===4,pointsUvs:l.isPoints===!0&&!!i.attributes.uv&&(dJ||NJ),fog:!!c,useFog:z.fog===!0,fogExp2:!!c&&c.isFogExp2,flatShading:z.flatShading===!0&&z.wireframe===!1,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:q,reversedDepthBuffer:RJ,skinning:l.isSkinnedMesh===!0,morphTargets:i.morphAttributes.position!==void 0,morphNormals:i.morphAttributes.normal!==void 0,morphColors:i.morphAttributes.color!==void 0,morphTargetsCount:AJ,morphTextureStride:mJ,numDirLights:V.directional.length,numPointLights:V.point.length,numSpotLights:V.spot.length,numSpotLightMaps:V.spotLightMap.length,numRectAreaLights:V.rectArea.length,numHemiLights:V.hemi.length,numDirLightShadows:V.directionalShadowMap.length,numPointLightShadows:V.pointShadowMap.length,numSpotLightShadows:V.spotShadowMap.length,numSpotLightShadowsWithMaps:V.numSpotLightShadowsWithMaps,numLightProbes:V.numLightProbes,numClippingPlanes:X.numPlanes,numClipIntersection:X.numIntersection,dithering:z.dithering,shadowMapEnabled:J.shadowMap.enabled&&j.length>0,shadowMapType:J.shadowMap.type,toneMapping:yJ,decodeVideoTexture:dJ&&z.map.isVideoTexture===!0&&lJ.getTransfer(z.map.colorSpace)===$0,decodeVideoTextureEmissive:wJ&&z.emissiveMap.isVideoTexture===!0&&lJ.getTransfer(z.emissiveMap.colorSpace)===$0,premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===y0,flipSided:z.side===p0,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:FJ&&z.extensions.clipCullDistance===!0&&W.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(FJ&&z.extensions.multiDraw===!0||cJ)&&W.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:W.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return J0.vertexUv1s=U.has(1),J0.vertexUv2s=U.has(2),J0.vertexUv3s=U.has(3),U.clear(),J0}function O(z){let V=[];if(z.shaderID)V.push(z.shaderID);else V.push(z.customVertexShaderID),V.push(z.customFragmentShaderID);if(z.defines!==void 0)for(let j in z.defines)V.push(j),V.push(z.defines[j]);if(z.isRawShaderMaterial===!1)C(V,z),L(V,z),V.push(J.outputColorSpace);return V.push(z.customProgramCacheKey),V.join()}function C(z,V){z.push(V.precision),z.push(V.outputColorSpace),z.push(V.envMapMode),z.push(V.envMapCubeUVHeight),z.push(V.mapUv),z.push(V.alphaMapUv),z.push(V.lightMapUv),z.push(V.aoMapUv),z.push(V.bumpMapUv),z.push(V.normalMapUv),z.push(V.displacementMapUv),z.push(V.emissiveMapUv),z.push(V.metalnessMapUv),z.push(V.roughnessMapUv),z.push(V.anisotropyMapUv),z.push(V.clearcoatMapUv),z.push(V.clearcoatNormalMapUv),z.push(V.clearcoatRoughnessMapUv),z.push(V.iridescenceMapUv),z.push(V.iridescenceThicknessMapUv),z.push(V.sheenColorMapUv),z.push(V.sheenRoughnessMapUv),z.push(V.specularMapUv),z.push(V.specularColorMapUv),z.push(V.specularIntensityMapUv),z.push(V.transmissionMapUv),z.push(V.thicknessMapUv),z.push(V.combine),z.push(V.fogExp2),z.push(V.sizeAttenuation),z.push(V.morphTargetsCount),z.push(V.morphAttributeCount),z.push(V.numDirLights),z.push(V.numPointLights),z.push(V.numSpotLights),z.push(V.numSpotLightMaps),z.push(V.numHemiLights),z.push(V.numRectAreaLights),z.push(V.numDirLightShadows),z.push(V.numPointLightShadows),z.push(V.numSpotLightShadows),z.push(V.numSpotLightShadowsWithMaps),z.push(V.numLightProbes),z.push(V.shadowMapType),z.push(V.toneMapping),z.push(V.numClippingPlanes),z.push(V.numClipIntersection),z.push(V.depthPacking)}function L(z,V){if(Y.disableAll(),V.supportsVertexTextures)Y.enable(0);if(V.instancing)Y.enable(1);if(V.instancingColor)Y.enable(2);if(V.instancingMorph)Y.enable(3);if(V.matcap)Y.enable(4);if(V.envMap)Y.enable(5);if(V.normalMapObjectSpace)Y.enable(6);if(V.normalMapTangentSpace)Y.enable(7);if(V.clearcoat)Y.enable(8);if(V.iridescence)Y.enable(9);if(V.alphaTest)Y.enable(10);if(V.vertexColors)Y.enable(11);if(V.vertexAlphas)Y.enable(12);if(V.vertexUv1s)Y.enable(13);if(V.vertexUv2s)Y.enable(14);if(V.vertexUv3s)Y.enable(15);if(V.vertexTangents)Y.enable(16);if(V.anisotropy)Y.enable(17);if(V.alphaHash)Y.enable(18);if(V.batching)Y.enable(19);if(V.dispersion)Y.enable(20);if(V.batchingColor)Y.enable(21);if(V.gradientMap)Y.enable(22);if(z.push(Y.mask),Y.disableAll(),V.fog)Y.enable(0);if(V.useFog)Y.enable(1);if(V.flatShading)Y.enable(2);if(V.logarithmicDepthBuffer)Y.enable(3);if(V.reversedDepthBuffer)Y.enable(4);if(V.skinning)Y.enable(5);if(V.morphTargets)Y.enable(6);if(V.morphNormals)Y.enable(7);if(V.morphColors)Y.enable(8);if(V.premultipliedAlpha)Y.enable(9);if(V.shadowMapEnabled)Y.enable(10);if(V.doubleSided)Y.enable(11);if(V.flipSided)Y.enable(12);if(V.useDepthPacking)Y.enable(13);if(V.dithering)Y.enable(14);if(V.transmission)Y.enable(15);if(V.sheen)Y.enable(16);if(V.opaque)Y.enable(17);if(V.pointsUvs)Y.enable(18);if(V.decodeVideoTexture)Y.enable(19);if(V.decodeVideoTextureEmissive)Y.enable(20);if(V.alphaToCoverage)Y.enable(21);z.push(Y.mask)}function _(z){let V=k[z.type],j;if(V){let m=O8[V];j=KH.clone(m.uniforms)}else j=z.uniforms;return j}function v(z,V){let j;for(let m=0,l=G.length;m<l;m++){let c=G[m];if(c.cacheKey===V){j=c,++j.usedTimes;break}}if(j===void 0)j=new c1(J,V,z,H),G.push(j);return j}function w(z){if(--z.usedTimes===0){let V=G.indexOf(z);G[V]=G[G.length-1],G.pop(),z.destroy()}}function T(z){K.remove(z)}function x(){K.dispose()}return{getParameters:N,getProgramCacheKey:O,getUniforms:_,acquireProgram:v,releaseProgram:w,releaseShaderCache:T,programs:G,dispose:x}}function o1(){let J=new WeakMap;function Q(X){return J.has(X)}function Z(X){let Y=J.get(X);if(Y===void 0)Y={},J.set(X,Y);return Y}function W(X){J.delete(X)}function $(X,Y,K){J.get(X)[Y]=K}function H(){J=new WeakMap}return{has:Q,get:Z,remove:W,update:$,dispose:H}}function i1(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function hH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function bH(){let J=[],Q=0,Z=[],W=[],$=[];function H(){Q=0,Z.length=0,W.length=0,$.length=0}function X(q,E,F,k,M,N){let O=J[Q];if(O===void 0)O={id:q.id,object:q,geometry:E,material:F,groupOrder:k,renderOrder:q.renderOrder,z:M,group:N},J[Q]=O;else O.id=q.id,O.object=q,O.geometry=E,O.material=F,O.groupOrder=k,O.renderOrder=q.renderOrder,O.z=M,O.group=N;return Q++,O}function Y(q,E,F,k,M,N){let O=X(q,E,F,k,M,N);if(F.transmission>0)W.push(O);else if(F.transparent===!0)$.push(O);else Z.push(O)}function K(q,E,F,k,M,N){let O=X(q,E,F,k,M,N);if(F.transmission>0)W.unshift(O);else if(F.transparent===!0)$.unshift(O);else Z.unshift(O)}function U(q,E){if(Z.length>1)Z.sort(q||i1);if(W.length>1)W.sort(E||hH);if($.length>1)$.sort(E||hH)}function G(){for(let q=Q,E=J.length;q<E;q++){let F=J[q];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:Z,transmissive:W,transparent:$,init:H,push:Y,unshift:K,finish:G,sort:U}}function a1(){let J=new WeakMap;function Q(W,$){let H=J.get(W),X;if(H===void 0)X=new bH,J.set(W,[X]);else if($>=H.length)X=new bH,H.push(X);else X=H[$];return X}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function r1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={direction:new A,color:new TJ};break;case"SpotLight":Z={position:new A,direction:new A,color:new TJ,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new A,color:new TJ,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new A,skyColor:new TJ,groundColor:new TJ};break;case"RectAreaLight":Z={color:new TJ,position:new A,halfWidth:new A,halfHeight:new A};break}return J[Q.id]=Z,Z}}}function t1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new PJ};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new PJ};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new PJ,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var e1=0;function Jq(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function Qq(J){let Q=new r1,Z=t1(),W={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)W.probe.push(new A);let $=new A,H=new vJ,X=new vJ;function Y(U){let G=0,q=0,E=0;for(let z=0;z<9;z++)W.probe[z].set(0,0,0);let F=0,k=0,M=0,N=0,O=0,C=0,L=0,_=0,v=0,w=0,T=0;U.sort(Jq);for(let z=0,V=U.length;z<V;z++){let j=U[z],m=j.color,l=j.intensity,c=j.distance,i=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)G+=m.r*l,q+=m.g*l,E+=m.b*l;else if(j.isLightProbe){for(let u=0;u<9;u++)W.probe[u].addScaledVector(j.sh.coefficients[u],l);T++}else if(j.isDirectionalLight){let u=Q.get(j);if(u.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let r=j.shadow,g=Z.get(j);g.shadowIntensity=r.intensity,g.shadowBias=r.bias,g.shadowNormalBias=r.normalBias,g.shadowRadius=r.radius,g.shadowMapSize=r.mapSize,W.directionalShadow[F]=g,W.directionalShadowMap[F]=i,W.directionalShadowMatrix[F]=j.shadow.matrix,C++}W.directional[F]=u,F++}else if(j.isSpotLight){let u=Q.get(j);u.position.setFromMatrixPosition(j.matrixWorld),u.color.copy(m).multiplyScalar(l),u.distance=c,u.coneCos=Math.cos(j.angle),u.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),u.decay=j.decay,W.spot[M]=u;let r=j.shadow;if(j.map){if(W.spotLightMap[v]=j.map,v++,r.updateMatrices(j),j.castShadow)w++}if(W.spotLightMatrix[M]=r.matrix,j.castShadow){let g=Z.get(j);g.shadowIntensity=r.intensity,g.shadowBias=r.bias,g.shadowNormalBias=r.normalBias,g.shadowRadius=r.radius,g.shadowMapSize=r.mapSize,W.spotShadow[M]=g,W.spotShadowMap[M]=i,_++}M++}else if(j.isRectAreaLight){let u=Q.get(j);u.color.copy(m).multiplyScalar(l),u.halfWidth.set(j.width*0.5,0,0),u.halfHeight.set(0,j.height*0.5,0),W.rectArea[N]=u,N++}else if(j.isPointLight){let u=Q.get(j);if(u.color.copy(j.color).multiplyScalar(j.intensity),u.distance=j.distance,u.decay=j.decay,j.castShadow){let r=j.shadow,g=Z.get(j);g.shadowIntensity=r.intensity,g.shadowBias=r.bias,g.shadowNormalBias=r.normalBias,g.shadowRadius=r.radius,g.shadowMapSize=r.mapSize,g.shadowCameraNear=r.camera.near,g.shadowCameraFar=r.camera.far,W.pointShadow[k]=g,W.pointShadowMap[k]=i,W.pointShadowMatrix[k]=j.shadow.matrix,L++}W.point[k]=u,k++}else if(j.isHemisphereLight){let u=Q.get(j);u.skyColor.copy(j.color).multiplyScalar(l),u.groundColor.copy(j.groundColor).multiplyScalar(l),W.hemi[O]=u,O++}}if(N>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=ZJ.LTC_FLOAT_1,W.rectAreaLTC2=ZJ.LTC_FLOAT_2;else W.rectAreaLTC1=ZJ.LTC_HALF_1,W.rectAreaLTC2=ZJ.LTC_HALF_2;W.ambient[0]=G,W.ambient[1]=q,W.ambient[2]=E;let x=W.hash;if(x.directionalLength!==F||x.pointLength!==k||x.spotLength!==M||x.rectAreaLength!==N||x.hemiLength!==O||x.numDirectionalShadows!==C||x.numPointShadows!==L||x.numSpotShadows!==_||x.numSpotMaps!==v||x.numLightProbes!==T)W.directional.length=F,W.spot.length=M,W.rectArea.length=N,W.point.length=k,W.hemi.length=O,W.directionalShadow.length=C,W.directionalShadowMap.length=C,W.pointShadow.length=L,W.pointShadowMap.length=L,W.spotShadow.length=_,W.spotShadowMap.length=_,W.directionalShadowMatrix.length=C,W.pointShadowMatrix.length=L,W.spotLightMatrix.length=_+v-w,W.spotLightMap.length=v,W.numSpotLightShadowsWithMaps=w,W.numLightProbes=T,x.directionalLength=F,x.pointLength=k,x.spotLength=M,x.rectAreaLength=N,x.hemiLength=O,x.numDirectionalShadows=C,x.numPointShadows=L,x.numSpotShadows=_,x.numSpotMaps=v,x.numLightProbes=T,W.version=e1++}function K(U,G){let q=0,E=0,F=0,k=0,M=0,N=G.matrixWorldInverse;for(let O=0,C=U.length;O<C;O++){let L=U[O];if(L.isDirectionalLight){let _=W.directional[q];_.direction.setFromMatrixPosition(L.matrixWorld),$.setFromMatrixPosition(L.target.matrixWorld),_.direction.sub($),_.direction.transformDirection(N),q++}else if(L.isSpotLight){let _=W.spot[F];_.position.setFromMatrixPosition(L.matrixWorld),_.position.applyMatrix4(N),_.direction.setFromMatrixPosition(L.matrixWorld),$.setFromMatrixPosition(L.target.matrixWorld),_.direction.sub($),_.direction.transformDirection(N),F++}else if(L.isRectAreaLight){let _=W.rectArea[k];_.position.setFromMatrixPosition(L.matrixWorld),_.position.applyMatrix4(N),X.identity(),H.copy(L.matrixWorld),H.premultiply(N),X.extractRotation(H),_.halfWidth.set(L.width*0.5,0,0),_.halfHeight.set(0,L.height*0.5,0),_.halfWidth.applyMatrix4(X),_.halfHeight.applyMatrix4(X),k++}else if(L.isPointLight){let _=W.point[E];_.position.setFromMatrixPosition(L.matrixWorld),_.position.applyMatrix4(N),E++}else if(L.isHemisphereLight){let _=W.hemi[M];_.direction.setFromMatrixPosition(L.matrixWorld),_.direction.transformDirection(N),M++}}}return{setup:Y,setupView:K,state:W}}function xH(J){let Q=new Qq(J),Z=[],W=[];function $(G){U.camera=G,Z.length=0,W.length=0}function H(G){Z.push(G)}function X(G){W.push(G)}function Y(){Q.setup(Z)}function K(G){Q.setupView(Z,G)}let U={lightsArray:Z,shadowsArray:W,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:$,state:U,setupLights:Y,setupLightsView:K,pushLight:H,pushShadow:X}}function Zq(J){let Q=new WeakMap;function Z($,H=0){let X=Q.get($),Y;if(X===void 0)Y=new xH(J),Q.set($,[Y]);else if(H>=X.length)Y=new xH(J),X.push(Y);else Y=X[H];return Y}function W(){Q=new WeakMap}return{get:Z,dispose:W}}var Wq=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$q=`uniform sampler2D shadow_pass;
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
}`;function Hq(J,Q,Z){let W=new P6,$=new PJ,H=new PJ,X=new sJ,Y=new xZ({depthPacking:i$}),K=new gZ,U={},G=Z.maxTextureSize,q={[m8]:p0,[p0]:m8,[y0]:y0},E=new N8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new PJ},radius:{value:4}},vertexShader:Wq,fragmentShader:$q}),F=E.clone();F.defines.HORIZONTAL_PASS=1;let k=new A0;k.setAttribute("position",new F0(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new R0(k,E),N=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dQ;let O=this.type;this.render=function(w,T,x){if(N.enabled===!1)return;if(N.autoUpdate===!1&&N.needsUpdate===!1)return;if(w.length===0)return;let z=J.getRenderTarget(),V=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),m=J.state;if(m.setBlending(u8),m.buffers.depth.getReversed())m.buffers.color.setClear(0,0,0,0);else m.buffers.color.setClear(1,1,1,1);m.buffers.depth.setTest(!0),m.setScissorTest(!1);let l=O!==U8&&this.type===U8,c=O===U8&&this.type!==U8;for(let i=0,u=w.length;i<u;i++){let r=w[i],g=r.shadow;if(g===void 0){console.warn("THREE.WebGLShadowMap:",r,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;$.copy(g.mapSize);let WJ=g.getFrameExtents();if($.multiply(WJ),H.copy(g.mapSize),$.x>G||$.y>G){if($.x>G)H.x=Math.floor(G/WJ.x),$.x=H.x*WJ.x,g.mapSize.x=H.x;if($.y>G)H.y=Math.floor(G/WJ.y),$.y=H.y*WJ.y,g.mapSize.y=H.y}if(g.map===null||l===!0||c===!0){let AJ=this.type!==U8?{minFilter:I8,magFilter:I8}:{};if(g.map!==null)g.map.dispose();g.map=new A8($.x,$.y,AJ),g.map.texture.name=r.name+".shadowMap",g.camera.updateProjectionMatrix()}J.setRenderTarget(g.map),J.clear();let UJ=g.getViewportCount();for(let AJ=0;AJ<UJ;AJ++){let mJ=g.getViewport(AJ);X.set(H.x*mJ.x,H.y*mJ.y,H.x*mJ.z,H.y*mJ.w),m.viewport(X),g.updateMatrices(r,AJ),W=g.getFrustum(),_(T,x,g.camera,r,this.type)}if(g.isPointLightShadow!==!0&&this.type===U8)C(g,x);g.needsUpdate=!1}O=this.type,N.needsUpdate=!1,J.setRenderTarget(z,V,j)};function C(w,T){let x=Q.update(M);if(E.defines.VSM_SAMPLES!==w.blurSamples)E.defines.VSM_SAMPLES=w.blurSamples,F.defines.VSM_SAMPLES=w.blurSamples,E.needsUpdate=!0,F.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new A8($.x,$.y);E.uniforms.shadow_pass.value=w.map.texture,E.uniforms.resolution.value=w.mapSize,E.uniforms.radius.value=w.radius,J.setRenderTarget(w.mapPass),J.clear(),J.renderBufferDirect(T,null,x,E,M,null),F.uniforms.shadow_pass.value=w.mapPass.texture,F.uniforms.resolution.value=w.mapSize,F.uniforms.radius.value=w.radius,J.setRenderTarget(w.map),J.clear(),J.renderBufferDirect(T,null,x,F,M,null)}function L(w,T,x,z){let V=null,j=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(j!==void 0)V=j;else if(V=x.isPointLight===!0?K:Y,J.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let m=V.uuid,l=T.uuid,c=U[m];if(c===void 0)c={},U[m]=c;let i=c[l];if(i===void 0)i=V.clone(),c[l]=i,T.addEventListener("dispose",v);V=i}if(V.visible=T.visible,V.wireframe=T.wireframe,z===U8)V.side=T.shadowSide!==null?T.shadowSide:T.side;else V.side=T.shadowSide!==null?T.shadowSide:q[T.side];if(V.alphaMap=T.alphaMap,V.alphaTest=T.alphaToCoverage===!0?0.5:T.alphaTest,V.map=T.map,V.clipShadows=T.clipShadows,V.clippingPlanes=T.clippingPlanes,V.clipIntersection=T.clipIntersection,V.displacementMap=T.displacementMap,V.displacementScale=T.displacementScale,V.displacementBias=T.displacementBias,V.wireframeLinewidth=T.wireframeLinewidth,V.linewidth=T.linewidth,x.isPointLight===!0&&V.isMeshDistanceMaterial===!0){let m=J.properties.get(V);m.light=x}return V}function _(w,T,x,z,V){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&V===U8)&&(!w.frustumCulled||W.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let l=Q.update(w),c=w.material;if(Array.isArray(c)){let i=l.groups;for(let u=0,r=i.length;u<r;u++){let g=i[u],WJ=c[g.materialIndex];if(WJ&&WJ.visible){let UJ=L(w,WJ,z,V);w.onBeforeShadow(J,w,T,x,l,UJ,g),J.renderBufferDirect(x,null,l,UJ,w,g),w.onAfterShadow(J,w,T,x,l,UJ,g)}}}else if(c.visible){let i=L(w,c,z,V);w.onBeforeShadow(J,w,T,x,l,i,null),J.renderBufferDirect(x,null,l,i,w,null),w.onAfterShadow(J,w,T,x,l,i,null)}}}let m=w.children;for(let l=0,c=m.length;l<c;l++)_(m[l],T,x,z,V)}function v(w){w.target.removeEventListener("dispose",v);for(let x in U){let z=U[x],V=w.target.uuid;if(V in z)z[V].dispose(),delete z[V]}}}var Yq={[R7]:k7,[M7]:V7,[D7]:z7,[R6]:L7,[k7]:R7,[V7]:M7,[z7]:D7,[L7]:R6};function Xq(J,Q){function Z(){let P=!1,HJ=new sJ,QJ=null,NJ=new sJ(0,0,0,0);return{setMask:function(a){if(QJ!==a&&!P)J.colorMask(a,a,a,a),QJ=a},setLocked:function(a){P=a},setClear:function(a,s,FJ,yJ,J0){if(J0===!0)a*=yJ,s*=yJ,FJ*=yJ;if(HJ.set(a,s,FJ,yJ),NJ.equals(HJ)===!1)J.clearColor(a,s,FJ,yJ),NJ.copy(HJ)},reset:function(){P=!1,QJ=null,NJ.set(-1,0,0,0)}}}function W(){let P=!1,HJ=!1,QJ=null,NJ=null,a=null;return{setReversed:function(s){if(HJ!==s){let FJ=Q.get("EXT_clip_control");if(s)FJ.clipControlEXT(FJ.LOWER_LEFT_EXT,FJ.ZERO_TO_ONE_EXT);else FJ.clipControlEXT(FJ.LOWER_LEFT_EXT,FJ.NEGATIVE_ONE_TO_ONE_EXT);HJ=s;let yJ=a;a=null,this.setClear(yJ)}},getReversed:function(){return HJ},setTest:function(s){if(s)GJ(J.DEPTH_TEST);else RJ(J.DEPTH_TEST)},setMask:function(s){if(QJ!==s&&!P)J.depthMask(s),QJ=s},setFunc:function(s){if(HJ)s=Yq[s];if(NJ!==s){switch(s){case R7:J.depthFunc(J.NEVER);break;case k7:J.depthFunc(J.ALWAYS);break;case M7:J.depthFunc(J.LESS);break;case R6:J.depthFunc(J.LEQUAL);break;case D7:J.depthFunc(J.EQUAL);break;case L7:J.depthFunc(J.GEQUAL);break;case V7:J.depthFunc(J.GREATER);break;case z7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}NJ=s}},setLocked:function(s){P=s},setClear:function(s){if(a!==s){if(HJ)s=1-s;J.clearDepth(s),a=s}},reset:function(){P=!1,QJ=null,NJ=null,a=null,HJ=!1}}}function $(){let P=!1,HJ=null,QJ=null,NJ=null,a=null,s=null,FJ=null,yJ=null,J0=null;return{setTest:function(rJ){if(!P)if(rJ)GJ(J.STENCIL_TEST);else RJ(J.STENCIL_TEST)},setMask:function(rJ){if(HJ!==rJ&&!P)J.stencilMask(rJ),HJ=rJ},setFunc:function(rJ,H8,Y8){if(QJ!==rJ||NJ!==H8||a!==Y8)J.stencilFunc(rJ,H8,Y8),QJ=rJ,NJ=H8,a=Y8},setOp:function(rJ,H8,Y8){if(s!==rJ||FJ!==H8||yJ!==Y8)J.stencilOp(rJ,H8,Y8),s=rJ,FJ=H8,yJ=Y8},setLocked:function(rJ){P=rJ},setClear:function(rJ){if(J0!==rJ)J.clearStencil(rJ),J0=rJ},reset:function(){P=!1,HJ=null,QJ=null,NJ=null,a=null,s=null,FJ=null,yJ=null,J0=null}}}let H=new Z,X=new W,Y=new $,K=new WeakMap,U=new WeakMap,G={},q={},E=new WeakMap,F=[],k=null,M=!1,N=null,O=null,C=null,L=null,_=null,v=null,w=null,T=new TJ(0,0,0),x=0,z=!1,V=null,j=null,m=null,l=null,c=null,i=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),u=!1,r=0,g=J.getParameter(J.VERSION);if(g.indexOf("WebGL")!==-1)r=parseFloat(/^WebGL (\d)/.exec(g)[1]),u=r>=1;else if(g.indexOf("OpenGL ES")!==-1)r=parseFloat(/^OpenGL ES (\d)/.exec(g)[1]),u=r>=2;let WJ=null,UJ={},AJ=J.getParameter(J.SCISSOR_BOX),mJ=J.getParameter(J.VIEWPORT),Y0=new sJ().fromArray(AJ),d=new sJ().fromArray(mJ);function $J(P,HJ,QJ,NJ){let a=new Uint8Array(4),s=J.createTexture();J.bindTexture(P,s),J.texParameteri(P,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(P,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let FJ=0;FJ<QJ;FJ++)if(P===J.TEXTURE_3D||P===J.TEXTURE_2D_ARRAY)J.texImage3D(HJ,0,J.RGBA,1,1,NJ,0,J.RGBA,J.UNSIGNED_BYTE,a);else J.texImage2D(HJ+FJ,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,a);return s}let MJ={};MJ[J.TEXTURE_2D]=$J(J.TEXTURE_2D,J.TEXTURE_2D,1),MJ[J.TEXTURE_CUBE_MAP]=$J(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),MJ[J.TEXTURE_2D_ARRAY]=$J(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),MJ[J.TEXTURE_3D]=$J(J.TEXTURE_3D,J.TEXTURE_3D,1,1),H.setClear(0,0,0,1),X.setClear(1),Y.setClear(0),GJ(J.DEPTH_TEST),X.setFunc(R6),zJ(!1),X0(lQ),GJ(J.CULL_FACE),CJ(u8);function GJ(P){if(G[P]!==!0)J.enable(P),G[P]=!0}function RJ(P){if(G[P]!==!1)J.disable(P),G[P]=!1}function uJ(P,HJ){if(q[P]!==HJ){if(J.bindFramebuffer(P,HJ),q[P]=HJ,P===J.DRAW_FRAMEBUFFER)q[J.FRAMEBUFFER]=HJ;if(P===J.FRAMEBUFFER)q[J.DRAW_FRAMEBUFFER]=HJ;return!0}return!1}function cJ(P,HJ){let QJ=F,NJ=!1;if(P){if(QJ=E.get(HJ),QJ===void 0)QJ=[],E.set(HJ,QJ);let a=P.textures;if(QJ.length!==a.length||QJ[0]!==J.COLOR_ATTACHMENT0){for(let s=0,FJ=a.length;s<FJ;s++)QJ[s]=J.COLOR_ATTACHMENT0+s;QJ.length=a.length,NJ=!0}}else if(QJ[0]!==J.BACK)QJ[0]=J.BACK,NJ=!0;if(NJ)J.drawBuffers(QJ)}function dJ(P){if(k!==P)return J.useProgram(P),k=P,!0;return!1}let I={[x9]:J.FUNC_ADD,[E$]:J.FUNC_SUBTRACT,[N$]:J.FUNC_REVERSE_SUBTRACT};I[O$]=J.MIN,I[F$]=J.MAX;let Z0={[R$]:J.ZERO,[k$]:J.ONE,[M$]:J.SRC_COLOR,[L$]:J.SRC_ALPHA,[w$]:J.SRC_ALPHA_SATURATE,[C$]:J.DST_COLOR,[z$]:J.DST_ALPHA,[D$]:J.ONE_MINUS_SRC_COLOR,[V$]:J.ONE_MINUS_SRC_ALPHA,[_$]:J.ONE_MINUS_DST_COLOR,[B$]:J.ONE_MINUS_DST_ALPHA,[I$]:J.CONSTANT_COLOR,[P$]:J.ONE_MINUS_CONSTANT_COLOR,[T$]:J.CONSTANT_ALPHA,[A$]:J.ONE_MINUS_CONSTANT_ALPHA};function CJ(P,HJ,QJ,NJ,a,s,FJ,yJ,J0,rJ){if(P===u8){if(M===!0)RJ(J.BLEND),M=!1;return}if(M===!1)GJ(J.BLEND),M=!0;if(P!==q$){if(P!==N||rJ!==z){if(O!==x9||_!==x9)J.blendEquation(J.FUNC_ADD),O=x9,_=x9;if(rJ)switch(P){case F6:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case mQ:J.blendFunc(J.ONE,J.ONE);break;case uQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case cQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case F6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case mQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case uQ:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cQ:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}C=null,L=null,v=null,w=null,T.set(0,0,0),x=0,N=P,z=rJ}return}if(a=a||HJ,s=s||QJ,FJ=FJ||NJ,HJ!==O||a!==_)J.blendEquationSeparate(I[HJ],I[a]),O=HJ,_=a;if(QJ!==C||NJ!==L||s!==v||FJ!==w)J.blendFuncSeparate(Z0[QJ],Z0[NJ],Z0[s],Z0[FJ]),C=QJ,L=NJ,v=s,w=FJ;if(yJ.equals(T)===!1||J0!==x)J.blendColor(yJ.r,yJ.g,yJ.b,J0),T.copy(yJ),x=J0;N=P,z=!1}function iJ(P,HJ){P.side===y0?RJ(J.CULL_FACE):GJ(J.CULL_FACE);let QJ=P.side===p0;if(HJ)QJ=!QJ;zJ(QJ),P.blending===F6&&P.transparent===!1?CJ(u8):CJ(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),X.setFunc(P.depthFunc),X.setTest(P.depthTest),X.setMask(P.depthWrite),H.setMask(P.colorWrite);let NJ=P.stencilWrite;if(Y.setTest(NJ),NJ)Y.setMask(P.stencilWriteMask),Y.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),Y.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);wJ(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?GJ(J.SAMPLE_ALPHA_TO_COVERAGE):RJ(J.SAMPLE_ALPHA_TO_COVERAGE)}function zJ(P){if(V!==P){if(P)J.frontFace(J.CW);else J.frontFace(J.CCW);V=P}}function X0(P){if(P!==K$){if(GJ(J.CULL_FACE),P!==j)if(P===lQ)J.cullFace(J.BACK);else if(P===U$)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else RJ(J.CULL_FACE);j=P}function DJ(P){if(P!==m){if(u)J.lineWidth(P);m=P}}function wJ(P,HJ,QJ){if(P){if(GJ(J.POLYGON_OFFSET_FILL),l!==HJ||c!==QJ)J.polygonOffset(HJ,QJ),l=HJ,c=QJ}else RJ(J.POLYGON_OFFSET_FILL)}function z0(P){if(P)GJ(J.SCISSOR_TEST);else RJ(J.SCISSOR_TEST)}function L0(P){if(P===void 0)P=J.TEXTURE0+i-1;if(WJ!==P)J.activeTexture(P),WJ=P}function N0(P,HJ,QJ){if(QJ===void 0)if(WJ===null)QJ=J.TEXTURE0+i-1;else QJ=WJ;let NJ=UJ[QJ];if(NJ===void 0)NJ={type:void 0,texture:void 0},UJ[QJ]=NJ;if(NJ.type!==P||NJ.texture!==HJ){if(WJ!==QJ)J.activeTexture(QJ),WJ=QJ;J.bindTexture(P,HJ||MJ[P]),NJ.type=P,NJ.texture=HJ}}function B(){let P=UJ[WJ];if(P!==void 0&&P.type!==void 0)J.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function R(){try{J.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function f(){try{J.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function n(){try{J.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function o(){try{J.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function p(){try{J.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function EJ(){try{J.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function JJ(){try{J.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function kJ(){try{J.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function SJ(){try{J.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function e(){try{J.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function XJ(P){if(Y0.equals(P)===!1)J.scissor(P.x,P.y,P.z,P.w),Y0.copy(P)}function LJ(P){if(d.equals(P)===!1)J.viewport(P.x,P.y,P.z,P.w),d.copy(P)}function VJ(P,HJ){let QJ=U.get(HJ);if(QJ===void 0)QJ=new WeakMap,U.set(HJ,QJ);let NJ=QJ.get(P);if(NJ===void 0)NJ=J.getUniformBlockIndex(HJ,P.name),QJ.set(P,NJ)}function KJ(P,HJ){let NJ=U.get(HJ).get(P);if(K.get(HJ)!==NJ)J.uniformBlockBinding(HJ,NJ,P.__bindingPointIndex),K.set(HJ,NJ)}function bJ(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),G={},WJ=null,UJ={},q={},E=new WeakMap,F=[],k=null,M=!1,N=null,O=null,C=null,L=null,_=null,v=null,w=null,T=new TJ(0,0,0),x=0,z=!1,V=null,j=null,m=null,l=null,c=null,Y0.set(0,0,J.canvas.width,J.canvas.height),d.set(0,0,J.canvas.width,J.canvas.height),H.reset(),X.reset(),Y.reset()}return{buffers:{color:H,depth:X,stencil:Y},enable:GJ,disable:RJ,bindFramebuffer:uJ,drawBuffers:cJ,useProgram:dJ,setBlending:CJ,setMaterial:iJ,setFlipSided:zJ,setCullFace:X0,setLineWidth:DJ,setPolygonOffset:wJ,setScissorTest:z0,activeTexture:L0,bindTexture:N0,unbindTexture:B,compressedTexImage2D:R,compressedTexImage3D:f,texImage2D:SJ,texImage3D:e,updateUBOMapping:VJ,uniformBlockBinding:KJ,texStorage2D:JJ,texStorage3D:kJ,texSubImage2D:n,texSubImage3D:o,compressedTexSubImage2D:p,compressedTexSubImage3D:EJ,scissor:XJ,viewport:LJ,reset:bJ}}function Kq(J,Q,Z,W,$,H,X){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,K=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new PJ,G=new WeakMap,q,E=new WeakMap,F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(B){}function k(B,R){return F?new OffscreenCanvas(B,R):b9("canvas")}function M(B,R,f){let n=1,o=N0(B);if(o.width>f||o.height>f)n=f/Math.max(o.width,o.height);if(n<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let p=Math.floor(n*o.width),EJ=Math.floor(n*o.height);if(q===void 0)q=k(p,EJ);let JJ=R?k(p,EJ):q;return JJ.width=p,JJ.height=EJ,JJ.getContext("2d").drawImage(B,0,0,p,EJ),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+o.width+"x"+o.height+") to ("+p+"x"+EJ+")."),JJ}else{if("data"in B)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+o.width+"x"+o.height+").");return B}return B}function N(B){return B.generateMipmaps}function O(B){J.generateMipmap(B)}function C(B){if(B.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(B.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function L(B,R,f,n,o=!1){if(B!==null){if(J[B]!==void 0)return J[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let p=R;if(R===J.RED){if(f===J.FLOAT)p=J.R32F;if(f===J.HALF_FLOAT)p=J.R16F;if(f===J.UNSIGNED_BYTE)p=J.R8}if(R===J.RED_INTEGER){if(f===J.UNSIGNED_BYTE)p=J.R8UI;if(f===J.UNSIGNED_SHORT)p=J.R16UI;if(f===J.UNSIGNED_INT)p=J.R32UI;if(f===J.BYTE)p=J.R8I;if(f===J.SHORT)p=J.R16I;if(f===J.INT)p=J.R32I}if(R===J.RG){if(f===J.FLOAT)p=J.RG32F;if(f===J.HALF_FLOAT)p=J.RG16F;if(f===J.UNSIGNED_BYTE)p=J.RG8}if(R===J.RG_INTEGER){if(f===J.UNSIGNED_BYTE)p=J.RG8UI;if(f===J.UNSIGNED_SHORT)p=J.RG16UI;if(f===J.UNSIGNED_INT)p=J.RG32UI;if(f===J.BYTE)p=J.RG8I;if(f===J.SHORT)p=J.RG16I;if(f===J.INT)p=J.RG32I}if(R===J.RGB_INTEGER){if(f===J.UNSIGNED_BYTE)p=J.RGB8UI;if(f===J.UNSIGNED_SHORT)p=J.RGB16UI;if(f===J.UNSIGNED_INT)p=J.RGB32UI;if(f===J.BYTE)p=J.RGB8I;if(f===J.SHORT)p=J.RGB16I;if(f===J.INT)p=J.RGB32I}if(R===J.RGBA_INTEGER){if(f===J.UNSIGNED_BYTE)p=J.RGBA8UI;if(f===J.UNSIGNED_SHORT)p=J.RGBA16UI;if(f===J.UNSIGNED_INT)p=J.RGBA32UI;if(f===J.BYTE)p=J.RGBA8I;if(f===J.SHORT)p=J.RGBA16I;if(f===J.INT)p=J.RGBA32I}if(R===J.RGB){if(f===J.UNSIGNED_INT_5_9_9_9_REV)p=J.RGB9_E5}if(R===J.RGBA){let EJ=o?wZ:lJ.getTransfer(n);if(f===J.FLOAT)p=J.RGBA32F;if(f===J.HALF_FLOAT)p=J.RGBA16F;if(f===J.UNSIGNED_BYTE)p=EJ===$0?J.SRGB8_ALPHA8:J.RGBA8;if(f===J.UNSIGNED_SHORT_4_4_4_4)p=J.RGBA4;if(f===J.UNSIGNED_SHORT_5_5_5_1)p=J.RGB5_A1}if(p===J.R16F||p===J.R32F||p===J.RG16F||p===J.RG32F||p===J.RGBA16F||p===J.RGBA32F)Q.get("EXT_color_buffer_float");return p}function _(B,R){let f;if(B){if(R===null||R===d9||R===m9)f=J.DEPTH24_STENCIL8;else if(R===n8)f=J.DEPTH32F_STENCIL8;else if(R===M6)f=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===d9||R===m9)f=J.DEPTH_COMPONENT24;else if(R===n8)f=J.DEPTH_COMPONENT32F;else if(R===M6)f=J.DEPTH_COMPONENT16;return f}function v(B,R){if(N(B)===!0||B.isFramebufferTexture&&B.minFilter!==I8&&B.minFilter!==$8)return Math.log2(Math.max(R.width,R.height))+1;else if(B.mipmaps!==void 0&&B.mipmaps.length>0)return B.mipmaps.length;else if(B.isCompressedTexture&&Array.isArray(B.image))return R.mipmaps.length;else return 1}function w(B){let R=B.target;if(R.removeEventListener("dispose",w),x(R),R.isVideoTexture)G.delete(R)}function T(B){let R=B.target;R.removeEventListener("dispose",T),V(R)}function x(B){let R=W.get(B);if(R.__webglInit===void 0)return;let f=B.source,n=E.get(f);if(n){let o=n[R.__cacheKey];if(o.usedTimes--,o.usedTimes===0)z(B);if(Object.keys(n).length===0)E.delete(f)}W.remove(B)}function z(B){let R=W.get(B);J.deleteTexture(R.__webglTexture);let f=B.source,n=E.get(f);delete n[R.__cacheKey],X.memory.textures--}function V(B){let R=W.get(B);if(B.depthTexture)B.depthTexture.dispose(),W.remove(B.depthTexture);if(B.isWebGLCubeRenderTarget)for(let n=0;n<6;n++){if(Array.isArray(R.__webglFramebuffer[n]))for(let o=0;o<R.__webglFramebuffer[n].length;o++)J.deleteFramebuffer(R.__webglFramebuffer[n][o]);else J.deleteFramebuffer(R.__webglFramebuffer[n]);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer[n])}else{if(Array.isArray(R.__webglFramebuffer))for(let n=0;n<R.__webglFramebuffer.length;n++)J.deleteFramebuffer(R.__webglFramebuffer[n]);else J.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)J.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let n=0;n<R.__webglColorRenderbuffer.length;n++)if(R.__webglColorRenderbuffer[n])J.deleteRenderbuffer(R.__webglColorRenderbuffer[n])}if(R.__webglDepthRenderbuffer)J.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let f=B.textures;for(let n=0,o=f.length;n<o;n++){let p=W.get(f[n]);if(p.__webglTexture)J.deleteTexture(p.__webglTexture),X.memory.textures--;W.remove(f[n])}W.remove(B)}let j=0;function m(){j=0}function l(){let B=j;if(B>=$.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+$.maxTextures);return j+=1,B}function c(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function i(B,R){let f=W.get(B);if(B.isVideoTexture)z0(B);if(B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&f.__version!==B.version){let n=B.image;if(n===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(n.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{MJ(f,B,R);return}}else if(B.isExternalTexture)f.__webglTexture=B.sourceTexture?B.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D,f.__webglTexture,J.TEXTURE0+R)}function u(B,R){let f=W.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&f.__version!==B.version){MJ(f,B,R);return}Z.bindTexture(J.TEXTURE_2D_ARRAY,f.__webglTexture,J.TEXTURE0+R)}function r(B,R){let f=W.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&f.__version!==B.version){MJ(f,B,R);return}Z.bindTexture(J.TEXTURE_3D,f.__webglTexture,J.TEXTURE0+R)}function g(B,R){let f=W.get(B);if(B.version>0&&f.__version!==B.version){GJ(f,B,R);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,f.__webglTexture,J.TEXTURE0+R)}let WJ={[p9]:J.REPEAT,[_7]:J.CLAMP_TO_EDGE,[w7]:J.MIRRORED_REPEAT},UJ={[I8]:J.NEAREST,[I7]:J.NEAREST_MIPMAP_NEAREST,[q9]:J.NEAREST_MIPMAP_LINEAR,[$8]:J.LINEAR,[l9]:J.LINEAR_MIPMAP_NEAREST,[P8]:J.LINEAR_MIPMAP_LINEAR},AJ={[t$]:J.NEVER,[$H]:J.ALWAYS,[e$]:J.LESS,[IZ]:J.LEQUAL,[JH]:J.EQUAL,[WH]:J.GEQUAL,[QH]:J.GREATER,[ZH]:J.NOTEQUAL};function mJ(B,R){if(R.type===n8&&Q.has("OES_texture_float_linear")===!1&&(R.magFilter===$8||R.magFilter===l9||R.magFilter===q9||R.magFilter===P8||R.minFilter===$8||R.minFilter===l9||R.minFilter===q9||R.minFilter===P8))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(B,J.TEXTURE_WRAP_S,WJ[R.wrapS]),J.texParameteri(B,J.TEXTURE_WRAP_T,WJ[R.wrapT]),B===J.TEXTURE_3D||B===J.TEXTURE_2D_ARRAY)J.texParameteri(B,J.TEXTURE_WRAP_R,WJ[R.wrapR]);if(J.texParameteri(B,J.TEXTURE_MAG_FILTER,UJ[R.magFilter]),J.texParameteri(B,J.TEXTURE_MIN_FILTER,UJ[R.minFilter]),R.compareFunction)J.texParameteri(B,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(B,J.TEXTURE_COMPARE_FUNC,AJ[R.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===I8)return;if(R.minFilter!==q9&&R.minFilter!==P8)return;if(R.type===n8&&Q.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||W.get(R).__currentAnisotropy){let f=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(B,f.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,$.getMaxAnisotropy())),W.get(R).__currentAnisotropy=R.anisotropy}}}function Y0(B,R){let f=!1;if(B.__webglInit===void 0)B.__webglInit=!0,R.addEventListener("dispose",w);let n=R.source,o=E.get(n);if(o===void 0)o={},E.set(n,o);let p=c(R);if(p!==B.__cacheKey){if(o[p]===void 0)o[p]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,f=!0;o[p].usedTimes++;let EJ=o[B.__cacheKey];if(EJ!==void 0){if(o[B.__cacheKey].usedTimes--,EJ.usedTimes===0)z(R)}B.__cacheKey=p,B.__webglTexture=o[p].texture}return f}function d(B,R,f){return Math.floor(Math.floor(B/f)/R)}function $J(B,R,f,n){let p=B.updateRanges;if(p.length===0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,R.width,R.height,f,n,R.data);else{p.sort((e,XJ)=>e.start-XJ.start);let EJ=0;for(let e=1;e<p.length;e++){let XJ=p[EJ],LJ=p[e],VJ=XJ.start+XJ.count,KJ=d(LJ.start,R.width,4),bJ=d(XJ.start,R.width,4);if(LJ.start<=VJ+1&&KJ===bJ&&d(LJ.start+LJ.count-1,R.width,4)===KJ)XJ.count=Math.max(XJ.count,LJ.start+LJ.count-XJ.start);else++EJ,p[EJ]=LJ}p.length=EJ+1;let JJ=J.getParameter(J.UNPACK_ROW_LENGTH),kJ=J.getParameter(J.UNPACK_SKIP_PIXELS),SJ=J.getParameter(J.UNPACK_SKIP_ROWS);J.pixelStorei(J.UNPACK_ROW_LENGTH,R.width);for(let e=0,XJ=p.length;e<XJ;e++){let LJ=p[e],VJ=Math.floor(LJ.start/4),KJ=Math.ceil(LJ.count/4),bJ=VJ%R.width,P=Math.floor(VJ/R.width),HJ=KJ,QJ=1;J.pixelStorei(J.UNPACK_SKIP_PIXELS,bJ),J.pixelStorei(J.UNPACK_SKIP_ROWS,P),Z.texSubImage2D(J.TEXTURE_2D,0,bJ,P,HJ,1,f,n,R.data)}B.clearUpdateRanges(),J.pixelStorei(J.UNPACK_ROW_LENGTH,JJ),J.pixelStorei(J.UNPACK_SKIP_PIXELS,kJ),J.pixelStorei(J.UNPACK_SKIP_ROWS,SJ)}}function MJ(B,R,f){let n=J.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)n=J.TEXTURE_2D_ARRAY;if(R.isData3DTexture)n=J.TEXTURE_3D;let o=Y0(B,R),p=R.source;Z.bindTexture(n,B.__webglTexture,J.TEXTURE0+f);let EJ=W.get(p);if(p.version!==EJ.__version||o===!0){Z.activeTexture(J.TEXTURE0+f);let JJ=lJ.getPrimaries(lJ.workingColorSpace),kJ=R.colorSpace===E9?null:lJ.getPrimaries(R.colorSpace),SJ=R.colorSpace===E9||JJ===kJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,SJ);let e=M(R.image,!1,$.maxTextureSize);e=L0(R,e);let XJ=H.convert(R.format,R.colorSpace),LJ=H.convert(R.type),VJ=L(R.internalFormat,XJ,LJ,R.colorSpace,R.isVideoTexture);mJ(n,R);let KJ,bJ=R.mipmaps,P=R.isVideoTexture!==!0,HJ=EJ.__version===void 0||o===!0,QJ=p.dataReady,NJ=v(R,e);if(R.isDepthTexture){if(VJ=_(R.format===L6,R.type),HJ)if(P)Z.texStorage2D(J.TEXTURE_2D,1,VJ,e.width,e.height);else Z.texImage2D(J.TEXTURE_2D,0,VJ,e.width,e.height,0,XJ,LJ,null)}else if(R.isDataTexture)if(bJ.length>0){if(P&&HJ)Z.texStorage2D(J.TEXTURE_2D,NJ,VJ,bJ[0].width,bJ[0].height);for(let a=0,s=bJ.length;a<s;a++)if(KJ=bJ[a],P){if(QJ)Z.texSubImage2D(J.TEXTURE_2D,a,0,0,KJ.width,KJ.height,XJ,LJ,KJ.data)}else Z.texImage2D(J.TEXTURE_2D,a,VJ,KJ.width,KJ.height,0,XJ,LJ,KJ.data);R.generateMipmaps=!1}else if(P){if(HJ)Z.texStorage2D(J.TEXTURE_2D,NJ,VJ,e.width,e.height);if(QJ)$J(R,e,XJ,LJ)}else Z.texImage2D(J.TEXTURE_2D,0,VJ,e.width,e.height,0,XJ,LJ,e.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(P&&HJ)Z.texStorage3D(J.TEXTURE_2D_ARRAY,NJ,VJ,bJ[0].width,bJ[0].height,e.depth);for(let a=0,s=bJ.length;a<s;a++)if(KJ=bJ[a],R.format!==G8)if(XJ!==null)if(P){if(QJ)if(R.layerUpdates.size>0){let FJ=iZ(KJ.width,KJ.height,R.format,R.type);for(let yJ of R.layerUpdates){let J0=KJ.data.subarray(yJ*FJ/KJ.data.BYTES_PER_ELEMENT,(yJ+1)*FJ/KJ.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,yJ,KJ.width,KJ.height,1,XJ,J0)}R.clearLayerUpdates()}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,0,KJ.width,KJ.height,e.depth,XJ,KJ.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,a,VJ,KJ.width,KJ.height,e.depth,0,KJ.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(P){if(QJ)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,0,KJ.width,KJ.height,e.depth,XJ,LJ,KJ.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,a,VJ,KJ.width,KJ.height,e.depth,0,XJ,LJ,KJ.data)}else{if(P&&HJ)Z.texStorage2D(J.TEXTURE_2D,NJ,VJ,bJ[0].width,bJ[0].height);for(let a=0,s=bJ.length;a<s;a++)if(KJ=bJ[a],R.format!==G8)if(XJ!==null)if(P){if(QJ)Z.compressedTexSubImage2D(J.TEXTURE_2D,a,0,0,KJ.width,KJ.height,XJ,KJ.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,a,VJ,KJ.width,KJ.height,0,KJ.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(P){if(QJ)Z.texSubImage2D(J.TEXTURE_2D,a,0,0,KJ.width,KJ.height,XJ,LJ,KJ.data)}else Z.texImage2D(J.TEXTURE_2D,a,VJ,KJ.width,KJ.height,0,XJ,LJ,KJ.data)}else if(R.isDataArrayTexture)if(P){if(HJ)Z.texStorage3D(J.TEXTURE_2D_ARRAY,NJ,VJ,e.width,e.height,e.depth);if(QJ)if(R.layerUpdates.size>0){let a=iZ(e.width,e.height,R.format,R.type);for(let s of R.layerUpdates){let FJ=e.data.subarray(s*a/e.data.BYTES_PER_ELEMENT,(s+1)*a/e.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,s,e.width,e.height,1,XJ,LJ,FJ)}R.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,XJ,LJ,e.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,VJ,e.width,e.height,e.depth,0,XJ,LJ,e.data);else if(R.isData3DTexture)if(P){if(HJ)Z.texStorage3D(J.TEXTURE_3D,NJ,VJ,e.width,e.height,e.depth);if(QJ)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,XJ,LJ,e.data)}else Z.texImage3D(J.TEXTURE_3D,0,VJ,e.width,e.height,e.depth,0,XJ,LJ,e.data);else if(R.isFramebufferTexture){if(HJ)if(P)Z.texStorage2D(J.TEXTURE_2D,NJ,VJ,e.width,e.height);else{let{width:a,height:s}=e;for(let FJ=0;FJ<NJ;FJ++)Z.texImage2D(J.TEXTURE_2D,FJ,VJ,a,s,0,XJ,LJ,null),a>>=1,s>>=1}}else if(bJ.length>0){if(P&&HJ){let a=N0(bJ[0]);Z.texStorage2D(J.TEXTURE_2D,NJ,VJ,a.width,a.height)}for(let a=0,s=bJ.length;a<s;a++)if(KJ=bJ[a],P){if(QJ)Z.texSubImage2D(J.TEXTURE_2D,a,0,0,XJ,LJ,KJ)}else Z.texImage2D(J.TEXTURE_2D,a,VJ,XJ,LJ,KJ);R.generateMipmaps=!1}else if(P){if(HJ){let a=N0(e);Z.texStorage2D(J.TEXTURE_2D,NJ,VJ,a.width,a.height)}if(QJ)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,XJ,LJ,e)}else Z.texImage2D(J.TEXTURE_2D,0,VJ,XJ,LJ,e);if(N(R))O(n);if(EJ.__version=p.version,R.onUpdate)R.onUpdate(R)}B.__version=R.version}function GJ(B,R,f){if(R.image.length!==6)return;let n=Y0(B,R),o=R.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,B.__webglTexture,J.TEXTURE0+f);let p=W.get(o);if(o.version!==p.__version||n===!0){Z.activeTexture(J.TEXTURE0+f);let EJ=lJ.getPrimaries(lJ.workingColorSpace),JJ=R.colorSpace===E9?null:lJ.getPrimaries(R.colorSpace),kJ=R.colorSpace===E9||EJ===JJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,kJ);let SJ=R.isCompressedTexture||R.image[0].isCompressedTexture,e=R.image[0]&&R.image[0].isDataTexture,XJ=[];for(let s=0;s<6;s++){if(!SJ&&!e)XJ[s]=M(R.image[s],!0,$.maxCubemapSize);else XJ[s]=e?R.image[s].image:R.image[s];XJ[s]=L0(R,XJ[s])}let LJ=XJ[0],VJ=H.convert(R.format,R.colorSpace),KJ=H.convert(R.type),bJ=L(R.internalFormat,VJ,KJ,R.colorSpace),P=R.isVideoTexture!==!0,HJ=p.__version===void 0||n===!0,QJ=o.dataReady,NJ=v(R,LJ);mJ(J.TEXTURE_CUBE_MAP,R);let a;if(SJ){if(P&&HJ)Z.texStorage2D(J.TEXTURE_CUBE_MAP,NJ,bJ,LJ.width,LJ.height);for(let s=0;s<6;s++){a=XJ[s].mipmaps;for(let FJ=0;FJ<a.length;FJ++){let yJ=a[FJ];if(R.format!==G8)if(VJ!==null)if(P){if(QJ)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ,0,0,yJ.width,yJ.height,VJ,yJ.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ,bJ,yJ.width,yJ.height,0,yJ.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(P){if(QJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ,0,0,yJ.width,yJ.height,VJ,KJ,yJ.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ,bJ,yJ.width,yJ.height,0,VJ,KJ,yJ.data)}}}else{if(a=R.mipmaps,P&&HJ){if(a.length>0)NJ++;let s=N0(XJ[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,NJ,bJ,s.width,s.height)}for(let s=0;s<6;s++)if(e){if(P){if(QJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,0,0,XJ[s].width,XJ[s].height,VJ,KJ,XJ[s].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,bJ,XJ[s].width,XJ[s].height,0,VJ,KJ,XJ[s].data);for(let FJ=0;FJ<a.length;FJ++){let J0=a[FJ].image[s].image;if(P){if(QJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ+1,0,0,J0.width,J0.height,VJ,KJ,J0.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ+1,bJ,J0.width,J0.height,0,VJ,KJ,J0.data)}}else{if(P){if(QJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,0,0,VJ,KJ,XJ[s])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,bJ,VJ,KJ,XJ[s]);for(let FJ=0;FJ<a.length;FJ++){let yJ=a[FJ];if(P){if(QJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ+1,0,0,VJ,KJ,yJ.image[s])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,FJ+1,bJ,VJ,KJ,yJ.image[s])}}}if(N(R))O(J.TEXTURE_CUBE_MAP);if(p.__version=o.version,R.onUpdate)R.onUpdate(R)}B.__version=R.version}function RJ(B,R,f,n,o,p){let EJ=H.convert(f.format,f.colorSpace),JJ=H.convert(f.type),kJ=L(f.internalFormat,EJ,JJ,f.colorSpace),SJ=W.get(R),e=W.get(f);if(e.__renderTarget=R,!SJ.__hasExternalTextures){let XJ=Math.max(1,R.width>>p),LJ=Math.max(1,R.height>>p);if(o===J.TEXTURE_3D||o===J.TEXTURE_2D_ARRAY)Z.texImage3D(o,p,kJ,XJ,LJ,R.depth,0,EJ,JJ,null);else Z.texImage2D(o,p,kJ,XJ,LJ,0,EJ,JJ,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,B),wJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,n,o,e.__webglTexture,0,DJ(R));else if(o===J.TEXTURE_2D||o>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,n,o,e.__webglTexture,p);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function uJ(B,R,f){if(J.bindRenderbuffer(J.RENDERBUFFER,B),R.depthBuffer){let n=R.depthTexture,o=n&&n.isDepthTexture?n.type:null,p=_(R.stencilBuffer,o),EJ=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,JJ=DJ(R);if(wJ(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,JJ,p,R.width,R.height);else if(f)J.renderbufferStorageMultisample(J.RENDERBUFFER,JJ,p,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,p,R.width,R.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,EJ,J.RENDERBUFFER,B)}else{let n=R.textures;for(let o=0;o<n.length;o++){let p=n[o],EJ=H.convert(p.format,p.colorSpace),JJ=H.convert(p.type),kJ=L(p.internalFormat,EJ,JJ,p.colorSpace),SJ=DJ(R);if(f&&wJ(R)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,SJ,kJ,R.width,R.height);else if(wJ(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,SJ,kJ,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,kJ,R.width,R.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function cJ(B,R){if(R&&R.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Z.bindFramebuffer(J.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let n=W.get(R.depthTexture);if(n.__renderTarget=R,!n.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0;i(R.depthTexture,0);let o=n.__webglTexture,p=DJ(R);if(R.depthTexture.format===P7)if(wJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,o,0,p);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,o,0);else if(R.depthTexture.format===L6)if(wJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,o,0,p);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,o,0);else throw Error("Unknown depthTexture format")}function dJ(B){let R=W.get(B),f=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let n=B.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(n){let o=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,n.removeEventListener("dispose",o)};n.addEventListener("dispose",o),R.__depthDisposeCallback=o}R.__boundDepthTexture=n}if(B.depthTexture&&!R.__autoAllocateDepthBuffer){if(f)throw Error("target.depthTexture not supported in Cube render targets");let n=B.texture.mipmaps;if(n&&n.length>0)cJ(R.__webglFramebuffer[0],B);else cJ(R.__webglFramebuffer,B)}else if(f){R.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(Z.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[n]),R.__webglDepthbuffer[n]===void 0)R.__webglDepthbuffer[n]=J.createRenderbuffer(),uJ(R.__webglDepthbuffer[n],B,!1);else{let o=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,p=R.__webglDepthbuffer[n];J.bindRenderbuffer(J.RENDERBUFFER,p),J.framebufferRenderbuffer(J.FRAMEBUFFER,o,J.RENDERBUFFER,p)}}else{let n=B.texture.mipmaps;if(n&&n.length>0)Z.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[0]);else Z.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=J.createRenderbuffer(),uJ(R.__webglDepthbuffer,B,!1);else{let o=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,p=R.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,p),J.framebufferRenderbuffer(J.FRAMEBUFFER,o,J.RENDERBUFFER,p)}}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function I(B,R,f){let n=W.get(B);if(R!==void 0)RJ(n.__webglFramebuffer,B,B.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(f!==void 0)dJ(B)}function Z0(B){let R=B.texture,f=W.get(B),n=W.get(R);B.addEventListener("dispose",T);let o=B.textures,p=B.isWebGLCubeRenderTarget===!0,EJ=o.length>1;if(!EJ){if(n.__webglTexture===void 0)n.__webglTexture=J.createTexture();n.__version=R.version,X.memory.textures++}if(p){f.__webglFramebuffer=[];for(let JJ=0;JJ<6;JJ++)if(R.mipmaps&&R.mipmaps.length>0){f.__webglFramebuffer[JJ]=[];for(let kJ=0;kJ<R.mipmaps.length;kJ++)f.__webglFramebuffer[JJ][kJ]=J.createFramebuffer()}else f.__webglFramebuffer[JJ]=J.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){f.__webglFramebuffer=[];for(let JJ=0;JJ<R.mipmaps.length;JJ++)f.__webglFramebuffer[JJ]=J.createFramebuffer()}else f.__webglFramebuffer=J.createFramebuffer();if(EJ)for(let JJ=0,kJ=o.length;JJ<kJ;JJ++){let SJ=W.get(o[JJ]);if(SJ.__webglTexture===void 0)SJ.__webglTexture=J.createTexture(),X.memory.textures++}if(B.samples>0&&wJ(B)===!1){f.__webglMultisampledFramebuffer=J.createFramebuffer(),f.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,f.__webglMultisampledFramebuffer);for(let JJ=0;JJ<o.length;JJ++){let kJ=o[JJ];f.__webglColorRenderbuffer[JJ]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,f.__webglColorRenderbuffer[JJ]);let SJ=H.convert(kJ.format,kJ.colorSpace),e=H.convert(kJ.type),XJ=L(kJ.internalFormat,SJ,e,kJ.colorSpace,B.isXRRenderTarget===!0),LJ=DJ(B);J.renderbufferStorageMultisample(J.RENDERBUFFER,LJ,XJ,B.width,B.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+JJ,J.RENDERBUFFER,f.__webglColorRenderbuffer[JJ])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),B.depthBuffer)f.__webglDepthRenderbuffer=J.createRenderbuffer(),uJ(f.__webglDepthRenderbuffer,B,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(p){Z.bindTexture(J.TEXTURE_CUBE_MAP,n.__webglTexture),mJ(J.TEXTURE_CUBE_MAP,R);for(let JJ=0;JJ<6;JJ++)if(R.mipmaps&&R.mipmaps.length>0)for(let kJ=0;kJ<R.mipmaps.length;kJ++)RJ(f.__webglFramebuffer[JJ][kJ],B,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+JJ,kJ);else RJ(f.__webglFramebuffer[JJ],B,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+JJ,0);if(N(R))O(J.TEXTURE_CUBE_MAP);Z.unbindTexture()}else if(EJ){for(let JJ=0,kJ=o.length;JJ<kJ;JJ++){let SJ=o[JJ],e=W.get(SJ),XJ=J.TEXTURE_2D;if(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)XJ=B.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(XJ,e.__webglTexture),mJ(XJ,SJ),RJ(f.__webglFramebuffer,B,SJ,J.COLOR_ATTACHMENT0+JJ,XJ,0),N(SJ))O(XJ)}Z.unbindTexture()}else{let JJ=J.TEXTURE_2D;if(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)JJ=B.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(JJ,n.__webglTexture),mJ(JJ,R),R.mipmaps&&R.mipmaps.length>0)for(let kJ=0;kJ<R.mipmaps.length;kJ++)RJ(f.__webglFramebuffer[kJ],B,R,J.COLOR_ATTACHMENT0,JJ,kJ);else RJ(f.__webglFramebuffer,B,R,J.COLOR_ATTACHMENT0,JJ,0);if(N(R))O(JJ);Z.unbindTexture()}if(B.depthBuffer)dJ(B)}function CJ(B){let R=B.textures;for(let f=0,n=R.length;f<n;f++){let o=R[f];if(N(o)){let p=C(B),EJ=W.get(o).__webglTexture;Z.bindTexture(p,EJ),O(p),Z.unbindTexture()}}}let iJ=[],zJ=[];function X0(B){if(B.samples>0){if(wJ(B)===!1){let{textures:R,width:f,height:n}=B,o=J.COLOR_BUFFER_BIT,p=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,EJ=W.get(B),JJ=R.length>1;if(JJ)for(let SJ=0;SJ<R.length;SJ++)Z.bindFramebuffer(J.FRAMEBUFFER,EJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+SJ,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,EJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+SJ,J.TEXTURE_2D,null,0);Z.bindFramebuffer(J.READ_FRAMEBUFFER,EJ.__webglMultisampledFramebuffer);let kJ=B.texture.mipmaps;if(kJ&&kJ.length>0)Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,EJ.__webglFramebuffer[0]);else Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,EJ.__webglFramebuffer);for(let SJ=0;SJ<R.length;SJ++){if(B.resolveDepthBuffer){if(B.depthBuffer)o|=J.DEPTH_BUFFER_BIT;if(B.stencilBuffer&&B.resolveStencilBuffer)o|=J.STENCIL_BUFFER_BIT}if(JJ){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,EJ.__webglColorRenderbuffer[SJ]);let e=W.get(R[SJ]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,e,0)}if(J.blitFramebuffer(0,0,f,n,0,0,f,n,o,J.NEAREST),K===!0){if(iJ.length=0,zJ.length=0,iJ.push(J.COLOR_ATTACHMENT0+SJ),B.depthBuffer&&B.resolveDepthBuffer===!1)iJ.push(p),zJ.push(p),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,zJ);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,iJ)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),JJ)for(let SJ=0;SJ<R.length;SJ++){Z.bindFramebuffer(J.FRAMEBUFFER,EJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+SJ,J.RENDERBUFFER,EJ.__webglColorRenderbuffer[SJ]);let e=W.get(R[SJ]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,EJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+SJ,J.TEXTURE_2D,e,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,EJ.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&K){let R=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[R])}}}function DJ(B){return Math.min($.maxSamples,B.samples)}function wJ(B){let R=W.get(B);return B.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function z0(B){let R=X.render.frame;if(G.get(B)!==R)G.set(B,R),B.update()}function L0(B,R){let{colorSpace:f,format:n,type:o}=B;if(B.isCompressedTexture===!0||B.isVideoTexture===!0)return R;if(f!==T0&&f!==E9)if(lJ.getTransfer(f)===$0){if(n!==G8||o!==c8)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",f);return R}function N0(B){if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement)U.width=B.naturalWidth||B.width,U.height=B.naturalHeight||B.height;else if(typeof VideoFrame<"u"&&B instanceof VideoFrame)U.width=B.displayWidth,U.height=B.displayHeight;else U.width=B.width,U.height=B.height;return U}this.allocateTextureUnit=l,this.resetTextureUnits=m,this.setTexture2D=i,this.setTexture2DArray=u,this.setTexture3D=r,this.setTextureCube=g,this.rebindTextures=I,this.setupRenderTarget=Z0,this.updateRenderTargetMipmap=CJ,this.updateMultisampleRenderTarget=X0,this.setupDepthRenderbuffer=dJ,this.setupFrameBufferTexture=RJ,this.useMultisampledRTT=wJ}function Uq(J,Q){function Z(W,$=E9){let H,X=lJ.getTransfer($);if(W===c8)return J.UNSIGNED_BYTE;if(W===sQ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===oQ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===m$)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===l$)return J.BYTE;if(W===d$)return J.SHORT;if(W===M6)return J.UNSIGNED_SHORT;if(W===nQ)return J.INT;if(W===d9)return J.UNSIGNED_INT;if(W===n8)return J.FLOAT;if(W===D6)return J.HALF_FLOAT;if(W===u$)return J.ALPHA;if(W===c$)return J.RGB;if(W===G8)return J.RGBA;if(W===P7)return J.DEPTH_COMPONENT;if(W===L6)return J.DEPTH_STENCIL;if(W===n$)return J.RED;if(W===iQ)return J.RED_INTEGER;if(W===s$)return J.RG;if(W===aQ)return J.RG_INTEGER;if(W===rQ)return J.RGBA_INTEGER;if(W===T7||W===A7||W===S7||W===j7)if(X===$0)if(H=Q.get("WEBGL_compressed_texture_s3tc_srgb"),H!==null){if(W===T7)return H.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===A7)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===S7)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===j7)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(H=Q.get("WEBGL_compressed_texture_s3tc"),H!==null){if(W===T7)return H.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===A7)return H.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===S7)return H.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===j7)return H.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===tQ||W===eQ||W===JZ||W===QZ)if(H=Q.get("WEBGL_compressed_texture_pvrtc"),H!==null){if(W===tQ)return H.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===eQ)return H.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===JZ)return H.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===QZ)return H.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===ZZ||W===WZ||W===$Z)if(H=Q.get("WEBGL_compressed_texture_etc"),H!==null){if(W===ZZ||W===WZ)return X===$0?H.COMPRESSED_SRGB8_ETC2:H.COMPRESSED_RGB8_ETC2;if(W===$Z)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:H.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(W===HZ||W===YZ||W===XZ||W===KZ||W===UZ||W===GZ||W===qZ||W===EZ||W===NZ||W===OZ||W===FZ||W===RZ||W===kZ||W===MZ)if(H=Q.get("WEBGL_compressed_texture_astc"),H!==null){if(W===HZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:H.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===YZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:H.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===XZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:H.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===KZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:H.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===UZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:H.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===GZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:H.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===qZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:H.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===EZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:H.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===NZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:H.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===OZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:H.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===FZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:H.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===RZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:H.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===kZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:H.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===MZ)return X===$0?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:H.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===y7||W===DZ||W===LZ)if(H=Q.get("EXT_texture_compression_bptc"),H!==null){if(W===y7)return X===$0?H.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:H.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===DZ)return H.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===LZ)return H.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===o$||W===VZ||W===zZ||W===BZ)if(H=Q.get("EXT_texture_compression_rgtc"),H!==null){if(W===y7)return H.COMPRESSED_RED_RGTC1_EXT;if(W===VZ)return H.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===zZ)return H.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===BZ)return H.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===m9)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:Z}}class HW extends E0{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}}var Gq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qq=`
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

}`;class iH{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let Z=new HW(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new N8({vertexShader:Gq,fragmentShader:qq,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new R0(new S6(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aH extends T8{constructor(J,Q){super();let Z=this,W=null,$=1,H=null,X="local-floor",Y=1,K=null,U=null,G=null,q=null,E=null,F=null,k=new iH,M={},N=Q.getContextAttributes(),O=null,C=null,L=[],_=[],v=new PJ,w=null,T=new O0;T.viewport=new sJ;let x=new O0;x.viewport=new sJ;let z=[T,x],V=new nZ,j=null,m=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(d){let $J=L[d];if($J===void 0)$J=new C6,L[d]=$J;return $J.getTargetRaySpace()},this.getControllerGrip=function(d){let $J=L[d];if($J===void 0)$J=new C6,L[d]=$J;return $J.getGripSpace()},this.getHand=function(d){let $J=L[d];if($J===void 0)$J=new C6,L[d]=$J;return $J.getHandSpace()};function l(d){let $J=_.indexOf(d.inputSource);if($J===-1)return;let MJ=L[$J];if(MJ!==void 0)MJ.update(d.inputSource,d.frame,K||H),MJ.dispatchEvent({type:d.type,data:d.inputSource})}function c(){W.removeEventListener("select",l),W.removeEventListener("selectstart",l),W.removeEventListener("selectend",l),W.removeEventListener("squeeze",l),W.removeEventListener("squeezestart",l),W.removeEventListener("squeezeend",l),W.removeEventListener("end",c),W.removeEventListener("inputsourceschange",i);for(let d=0;d<L.length;d++){let $J=_[d];if($J===null)continue;_[d]=null,L[d].disconnect($J)}j=null,m=null,k.reset();for(let d in M)delete M[d];J.setRenderTarget(O),E=null,q=null,G=null,W=null,C=null,Y0.stop(),Z.isPresenting=!1,J.setPixelRatio(w),J.setSize(v.width,v.height,!1),Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(d){if($=d,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(d){if(X=d,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return K||H},this.setReferenceSpace=function(d){K=d},this.getBaseLayer=function(){return q!==null?q:E},this.getBinding=function(){return G},this.getFrame=function(){return F},this.getSession=function(){return W},this.setSession=async function(d){if(W=d,W!==null){if(O=J.getRenderTarget(),W.addEventListener("select",l),W.addEventListener("selectstart",l),W.addEventListener("selectend",l),W.addEventListener("squeeze",l),W.addEventListener("squeezestart",l),W.addEventListener("squeezeend",l),W.addEventListener("end",c),W.addEventListener("inputsourceschange",i),N.xrCompatible!==!0)await Q.makeXRCompatible();if(w=J.getPixelRatio(),J.getSize(v),typeof XRWebGLBinding<"u")G=new XRWebGLBinding(W,Q);if(!(G!==null&&("createProjectionLayer"in XRWebGLBinding.prototype))){let MJ={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:$};E=new XRWebGLLayer(W,Q,MJ),W.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),C=new A8(E.framebufferWidth,E.framebufferHeight,{format:G8,type:c8,colorSpace:J.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}else{let MJ=null,GJ=null,RJ=null;if(N.depth)RJ=N.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,MJ=N.stencil?L6:P7,GJ=N.stencil?m9:d9;let uJ={colorFormat:Q.RGBA8,depthFormat:RJ,scaleFactor:$};q=G.createProjectionLayer(uJ),W.updateRenderState({layers:[q]}),J.setPixelRatio(1),J.setSize(q.textureWidth,q.textureHeight,!1),C=new A8(q.textureWidth,q.textureHeight,{format:G8,type:c8,depthTexture:new o7(q.textureWidth,q.textureHeight,GJ,void 0,void 0,void 0,void 0,void 0,void 0,MJ),stencilBuffer:N.stencil,colorSpace:J.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(Y),K=null,H=await W.requestReferenceSpace(X),Y0.setContext(W),Y0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return k.getDepthTexture()};function i(d){for(let $J=0;$J<d.removed.length;$J++){let MJ=d.removed[$J],GJ=_.indexOf(MJ);if(GJ>=0)_[GJ]=null,L[GJ].disconnect(MJ)}for(let $J=0;$J<d.added.length;$J++){let MJ=d.added[$J],GJ=_.indexOf(MJ);if(GJ===-1){for(let uJ=0;uJ<L.length;uJ++)if(uJ>=_.length){_.push(MJ),GJ=uJ;break}else if(_[uJ]===null){_[uJ]=MJ,GJ=uJ;break}if(GJ===-1)break}let RJ=L[GJ];if(RJ)RJ.connect(MJ)}}let u=new A,r=new A;function g(d,$J,MJ){u.setFromMatrixPosition($J.matrixWorld),r.setFromMatrixPosition(MJ.matrixWorld);let GJ=u.distanceTo(r),RJ=$J.projectionMatrix.elements,uJ=MJ.projectionMatrix.elements,cJ=RJ[14]/(RJ[10]-1),dJ=RJ[14]/(RJ[10]+1),I=(RJ[9]+1)/RJ[5],Z0=(RJ[9]-1)/RJ[5],CJ=(RJ[8]-1)/RJ[0],iJ=(uJ[8]+1)/uJ[0],zJ=cJ*CJ,X0=cJ*iJ,DJ=GJ/(-CJ+iJ),wJ=DJ*-CJ;if($J.matrixWorld.decompose(d.position,d.quaternion,d.scale),d.translateX(wJ),d.translateZ(DJ),d.matrixWorld.compose(d.position,d.quaternion,d.scale),d.matrixWorldInverse.copy(d.matrixWorld).invert(),RJ[10]===-1)d.projectionMatrix.copy($J.projectionMatrix),d.projectionMatrixInverse.copy($J.projectionMatrixInverse);else{let z0=cJ+DJ,L0=dJ+DJ,N0=zJ-wJ,B=X0+(GJ-wJ),R=I*dJ/L0*z0,f=Z0*dJ/L0*z0;d.projectionMatrix.makePerspective(N0,B,R,f,z0,L0),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}}function WJ(d,$J){if($J===null)d.matrixWorld.copy(d.matrix);else d.matrixWorld.multiplyMatrices($J.matrixWorld,d.matrix);d.matrixWorldInverse.copy(d.matrixWorld).invert()}this.updateCamera=function(d){if(W===null)return;let{near:$J,far:MJ}=d;if(k.texture!==null){if(k.depthNear>0)$J=k.depthNear;if(k.depthFar>0)MJ=k.depthFar}if(V.near=x.near=T.near=$J,V.far=x.far=T.far=MJ,j!==V.near||m!==V.far)W.updateRenderState({depthNear:V.near,depthFar:V.far}),j=V.near,m=V.far;V.layers.mask=d.layers.mask|6,T.layers.mask=V.layers.mask&3,x.layers.mask=V.layers.mask&5;let GJ=d.parent,RJ=V.cameras;WJ(V,GJ);for(let uJ=0;uJ<RJ.length;uJ++)WJ(RJ[uJ],GJ);if(RJ.length===2)g(V,T,x);else V.projectionMatrix.copy(T.projectionMatrix);UJ(d,V,GJ)};function UJ(d,$J,MJ){if(MJ===null)d.matrix.copy($J.matrixWorld);else d.matrix.copy(MJ.matrixWorld),d.matrix.invert(),d.matrix.multiply($J.matrixWorld);if(d.matrix.decompose(d.position,d.quaternion,d.scale),d.updateMatrixWorld(!0),d.projectionMatrix.copy($J.projectionMatrix),d.projectionMatrixInverse.copy($J.projectionMatrixInverse),d.isPerspectiveCamera)d.fov=X9*2*Math.atan(1/d.projectionMatrix.elements[5]),d.zoom=1}this.getCamera=function(){return V},this.getFoveation=function(){if(q===null&&E===null)return;return Y},this.setFoveation=function(d){if(Y=d,q!==null)q.fixedFoveation=d;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=d},this.hasDepthSensing=function(){return k.texture!==null},this.getDepthSensingMesh=function(){return k.getMesh(V)},this.getCameraTexture=function(d){return M[d]};let AJ=null;function mJ(d,$J){if(U=$J.getViewerPose(K||H),F=$J,U!==null){let MJ=U.views;if(E!==null)J.setRenderTargetFramebuffer(C,E.framebuffer),J.setRenderTarget(C);let GJ=!1;if(MJ.length!==V.cameras.length)V.cameras.length=0,GJ=!0;for(let dJ=0;dJ<MJ.length;dJ++){let I=MJ[dJ],Z0=null;if(E!==null)Z0=E.getViewport(I);else{let iJ=G.getViewSubImage(q,I);if(Z0=iJ.viewport,dJ===0)J.setRenderTargetTextures(C,iJ.colorTexture,iJ.depthStencilTexture),J.setRenderTarget(C)}let CJ=z[dJ];if(CJ===void 0)CJ=new O0,CJ.layers.enable(dJ),CJ.viewport=new sJ,z[dJ]=CJ;if(CJ.matrix.fromArray(I.transform.matrix),CJ.matrix.decompose(CJ.position,CJ.quaternion,CJ.scale),CJ.projectionMatrix.fromArray(I.projectionMatrix),CJ.projectionMatrixInverse.copy(CJ.projectionMatrix).invert(),CJ.viewport.set(Z0.x,Z0.y,Z0.width,Z0.height),dJ===0)V.matrix.copy(CJ.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);if(GJ===!0)V.cameras.push(CJ)}let RJ=W.enabledFeatures;if(RJ&&RJ.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&G){let dJ=G.getDepthInformation(MJ[0]);if(dJ&&dJ.isValid&&dJ.texture)k.init(dJ,W.renderState)}if(RJ&&RJ.includes("camera-access")){if(J.state.unbindTexture(),G)for(let dJ=0;dJ<MJ.length;dJ++){let I=MJ[dJ].camera;if(I){let Z0=M[I];if(!Z0)Z0=new HW,M[I]=Z0;let CJ=G.getCameraImage(I);Z0.sourceTexture=CJ}}}}for(let MJ=0;MJ<L.length;MJ++){let GJ=_[MJ],RJ=L[MJ];if(GJ!==null&&RJ!==void 0)RJ.update(GJ,$J,K||H)}if(AJ)AJ(d,$J);if($J.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:$J});F=null}let Y0=new gH;Y0.setAnimationLoop(mJ),this.setAnimationLoop=function(d){AJ=d},this.dispose=function(){}}}var F9=new W8,Eq=new vJ;function Nq(J,Q){function Z(N,O){if(N.matrixAutoUpdate===!0)N.updateMatrix();O.value.copy(N.matrix)}function W(N,O){if(O.color.getRGB(N.fogColor.value,fZ(J)),O.isFog)N.fogNear.value=O.near,N.fogFar.value=O.far;else if(O.isFogExp2)N.fogDensity.value=O.density}function $(N,O,C,L,_){if(O.isMeshBasicMaterial)H(N,O);else if(O.isMeshLambertMaterial)H(N,O);else if(O.isMeshToonMaterial)H(N,O),q(N,O);else if(O.isMeshPhongMaterial)H(N,O),G(N,O);else if(O.isMeshStandardMaterial){if(H(N,O),E(N,O),O.isMeshPhysicalMaterial)F(N,O,_)}else if(O.isMeshMatcapMaterial)H(N,O),k(N,O);else if(O.isMeshDepthMaterial)H(N,O);else if(O.isMeshDistanceMaterial)H(N,O),M(N,O);else if(O.isMeshNormalMaterial)H(N,O);else if(O.isLineBasicMaterial){if(X(N,O),O.isLineDashedMaterial)Y(N,O)}else if(O.isPointsMaterial)K(N,O,C,L);else if(O.isSpriteMaterial)U(N,O);else if(O.isShadowMaterial)N.color.value.copy(O.color),N.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function H(N,O){if(N.opacity.value=O.opacity,O.color)N.diffuse.value.copy(O.color);if(O.emissive)N.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)N.map.value=O.map,Z(O.map,N.mapTransform);if(O.alphaMap)N.alphaMap.value=O.alphaMap,Z(O.alphaMap,N.alphaMapTransform);if(O.bumpMap){if(N.bumpMap.value=O.bumpMap,Z(O.bumpMap,N.bumpMapTransform),N.bumpScale.value=O.bumpScale,O.side===p0)N.bumpScale.value*=-1}if(O.normalMap){if(N.normalMap.value=O.normalMap,Z(O.normalMap,N.normalMapTransform),N.normalScale.value.copy(O.normalScale),O.side===p0)N.normalScale.value.negate()}if(O.displacementMap)N.displacementMap.value=O.displacementMap,Z(O.displacementMap,N.displacementMapTransform),N.displacementScale.value=O.displacementScale,N.displacementBias.value=O.displacementBias;if(O.emissiveMap)N.emissiveMap.value=O.emissiveMap,Z(O.emissiveMap,N.emissiveMapTransform);if(O.specularMap)N.specularMap.value=O.specularMap,Z(O.specularMap,N.specularMapTransform);if(O.alphaTest>0)N.alphaTest.value=O.alphaTest;let C=Q.get(O),L=C.envMap,_=C.envMapRotation;if(L){if(N.envMap.value=L,F9.copy(_),F9.x*=-1,F9.y*=-1,F9.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1)F9.y*=-1,F9.z*=-1;N.envMapRotation.value.setFromMatrix4(Eq.makeRotationFromEuler(F9)),N.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,N.reflectivity.value=O.reflectivity,N.ior.value=O.ior,N.refractionRatio.value=O.refractionRatio}if(O.lightMap)N.lightMap.value=O.lightMap,N.lightMapIntensity.value=O.lightMapIntensity,Z(O.lightMap,N.lightMapTransform);if(O.aoMap)N.aoMap.value=O.aoMap,N.aoMapIntensity.value=O.aoMapIntensity,Z(O.aoMap,N.aoMapTransform)}function X(N,O){if(N.diffuse.value.copy(O.color),N.opacity.value=O.opacity,O.map)N.map.value=O.map,Z(O.map,N.mapTransform)}function Y(N,O){N.dashSize.value=O.dashSize,N.totalSize.value=O.dashSize+O.gapSize,N.scale.value=O.scale}function K(N,O,C,L){if(N.diffuse.value.copy(O.color),N.opacity.value=O.opacity,N.size.value=O.size*C,N.scale.value=L*0.5,O.map)N.map.value=O.map,Z(O.map,N.uvTransform);if(O.alphaMap)N.alphaMap.value=O.alphaMap,Z(O.alphaMap,N.alphaMapTransform);if(O.alphaTest>0)N.alphaTest.value=O.alphaTest}function U(N,O){if(N.diffuse.value.copy(O.color),N.opacity.value=O.opacity,N.rotation.value=O.rotation,O.map)N.map.value=O.map,Z(O.map,N.mapTransform);if(O.alphaMap)N.alphaMap.value=O.alphaMap,Z(O.alphaMap,N.alphaMapTransform);if(O.alphaTest>0)N.alphaTest.value=O.alphaTest}function G(N,O){N.specular.value.copy(O.specular),N.shininess.value=Math.max(O.shininess,0.0001)}function q(N,O){if(O.gradientMap)N.gradientMap.value=O.gradientMap}function E(N,O){if(N.metalness.value=O.metalness,O.metalnessMap)N.metalnessMap.value=O.metalnessMap,Z(O.metalnessMap,N.metalnessMapTransform);if(N.roughness.value=O.roughness,O.roughnessMap)N.roughnessMap.value=O.roughnessMap,Z(O.roughnessMap,N.roughnessMapTransform);if(O.envMap)N.envMapIntensity.value=O.envMapIntensity}function F(N,O,C){if(N.ior.value=O.ior,O.sheen>0){if(N.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),N.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)N.sheenColorMap.value=O.sheenColorMap,Z(O.sheenColorMap,N.sheenColorMapTransform);if(O.sheenRoughnessMap)N.sheenRoughnessMap.value=O.sheenRoughnessMap,Z(O.sheenRoughnessMap,N.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(N.clearcoat.value=O.clearcoat,N.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)N.clearcoatMap.value=O.clearcoatMap,Z(O.clearcoatMap,N.clearcoatMapTransform);if(O.clearcoatRoughnessMap)N.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,Z(O.clearcoatRoughnessMap,N.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(N.clearcoatNormalMap.value=O.clearcoatNormalMap,Z(O.clearcoatNormalMap,N.clearcoatNormalMapTransform),N.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===p0)N.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)N.dispersion.value=O.dispersion;if(O.iridescence>0){if(N.iridescence.value=O.iridescence,N.iridescenceIOR.value=O.iridescenceIOR,N.iridescenceThicknessMinimum.value=O.iridescenceThicknessRange[0],N.iridescenceThicknessMaximum.value=O.iridescenceThicknessRange[1],O.iridescenceMap)N.iridescenceMap.value=O.iridescenceMap,Z(O.iridescenceMap,N.iridescenceMapTransform);if(O.iridescenceThicknessMap)N.iridescenceThicknessMap.value=O.iridescenceThicknessMap,Z(O.iridescenceThicknessMap,N.iridescenceThicknessMapTransform)}if(O.transmission>0){if(N.transmission.value=O.transmission,N.transmissionSamplerMap.value=C.texture,N.transmissionSamplerSize.value.set(C.width,C.height),O.transmissionMap)N.transmissionMap.value=O.transmissionMap,Z(O.transmissionMap,N.transmissionMapTransform);if(N.thickness.value=O.thickness,O.thicknessMap)N.thicknessMap.value=O.thicknessMap,Z(O.thicknessMap,N.thicknessMapTransform);N.attenuationDistance.value=O.attenuationDistance,N.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(N.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)N.anisotropyMap.value=O.anisotropyMap,Z(O.anisotropyMap,N.anisotropyMapTransform)}if(N.specularIntensity.value=O.specularIntensity,N.specularColor.value.copy(O.specularColor),O.specularColorMap)N.specularColorMap.value=O.specularColorMap,Z(O.specularColorMap,N.specularColorMapTransform);if(O.specularIntensityMap)N.specularIntensityMap.value=O.specularIntensityMap,Z(O.specularIntensityMap,N.specularIntensityMapTransform)}function k(N,O){if(O.matcap)N.matcap.value=O.matcap}function M(N,O){let C=Q.get(O).light;N.referencePosition.value.setFromMatrixPosition(C.matrixWorld),N.nearDistance.value=C.shadow.camera.near,N.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:$}}function Oq(J,Q,Z,W){let $={},H={},X=[],Y=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function K(C,L){let _=L.program;W.uniformBlockBinding(C,_)}function U(C,L){let _=$[C.id];if(_===void 0)k(C),_=G(C),$[C.id]=_,C.addEventListener("dispose",N);let v=L.program;W.updateUBOMapping(C,v);let w=Q.render.frame;if(H[C.id]!==w)E(C),H[C.id]=w}function G(C){let L=q();C.__bindingPointIndex=L;let _=J.createBuffer(),v=C.__size,w=C.usage;return J.bindBuffer(J.UNIFORM_BUFFER,_),J.bufferData(J.UNIFORM_BUFFER,v,w),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,L,_),_}function q(){for(let C=0;C<Y;C++)if(X.indexOf(C)===-1)return X.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(C){let L=$[C.id],_=C.uniforms,v=C.__cache;J.bindBuffer(J.UNIFORM_BUFFER,L);for(let w=0,T=_.length;w<T;w++){let x=Array.isArray(_[w])?_[w]:[_[w]];for(let z=0,V=x.length;z<V;z++){let j=x[z];if(F(j,w,z,v)===!0){let m=j.__offset,l=Array.isArray(j.value)?j.value:[j.value],c=0;for(let i=0;i<l.length;i++){let u=l[i],r=M(u);if(typeof u==="number"||typeof u==="boolean")j.__data[0]=u,J.bufferSubData(J.UNIFORM_BUFFER,m+c,j.__data);else if(u.isMatrix3)j.__data[0]=u.elements[0],j.__data[1]=u.elements[1],j.__data[2]=u.elements[2],j.__data[3]=0,j.__data[4]=u.elements[3],j.__data[5]=u.elements[4],j.__data[6]=u.elements[5],j.__data[7]=0,j.__data[8]=u.elements[6],j.__data[9]=u.elements[7],j.__data[10]=u.elements[8],j.__data[11]=0;else u.toArray(j.__data,c),c+=r.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,m,j.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function F(C,L,_,v){let w=C.value,T=L+"_"+_;if(v[T]===void 0){if(typeof w==="number"||typeof w==="boolean")v[T]=w;else v[T]=w.clone();return!0}else{let x=v[T];if(typeof w==="number"||typeof w==="boolean"){if(x!==w)return v[T]=w,!0}else if(x.equals(w)===!1)return x.copy(w),!0}return!1}function k(C){let L=C.uniforms,_=0,v=16;for(let T=0,x=L.length;T<x;T++){let z=Array.isArray(L[T])?L[T]:[L[T]];for(let V=0,j=z.length;V<j;V++){let m=z[V],l=Array.isArray(m.value)?m.value:[m.value];for(let c=0,i=l.length;c<i;c++){let u=l[c],r=M(u),g=_%v,WJ=g%r.boundary,UJ=g+WJ;if(_+=WJ,UJ!==0&&v-UJ<r.storage)_+=v-UJ;m.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),m.__offset=_,_+=r.storage}}}let w=_%v;if(w>0)_+=v-w;return C.__size=_,C.__cache={},this}function M(C){let L={boundary:0,storage:0};if(typeof C==="number"||typeof C==="boolean")L.boundary=4,L.storage=4;else if(C.isVector2)L.boundary=8,L.storage=8;else if(C.isVector3||C.isColor)L.boundary=16,L.storage=12;else if(C.isVector4)L.boundary=16,L.storage=16;else if(C.isMatrix3)L.boundary=48,L.storage=48;else if(C.isMatrix4)L.boundary=64,L.storage=64;else if(C.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C);return L}function N(C){let L=C.target;L.removeEventListener("dispose",N);let _=X.indexOf(L.__bindingPointIndex);X.splice(_,1),J.deleteBuffer($[L.id]),delete $[L.id],delete H[L.id]}function O(){for(let C in $)J.deleteBuffer($[C]);X=[],$={},H={}}return{bind:K,update:U,dispose:O}}class YW{constructor(J={}){let{canvas:Q=HH(),context:Z=null,depth:W=!0,stencil:$=!1,alpha:H=!1,antialias:X=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:K=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:q=!1}=J;this.isWebGLRenderer=!0;let E;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=Z.getContextAttributes().alpha}else E=H;let F=new Uint32Array(4),k=new Int32Array(4),M=null,N=null,O=[],C=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=w8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,_=!1;this._outputColorSpace=q8;let v=0,w=0,T=null,x=-1,z=null,V=new sJ,j=new sJ,m=null,l=new TJ(0),c=0,i=Q.width,u=Q.height,r=1,g=null,WJ=null,UJ=new sJ(0,0,i,u),AJ=new sJ(0,0,i,u),mJ=!1,Y0=new P6,d=!1,$J=!1,MJ=new vJ,GJ=new A,RJ=new sJ,uJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cJ=!1;function dJ(){return T===null?r:1}let I=Z;function Z0(D,S){return Q.getContext(D,S)}try{let D={alpha:!0,depth:W,stencil:$,antialias:X,premultipliedAlpha:Y,preserveDrawingBuffer:K,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${X$}`);if(Q.addEventListener("webglcontextlost",HJ,!1),Q.addEventListener("webglcontextrestored",QJ,!1),Q.addEventListener("webglcontextcreationerror",NJ,!1),I===null){if(I=Z0("webgl2",D),I===null)if(Z0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let CJ,iJ,zJ,X0,DJ,wJ,z0,L0,N0,B,R,f,n,o,p,EJ,JJ,kJ,SJ,e,XJ,LJ,VJ,KJ;function bJ(){if(CJ=new jG(I),CJ.init(),LJ=new Uq(I,CJ),iJ=new _G(I,CJ,J,LJ),zJ=new Xq(I,CJ),iJ.reversedDepthBuffer&&q)zJ.buffers.depth.setReversed(!0);X0=new fG(I),DJ=new o1,wJ=new Kq(I,CJ,zJ,DJ,iJ,LJ,X0),z0=new IG(L),L0=new SG(L),N0=new lX(I),VJ=new BG(I,N0),B=new yG(I,N0,X0,VJ),R=new bG(I,B,N0,X0),SJ=new hG(I,iJ,wJ),EJ=new wG(DJ),f=new s1(L,z0,L0,CJ,iJ,VJ,EJ),n=new Nq(L,DJ),o=new a1,p=new Zq(CJ),kJ=new zG(L,z0,L0,zJ,R,E,Y),JJ=new Hq(L,R,iJ),KJ=new Oq(I,X0,iJ,zJ),e=new CG(I,CJ,X0),XJ=new vG(I,CJ,X0),X0.programs=f.programs,L.capabilities=iJ,L.extensions=CJ,L.properties=DJ,L.renderLists=o,L.shadowMap=JJ,L.state=zJ,L.info=X0}bJ();let P=new aH(L,I);this.xr=P,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let D=CJ.get("WEBGL_lose_context");if(D)D.loseContext()},this.forceContextRestore=function(){let D=CJ.get("WEBGL_lose_context");if(D)D.restoreContext()},this.getPixelRatio=function(){return r},this.setPixelRatio=function(D){if(D===void 0)return;r=D,this.setSize(i,u,!1)},this.getSize=function(D){return D.set(i,u)},this.setSize=function(D,S,h=!0){if(P.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(i=D,u=S,Q.width=Math.floor(D*r),Q.height=Math.floor(S*r),h===!0)Q.style.width=D+"px",Q.style.height=S+"px";this.setViewport(0,0,D,S)},this.getDrawingBufferSize=function(D){return D.set(i*r,u*r).floor()},this.setDrawingBufferSize=function(D,S,h){i=D,u=S,r=h,Q.width=Math.floor(D*h),Q.height=Math.floor(S*h),this.setViewport(0,0,D,S)},this.getCurrentViewport=function(D){return D.copy(V)},this.getViewport=function(D){return D.copy(UJ)},this.setViewport=function(D,S,h,b){if(D.isVector4)UJ.set(D.x,D.y,D.z,D.w);else UJ.set(D,S,h,b);zJ.viewport(V.copy(UJ).multiplyScalar(r).round())},this.getScissor=function(D){return D.copy(AJ)},this.setScissor=function(D,S,h,b){if(D.isVector4)AJ.set(D.x,D.y,D.z,D.w);else AJ.set(D,S,h,b);zJ.scissor(j.copy(AJ).multiplyScalar(r).round())},this.getScissorTest=function(){return mJ},this.setScissorTest=function(D){zJ.setScissorTest(mJ=D)},this.setOpaqueSort=function(D){g=D},this.setTransparentSort=function(D){WJ=D},this.getClearColor=function(D){return D.copy(kJ.getClearColor())},this.setClearColor=function(){kJ.setClearColor(...arguments)},this.getClearAlpha=function(){return kJ.getClearAlpha()},this.setClearAlpha=function(){kJ.setClearAlpha(...arguments)},this.clear=function(D=!0,S=!0,h=!0){let b=0;if(D){let y=!1;if(T!==null){let t=T.texture.format;y=t===rQ||t===aQ||t===iQ}if(y){let t=T.texture.type,YJ=t===c8||t===d9||t===M6||t===m9||t===sQ||t===oQ,OJ=kJ.getClearColor(),qJ=kJ.getClearAlpha(),IJ=OJ.r,jJ=OJ.g,BJ=OJ.b;if(YJ)F[0]=IJ,F[1]=jJ,F[2]=BJ,F[3]=qJ,I.clearBufferuiv(I.COLOR,0,F);else k[0]=IJ,k[1]=jJ,k[2]=BJ,k[3]=qJ,I.clearBufferiv(I.COLOR,0,k)}else b|=I.COLOR_BUFFER_BIT}if(S)b|=I.DEPTH_BUFFER_BIT;if(h)b|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);I.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",HJ,!1),Q.removeEventListener("webglcontextrestored",QJ,!1),Q.removeEventListener("webglcontextcreationerror",NJ,!1),kJ.dispose(),o.dispose(),p.dispose(),DJ.dispose(),z0.dispose(),L0.dispose(),R.dispose(),VJ.dispose(),KJ.dispose(),f.dispose(),P.dispose(),P.removeEventListener("sessionstart",H8),P.removeEventListener("sessionend",Y8),Q9.stop()};function HJ(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function QJ(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let D=X0.autoReset,S=JJ.enabled,h=JJ.autoUpdate,b=JJ.needsUpdate,y=JJ.type;bJ(),X0.autoReset=D,JJ.enabled=S,JJ.autoUpdate=h,JJ.needsUpdate=b,JJ.type=y}function NJ(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function a(D){let S=D.target;S.removeEventListener("dispose",a),s(S)}function s(D){FJ(D),DJ.remove(D)}function FJ(D){let S=DJ.get(D).programs;if(S!==void 0){if(S.forEach(function(h){f.releaseProgram(h)}),D.isShaderMaterial)f.releaseShaderCache(D)}}this.renderBufferDirect=function(D,S,h,b,y,t){if(S===null)S=uJ;let YJ=y.isMesh&&y.matrixWorld.determinant()<0,OJ=hY(D,S,h,b,y);zJ.setMaterial(b,YJ);let qJ=h.index,IJ=1;if(b.wireframe===!0){if(qJ=B.getWireframeAttribute(h),qJ===void 0)return;IJ=2}let jJ=h.drawRange,BJ=h.attributes.position,pJ=jJ.start*IJ,tJ=(jJ.start+jJ.count)*IJ;if(t!==null)pJ=Math.max(pJ,t.start*IJ),tJ=Math.min(tJ,(t.start+t.count)*IJ);if(qJ!==null)pJ=Math.max(pJ,0),tJ=Math.min(tJ,qJ.count);else if(BJ!==void 0&&BJ!==null)pJ=Math.max(pJ,0),tJ=Math.min(tJ,BJ.count);let G0=tJ-pJ;if(G0<0||G0===1/0)return;VJ.setup(y,b,OJ,h,qJ);let H0,Q0=e;if(qJ!==null)H0=N0.get(qJ),Q0=XJ,Q0.setIndex(H0);if(y.isMesh)if(b.wireframe===!0)zJ.setLineWidth(b.wireframeLinewidth*dJ()),Q0.setMode(I.LINES);else Q0.setMode(I.TRIANGLES);else if(y.isLine){let _J=b.linewidth;if(_J===void 0)_J=1;if(zJ.setLineWidth(_J*dJ()),y.isLineSegments)Q0.setMode(I.LINES);else if(y.isLineLoop)Q0.setMode(I.LINE_LOOP);else Q0.setMode(I.LINE_STRIP)}else if(y.isPoints)Q0.setMode(I.POINTS);else if(y.isSprite)Q0.setMode(I.TRIANGLES);if(y.isBatchedMesh)if(y._multiDrawInstances!==null)K9("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Q0.renderMultiDrawInstances(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount,y._multiDrawInstances);else if(!CJ.get("WEBGL_multi_draw")){let{_multiDrawStarts:_J,_multiDrawCounts:K0,_multiDrawCount:nJ}=y,h0=qJ?N0.get(qJ).bytesPerElement:1,V9=DJ.get(b).currentProgram.getUniforms();for(let b0=0;b0<nJ;b0++)V9.setValue(I,"_gl_DrawID",b0),Q0.render(_J[b0]/h0,K0[b0])}else Q0.renderMultiDraw(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount);else if(y.isInstancedMesh)Q0.renderInstances(pJ,G0,y.count);else if(h.isInstancedBufferGeometry){let _J=h._maxInstanceCount!==void 0?h._maxInstanceCount:1/0,K0=Math.min(h.instanceCount,_J);Q0.renderInstances(pJ,G0,K0)}else Q0.render(pJ,G0)};function yJ(D,S,h){if(D.transparent===!0&&D.side===y0&&D.forceSinglePass===!1)D.side=p0,D.needsUpdate=!0,m6(D,S,h),D.side=m8,D.needsUpdate=!0,m6(D,S,h),D.side=y0;else m6(D,S,h)}this.compile=function(D,S,h=null){if(h===null)h=D;if(N=p.get(h),N.init(S),C.push(N),h.traverseVisible(function(y){if(y.isLight&&y.layers.test(S.layers)){if(N.pushLight(y),y.castShadow)N.pushShadow(y)}}),D!==h)D.traverseVisible(function(y){if(y.isLight&&y.layers.test(S.layers)){if(N.pushLight(y),y.castShadow)N.pushShadow(y)}});N.setupLights();let b=new Set;return D.traverse(function(y){if(!(y.isMesh||y.isPoints||y.isLine||y.isSprite))return;let t=y.material;if(t)if(Array.isArray(t))for(let YJ=0;YJ<t.length;YJ++){let OJ=t[YJ];yJ(OJ,h,y),b.add(OJ)}else yJ(t,h,y),b.add(t)}),N=C.pop(),b},this.compileAsync=function(D,S,h=null){let b=this.compile(D,S,h);return new Promise((y)=>{function t(){if(b.forEach(function(YJ){if(DJ.get(YJ).currentProgram.isReady())b.delete(YJ)}),b.size===0){y(D);return}setTimeout(t,10)}if(CJ.get("KHR_parallel_shader_compile")!==null)t();else setTimeout(t,10)})};let J0=null;function rJ(D){if(J0)J0(D)}function H8(){Q9.stop()}function Y8(){Q9.start()}let Q9=new gH;if(Q9.setAnimationLoop(rJ),typeof self<"u")Q9.setContext(self);this.setAnimationLoop=function(D){J0=D,P.setAnimationLoop(D),D===null?Q9.stop():Q9.start()},P.addEventListener("sessionstart",H8),P.addEventListener("sessionend",Y8),this.render=function(D,S){if(S!==void 0&&S.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(S.parent===null&&S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(P.enabled===!0&&P.isPresenting===!0){if(P.cameraAutoUpdate===!0)P.updateCamera(S);S=P.getCamera()}if(D.isScene===!0)D.onBeforeRender(L,D,S,T);if(N=p.get(D,C.length),N.init(S),C.push(N),MJ.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),Y0.setFromProjectionMatrix(MJ,TZ,S.reversedDepth),$J=this.localClippingEnabled,d=EJ.init(this.clippingPlanes,$J),M=o.get(D,O.length),M.init(),O.push(M),P.enabled===!0&&P.isPresenting===!0){let t=L.xr.getDepthSensingMesh();if(t!==null)qQ(t,S,-1/0,L.sortObjects)}if(qQ(D,S,0,L.sortObjects),M.finish(),L.sortObjects===!0)M.sort(g,WJ);if(cJ=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,cJ)kJ.addToRenderList(M,D);if(this.info.render.frame++,d===!0)EJ.beginShadows();let h=N.state.shadowsArray;if(JJ.render(h,D,S),d===!0)EJ.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:b,transmissive:y}=M;if(N.setupLights(),S.isArrayCamera){let t=S.cameras;if(y.length>0)for(let YJ=0,OJ=t.length;YJ<OJ;YJ++){let qJ=t[YJ];VW(b,y,D,qJ)}if(cJ)kJ.render(D);for(let YJ=0,OJ=t.length;YJ<OJ;YJ++){let qJ=t[YJ];LW(M,D,qJ,qJ.viewport)}}else{if(y.length>0)VW(b,y,D,S);if(cJ)kJ.render(D);LW(M,D,S)}if(T!==null&&w===0)wJ.updateMultisampleRenderTarget(T),wJ.updateRenderTargetMipmap(T);if(D.isScene===!0)D.onAfterRender(L,D,S);if(VJ.resetDefaultState(),x=-1,z=null,C.pop(),C.length>0){if(N=C[C.length-1],d===!0)EJ.setGlobalState(L.clippingPlanes,N.state.camera)}else N=null;if(O.pop(),O.length>0)M=O[O.length-1];else M=null};function qQ(D,S,h,b){if(D.visible===!1)return;if(D.layers.test(S.layers)){if(D.isGroup)h=D.renderOrder;else if(D.isLOD){if(D.autoUpdate===!0)D.update(S)}else if(D.isLight){if(N.pushLight(D),D.castShadow)N.pushShadow(D)}else if(D.isSprite){if(!D.frustumCulled||Y0.intersectsSprite(D)){if(b)RJ.setFromMatrixPosition(D.matrixWorld).applyMatrix4(MJ);let YJ=R.update(D),OJ=D.material;if(OJ.visible)M.push(D,YJ,OJ,h,RJ.z,null)}}else if(D.isMesh||D.isLine||D.isPoints){if(!D.frustumCulled||Y0.intersectsObject(D)){let YJ=R.update(D),OJ=D.material;if(b){if(D.boundingSphere!==void 0){if(D.boundingSphere===null)D.computeBoundingSphere();RJ.copy(D.boundingSphere.center)}else{if(YJ.boundingSphere===null)YJ.computeBoundingSphere();RJ.copy(YJ.boundingSphere.center)}RJ.applyMatrix4(D.matrixWorld).applyMatrix4(MJ)}if(Array.isArray(OJ)){let qJ=YJ.groups;for(let IJ=0,jJ=qJ.length;IJ<jJ;IJ++){let BJ=qJ[IJ],pJ=OJ[BJ.materialIndex];if(pJ&&pJ.visible)M.push(D,YJ,pJ,h,RJ.z,BJ)}}else if(OJ.visible)M.push(D,YJ,OJ,h,RJ.z,null)}}}let t=D.children;for(let YJ=0,OJ=t.length;YJ<OJ;YJ++)qQ(t[YJ],S,h,b)}function LW(D,S,h,b){let{opaque:y,transmissive:t,transparent:YJ}=D;if(N.setupLightsView(h),d===!0)EJ.setGlobalState(L.clippingPlanes,h);if(b)zJ.viewport(V.copy(b));if(y.length>0)d6(y,S,h);if(t.length>0)d6(t,S,h);if(YJ.length>0)d6(YJ,S,h);zJ.buffers.depth.setTest(!0),zJ.buffers.depth.setMask(!0),zJ.buffers.color.setMask(!0),zJ.setPolygonOffset(!1)}function VW(D,S,h,b){if((h.isScene===!0?h.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[b.id]===void 0)N.state.transmissionRenderTarget[b.id]=new A8(1,1,{generateMipmaps:!0,type:CJ.has("EXT_color_buffer_half_float")||CJ.has("EXT_color_buffer_float")?D6:c8,minFilter:P8,samples:4,stencilBuffer:$,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lJ.workingColorSpace});let t=N.state.transmissionRenderTarget[b.id],YJ=b.viewport||V;t.setSize(YJ.z*L.transmissionResolutionScale,YJ.w*L.transmissionResolutionScale);let OJ=L.getRenderTarget(),qJ=L.getActiveCubeFace(),IJ=L.getActiveMipmapLevel();if(L.setRenderTarget(t),L.getClearColor(l),c=L.getClearAlpha(),c<1)L.setClearColor(16777215,0.5);if(L.clear(),cJ)kJ.render(h);let jJ=L.toneMapping;L.toneMapping=w8;let BJ=b.viewport;if(b.viewport!==void 0)b.viewport=void 0;if(N.setupLightsView(b),d===!0)EJ.setGlobalState(L.clippingPlanes,b);if(d6(D,h,b),wJ.updateMultisampleRenderTarget(t),wJ.updateRenderTargetMipmap(t),CJ.has("WEBGL_multisampled_render_to_texture")===!1){let pJ=!1;for(let tJ=0,G0=S.length;tJ<G0;tJ++){let H0=S[tJ],Q0=H0.object,_J=H0.geometry,K0=H0.material,nJ=H0.group;if(K0.side===y0&&Q0.layers.test(b.layers)){let h0=K0.side;K0.side=p0,K0.needsUpdate=!0,zW(Q0,h,b,_J,K0,nJ),K0.side=h0,K0.needsUpdate=!0,pJ=!0}}if(pJ===!0)wJ.updateMultisampleRenderTarget(t),wJ.updateRenderTargetMipmap(t)}if(L.setRenderTarget(OJ,qJ,IJ),L.setClearColor(l,c),BJ!==void 0)b.viewport=BJ;L.toneMapping=jJ}function d6(D,S,h){let b=S.isScene===!0?S.overrideMaterial:null;for(let y=0,t=D.length;y<t;y++){let YJ=D[y],OJ=YJ.object,qJ=YJ.geometry,IJ=YJ.group,jJ=YJ.material;if(jJ.allowOverride===!0&&b!==null)jJ=b;if(OJ.layers.test(h.layers))zW(OJ,S,h,qJ,jJ,IJ)}}function zW(D,S,h,b,y,t){if(D.onBeforeRender(L,S,h,b,y,t),D.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),y.onBeforeRender(L,S,h,b,D,t),y.transparent===!0&&y.side===y0&&y.forceSinglePass===!1)y.side=p0,y.needsUpdate=!0,L.renderBufferDirect(h,S,b,y,D,t),y.side=m8,y.needsUpdate=!0,L.renderBufferDirect(h,S,b,y,D,t),y.side=y0;else L.renderBufferDirect(h,S,b,y,D,t);D.onAfterRender(L,S,h,b,y,t)}function m6(D,S,h){if(S.isScene!==!0)S=uJ;let b=DJ.get(D),y=N.state.lights,t=N.state.shadowsArray,YJ=y.state.version,OJ=f.getParameters(D,y.state,t,S,h),qJ=f.getProgramCacheKey(OJ),IJ=b.programs;if(b.environment=D.isMeshStandardMaterial?S.environment:null,b.fog=S.fog,b.envMap=(D.isMeshStandardMaterial?L0:z0).get(D.envMap||b.environment),b.envMapRotation=b.environment!==null&&D.envMap===null?S.environmentRotation:D.envMapRotation,IJ===void 0)D.addEventListener("dispose",a),IJ=new Map,b.programs=IJ;let jJ=IJ.get(qJ);if(jJ!==void 0){if(b.currentProgram===jJ&&b.lightsStateVersion===YJ)return CW(D,OJ),jJ}else OJ.uniforms=f.getUniforms(D),D.onBeforeCompile(OJ,L),jJ=f.acquireProgram(OJ,qJ),IJ.set(qJ,jJ),b.uniforms=OJ.uniforms;let BJ=b.uniforms;if(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)BJ.clippingPlanes=EJ.uniform;if(CW(D,OJ),b.needsLights=xY(D),b.lightsStateVersion=YJ,b.needsLights)BJ.ambientLightColor.value=y.state.ambient,BJ.lightProbe.value=y.state.probe,BJ.directionalLights.value=y.state.directional,BJ.directionalLightShadows.value=y.state.directionalShadow,BJ.spotLights.value=y.state.spot,BJ.spotLightShadows.value=y.state.spotShadow,BJ.rectAreaLights.value=y.state.rectArea,BJ.ltc_1.value=y.state.rectAreaLTC1,BJ.ltc_2.value=y.state.rectAreaLTC2,BJ.pointLights.value=y.state.point,BJ.pointLightShadows.value=y.state.pointShadow,BJ.hemisphereLights.value=y.state.hemi,BJ.directionalShadowMap.value=y.state.directionalShadowMap,BJ.directionalShadowMatrix.value=y.state.directionalShadowMatrix,BJ.spotShadowMap.value=y.state.spotShadowMap,BJ.spotLightMatrix.value=y.state.spotLightMatrix,BJ.spotLightMap.value=y.state.spotLightMap,BJ.pointShadowMap.value=y.state.pointShadowMap,BJ.pointShadowMatrix.value=y.state.pointShadowMatrix;return b.currentProgram=jJ,b.uniformsList=null,jJ}function BW(D){if(D.uniformsList===null){let S=D.currentProgram.getUniforms();D.uniformsList=f6.seqWithValue(S.seq,D.uniforms)}return D.uniformsList}function CW(D,S){let h=DJ.get(D);h.outputColorSpace=S.outputColorSpace,h.batching=S.batching,h.batchingColor=S.batchingColor,h.instancing=S.instancing,h.instancingColor=S.instancingColor,h.instancingMorph=S.instancingMorph,h.skinning=S.skinning,h.morphTargets=S.morphTargets,h.morphNormals=S.morphNormals,h.morphColors=S.morphColors,h.morphTargetsCount=S.morphTargetsCount,h.numClippingPlanes=S.numClippingPlanes,h.numIntersection=S.numClipIntersection,h.vertexAlphas=S.vertexAlphas,h.vertexTangents=S.vertexTangents,h.toneMapping=S.toneMapping}function hY(D,S,h,b,y){if(S.isScene!==!0)S=uJ;wJ.resetTextureUnits();let t=S.fog,YJ=b.isMeshStandardMaterial?S.environment:null,OJ=T===null?L.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:T0,qJ=(b.isMeshStandardMaterial?L0:z0).get(b.envMap||YJ),IJ=b.vertexColors===!0&&!!h.attributes.color&&h.attributes.color.itemSize===4,jJ=!!h.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),BJ=!!h.morphAttributes.position,pJ=!!h.morphAttributes.normal,tJ=!!h.morphAttributes.color,G0=w8;if(b.toneMapped){if(T===null||T.isXRRenderTarget===!0)G0=L.toneMapping}let H0=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,Q0=H0!==void 0?H0.length:0,_J=DJ.get(b),K0=N.state.lights;if(d===!0){if($J===!0||D!==z){let I0=D===z&&b.id===x;EJ.setState(b,D,I0)}}let nJ=!1;if(b.version===_J.__version){if(_J.needsLights&&_J.lightsStateVersion!==K0.state.version)nJ=!0;else if(_J.outputColorSpace!==OJ)nJ=!0;else if(y.isBatchedMesh&&_J.batching===!1)nJ=!0;else if(!y.isBatchedMesh&&_J.batching===!0)nJ=!0;else if(y.isBatchedMesh&&_J.batchingColor===!0&&y.colorTexture===null)nJ=!0;else if(y.isBatchedMesh&&_J.batchingColor===!1&&y.colorTexture!==null)nJ=!0;else if(y.isInstancedMesh&&_J.instancing===!1)nJ=!0;else if(!y.isInstancedMesh&&_J.instancing===!0)nJ=!0;else if(y.isSkinnedMesh&&_J.skinning===!1)nJ=!0;else if(!y.isSkinnedMesh&&_J.skinning===!0)nJ=!0;else if(y.isInstancedMesh&&_J.instancingColor===!0&&y.instanceColor===null)nJ=!0;else if(y.isInstancedMesh&&_J.instancingColor===!1&&y.instanceColor!==null)nJ=!0;else if(y.isInstancedMesh&&_J.instancingMorph===!0&&y.morphTexture===null)nJ=!0;else if(y.isInstancedMesh&&_J.instancingMorph===!1&&y.morphTexture!==null)nJ=!0;else if(_J.envMap!==qJ)nJ=!0;else if(b.fog===!0&&_J.fog!==t)nJ=!0;else if(_J.numClippingPlanes!==void 0&&(_J.numClippingPlanes!==EJ.numPlanes||_J.numIntersection!==EJ.numIntersection))nJ=!0;else if(_J.vertexAlphas!==IJ)nJ=!0;else if(_J.vertexTangents!==jJ)nJ=!0;else if(_J.morphTargets!==BJ)nJ=!0;else if(_J.morphNormals!==pJ)nJ=!0;else if(_J.morphColors!==tJ)nJ=!0;else if(_J.toneMapping!==G0)nJ=!0;else if(_J.morphTargetsCount!==Q0)nJ=!0}else nJ=!0,_J.__version=b.version;let h0=_J.currentProgram;if(nJ===!0)h0=m6(b,S,y);let V9=!1,b0=!1,$6=!1,U0=h0.getUniforms(),c0=_J.uniforms;if(zJ.useProgram(h0.program))V9=!0,b0=!0,$6=!0;if(b.id!==x)x=b.id,b0=!0;if(V9||z!==D){if(zJ.buffers.depth.getReversed()&&D.reversedDepth!==!0)D._reversedDepth=!0,D.updateProjectionMatrix();U0.setValue(I,"projectionMatrix",D.projectionMatrix),U0.setValue(I,"viewMatrix",D.matrixWorldInverse);let S0=U0.map.cameraPosition;if(S0!==void 0)S0.setValue(I,GJ.setFromMatrixPosition(D.matrixWorld));if(iJ.logarithmicDepthBuffer)U0.setValue(I,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2));if(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)U0.setValue(I,"isOrthographic",D.isOrthographicCamera===!0);if(z!==D)z=D,b0=!0,$6=!0}if(y.isSkinnedMesh){U0.setOptional(I,y,"bindMatrix"),U0.setOptional(I,y,"bindMatrixInverse");let I0=y.skeleton;if(I0){if(I0.boneTexture===null)I0.computeBoneTexture();U0.setValue(I,"boneTexture",I0.boneTexture,wJ)}}if(y.isBatchedMesh){if(U0.setOptional(I,y,"batchingTexture"),U0.setValue(I,"batchingTexture",y._matricesTexture,wJ),U0.setOptional(I,y,"batchingIdTexture"),U0.setValue(I,"batchingIdTexture",y._indirectTexture,wJ),U0.setOptional(I,y,"batchingColorTexture"),y._colorsTexture!==null)U0.setValue(I,"batchingColorTexture",y._colorsTexture,wJ)}let n0=h.morphAttributes;if(n0.position!==void 0||n0.normal!==void 0||n0.color!==void 0)SJ.update(y,h,h0);if(b0||_J.receiveShadow!==y.receiveShadow)_J.receiveShadow=y.receiveShadow,U0.setValue(I,"receiveShadow",y.receiveShadow);if(b.isMeshGouraudMaterial&&b.envMap!==null)c0.envMap.value=qJ,c0.flipEnvMap.value=qJ.isCubeTexture&&qJ.isRenderTargetTexture===!1?-1:1;if(b.isMeshStandardMaterial&&b.envMap===null&&S.environment!==null)c0.envMapIntensity.value=S.environmentIntensity;if(b0){if(U0.setValue(I,"toneMappingExposure",L.toneMappingExposure),_J.needsLights)bY(c0,$6);if(t&&b.fog===!0)n.refreshFogUniforms(c0,t);n.refreshMaterialUniforms(c0,b,r,u,N.state.transmissionRenderTarget[D.id]),f6.upload(I,BW(_J),c0,wJ)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0)f6.upload(I,BW(_J),c0,wJ),b.uniformsNeedUpdate=!1;if(b.isSpriteMaterial)U0.setValue(I,"center",y.center);if(U0.setValue(I,"modelViewMatrix",y.modelViewMatrix),U0.setValue(I,"normalMatrix",y.normalMatrix),U0.setValue(I,"modelMatrix",y.matrixWorld),b.isShaderMaterial||b.isRawShaderMaterial){let I0=b.uniformsGroups;for(let S0=0,EQ=I0.length;S0<EQ;S0++){let Z9=I0[S0];KJ.update(Z9,h0),KJ.bind(Z9,h0)}}return h0}function bY(D,S){D.ambientLightColor.needsUpdate=S,D.lightProbe.needsUpdate=S,D.directionalLights.needsUpdate=S,D.directionalLightShadows.needsUpdate=S,D.pointLights.needsUpdate=S,D.pointLightShadows.needsUpdate=S,D.spotLights.needsUpdate=S,D.spotLightShadows.needsUpdate=S,D.rectAreaLights.needsUpdate=S,D.hemisphereLights.needsUpdate=S}function xY(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,S,h){let b=DJ.get(D);if(b.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1)b.__useRenderToTexture=!1;DJ.get(D.texture).__webglTexture=S,DJ.get(D.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:h,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,S){let h=DJ.get(D);h.__webglFramebuffer=S,h.__useDefaultFramebuffer=S===void 0};let gY=I.createFramebuffer();this.setRenderTarget=function(D,S=0,h=0){T=D,v=S,w=h;let b=!0,y=null,t=!1,YJ=!1;if(D){let qJ=DJ.get(D);if(qJ.__useDefaultFramebuffer!==void 0)zJ.bindFramebuffer(I.FRAMEBUFFER,null),b=!1;else if(qJ.__webglFramebuffer===void 0)wJ.setupRenderTarget(D);else if(qJ.__hasExternalTextures)wJ.rebindTextures(D,DJ.get(D.texture).__webglTexture,DJ.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let BJ=D.depthTexture;if(qJ.__boundDepthTexture!==BJ){if(BJ!==null&&DJ.has(BJ)&&(D.width!==BJ.image.width||D.height!==BJ.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wJ.setupDepthRenderbuffer(D)}}let IJ=D.texture;if(IJ.isData3DTexture||IJ.isDataArrayTexture||IJ.isCompressedArrayTexture)YJ=!0;let jJ=DJ.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget){if(Array.isArray(jJ[S]))y=jJ[S][h];else y=jJ[S];t=!0}else if(D.samples>0&&wJ.useMultisampledRTT(D)===!1)y=DJ.get(D).__webglMultisampledFramebuffer;else if(Array.isArray(jJ))y=jJ[h];else y=jJ;V.copy(D.viewport),j.copy(D.scissor),m=D.scissorTest}else V.copy(UJ).multiplyScalar(r).floor(),j.copy(AJ).multiplyScalar(r).floor(),m=mJ;if(h!==0)y=gY;if(zJ.bindFramebuffer(I.FRAMEBUFFER,y)&&b)zJ.drawBuffers(D,y);if(zJ.viewport(V),zJ.scissor(j),zJ.setScissorTest(m),t){let qJ=DJ.get(D.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+S,qJ.__webglTexture,h)}else if(YJ){let qJ=S;for(let IJ=0;IJ<D.textures.length;IJ++){let jJ=DJ.get(D.textures[IJ]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+IJ,jJ.__webglTexture,h,qJ)}}else if(D!==null&&h!==0){let qJ=DJ.get(D.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qJ.__webglTexture,h)}x=-1},this.readRenderTargetPixels=function(D,S,h,b,y,t,YJ,OJ=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qJ=DJ.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&YJ!==void 0)qJ=qJ[YJ];if(qJ){zJ.bindFramebuffer(I.FRAMEBUFFER,qJ);try{let IJ=D.textures[OJ],jJ=IJ.format,BJ=IJ.type;if(!iJ.textureFormatReadable(jJ)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!iJ.textureTypeReadable(BJ)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(S>=0&&S<=D.width-b&&(h>=0&&h<=D.height-y)){if(D.textures.length>1)I.readBuffer(I.COLOR_ATTACHMENT0+OJ);I.readPixels(S,h,b,y,LJ.convert(jJ),LJ.convert(BJ),t)}}finally{let IJ=T!==null?DJ.get(T).__webglFramebuffer:null;zJ.bindFramebuffer(I.FRAMEBUFFER,IJ)}}},this.readRenderTargetPixelsAsync=async function(D,S,h,b,y,t,YJ,OJ=0){if(!(D&&D.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qJ=DJ.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&YJ!==void 0)qJ=qJ[YJ];if(qJ)if(S>=0&&S<=D.width-b&&(h>=0&&h<=D.height-y)){zJ.bindFramebuffer(I.FRAMEBUFFER,qJ);let IJ=D.textures[OJ],jJ=IJ.format,BJ=IJ.type;if(!iJ.textureFormatReadable(jJ))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!iJ.textureTypeReadable(BJ))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pJ=I.createBuffer();if(I.bindBuffer(I.PIXEL_PACK_BUFFER,pJ),I.bufferData(I.PIXEL_PACK_BUFFER,t.byteLength,I.STREAM_READ),D.textures.length>1)I.readBuffer(I.COLOR_ATTACHMENT0+OJ);I.readPixels(S,h,b,y,LJ.convert(jJ),LJ.convert(BJ),0);let tJ=T!==null?DJ.get(T).__webglFramebuffer:null;zJ.bindFramebuffer(I.FRAMEBUFFER,tJ);let G0=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await YH(I,G0,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,pJ),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,t),I.deleteBuffer(pJ),I.deleteSync(G0),t}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,S=null,h=0){let b=Math.pow(2,-h),y=Math.floor(D.image.width*b),t=Math.floor(D.image.height*b),YJ=S!==null?S.x:0,OJ=S!==null?S.y:0;wJ.setTexture2D(D,0),I.copyTexSubImage2D(I.TEXTURE_2D,h,0,0,YJ,OJ,y,t),zJ.unbindTexture()};let pY=I.createFramebuffer(),lY=I.createFramebuffer();if(this.copyTextureToTexture=function(D,S,h=null,b=null,y=0,t=null){if(t===null)if(y!==0)K9("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),t=y,y=0;else t=0;let YJ,OJ,qJ,IJ,jJ,BJ,pJ,tJ,G0,H0=D.isCompressedTexture?D.mipmaps[t]:D.image;if(h!==null)YJ=h.max.x-h.min.x,OJ=h.max.y-h.min.y,qJ=h.isBox3?h.max.z-h.min.z:1,IJ=h.min.x,jJ=h.min.y,BJ=h.isBox3?h.min.z:0;else{let n0=Math.pow(2,-y);if(YJ=Math.floor(H0.width*n0),OJ=Math.floor(H0.height*n0),D.isDataArrayTexture)qJ=H0.depth;else if(D.isData3DTexture)qJ=Math.floor(H0.depth*n0);else qJ=1;IJ=0,jJ=0,BJ=0}if(b!==null)pJ=b.x,tJ=b.y,G0=b.z;else pJ=0,tJ=0,G0=0;let Q0=LJ.convert(S.format),_J=LJ.convert(S.type),K0;if(S.isData3DTexture)wJ.setTexture3D(S,0),K0=I.TEXTURE_3D;else if(S.isDataArrayTexture||S.isCompressedArrayTexture)wJ.setTexture2DArray(S,0),K0=I.TEXTURE_2D_ARRAY;else wJ.setTexture2D(S,0),K0=I.TEXTURE_2D;I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,S.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,S.unpackAlignment);let nJ=I.getParameter(I.UNPACK_ROW_LENGTH),h0=I.getParameter(I.UNPACK_IMAGE_HEIGHT),V9=I.getParameter(I.UNPACK_SKIP_PIXELS),b0=I.getParameter(I.UNPACK_SKIP_ROWS),$6=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,H0.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,H0.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,IJ),I.pixelStorei(I.UNPACK_SKIP_ROWS,jJ),I.pixelStorei(I.UNPACK_SKIP_IMAGES,BJ);let U0=D.isDataArrayTexture||D.isData3DTexture,c0=S.isDataArrayTexture||S.isData3DTexture;if(D.isDepthTexture){let n0=DJ.get(D),I0=DJ.get(S),S0=DJ.get(n0.__renderTarget),EQ=DJ.get(I0.__renderTarget);zJ.bindFramebuffer(I.READ_FRAMEBUFFER,S0.__webglFramebuffer),zJ.bindFramebuffer(I.DRAW_FRAMEBUFFER,EQ.__webglFramebuffer);for(let Z9=0;Z9<qJ;Z9++){if(U0)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,DJ.get(D).__webglTexture,y,BJ+Z9),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,DJ.get(S).__webglTexture,t,G0+Z9);I.blitFramebuffer(IJ,jJ,YJ,OJ,pJ,tJ,YJ,OJ,I.DEPTH_BUFFER_BIT,I.NEAREST)}zJ.bindFramebuffer(I.READ_FRAMEBUFFER,null),zJ.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(y!==0||D.isRenderTargetTexture||DJ.has(D)){let n0=DJ.get(D),I0=DJ.get(S);zJ.bindFramebuffer(I.READ_FRAMEBUFFER,pY),zJ.bindFramebuffer(I.DRAW_FRAMEBUFFER,lY);for(let S0=0;S0<qJ;S0++){if(U0)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n0.__webglTexture,y,BJ+S0);else I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n0.__webglTexture,y);if(c0)I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I0.__webglTexture,t,G0+S0);else I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,I0.__webglTexture,t);if(y!==0)I.blitFramebuffer(IJ,jJ,YJ,OJ,pJ,tJ,YJ,OJ,I.COLOR_BUFFER_BIT,I.NEAREST);else if(c0)I.copyTexSubImage3D(K0,t,pJ,tJ,G0+S0,IJ,jJ,YJ,OJ);else I.copyTexSubImage2D(K0,t,pJ,tJ,IJ,jJ,YJ,OJ)}zJ.bindFramebuffer(I.READ_FRAMEBUFFER,null),zJ.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(c0)if(D.isDataTexture||D.isData3DTexture)I.texSubImage3D(K0,t,pJ,tJ,G0,YJ,OJ,qJ,Q0,_J,H0.data);else if(S.isCompressedArrayTexture)I.compressedTexSubImage3D(K0,t,pJ,tJ,G0,YJ,OJ,qJ,Q0,H0.data);else I.texSubImage3D(K0,t,pJ,tJ,G0,YJ,OJ,qJ,Q0,_J,H0);else if(D.isDataTexture)I.texSubImage2D(I.TEXTURE_2D,t,pJ,tJ,YJ,OJ,Q0,_J,H0.data);else if(D.isCompressedTexture)I.compressedTexSubImage2D(I.TEXTURE_2D,t,pJ,tJ,H0.width,H0.height,Q0,H0.data);else I.texSubImage2D(I.TEXTURE_2D,t,pJ,tJ,YJ,OJ,Q0,_J,H0);if(I.pixelStorei(I.UNPACK_ROW_LENGTH,nJ),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h0),I.pixelStorei(I.UNPACK_SKIP_PIXELS,V9),I.pixelStorei(I.UNPACK_SKIP_ROWS,b0),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$6),t===0&&S.generateMipmaps)I.generateMipmap(K0);zJ.unbindTexture()},this.copyTextureToTexture3D=function(D,S,h=null,b=null,y=0){return K9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,S,h,b,y)},this.initRenderTarget=function(D){if(DJ.get(D).__webglFramebuffer===void 0)wJ.setupRenderTarget(D)},this.initTexture=function(D){if(D.isCubeTexture)wJ.setTextureCube(D,0);else if(D.isData3DTexture)wJ.setTexture3D(D,0);else if(D.isDataArrayTexture||D.isCompressedArrayTexture)wJ.setTexture2DArray(D,0);else wJ.setTexture2D(D,0);zJ.unbindTexture()},this.resetState=function(){v=0,w=0,T=null,zJ.reset(),VJ.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return TZ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=lJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=lJ._getUnpackColorSpace()}}function XW(J,Q){if(Q===_Z)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===u9||Q===V6){let Z=J.getIndex();if(Z===null){let X=[],Y=J.getAttribute("position");if(Y!==void 0){for(let K=0;K<Y.count;K++)X.push(K);J.setIndex(X),Z=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let W=Z.count-2,$=[];if(Q===u9)for(let X=1;X<=W;X++)$.push(Z.getX(0)),$.push(Z.getX(X)),$.push(Z.getX(X+1));else for(let X=0;X<W;X++)if(X%2===0)$.push(Z.getX(X)),$.push(Z.getX(X+1)),$.push(Z.getX(X+2));else $.push(Z.getX(X+2)),$.push(Z.getX(X+1)),$.push(Z.getX(X));if($.length/3!==W)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let H=J.clone();return H.setIndex($),H.clearGroups(),H}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}class NW extends y8{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new $Y(Q)}),this.register(function(Q){return new HY(Q)}),this.register(function(Q){return new OY(Q)}),this.register(function(Q){return new FY(Q)}),this.register(function(Q){return new RY(Q)}),this.register(function(Q){return new XY(Q)}),this.register(function(Q){return new KY(Q)}),this.register(function(Q){return new UY(Q)}),this.register(function(Q){return new GY(Q)}),this.register(function(Q){return new WY(Q)}),this.register(function(Q){return new qY(Q)}),this.register(function(Q){return new YY(Q)}),this.register(function(Q){return new NY(Q)}),this.register(function(Q){return new EY(Q)}),this.register(function(Q){return new QY(Q)}),this.register(function(Q){return new kY(Q)}),this.register(function(Q){return new MY(Q)})}load(J,Q,Z,W){let $=this,H;if(this.resourcePath!=="")H=this.resourcePath;else if(this.path!==""){let K=t8.extractUrlBase(J);H=t8.resolveURL(K,this.path)}else H=t8.extractUrlBase(J);this.manager.itemStart(J);let X=function(K){if(W)W(K);else console.error(K);$.manager.itemError(J),$.manager.itemEnd(J)},Y=new j6(this.manager);Y.setPath(this.path),Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setWithCredentials(this.withCredentials),Y.load(J,function(K){try{$.parse(K,H,function(U){Q(U),$.manager.itemEnd(J)},X)}catch(U){X(U)}},Z,X)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,Z,W){let $,H={},X={},Y=new TextDecoder;if(typeof J==="string")$=JSON.parse(J);else if(J instanceof ArrayBuffer)if(Y.decode(new Uint8Array(J,0,4))===DY){try{H[gJ.KHR_BINARY_GLTF]=new LY(J)}catch(G){if(W)W(G);return}$=JSON.parse(H[gJ.KHR_BINARY_GLTF].content)}else $=JSON.parse(Y.decode(J));else $=J;if($.asset===void 0||$.asset.version[0]<2){if(W)W(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let K=new _Y($,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});K.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let G=this.pluginCallbacks[U](K);if(!G.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");X[G.name]=G,H[G.name]=!0}if($.extensionsUsed)for(let U=0;U<$.extensionsUsed.length;++U){let G=$.extensionsUsed[U],q=$.extensionsRequired||[];switch(G){case gJ.KHR_MATERIALS_UNLIT:H[G]=new ZY;break;case gJ.KHR_DRACO_MESH_COMPRESSION:H[G]=new VY($,this.dracoLoader);break;case gJ.KHR_TEXTURE_TRANSFORM:H[G]=new zY;break;case gJ.KHR_MESH_QUANTIZATION:H[G]=new BY;break;default:if(q.indexOf(G)>=0&&X[G]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+G+'".')}}K.setExtensions(H),K.setPlugins(X),K.parse(Z,W)}parseAsync(J,Q){let Z=this;return new Promise(function(W,$){Z.parse(J,Q,W,$)})}}function Rq(){let J={};return{get:function(Q){return J[Q]},add:function(Q,Z){J[Q]=Z},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}var gJ={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class QY{constructor(J){this.parser=J,this.name=gJ.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let Z=0,W=Q.length;Z<W;Z++){let $=Q[Z];if($.extensions&&$.extensions[this.name]&&$.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,$.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,Z="light:"+J,W=Q.cache.get(Z);if(W)return W;let $=Q.json,Y=(($.extensions&&$.extensions[this.name]||{}).lights||[])[J],K,U=new TJ(16777215);if(Y.color!==void 0)U.setRGB(Y.color[0],Y.color[1],Y.color[2],T0);let G=Y.range!==void 0?Y.range:0;switch(Y.type){case"directional":K=new i9(U),K.target.position.set(0,0,-1),K.add(K.target);break;case"point":K=new QQ(U),K.distance=G;break;case"spot":K=new JQ(U),K.distance=G,Y.spot=Y.spot||{},Y.spot.innerConeAngle=Y.spot.innerConeAngle!==void 0?Y.spot.innerConeAngle:0,Y.spot.outerConeAngle=Y.spot.outerConeAngle!==void 0?Y.spot.outerConeAngle:Math.PI/4,K.angle=Y.spot.outerConeAngle,K.penumbra=1-Y.spot.innerConeAngle/Y.spot.outerConeAngle,K.target.position.set(0,0,-1),K.add(K.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+Y.type)}if(K.position.set(0,0,0),v8(K,Y),Y.intensity!==void 0)K.intensity=Y.intensity;return K.name=Q.createUniqueName(Y.name||"light_"+J),W=Promise.resolve(K),Q.cache.add(Z,W),W}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,Z=this.parser,$=Z.json.nodes[J],X=($.extensions&&$.extensions[this.name]||{}).light;if(X===void 0)return null;return this._loadLight(X).then(function(Y){return Z._getNodeRef(Q.cache,X,Y)})}}class ZY{constructor(){this.name=gJ.KHR_MATERIALS_UNLIT}getMaterialType(){return E8}extendParams(J,Q,Z){let W=[];J.color=new TJ(1,1,1),J.opacity=1;let $=Q.pbrMetallicRoughness;if($){if(Array.isArray($.baseColorFactor)){let H=$.baseColorFactor;J.color.setRGB(H[0],H[1],H[2],T0),J.opacity=H[3]}if($.baseColorTexture!==void 0)W.push(Z.assignTexture(J,"map",$.baseColorTexture,q8))}return Promise.all(W)}}class WY{constructor(J){this.parser=J,this.name=gJ.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let W=this.parser.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let $=W.extensions[this.name].emissiveStrength;if($!==void 0)Q.emissiveIntensity=$;return Promise.resolve()}}class $Y{constructor(J){this.parser=J,this.name=gJ.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){let Z=this.parser.json.materials[J];if(!Z.extensions||!Z.extensions[this.name])return null;return m0}extendMaterialParams(J,Q){let Z=this.parser,W=Z.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let $=[],H=W.extensions[this.name];if(H.clearcoatFactor!==void 0)Q.clearcoat=H.clearcoatFactor;if(H.clearcoatTexture!==void 0)$.push(Z.assignTexture(Q,"clearcoatMap",H.clearcoatTexture));if(H.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=H.clearcoatRoughnessFactor;if(H.clearcoatRoughnessTexture!==void 0)$.push(Z.assignTexture(Q,"clearcoatRoughnessMap",H.clearcoatRoughnessTexture));if(H.clearcoatNormalTexture!==void 0){if($.push(Z.assignTexture(Q,"clearcoatNormalMap",H.clearcoatNormalTexture)),H.clearcoatNormalTexture.scale!==void 0){let X=H.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new PJ(X,X)}}return Promise.all($)}}class HY{constructor(J){this.parser=J,this.name=gJ.KHR_MATERIALS_DISPERSION}getMaterialType(J){let Z=this.parser.json.materials[J];if(!Z.extensions||!Z.extensions[this.name])return null;return m0}extendMaterialParams(J,Q){let W=this.parser.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let $=W.extensions[this.name];return Q.dispersion=$.dispersion!==void 0?$.dispersion:0,Promise.resolve()}}class YY{constructor(J){this.parser=J,this.name=gJ.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){let Z=this.parser.json.materials[J];if(!Z.extensions||!Z.extensions[this.name])return null;return m0}extendMaterialParams(J,Q){let Z=this.parser,W=Z.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let $=[],H=W.extensions[this.name];if(H.iridescenceFactor!==void 0)Q.iridescence=H.iridescenceFactor;if(H.iridescenceTexture!==void 0)$.push(Z.assignTexture(Q,"iridescenceMap",H.iridescenceTexture));if(H.iridescenceIor!==void 0)Q.iridescenceIOR=H.iridescenceIor;if(Q.iridescenceThicknessRange===void 0)Q.iridescenceThicknessRange=[100,400];if(H.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessRange[0]=H.iridescenceThicknessMinimum;if(H.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessRange[1]=H.iridescenceThicknessMaximum;if(H.iridescenceThicknessTexture!==void 0)$.push(Z.assignTexture(Q,"iridescenceThicknessMap",H.iridescenceThicknessTexture));return Promise.all($)}}class XY{constructor(J){this.parser=J,this.name=gJ.KHR_MATERIALS_SHEEN}getMaterialType(J){let Z=this.parser.json.materials[J];if(!Z.extensions||!Z.extensions[this.name])return null;return m0}extendMaterialParams(J,Q){let Z=this.parser,W=Z.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let $=[];Q.sheenColor=new TJ(0,0,0),Q.sheenRoughness=0,Q.sheen=1;let H=W.extensions[this.name];if(H.sheenColorFactor!==void 0){let X=H.sheenColorFactor;Q.sheenColor.setRGB(X[0],X[1],X[2],T0)}if(H.sheenRoughnessFactor!==void 0)Q.sheenRoughness=H.sheenRoughnessFactor;if(H.sheenColorTexture!==void 0)$.push(Z.assignTexture(Q,"sheenColorMap",H.sheenColorTexture,q8));if(H.sheenRoughnessTexture!==void 0)$.push(Z.assignTexture(Q,"sheenRoughnessMap",H.sheenRoughnessTexture));return Promise.all($)}}class KY{constructor(J){this.parser=J,this.name=gJ.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){let Z=this.parser.json.materials[J];if(!Z.extensions||!Z.extensions[this.name])return null;return m0}extendMaterialParams(J,Q){let Z=this.parser,W=Z.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let $=[],H=W.extensions[this.name];if(H.transmissionFactor!==void 0)Q.transmission=H.transmissionFactor;if(H.transmissionTexture!==void 0)$.push(Z.assignTexture(Q,"transmissionMap",H.transmissionTexture));return Promise.all($)}}class UY{constructor(J){this.parser=J,this.name=gJ.KHR_MATERIALS_VOLUME}getMaterialType(J){let Z=this.parser.json.materials[J];if(!Z.extensions||!Z.extensions[this.name])return null;return m0}extendMaterialParams(J,Q){let Z=this.parser,W=Z.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let $=[],H=W.extensions[this.name];if(Q.thickness=H.thicknessFactor!==void 0?H.thicknessFactor:0,H.thicknessTexture!==void 0)$.push(Z.assignTexture(Q,"thicknessMap",H.thicknessTexture));Q.attenuationDistance=H.attenuationDistance||1/0;let X=H.attenuationColor||[1,1,1];return Q.attenuationColor=new TJ().setRGB(X[0],X[1],X[2],T0),Promise.all($)}}class GY{constructor(J){this.parser=J,this.name=gJ.KHR_MATERIALS_IOR}getMaterialType(J){let Z=this.parser.json.materials[J];if(!Z.extensions||!Z.extensions[this.name])return null;return m0}extendMaterialParams(J,Q){let W=this.parser.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let $=W.extensions[this.name];return Q.ior=$.ior!==void 0?$.ior:1.5,Promise.resolve()}}class qY{constructor(J){this.parser=J,this.name=gJ.KHR_MATERIALS_SPECULAR}getMaterialType(J){let Z=this.parser.json.materials[J];if(!Z.extensions||!Z.extensions[this.name])return null;return m0}extendMaterialParams(J,Q){let Z=this.parser,W=Z.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let $=[],H=W.extensions[this.name];if(Q.specularIntensity=H.specularFactor!==void 0?H.specularFactor:1,H.specularTexture!==void 0)$.push(Z.assignTexture(Q,"specularIntensityMap",H.specularTexture));let X=H.specularColorFactor||[1,1,1];if(Q.specularColor=new TJ().setRGB(X[0],X[1],X[2],T0),H.specularColorTexture!==void 0)$.push(Z.assignTexture(Q,"specularColorMap",H.specularColorTexture,q8));return Promise.all($)}}class EY{constructor(J){this.parser=J,this.name=gJ.EXT_MATERIALS_BUMP}getMaterialType(J){let Z=this.parser.json.materials[J];if(!Z.extensions||!Z.extensions[this.name])return null;return m0}extendMaterialParams(J,Q){let Z=this.parser,W=Z.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let $=[],H=W.extensions[this.name];if(Q.bumpScale=H.bumpFactor!==void 0?H.bumpFactor:1,H.bumpTexture!==void 0)$.push(Z.assignTexture(Q,"bumpMap",H.bumpTexture));return Promise.all($)}}class NY{constructor(J){this.parser=J,this.name=gJ.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){let Z=this.parser.json.materials[J];if(!Z.extensions||!Z.extensions[this.name])return null;return m0}extendMaterialParams(J,Q){let Z=this.parser,W=Z.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let $=[],H=W.extensions[this.name];if(H.anisotropyStrength!==void 0)Q.anisotropy=H.anisotropyStrength;if(H.anisotropyRotation!==void 0)Q.anisotropyRotation=H.anisotropyRotation;if(H.anisotropyTexture!==void 0)$.push(Z.assignTexture(Q,"anisotropyMap",H.anisotropyTexture));return Promise.all($)}}class OY{constructor(J){this.parser=J,this.name=gJ.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,Z=Q.json,W=Z.textures[J];if(!W.extensions||!W.extensions[this.name])return null;let $=W.extensions[this.name],H=Q.options.ktx2Loader;if(!H)if(Z.extensionsRequired&&Z.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,$.source,H)}}class FY{constructor(J){this.parser=J,this.name=gJ.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,Z=this.parser,W=Z.json,$=W.textures[J];if(!$.extensions||!$.extensions[Q])return null;let H=$.extensions[Q],X=W.images[H.source],Y=Z.textureLoader;if(X.uri){let K=Z.options.manager.getHandler(X.uri);if(K!==null)Y=K}return Z.loadTextureImage(J,H.source,Y)}}class RY{constructor(J){this.parser=J,this.name=gJ.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,Z=this.parser,W=Z.json,$=W.textures[J];if(!$.extensions||!$.extensions[Q])return null;let H=$.extensions[Q],X=W.images[H.source],Y=Z.textureLoader;if(X.uri){let K=Z.options.manager.getHandler(X.uri);if(K!==null)Y=K}return Z.loadTextureImage(J,H.source,Y)}}class kY{constructor(J){this.name=gJ.EXT_MESHOPT_COMPRESSION,this.parser=J}loadBufferView(J){let Q=this.parser.json,Z=Q.bufferViews[J];if(Z.extensions&&Z.extensions[this.name]){let W=Z.extensions[this.name],$=this.parser.getDependency("buffer",W.buffer),H=this.parser.options.meshoptDecoder;if(!H||!H.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return $.then(function(X){let Y=W.byteOffset||0,K=W.byteLength||0,U=W.count,G=W.byteStride,q=new Uint8Array(X,Y,K);if(H.decodeGltfBufferAsync)return H.decodeGltfBufferAsync(U,G,q,W.mode,W.filter).then(function(E){return E.buffer});else return H.ready.then(function(){let E=new ArrayBuffer(U*G);return H.decodeGltfBuffer(new Uint8Array(E),U,G,q,W.mode,W.filter),E})})}else return null}}class MY{constructor(J){this.name=gJ.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,Z=Q.nodes[J];if(!Z.extensions||!Z.extensions[this.name]||Z.mesh===void 0)return null;let W=Q.meshes[Z.mesh];for(let K of W.primitives)if(K.mode!==a0.TRIANGLES&&K.mode!==a0.TRIANGLE_STRIP&&K.mode!==a0.TRIANGLE_FAN&&K.mode!==void 0)return null;let H=Z.extensions[this.name].attributes,X=[],Y={};for(let K in H)X.push(this.parser.getDependency("accessor",H[K]).then((U)=>{return Y[K]=U,Y[K]}));if(X.length<1)return null;return X.push(this.parser.createNodeMesh(J)),Promise.all(X).then((K)=>{let U=K.pop(),G=U.isGroup?U.children:[U],q=K[0].count,E=[];for(let F of G){let k=new vJ,M=new A,N=new v0,O=new A(1,1,1),C=new u7(F.geometry,F.material,q);for(let L=0;L<q;L++){if(Y.TRANSLATION)M.fromBufferAttribute(Y.TRANSLATION,L);if(Y.ROTATION)N.fromBufferAttribute(Y.ROTATION,L);if(Y.SCALE)O.fromBufferAttribute(Y.SCALE,L);C.setMatrixAt(L,k.compose(M,N,O))}for(let L in Y)if(L==="_COLOR_0"){let _=Y[L];C.instanceColor=new U9(_.array,_.itemSize,_.normalized)}else if(L!=="TRANSLATION"&&L!=="ROTATION"&&L!=="SCALE")F.geometry.setAttribute(L,Y[L]);W0.prototype.copy.call(C,F),this.parser.assignFinalMaterial(C),E.push(C)}if(U.isGroup)return U.clear(),U.add(...E),U;return E[0]})}}var DY="glTF",h6=12,rH={JSON:1313821514,BIN:5130562};class LY{constructor(J){this.name=gJ.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,h6),Z=new TextDecoder;if(this.header={magic:Z.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==DY)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let W=this.header.length-h6,$=new DataView(J,h6),H=0;while(H<W){let X=$.getUint32(H,!0);H+=4;let Y=$.getUint32(H,!0);if(H+=4,Y===rH.JSON){let K=new Uint8Array(J,h6+H,X);this.content=Z.decode(K)}else if(Y===rH.BIN){let K=h6+H;this.body=J.slice(K,K+X)}H+=X}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class VY{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gJ.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let Z=this.json,W=this.dracoLoader,$=J.extensions[this.name].bufferView,H=J.extensions[this.name].attributes,X={},Y={},K={};for(let U in H){let G=qW[U]||U.toLowerCase();X[G]=H[U]}for(let U in J.attributes){let G=qW[U]||U.toLowerCase();if(H[U]!==void 0){let q=Z.accessors[J.attributes[U]],E=e9[q.componentType];K[G]=E.name,Y[G]=q.normalized===!0}}return Q.getDependency("bufferView",$).then(function(U){return new Promise(function(G,q){W.decodeDracoFile(U,function(E){for(let F in E.attributes){let k=E.attributes[F],M=Y[F];if(M!==void 0)k.normalized=M}G(E)},X,K,T0,q)})})}}class zY{constructor(){this.name=gJ.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);return J.needsUpdate=!0,J}}class BY{constructor(){this.name=gJ.KHR_MESH_QUANTIZATION}}class OW extends i8{constructor(J,Q,Z,W){super(J,Q,Z,W)}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,W=this.valueSize,$=J*W*3+W;for(let H=0;H!==W;H++)Q[H]=Z[$+H];return Q}interpolate_(J,Q,Z,W){let $=this.resultBuffer,H=this.sampleValues,X=this.valueSize,Y=X*2,K=X*3,U=W-Q,G=(Z-Q)/U,q=G*G,E=q*G,F=J*K,k=F-K,M=-2*E+3*q,N=E-q,O=1-M,C=N-q+G;for(let L=0;L!==X;L++){let _=H[k+L+X],v=H[k+L+Y]*U,w=H[F+L+X],T=H[F+L]*U;$[L]=O*_+C*v+M*w+N*T}return $}}var kq=new v0;class CY extends OW{interpolate_(J,Q,Z,W){let $=super.interpolate_(J,Q,Z,W);return kq.fromArray($).normalize().toArray($),$}}var a0={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},e9={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tH={9728:I8,9729:$8,9984:I7,9985:l9,9986:q9,9987:P8},eH={33071:_7,33648:w7,10497:p9},KW={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qW={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},e8={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Mq={CUBICSPLINE:void 0,LINEAR:v7,STEP:CZ},UW={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Dq(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new S8({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:m8});return J.DefaultMaterial}function M9(J,Q,Z){for(let W in Z.extensions)if(J[W]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[W]=Z.extensions[W]}function v8(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function Lq(J,Q,Z){let W=!1,$=!1,H=!1;for(let U=0,G=Q.length;U<G;U++){let q=Q[U];if(q.POSITION!==void 0)W=!0;if(q.NORMAL!==void 0)$=!0;if(q.COLOR_0!==void 0)H=!0;if(W&&$&&H)break}if(!W&&!$&&!H)return Promise.resolve(J);let X=[],Y=[],K=[];for(let U=0,G=Q.length;U<G;U++){let q=Q[U];if(W){let E=q.POSITION!==void 0?Z.getDependency("accessor",q.POSITION):J.attributes.position;X.push(E)}if($){let E=q.NORMAL!==void 0?Z.getDependency("accessor",q.NORMAL):J.attributes.normal;Y.push(E)}if(H){let E=q.COLOR_0!==void 0?Z.getDependency("accessor",q.COLOR_0):J.attributes.color;K.push(E)}}return Promise.all([Promise.all(X),Promise.all(Y),Promise.all(K)]).then(function(U){let G=U[0],q=U[1],E=U[2];if(W)J.morphAttributes.position=G;if($)J.morphAttributes.normal=q;if(H)J.morphAttributes.color=E;return J.morphTargetsRelative=!0,J})}function Vq(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let Z=0,W=Q.weights.length;Z<W;Z++)J.morphTargetInfluences[Z]=Q.weights[Z];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let Z=Q.extras.targetNames;if(J.morphTargetInfluences.length===Z.length){J.morphTargetDictionary={};for(let W=0,$=Z.length;W<$;W++)J.morphTargetDictionary[Z[W]]=W}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zq(J){let Q,Z=J.extensions&&J.extensions[gJ.KHR_DRACO_MESH_COMPRESSION];if(Z)Q="draco:"+Z.bufferView+":"+Z.indices+":"+GW(Z.attributes);else Q=J.indices+":"+GW(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let W=0,$=J.targets.length;W<$;W++)Q+=":"+GW(J.targets[W]);return Q}function GW(J){let Q="",Z=Object.keys(J).sort();for(let W=0,$=Z.length;W<$;W++)Q+=Z[W]+":"+J[Z[W]]+";";return Q}function EW(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Bq(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Cq=new vJ;class _Y{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new Rq,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let Z=!1,W=-1,$=!1,H=-1;if(typeof navigator<"u"){let X=navigator.userAgent;Z=/^((?!chrome|android).)*safari/i.test(X)===!0;let Y=X.match(/Version\/(\d+)/);W=Z&&Y?parseInt(Y[1],10):-1,$=X.indexOf("Firefox")>-1,H=$?X.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||Z&&W<17||$&&H<98)this.textureLoader=new r7(this.options.manager);else this.textureLoader=new ZQ(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new j6(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let Z=this,W=this.json,$=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(H){return H._markDefs&&H._markDefs()}),Promise.all(this._invokeAll(function(H){return H.beforeRoot&&H.beforeRoot()})).then(function(){return Promise.all([Z.getDependencies("scene"),Z.getDependencies("animation"),Z.getDependencies("camera")])}).then(function(H){let X={scene:H[0][W.scene||0],scenes:H[0],animations:H[1],cameras:H[2],asset:W.asset,parser:Z,userData:{}};return M9($,X,W),v8(X,W),Promise.all(Z._invokeAll(function(Y){return Y.afterRoot&&Y.afterRoot(X)})).then(function(){for(let Y of X.scenes)Y.updateMatrixWorld();J(X)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],Z=this.json.meshes||[];for(let W=0,$=Q.length;W<$;W++){let H=Q[W].joints;for(let X=0,Y=H.length;X<Y;X++)J[H[X]].isBone=!0}for(let W=0,$=J.length;W<$;W++){let H=J[W];if(H.mesh!==void 0){if(this._addNodeRef(this.meshCache,H.mesh),H.skin!==void 0)Z[H.mesh].isSkinnedMesh=!0}if(H.camera!==void 0)this._addNodeRef(this.cameraCache,H.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,Z){if(J.refs[Q]<=1)return Z;let W=Z.clone(),$=(H,X)=>{let Y=this.associations.get(H);if(Y!=null)this.associations.set(X,Y);for(let[K,U]of H.children.entries())$(U,X.children[K])};return $(Z,W),W.name+="_instance_"+J.uses[Q]++,W}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let Z=0;Z<Q.length;Z++){let W=J(Q[Z]);if(W)return W}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let Z=[];for(let W=0;W<Q.length;W++){let $=J(Q[W]);if($)Z.push($)}return Z}getDependency(J,Q){let Z=J+":"+Q,W=this.cache.get(Z);if(!W){switch(J){case"scene":W=this.loadScene(Q);break;case"node":W=this._invokeOne(function($){return $.loadNode&&$.loadNode(Q)});break;case"mesh":W=this._invokeOne(function($){return $.loadMesh&&$.loadMesh(Q)});break;case"accessor":W=this.loadAccessor(Q);break;case"bufferView":W=this._invokeOne(function($){return $.loadBufferView&&$.loadBufferView(Q)});break;case"buffer":W=this.loadBuffer(Q);break;case"material":W=this._invokeOne(function($){return $.loadMaterial&&$.loadMaterial(Q)});break;case"texture":W=this._invokeOne(function($){return $.loadTexture&&$.loadTexture(Q)});break;case"skin":W=this.loadSkin(Q);break;case"animation":W=this._invokeOne(function($){return $.loadAnimation&&$.loadAnimation(Q)});break;case"camera":W=this.loadCamera(Q);break;default:if(W=this._invokeOne(function($){return $!=this&&$.getDependency&&$.getDependency(J,Q)}),!W)throw Error("Unknown type: "+J);break}this.cache.add(Z,W)}return W}getDependencies(J){let Q=this.cache.get(J);if(!Q){let Z=this,W=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all(W.map(function($,H){return Z.getDependency(J,H)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],Z=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[gJ.KHR_BINARY_GLTF].body);let W=this.options;return new Promise(function($,H){Z.load(t8.resolveURL(Q.uri,W.path),$,void 0,function(){H(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function(Z){let W=Q.byteLength||0,$=Q.byteOffset||0;return Z.slice($,$+W)})}loadAccessor(J){let Q=this,Z=this.json,W=this.json.accessors[J];if(W.bufferView===void 0&&W.sparse===void 0){let H=KW[W.type],X=e9[W.componentType],Y=W.normalized===!0,K=new X(W.count*H);return Promise.resolve(new F0(K,H,Y))}let $=[];if(W.bufferView!==void 0)$.push(this.getDependency("bufferView",W.bufferView));else $.push(null);if(W.sparse!==void 0)$.push(this.getDependency("bufferView",W.sparse.indices.bufferView)),$.push(this.getDependency("bufferView",W.sparse.values.bufferView));return Promise.all($).then(function(H){let X=H[0],Y=KW[W.type],K=e9[W.componentType],U=K.BYTES_PER_ELEMENT,G=U*Y,q=W.byteOffset||0,E=W.bufferView!==void 0?Z.bufferViews[W.bufferView].byteStride:void 0,F=W.normalized===!0,k,M;if(E&&E!==G){let N=Math.floor(q/E),O="InterleavedBuffer:"+W.bufferView+":"+W.componentType+":"+N+":"+W.count,C=Q.cache.get(O);if(!C)k=new K(X,N*E,W.count*E/U),C=new _6(k,E/U),Q.cache.add(O,C);M=new c9(C,Y,q%E/U,F)}else{if(X===null)k=new K(W.count*Y);else k=new K(X,q,W.count*Y);M=new F0(k,Y,F)}if(W.sparse!==void 0){let N=KW.SCALAR,O=e9[W.sparse.indices.componentType],C=W.sparse.indices.byteOffset||0,L=W.sparse.values.byteOffset||0,_=new O(H[1],C,W.sparse.count*N),v=new K(H[2],L,W.sparse.count*Y);if(X!==null)M=new F0(M.array.slice(),M.itemSize,M.normalized);M.normalized=!1;for(let w=0,T=_.length;w<T;w++){let x=_[w];if(M.setX(x,v[w*Y]),Y>=2)M.setY(x,v[w*Y+1]);if(Y>=3)M.setZ(x,v[w*Y+2]);if(Y>=4)M.setW(x,v[w*Y+3]);if(Y>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=F}return M})}loadTexture(J){let Q=this.json,Z=this.options,$=Q.textures[J].source,H=Q.images[$],X=this.textureLoader;if(H.uri){let Y=Z.manager.getHandler(H.uri);if(Y!==null)X=Y}return this.loadTextureImage(J,$,X)}loadTextureImage(J,Q,Z){let W=this,$=this.json,H=$.textures[J],X=$.images[Q],Y=(X.uri||X.bufferView)+":"+H.sampler;if(this.textureCache[Y])return this.textureCache[Y];let K=this.loadImageSource(Q,Z).then(function(U){if(U.flipY=!1,U.name=H.name||X.name||"",U.name===""&&typeof X.uri==="string"&&X.uri.startsWith("data:image/")===!1)U.name=X.uri;let q=($.samplers||{})[H.sampler]||{};return U.magFilter=tH[q.magFilter]||$8,U.minFilter=tH[q.minFilter]||P8,U.wrapS=eH[q.wrapS]||p9,U.wrapT=eH[q.wrapT]||p9,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==I8&&U.minFilter!==$8,W.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[Y]=K,K}loadImageSource(J,Q){let Z=this,W=this.json,$=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((G)=>G.clone());let H=W.images[J],X=self.URL||self.webkitURL,Y=H.uri||"",K=!1;if(H.bufferView!==void 0)Y=Z.getDependency("bufferView",H.bufferView).then(function(G){K=!0;let q=new Blob([G],{type:H.mimeType});return Y=X.createObjectURL(q),Y});else if(H.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");let U=Promise.resolve(Y).then(function(G){return new Promise(function(q,E){let F=q;if(Q.isImageBitmapLoader===!0)F=function(k){let M=new E0(k);M.needsUpdate=!0,q(M)};Q.load(t8.resolveURL(G,$.path),F,void 0,E)})}).then(function(G){if(K===!0)X.revokeObjectURL(Y);return v8(G,H),G.userData.mimeType=H.mimeType||Bq(H.uri),G}).catch(function(G){throw console.error("THREE.GLTFLoader: Couldn't load texture",Y),G});return this.sourceCache[J]=U,U}assignTexture(J,Q,Z,W){let $=this;return this.getDependency("texture",Z.index).then(function(H){if(!H)return null;if(Z.texCoord!==void 0&&Z.texCoord>0)H=H.clone(),H.channel=Z.texCoord;if($.extensions[gJ.KHR_TEXTURE_TRANSFORM]){let X=Z.extensions!==void 0?Z.extensions[gJ.KHR_TEXTURE_TRANSFORM]:void 0;if(X){let Y=$.associations.get(H);H=$.extensions[gJ.KHR_TEXTURE_TRANSFORM].extendTexture(H,X),$.associations.set(H,Y)}}if(W!==void 0)H.colorSpace=W;return J[Q]=H,H})}assignFinalMaterial(J){let{geometry:Q,material:Z}=J,W=Q.attributes.tangent===void 0,$=Q.attributes.color!==void 0,H=Q.attributes.normal===void 0;if(J.isPoints){let X="PointsMaterial:"+Z.uuid,Y=this.cache.get(X);if(!Y)Y=new A6,d0.prototype.copy.call(Y,Z),Y.color.copy(Z.color),Y.map=Z.map,Y.sizeAttenuation=!1,this.cache.add(X,Y);Z=Y}else if(J.isLine){let X="LineBasicMaterial:"+Z.uuid,Y=this.cache.get(X);if(!Y)Y=new T6,d0.prototype.copy.call(Y,Z),Y.color.copy(Z.color),Y.map=Z.map,this.cache.add(X,Y);Z=Y}if(W||$||H){let X="ClonedMaterial:"+Z.uuid+":";if(W)X+="derivative-tangents:";if($)X+="vertex-colors:";if(H)X+="flat-shading:";let Y=this.cache.get(X);if(!Y){if(Y=Z.clone(),$)Y.vertexColors=!0;if(H)Y.flatShading=!0;if(W){if(Y.normalScale)Y.normalScale.y*=-1;if(Y.clearcoatNormalScale)Y.clearcoatNormalScale.y*=-1}this.cache.add(X,Y),this.associations.set(Y,this.associations.get(Z))}Z=Y}J.material=Z}getMaterialType(){return S8}loadMaterial(J){let Q=this,Z=this.json,W=this.extensions,$=Z.materials[J],H,X={},Y=$.extensions||{},K=[];if(Y[gJ.KHR_MATERIALS_UNLIT]){let G=W[gJ.KHR_MATERIALS_UNLIT];H=G.getMaterialType(),K.push(G.extendParams(X,$,Q))}else{let G=$.pbrMetallicRoughness||{};if(X.color=new TJ(1,1,1),X.opacity=1,Array.isArray(G.baseColorFactor)){let q=G.baseColorFactor;X.color.setRGB(q[0],q[1],q[2],T0),X.opacity=q[3]}if(G.baseColorTexture!==void 0)K.push(Q.assignTexture(X,"map",G.baseColorTexture,q8));if(X.metalness=G.metallicFactor!==void 0?G.metallicFactor:1,X.roughness=G.roughnessFactor!==void 0?G.roughnessFactor:1,G.metallicRoughnessTexture!==void 0)K.push(Q.assignTexture(X,"metalnessMap",G.metallicRoughnessTexture)),K.push(Q.assignTexture(X,"roughnessMap",G.metallicRoughnessTexture));H=this._invokeOne(function(q){return q.getMaterialType&&q.getMaterialType(J)}),K.push(Promise.all(this._invokeAll(function(q){return q.extendMaterialParams&&q.extendMaterialParams(J,X)})))}if($.doubleSided===!0)X.side=y0;let U=$.alphaMode||UW.OPAQUE;if(U===UW.BLEND)X.transparent=!0,X.depthWrite=!1;else if(X.transparent=!1,U===UW.MASK)X.alphaTest=$.alphaCutoff!==void 0?$.alphaCutoff:0.5;if($.normalTexture!==void 0&&H!==E8){if(K.push(Q.assignTexture(X,"normalMap",$.normalTexture)),X.normalScale=new PJ(1,1),$.normalTexture.scale!==void 0){let G=$.normalTexture.scale;X.normalScale.set(G,G)}}if($.occlusionTexture!==void 0&&H!==E8){if(K.push(Q.assignTexture(X,"aoMap",$.occlusionTexture)),$.occlusionTexture.strength!==void 0)X.aoMapIntensity=$.occlusionTexture.strength}if($.emissiveFactor!==void 0&&H!==E8){let G=$.emissiveFactor;X.emissive=new TJ().setRGB(G[0],G[1],G[2],T0)}if($.emissiveTexture!==void 0&&H!==E8)K.push(Q.assignTexture(X,"emissiveMap",$.emissiveTexture,q8));return Promise.all(K).then(function(){let G=new H(X);if($.name)G.name=$.name;if(v8(G,$),Q.associations.set(G,{materials:J}),$.extensions)M9(W,G,$);return G})}createUniqueName(J){let Q=oJ.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,Z=this.extensions,W=this.primitiveCache;function $(X){return Z[gJ.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(X,Q).then(function(Y){return JY(Y,X,Q)})}let H=[];for(let X=0,Y=J.length;X<Y;X++){let K=J[X],U=zq(K),G=W[U];if(G)H.push(G.promise);else{let q;if(K.extensions&&K.extensions[gJ.KHR_DRACO_MESH_COMPRESSION])q=$(K);else q=JY(new A0,K,Q);W[U]={primitive:K,promise:q},H.push(q)}}return Promise.all(H)}loadMesh(J){let Q=this,Z=this.json,W=this.extensions,$=Z.meshes[J],H=$.primitives,X=[];for(let Y=0,K=H.length;Y<K;Y++){let U=H[Y].material===void 0?Dq(this.cache):this.getDependency("material",H[Y].material);X.push(U)}return X.push(Q.loadGeometries(H)),Promise.all(X).then(function(Y){let K=Y.slice(0,Y.length-1),U=Y[Y.length-1],G=[];for(let E=0,F=U.length;E<F;E++){let k=U[E],M=H[E],N,O=K[E];if(M.mode===a0.TRIANGLES||M.mode===a0.TRIANGLE_STRIP||M.mode===a0.TRIANGLE_FAN||M.mode===void 0){if(N=$.isSkinnedMesh===!0?new d7(k,O):new R0(k,O),N.isSkinnedMesh===!0)N.normalizeSkinWeights();if(M.mode===a0.TRIANGLE_STRIP)N.geometry=XW(N.geometry,V6);else if(M.mode===a0.TRIANGLE_FAN)N.geometry=XW(N.geometry,u9)}else if(M.mode===a0.LINES)N=new c7(k,O);else if(M.mode===a0.LINE_STRIP)N=new n9(k,O);else if(M.mode===a0.LINE_LOOP)N=new n7(k,O);else if(M.mode===a0.POINTS)N=new s7(k,O);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);if(Object.keys(N.geometry.morphAttributes).length>0)Vq(N,$);if(N.name=Q.createUniqueName($.name||"mesh_"+J),v8(N,$),M.extensions)M9(W,N,M);Q.assignFinalMaterial(N),G.push(N)}for(let E=0,F=G.length;E<F;E++)Q.associations.set(G[E],{meshes:J,primitives:E});if(G.length===1){if($.extensions)M9(W,G[0],$);return G[0]}let q=new X8;if($.extensions)M9(W,q,$);Q.associations.set(q,{meshes:J});for(let E=0,F=G.length;E<F;E++)q.add(G[E]);return q})}loadCamera(J){let Q,Z=this.json.cameras[J],W=Z[Z.type];if(!W){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(Z.type==="perspective")Q=new O0(z6.radToDeg(W.yfov),W.aspectRatio||1,W.znear||1,W.zfar||2000000);else if(Z.type==="orthographic")Q=new o9(-W.xmag,W.xmag,W.ymag,-W.ymag,W.znear,W.zfar);if(Z.name)Q.name=this.createUniqueName(Z.name);return v8(Q,Z),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],Z=[];for(let W=0,$=Q.joints.length;W<$;W++)Z.push(this._loadNodeShallow(Q.joints[W]));if(Q.inverseBindMatrices!==void 0)Z.push(this.getDependency("accessor",Q.inverseBindMatrices));else Z.push(null);return Promise.all(Z).then(function(W){let $=W.pop(),H=W,X=[],Y=[];for(let K=0,U=H.length;K<U;K++){let G=H[K];if(G){X.push(G);let q=new vJ;if($!==null)q.fromArray($.array,K*16);Y.push(q)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[K])}return new I6(X,Y)})}loadAnimation(J){let Q=this.json,Z=this,W=Q.animations[J],$=W.name?W.name:"animation_"+J,H=[],X=[],Y=[],K=[],U=[];for(let G=0,q=W.channels.length;G<q;G++){let E=W.channels[G],F=W.samplers[E.sampler],k=E.target,M=k.node,N=W.parameters!==void 0?W.parameters[F.input]:F.input,O=W.parameters!==void 0?W.parameters[F.output]:F.output;if(k.node===void 0)continue;H.push(this.getDependency("node",M)),X.push(this.getDependency("accessor",N)),Y.push(this.getDependency("accessor",O)),K.push(F),U.push(k)}return Promise.all([Promise.all(H),Promise.all(X),Promise.all(Y),Promise.all(K),Promise.all(U)]).then(function(G){let q=G[0],E=G[1],F=G[2],k=G[3],M=G[4],N=[];for(let O=0,C=q.length;O<C;O++){let L=q[O],_=E[O],v=F[O],w=k[O],T=M[O];if(L===void 0)continue;if(L.updateMatrix)L.updateMatrix();let x=Z._createAnimationTracks(L,_,v,w,T);if(x)for(let z=0;z<x.length;z++)N.push(x[z])}return new a7($,void 0,N)})}createNodeMesh(J){let Q=this.json,Z=this,W=Q.nodes[J];if(W.mesh===void 0)return null;return Z.getDependency("mesh",W.mesh).then(function($){let H=Z._getNodeRef(Z.meshCache,W.mesh,$);if(W.weights!==void 0)H.traverse(function(X){if(!X.isMesh)return;for(let Y=0,K=W.weights.length;Y<K;Y++)X.morphTargetInfluences[Y]=W.weights[Y]});return H})}loadNode(J){let Q=this.json,Z=this,W=Q.nodes[J],$=Z._loadNodeShallow(J),H=[],X=W.children||[];for(let K=0,U=X.length;K<U;K++)H.push(Z.getDependency("node",X[K]));let Y=W.skin===void 0?Promise.resolve(null):Z.getDependency("skin",W.skin);return Promise.all([$,Promise.all(H),Y]).then(function(K){let U=K[0],G=K[1],q=K[2];if(q!==null)U.traverse(function(E){if(!E.isSkinnedMesh)return;E.bind(q,Cq)});for(let E=0,F=G.length;E<F;E++)U.add(G[E]);return U})}_loadNodeShallow(J){let Q=this.json,Z=this.extensions,W=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let $=Q.nodes[J],H=$.name?W.createUniqueName($.name):"",X=[],Y=W._invokeOne(function(K){return K.createNodeMesh&&K.createNodeMesh(J)});if(Y)X.push(Y);if($.camera!==void 0)X.push(W.getDependency("camera",$.camera).then(function(K){return W._getNodeRef(W.cameraCache,$.camera,K)}));return W._invokeAll(function(K){return K.createNodeAttachment&&K.createNodeAttachment(J)}).forEach(function(K){X.push(K)}),this.nodeCache[J]=Promise.all(X).then(function(K){let U;if($.isBone===!0)U=new w6;else if(K.length>1)U=new X8;else if(K.length===1)U=K[0];else U=new W0;if(U!==K[0])for(let G=0,q=K.length;G<q;G++)U.add(K[G]);if($.name)U.userData.name=$.name,U.name=H;if(v8(U,$),$.extensions)M9(Z,U,$);if($.matrix!==void 0){let G=new vJ;G.fromArray($.matrix),U.applyMatrix4(G)}else{if($.translation!==void 0)U.position.fromArray($.translation);if($.rotation!==void 0)U.quaternion.fromArray($.rotation);if($.scale!==void 0)U.scale.fromArray($.scale)}if(!W.associations.has(U))W.associations.set(U,{});else if($.mesh!==void 0&&W.meshCache.refs[$.mesh]>1){let G=W.associations.get(U);W.associations.set(U,{...G})}return W.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,Z=this.json.scenes[J],W=this,$=new X8;if(Z.name)$.name=W.createUniqueName(Z.name);if(v8($,Z),Z.extensions)M9(Q,$,Z);let H=Z.nodes||[],X=[];for(let Y=0,K=H.length;Y<K;Y++)X.push(W.getDependency("node",H[Y]));return Promise.all(X).then(function(Y){for(let U=0,G=Y.length;U<G;U++)$.add(Y[U]);let K=(U)=>{let G=new Map;for(let[q,E]of W.associations)if(q instanceof d0||q instanceof E0)G.set(q,E);return U.traverse((q)=>{let E=W.associations.get(q);if(E!=null)G.set(q,E)}),G};return W.associations=K($),$})}_createAnimationTracks(J,Q,Z,W,$){let H=[],X=J.name?J.name:J.uuid,Y=[];if(e8[$.path]===e8.weights)J.traverse(function(q){if(q.morphTargetInfluences)Y.push(q.name?q.name:q.uuid)});else Y.push(X);let K;switch(e8[$.path]){case e8.weights:K=C8;break;case e8.rotation:K=j8;break;case e8.translation:case e8.scale:K=_8;break;default:switch(Z.itemSize){case 1:K=C8;break;case 2:case 3:default:K=_8;break}break}let U=W.interpolation!==void 0?Mq[W.interpolation]:v7,G=this._getArrayFromAccessor(Z);for(let q=0,E=Y.length;q<E;q++){let F=new K(Y[q]+"."+e8[$.path],Q.array,G,U);if(W.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(F);H.push(F)}return H}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let Z=EW(Q.constructor),W=new Float32Array(Q.length);for(let $=0,H=Q.length;$<H;$++)W[$]=Q[$]*Z;Q=W}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function(Z){return new(this instanceof j8?CY:OW)(this.times,this.values,this.getValueSize()/3,Z)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function _q(J,Q,Z){let W=Q.attributes,$=new i0;if(W.POSITION!==void 0){let Y=Z.json.accessors[W.POSITION],K=Y.min,U=Y.max;if(K!==void 0&&U!==void 0){if($.set(new A(K[0],K[1],K[2]),new A(U[0],U[1],U[2])),Y.normalized){let G=EW(e9[Y.componentType]);$.min.multiplyScalar(G),$.max.multiplyScalar(G)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let H=Q.targets;if(H!==void 0){let Y=new A,K=new A;for(let U=0,G=H.length;U<G;U++){let q=H[U];if(q.POSITION!==void 0){let E=Z.json.accessors[q.POSITION],F=E.min,k=E.max;if(F!==void 0&&k!==void 0){if(K.setX(Math.max(Math.abs(F[0]),Math.abs(k[0]))),K.setY(Math.max(Math.abs(F[1]),Math.abs(k[1]))),K.setZ(Math.max(Math.abs(F[2]),Math.abs(k[2]))),E.normalized){let M=EW(e9[E.componentType]);K.multiplyScalar(M)}Y.max(K)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}$.expandByVector(Y)}J.boundingBox=$;let X=new l0;$.getCenter(X.center),X.radius=$.min.distanceTo($.max)/2,J.boundingSphere=X}function JY(J,Q,Z){let W=Q.attributes,$=[];function H(X,Y){return Z.getDependency("accessor",X).then(function(K){J.setAttribute(Y,K)})}for(let X in W){let Y=qW[X]||X.toLowerCase();if(Y in J.attributes)continue;$.push(H(W[X],Y))}if(Q.indices!==void 0&&!J.index){let X=Z.getDependency("accessor",Q.indices).then(function(Y){J.setIndex(Y)});$.push(X)}if(lJ.workingColorSpace!==T0&&"COLOR_0"in W)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lJ.workingColorSpace}" not supported.`);return v8(J,Q),_q(J,Q,Z),Promise.all($).then(function(){return Q.targets!==void 0?Lq(J,Q.targets,Z):J})}var wY={type:"change"},RW={type:"start"},PY={type:"end"},KQ=new s8,IY=new J8,wq=Math.cos(70*z6.DEG2RAD),D0=new A,f0=2*Math.PI,eJ={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},FW=0.000001;class kW extends WQ{constructor(J,Q=null){super(J,Q);if(this.state=eJ.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:l8.ROTATE,MIDDLE:l8.DOLLY,RIGHT:l8.PAN},this.touches={ONE:d8.ROTATE,TWO:d8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new v0,this._lastTargetPosition=new A,this._quat=new v0().setFromUnitVectors(J.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new y6,this._sphericalDelta=new y6,this._scale=1,this._panOffset=new A,this._rotateStart=new PJ,this._rotateEnd=new PJ,this._rotateDelta=new PJ,this._panStart=new PJ,this._panEnd=new PJ,this._panDelta=new PJ,this._dollyStart=new PJ,this._dollyEnd=new PJ,this._dollyDelta=new PJ,this._dollyDirection=new A,this._mouse=new PJ,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Pq.bind(this),this._onPointerDown=Iq.bind(this),this._onPointerUp=Tq.bind(this),this._onContextMenu=hq.bind(this),this._onMouseWheel=jq.bind(this),this._onKeyDown=yq.bind(this),this._onTouchStart=vq.bind(this),this._onTouchMove=fq.bind(this),this._onMouseDown=Aq.bind(this),this._onMouseMove=Sq.bind(this),this._interceptControlDown=bq.bind(this),this._interceptControlUp=xq.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(J){super.connect(J),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(J){J.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=J}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wY),this.update(),this.state=eJ.NONE}update(J=null){let Q=this.object.position;if(D0.copy(Q).sub(this.target),D0.applyQuaternion(this._quat),this._spherical.setFromVector3(D0),this.autoRotate&&this.state===eJ.NONE)this._rotateLeft(this._getAutoRotationAngle(J));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Z=this.minAzimuthAngle,W=this.maxAzimuthAngle;if(isFinite(Z)&&isFinite(W)){if(Z<-Math.PI)Z+=f0;else if(Z>Math.PI)Z-=f0;if(W<-Math.PI)W+=f0;else if(W>Math.PI)W-=f0;if(Z<=W)this._spherical.theta=Math.max(Z,Math.min(W,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Z+W)/2?Math.max(Z,this._spherical.theta):Math.min(W,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let $=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let H=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),$=H!=this._spherical.radius}if(D0.setFromSpherical(this._spherical),D0.applyQuaternion(this._quatInverse),Q.copy(this.target).add(D0),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let H=null;if(this.object.isPerspectiveCamera){let X=D0.length();H=this._clampDistance(X*this._scale);let Y=X-H;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),$=!!Y}else if(this.object.isOrthographicCamera){let X=new A(this._mouse.x,this._mouse.y,0);X.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),$=Y!==this.object.zoom;let K=new A(this._mouse.x,this._mouse.y,0);K.unproject(this.object),this.object.position.sub(K).add(X),this.object.updateMatrixWorld(),H=D0.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(H!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(H).add(this.object.position);else if(KQ.origin.copy(this.object.position),KQ.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(KQ.direction))<wq)this.object.lookAt(this.target);else IY.setFromNormalAndCoplanarPoint(this.object.up,this.target),KQ.intersectPlane(IY,this.target)}else if(this.object.isOrthographicCamera){let H=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),H!==this.object.zoom)this.object.updateProjectionMatrix(),$=!0}if(this._scale=1,this._performCursorZoom=!1,$||this._lastPosition.distanceToSquared(this.object.position)>FW||8*(1-this._lastQuaternion.dot(this.object.quaternion))>FW||this._lastTargetPosition.distanceToSquared(this.target)>FW)return this.dispatchEvent(wY),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(J){if(J!==null)return f0/60*this.autoRotateSpeed*J;else return f0/60/60*this.autoRotateSpeed}_getZoomScale(J){let Q=Math.abs(J*0.01);return Math.pow(0.95,this.zoomSpeed*Q)}_rotateLeft(J){this._sphericalDelta.theta-=J}_rotateUp(J){this._sphericalDelta.phi-=J}_panLeft(J,Q){D0.setFromMatrixColumn(Q,0),D0.multiplyScalar(-J),this._panOffset.add(D0)}_panUp(J,Q){if(this.screenSpacePanning===!0)D0.setFromMatrixColumn(Q,1);else D0.setFromMatrixColumn(Q,0),D0.crossVectors(this.object.up,D0);D0.multiplyScalar(J),this._panOffset.add(D0)}_pan(J,Q){let Z=this.domElement;if(this.object.isPerspectiveCamera){let W=this.object.position;D0.copy(W).sub(this.target);let $=D0.length();$*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*J*$/Z.clientHeight,this.object.matrix),this._panUp(2*Q*$/Z.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(J*(this.object.right-this.object.left)/this.object.zoom/Z.clientWidth,this.object.matrix),this._panUp(Q*(this.object.top-this.object.bottom)/this.object.zoom/Z.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(J){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=J;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(J,Q){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Z=this.domElement.getBoundingClientRect(),W=J-Z.left,$=Q-Z.top,H=Z.width,X=Z.height;this._mouse.x=W/H*2-1,this._mouse.y=-($/X)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(J){return Math.max(this.minDistance,Math.min(this.maxDistance,J))}_handleMouseDownRotate(J){this._rotateStart.set(J.clientX,J.clientY)}_handleMouseDownDolly(J){this._updateZoomParameters(J.clientX,J.clientX),this._dollyStart.set(J.clientX,J.clientY)}_handleMouseDownPan(J){this._panStart.set(J.clientX,J.clientY)}_handleMouseMoveRotate(J){this._rotateEnd.set(J.clientX,J.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(f0*this._rotateDelta.x/Q.clientHeight),this._rotateUp(f0*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(J){if(this._dollyEnd.set(J.clientX,J.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(J){this._panEnd.set(J.clientX,J.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(J){if(this._updateZoomParameters(J.clientX,J.clientY),J.deltaY<0)this._dollyIn(this._getZoomScale(J.deltaY));else if(J.deltaY>0)this._dollyOut(this._getZoomScale(J.deltaY));this.update()}_handleKeyDown(J){let Q=!1;switch(J.code){case this.keys.UP:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(f0*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);Q=!0;break;case this.keys.BOTTOM:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateUp(-f0*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);Q=!0;break;case this.keys.LEFT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(f0*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);Q=!0;break;case this.keys.RIGHT:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate)this._rotateLeft(-f0*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);Q=!0;break}if(Q)J.preventDefault(),this.update()}_handleTouchStartRotate(J){if(this._pointers.length===1)this._rotateStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+Q.x),W=0.5*(J.pageY+Q.y);this._rotateStart.set(Z,W)}}_handleTouchStartPan(J){if(this._pointers.length===1)this._panStart.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+Q.x),W=0.5*(J.pageY+Q.y);this._panStart.set(Z,W)}}_handleTouchStartDolly(J){let Q=this._getSecondPointerPosition(J),Z=J.pageX-Q.x,W=J.pageY-Q.y,$=Math.sqrt(Z*Z+W*W);this._dollyStart.set(0,$)}_handleTouchStartDollyPan(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enablePan)this._handleTouchStartPan(J)}_handleTouchStartDollyRotate(J){if(this.enableZoom)this._handleTouchStartDolly(J);if(this.enableRotate)this._handleTouchStartRotate(J)}_handleTouchMoveRotate(J){if(this._pointers.length==1)this._rotateEnd.set(J.pageX,J.pageY);else{let Z=this._getSecondPointerPosition(J),W=0.5*(J.pageX+Z.x),$=0.5*(J.pageY+Z.y);this._rotateEnd.set(W,$)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Q=this.domElement;this._rotateLeft(f0*this._rotateDelta.x/Q.clientHeight),this._rotateUp(f0*this._rotateDelta.y/Q.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(J){if(this._pointers.length===1)this._panEnd.set(J.pageX,J.pageY);else{let Q=this._getSecondPointerPosition(J),Z=0.5*(J.pageX+Q.x),W=0.5*(J.pageY+Q.y);this._panEnd.set(Z,W)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(J){let Q=this._getSecondPointerPosition(J),Z=J.pageX-Q.x,W=J.pageY-Q.y,$=Math.sqrt(Z*Z+W*W);this._dollyEnd.set(0,$),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let H=(J.pageX+Q.x)*0.5,X=(J.pageY+Q.y)*0.5;this._updateZoomParameters(H,X)}_handleTouchMoveDollyPan(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enablePan)this._handleTouchMovePan(J)}_handleTouchMoveDollyRotate(J){if(this.enableZoom)this._handleTouchMoveDolly(J);if(this.enableRotate)this._handleTouchMoveRotate(J)}_addPointer(J){this._pointers.push(J.pointerId)}_removePointer(J){delete this._pointerPositions[J.pointerId];for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId){this._pointers.splice(Q,1);return}}_isTrackingPointer(J){for(let Q=0;Q<this._pointers.length;Q++)if(this._pointers[Q]==J.pointerId)return!0;return!1}_trackPointer(J){let Q=this._pointerPositions[J.pointerId];if(Q===void 0)Q=new PJ,this._pointerPositions[J.pointerId]=Q;Q.set(J.pageX,J.pageY)}_getSecondPointerPosition(J){let Q=J.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Q]}_customWheelEvent(J){let Q=J.deltaMode,Z={clientX:J.clientX,clientY:J.clientY,deltaY:J.deltaY};switch(Q){case 1:Z.deltaY*=16;break;case 2:Z.deltaY*=100;break}if(J.ctrlKey&&!this._controlActive)Z.deltaY*=10;return Z}}function Iq(J){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(J.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(J))return;if(this._addPointer(J),J.pointerType==="touch")this._onTouchStart(J);else this._onMouseDown(J)}function Pq(J){if(this.enabled===!1)return;if(J.pointerType==="touch")this._onTouchMove(J);else this._onMouseMove(J)}function Tq(J){switch(this._removePointer(J),this._pointers.length){case 0:this.domElement.releasePointerCapture(J.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(PY),this.state=eJ.NONE;break;case 1:let Q=this._pointers[0],Z=this._pointerPositions[Q];this._onTouchStart({pointerId:Q,pageX:Z.x,pageY:Z.y});break}}function Aq(J){let Q;switch(J.button){case 0:Q=this.mouseButtons.LEFT;break;case 1:Q=this.mouseButtons.MIDDLE;break;case 2:Q=this.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case l8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(J),this.state=eJ.DOLLY;break;case l8.ROTATE:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=eJ.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=eJ.ROTATE}break;case l8.PAN:if(J.ctrlKey||J.metaKey||J.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(J),this.state=eJ.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(J),this.state=eJ.PAN}break;default:this.state=eJ.NONE}if(this.state!==eJ.NONE)this.dispatchEvent(RW)}function Sq(J){switch(this.state){case eJ.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(J);break;case eJ.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(J);break;case eJ.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(J);break}}function jq(J){if(this.enabled===!1||this.enableZoom===!1||this.state!==eJ.NONE)return;J.preventDefault(),this.dispatchEvent(RW),this._handleMouseWheel(this._customWheelEvent(J)),this.dispatchEvent(PY)}function yq(J){if(this.enabled===!1)return;this._handleKeyDown(J)}function vq(J){switch(this._trackPointer(J),this._pointers.length){case 1:switch(this.touches.ONE){case d8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(J),this.state=eJ.TOUCH_ROTATE;break;case d8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(J),this.state=eJ.TOUCH_PAN;break;default:this.state=eJ.NONE}break;case 2:switch(this.touches.TWO){case d8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(J),this.state=eJ.TOUCH_DOLLY_PAN;break;case d8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(J),this.state=eJ.TOUCH_DOLLY_ROTATE;break;default:this.state=eJ.NONE}break;default:this.state=eJ.NONE}if(this.state!==eJ.NONE)this.dispatchEvent(RW)}function fq(J){switch(this._trackPointer(J),this.state){case eJ.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(J),this.update();break;case eJ.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(J),this.update();break;case eJ.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(J),this.update();break;case eJ.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(J),this.update();break;default:this.state=eJ.NONE}}function hq(J){if(this.enabled===!1)return;J.preventDefault()}function bq(J){if(J.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function xq(J){if(J.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var B0=(J)=>document.getElementById(J),Z6=B0("canvas"),GQ=new NW,gq=(J)=>{if(!J.ok)throw Error(`Could not load ${J.url}`);return J},J6=(J)=>fetch(J).then(gq).then((Q)=>Q.json()),R8=new l7;R8.background=new TJ("#e8ece5");var W6=new YW({antialias:!0,preserveDrawingBuffer:!0});W6.setPixelRatio(Math.min(devicePixelRatio,2));W6.outputColorSpace=q8;Z6.append(W6.domElement);var Q6=new O0(35,1,0.1,2000);Q6.up.set(0,0,1);var l6=new kW(Q6,W6.domElement);l6.minDistance=90;l6.maxDistance=650;R8.add(new t7(16777215,5793117,2.5));for(let J of[[100,-150,180],[-120,100,50]]){let Q=new i9(16777215,2);Q.position.set(...J),R8.add(Q)}var J9=()=>W6.render(R8,Q6);l6.addEventListener("change",J9);function SY(){Q6.position.set(150,-190,145),l6.target.set(0,8,5),l6.update(),J9()}function jY(){let{width:J,height:Q}=Z6.getBoundingClientRect();W6.setSize(J,Q),Q6.aspect=J/Q,Q6.updateProjectionMatrix(),J9()}new ResizeObserver(jY).observe(Z6);SY();var F8,UQ,TY,x6,MW,DW,b6,D9,L9=36,g6=0,yY=[],vY=[],fY=[];async function pq(){let J=await J6("assembly-model.json"),Q=await Promise.all(J.chunks.map((H)=>J6(H).then((X)=>X.data))),Z=atob(Q.join("")),W=await new Response(new Blob([Uint8Array.from(Z,(H)=>H.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",W)),(H)=>H.toString(16).padStart(2,"0")).join("")!==J.sha256)throw Error("Assembly checksum mismatch");return(await GQ.parseAsync(W,"./")).scene}function AY(J,Q){J.traverse((Z)=>{if(Z.isMesh)if(Array.isArray(Z.material))Z.material=Z.material.map((W)=>{let $=W.clone();return Q($),$});else Z.material=Z.material.clone(),Q(Z.material)})}function p6(J){if(!F8)return;L9=Math.max(0,Math.min(D9.length-1,J));let Q=D9[L9],Z=Q.lift_mm;x6.position.z=Z;for(let W of vY)W.object.position.y=W.originalY+Z;for(let W of fY)W.visible=Z===0;for(let W of yY){let $=W.geometry.attributes.position.array;for(let H=0;H<W.base.length;H+=3)$[H]=W.side*(W.base[H]+W.displacement[H]*Q.deflection_mm/W.reference),$[H+1]=W.base[H+1]+W.centerY+45+W.displacement[H+1]*Q.deflection_mm/W.reference,$[H+2]=W.base[H+2]+Z+W.displacement[H+2]*Q.deflection_mm/W.reference;W.geometry.attributes.position.needsUpdate=!0,W.geometry.computeVertexNormals()}B0("pose").value=String(L9),B0("pose-label").value=Z===0?"Closed":`${Z.toFixed(2)} mm open`,B0("status").textContent=`${Z===0?"Closed pose: relaxed catches; retention checked.":`Checked pose: ${Z.toFixed(2)} mm lift.`} Tab deflection ${Q.deflection_mm.toFixed(2)} mm.`,Z6.dataset.pose=String(L9),J9()}function lq(){cancelAnimationFrame(g6);let J=0;function Q(Z){if(Z-J>65)p6(L9-1),J=Z;if(L9>0)g6=requestAnimationFrame(Q)}if(L9===0)p6(D9.length-1);g6=requestAnimationFrame(Q)}async function dq(){if([F8,UQ,TY]=await Promise.all([J6("simulation-check.json"),J6("control-access.json"),J6("design.json")]),F8.status!=="pass")throw Error("Simulation checks are not complete");D9=F8.nominal_cover_poses,B0("pose").max=String(D9.length-1),B0("pcb-size").textContent=F8.board_dimensions_mm.map((Y)=>Y.toFixed(Y%1?2:1)).join(" × ")+" mm",B0("checks").textContent=`${F8.geometry_checks} mechanical checks; ${F8.native_electronics} native electronics; ${F8.functional_control_poses} control-motion poses. Maximum required tab deflection ${F8.maximum_required_snap_deflection_mm.toFixed(2)} mm; analyzed to ${F8.analyzed_hook_displacement_mm.toFixed(2)} mm.`;let J=await pq(),Q=new vJ().set(-1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1);J.applyMatrix4(Q),R8.add(J);for(let Y of J.children){if(["rear_cover","side_controls"].includes(Y.name))Y.visible=!1;if(["battery_pack","battery_liner","battery_adhesive"].includes(Y.name))vY.push({object:Y,originalY:Y.position.y});if(["battery_leads","battery_plug","wifi_antenna_envelope"].includes(Y.name))fY.push(Y)}x6=(await GQ.loadAsync("rear-rigid-simulation.glb")).scene,R8.add(x6),AY(x6,(Y)=>{Y.transparent=!0,Y.opacity=0.35,Y.depthWrite=!1}),MW=await Promise.all(["reset-key","power-key"].map((Y)=>GQ.loadAsync(Y+".glb").then((K)=>K.scene))),MW.forEach((Y)=>R8.add(Y)),DW=(await GQ.loadAsync("slider-cap.glb")).scene,R8.add(DW);let Z=await J6("snap-deformation.json");for(let Y of[-1,1])for(let K of TY.closure.centers_y_mm){let U=new A0;U.setAttribute("position",new j0(Z.positions_mm,3)),U.setIndex(Z.triangles);let G=new R0(U,new S8({color:11823167,roughness:0.6,side:y0}));R8.add(G),yY.push({object:G,geometry:U,side:Y,centerY:K,base:Float32Array.from(Z.positions_mm),displacement:Float32Array.from(Z.displacements_mm),reference:Z.reference_hook_displacement_mm})}let W=UQ.usb,$=W.overmold_mm[0]+2*W.clearance_mm,H=W.overmold_mm[1]+2*W.clearance_mm,X=W.mouth_x+W.body_start_past_mouth_mm;b6=new R0(new o8(50-X,$,H),new S8({color:5217456,transparent:!0,opacity:0.3,depthWrite:!1})),b6.position.set((50+X)/2,W.center_y,W.center_z),b6.visible=!1,R8.add(b6),B0("open").onclick=()=>{cancelAnimationFrame(g6),p6(D9.length-1)},B0("close").onclick=lq,B0("reset").onclick=SY,B0("pose").oninput=(Y)=>{cancelAnimationFrame(g6),p6(Number(Y.target.value))},B0("xray").onchange=(Y)=>{AY(x6,(K)=>{K.transparent=Y.target.checked,K.opacity=Y.target.checked?0.35:1,K.depthWrite=!Y.target.checked}),J9()},B0("plug").onchange=(Y)=>{b6.visible=Y.target.checked,J9()},B0("key").oninput=(Y)=>{let K=Number(Y.target.value)/100;MW.forEach((U)=>U.position.x=UQ.button.maximum_key_travel_mm*K),B0("key-label").value=K===0?"Released":`${(UQ.button.maximum_key_travel_mm*K).toFixed(2)} mm`,J9()},B0("slider").oninput=(Y)=>{DW.position.y=-2.1*Number(Y.target.value)/100,J9()},Z6.dataset.ready="true",p6(D9.length-1),jY()}dq().catch((J)=>{console.error(J),B0("status").textContent="Simulation unavailable: "+J.message,Z6.dataset.error="true"});
