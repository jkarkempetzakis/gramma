import{m as Tt,c as ro}from"./key-RJF7rwYT.js";import{ab as jo,a9 as lt,ac as Ft,a6 as At,ad as $o,L as so,ae as Ho,af as jt,i as ne,ag as qo,ah as Xo,ai as Ko,a5 as Zo,g as Ve,a7 as Rt,R as Lt,v as ve,f as Fe,d as Ae,x as ae,M as De,V as ce,G as ie,a as N,S as Xe,O as Ke,aj as It,B as be,b as St,ak as wo,h as Ye,J as bo,al as yo,P as ke,p as Pe,A as Ct,am as Ge,C as at,an as Qo,u as xo,$ as Jo,D as $t,n as So,Z as co,ao as en,ap as Mo,aq as tn,ar as on,a4 as Co,a2 as nn,a3 as an,as as rn,I as it,at as To,k as Yt,Q as sn,au as cn,av as ln,aw as io,ax as un,o as ct,l as _t,H as dn,q as fn,y as pn}from"./main-Bz8F7iSa.js";class hn extends jo{constructor(s){super(s),this.type=lt}parse(s){const r=function(p,v){switch(p){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(v||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(v||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(v||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(v||""))}},m=function(p,v,A){v=v||1024;let C=p.pos,_=-1,S=0,F="",D=String.fromCharCode.apply(null,new Uint16Array(p.subarray(C,C+128)));for(;0>(_=D.indexOf(`
`))&&S<v&&C<p.byteLength;)F+=D,S+=D.length,C+=128,D+=String.fromCharCode.apply(null,new Uint16Array(p.subarray(C,C+128)));return-1<_?(p.pos+=S+_+1,F+D.slice(0,_)):!1},h=function(p){const v=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,B=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*FORMAT=(\S+)\s*$/,_=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,S={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let F,D;for((p.pos>=p.byteLength||!(F=m(p)))&&r(1,"no header found"),(D=F.match(v))||r(3,"bad initial token"),S.valid|=1,S.programtype=D[1],S.string+=F+`
`;F=m(p),F!==!1;){if(S.string+=F+`
`,F.charAt(0)==="#"){S.comments+=F+`
`;continue}if((D=F.match(A))&&(S.gamma=parseFloat(D[1])),(D=F.match(B))&&(S.exposure=parseFloat(D[1])),(D=F.match(C))&&(S.valid|=2,S.format=D[1]),(D=F.match(_))&&(S.valid|=4,S.height=parseInt(D[1],10),S.width=parseInt(D[2],10)),S.valid&2&&S.valid&4)break}return S.valid&2||r(3,"missing format specifier"),S.valid&4||r(3,"missing image size specifier"),S},f=function(p,v,A){const B=v;if(B<8||B>32767||p[0]!==2||p[1]!==2||p[2]&128)return new Uint8Array(p);B!==(p[2]<<8|p[3])&&r(3,"wrong scanline width");const C=new Uint8Array(4*v*A);C.length||r(4,"unable to allocate buffer space");let _=0,S=0;const F=4*B,D=new Uint8Array(4),O=new Uint8Array(F);let K=A;for(;K>0&&S<p.byteLength;){S+4>p.byteLength&&r(1),D[0]=p[S++],D[1]=p[S++],D[2]=p[S++],D[3]=p[S++],(D[0]!=2||D[1]!=2||(D[2]<<8|D[3])!=B)&&r(3,"bad rgbe scanline format");let re=0,Z;for(;re<F&&S<p.byteLength;){Z=p[S++];const Y=Z>128;if(Y&&(Z-=128),(Z===0||re+Z>F)&&r(3,"bad scanline data"),Y){const X=p[S++];for(let fe=0;fe<Z;fe++)O[re++]=X}else O.set(p.subarray(S,S+Z),re),re+=Z,S+=Z}const te=B;for(let Y=0;Y<te;Y++){let X=0;C[_]=O[Y+X],X+=B,C[_+1]=O[Y+X],X+=B,C[_+2]=O[Y+X],X+=B,C[_+3]=O[Y+X],_+=4}K--}return C},g=function(p,v,A,B){const C=p[v+3],_=Math.pow(2,C-128)/255;A[B+0]=p[v+0]*_,A[B+1]=p[v+1]*_,A[B+2]=p[v+2]*_,A[B+3]=1},w=function(p,v,A,B){const C=p[v+3],_=Math.pow(2,C-128)/255;A[B+0]=At.toHalfFloat(Math.min(p[v+0]*_,65504)),A[B+1]=At.toHalfFloat(Math.min(p[v+1]*_,65504)),A[B+2]=At.toHalfFloat(Math.min(p[v+2]*_,65504)),A[B+3]=At.toHalfFloat(1)},k=new Uint8Array(s);k.pos=0;const P=h(k),i=P.width,x=P.height,y=f(k.subarray(k.pos),i,x);let T,I,b;switch(this.type){case Ft:b=y.length/4;const p=new Float32Array(b*4);for(let A=0;A<b;A++)g(y,A*4,p,A*4);T=p,I=Ft;break;case lt:b=y.length/4;const v=new Uint16Array(b*4);for(let A=0;A<b;A++)w(y,A*4,v,A*4);T=v,I=lt;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:i,height:x,data:T,header:P.string,gamma:P.gamma,exposure:P.exposure,type:I}}setDataType(s){return this.type=s,this}load(s,e,n,o){function c(r,a){switch(r.type){case Ft:case lt:r.colorSpace=$o,r.minFilter=so,r.magFilter=so,r.generateMipmaps=!1,r.flipY=!0;break}e&&e(r,a)}return super.load(s,c,n,o)}}const mn={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1},vn=mn&&"./"||"./",Nt=t=>`${vn}assets/${t}`,gn=new Zo,lo=new Map;let Ro=[];function ze(t,{srgb:s=!1,repeat:e=1,aniso:n=8,wrap:o=Lt}={}){let c=lo.get(t);if(!c){let a;const l=new Promise(u=>a=u);c=gn.load(Nt(t),()=>a(),void 0,()=>{console.warn("[shop] texture failed",t),a()}),c.userData.promise=l,lo.set(t,c),Ro.push(l)}const r=c.clone();return c.image||(r.version=0),r.colorSpace=s?Ve:Rt,r.wrapS=r.wrapT=o,r.anisotropy=n,Array.isArray(e)?r.repeat.set(e[0],e[1]):r.repeat.set(e,e),c.userData.promise.then(()=>{r.image&&(r.needsUpdate=!0)}),r}function wn(){return Promise.all(Ro)}function bn(t){return new Promise(s=>{const e=new Image;e.onload=()=>s(e),e.onerror=()=>s(null),e.src=Nt(t)})}let Dt=null;function yn(){return Dt||(Dt=(async()=>{try{const t=new FontFace("ShopDidot",`url(${Nt("fonts/gfsdidot-4.woff2")})`);return await t.load(),document.fonts.add(t),!0}catch(t){return console.warn("[shop] Didot failed",t),!1}})(),Dt)}function xn(t,{intensity:s=.25}={}){const e=new Ho(t),n=new jt;n.background=new ne(.02,.012,.008);const o=e.fromScene(n,.04),c=e.fromScene(n,.04),r=new Promise(u=>{new hn().setDataType(Ft).load(Nt("hdri/interior.hdr"),d=>{const m=d.image.data;for(let h=0;h<m.length;h++)(h&3)!==3&&(m[h]*=s);d.mapping=qo,d.needsUpdate=!0,e.fromEquirectangular(d,c),e.fromEquirectangular(d,o),d.dispose(),u(!0)},void 0,()=>{console.warn("[shop] HDRI failed"),u(!1)})});let a=null;function l(u,d){a||(a=new Xo(256,{type:lt,generateMipmaps:!1}));const m=new Ko(.03,30,a);m.children.forEach(w=>w.layers.enable(1)),m.position.copy(d);const h=u.environment,f=u.background;u.environment=c.texture,u.background=null;const g=t.getRenderTarget();m.update(t,u),u.environment=h,u.background=f,e.fromCubemap(a.texture,o),t.setRenderTarget(g)}return{texture:o.texture,target:o,ready:r,capture:l,dispose(){o.dispose(),c.dispose(),a==null||a.dispose(),e.dispose()}}}const ut=.55;function Ue(t=1){let s=t>>>0||1;return()=>(s^=s<<13,s>>>=0,s^=s>>>17,s^=s<<5,s>>>=0,s/4294967296)}const Io=(t,s,e)=>new ne().setRGB(t,s,e,Ve);function ko({repeat:t=1,rotation:s=0,normalScale:e=.6}={}){const n=o=>(o.center.set(.5,.5),o.rotation=s,o);return{map:n(ze("tex/wood-dark.jpg",{srgb:!0,repeat:t})),normalMap:n(ze("tex/dark_wood_nor_gl_1k.jpg",{repeat:t})),roughnessMap:n(ze("tex/dark_wood_rough_1k.jpg",{repeat:t})),normalScale:new ae(e,e)}}function dt(t,{grain:s="long",seed:e=0}={}){const n=t.attributes.position,o=t.attributes.normal,c=t.attributes.uv,r=Ue(e*7919+3);t.computeBoundingBox();const a=t.boundingBox.getSize(new ce),l=[];for(let u=0;u<6;u++)l.push([r()*7,r()*7]);for(let u=0;u<n.count;u++){const d=Math.abs(o.getX(u)),m=Math.abs(o.getY(u)),h=Math.floor(u/4);let f,g,w,k;d>.5?(f=n.getZ(u),g=n.getY(u),w=a.z,k=a.y):m>.5?(f=n.getX(u),g=n.getZ(u),w=a.x,k=a.z):(f=n.getX(u),g=n.getY(u),w=a.x,k=a.y);let P=w>=k;s==="y"&&(P=m>.5?w>=k:!1),s==="x"&&(P=!0);const i=P?f:g,x=P?g:f;c.setXY(u,i/ut+l[h%6][0],x/ut+l[h%6][1])}return c.needsUpdate=!0,t}function Ht(t,s){const e=document.createElement("canvas");return e.width=t,e.height=s,e}function Sn({w:t=1024,h:s=256,depthM:e=.6,lengthM:n=2.4,seed:o=5,stains:c=[]}={}){const r=Ue(o),a=t,l=s,u=new Float32Array(a*l).fill(.82),d=new Float32Array(a*l).fill(.17),m=new Float32Array(a*l).fill(.5),h=a/n,f=(()=>{const T=new Float32Array(4096).map(()=>r()),I=b=>b*b*(3-2*b);return(b,p)=>{const v=Math.floor(b),A=Math.floor(p),B=I(b-v),C=I(p-A),_=(S,F)=>T[(F&63)*64+(S&63)];return(_(v,A)*(1-B)+_(v+1,A)*B)*(1-C)+(_(v,A+1)*(1-B)+_(v+1,A+1)*B)*C}})(),g=(y,T)=>f(y,T)*.5+f(y*2.1,T*2.1)*.3+f(y*4.3,T*4.3)*.2;for(let y=0;y<l;y++){const T=y/l*e;for(let I=0;I<a;I++){const b=y*a+I,p=g(I/60,y/25),v=g(I/13+40,y/13),A=1-ve.smoothstep(T,.03,.16+(p-.5)*.08),B=Math.min(1,A*(.55+.7*p));u[b]=ve.lerp(.82,.3,B),d[b]=ve.lerp(.21+(v-.5)*.14+(p-.5)*.08,.5,B),m[b]=.5+B*.16*(.6+.8*v)+(p-.5)*.04;const C=ve.smoothstep(T,e-.12,e);d[b]+=C*.12,m[b]-=C*.05;const _=Math.min(I,a-1-I)/h,S=1-ve.smoothstep(_,0,.12);m[b]-=S*.06,d[b]+=S*.08}}for(let y=0;y<9;y++){const T=r()*a,I=(.25+r()*.6)*l,b=(.08+r()*.15)*h,p=b*(.3+r()*.3);for(let v=Math.max(0,I-p)|0;v<Math.min(l,I+p);v++)for(let A=Math.max(0,T-b)|0;A<Math.min(a,T+b);A++){const B=((A-T)/b)**2+((v-I)/p)**2;if(B<1){const C=(1-B)**2*.35;d[v*a+A]-=C*.08}}}const w=(y,T,I,b=1)=>{const p=y*a,v=(1-T)*l,A=I*h,B=A*1.25+6,C=l/e/(a/n),_=[],S=1+(r()<.6?1:0);for(let F=0;F<S;F++)_.push({a0:r()*Math.PI*2,span:(60+r()*140)*(Math.PI/180),dr:(r()-.5)*A*.12,ph:r()*6.28});for(let F=Math.max(0,v-B/C|0);F<Math.min(l,v+B/C);F++)for(let D=Math.max(0,p-B)|0;D<Math.min(a,p+B);D++){const O=D-p,K=(F-v)*C,re=Math.hypot(O,K),Z=Math.atan2(K,O);let te=0;for(const X of _){let fe=Z-X.a0;if(fe=(fe%(Math.PI*2)+Math.PI*2)%(Math.PI*2),fe>X.span)continue;const xe=fe/X.span,ye=Math.sin(xe*Math.PI)**.7,oe=A+X.dr+Math.sin(Z*3+X.ph)*A*.025+(f(D/9,F/9)-.5)*A*.05,Se=Math.max(1,A*(.035+.04*f(D/14+7,F/14))),Le=ve.smoothstep(f(D/5+13,F/5+3),.25,.6);te=Math.max(te,Math.exp(-(((re-oe)/Se)**2))*ye*Le)}te*=b;const Y=F*a+D;m[Y]-=te*.035,d[Y]+=te*.07,u[Y]-=te*.08}};for(const y of c)w(y.u,y.v,y.r,y.k??1);const k=Ht(a,l),P=k.getContext("2d"),i=P.createImageData(a,l);for(let y=0;y<a*l;y++)i.data[y*4]=ve.clamp(u[y],0,1)*255,i.data[y*4+1]=ve.clamp(d[y],0,1)*255,i.data[y*4+2]=ve.clamp(m[y],0,1)*255,i.data[y*4+3]=255;P.putImageData(i,0,0);const x=new Fe(k);return x.colorSpace=Rt,x.anisotropy=8,x.channel=1,x}function Mn({size:t=1024,seed:s=9}={}){const e=Ue(s),n=Ht(t,t),o=n.getContext("2d");o.fillStyle="rgb(128,128,128)",o.fillRect(0,0,t,t);for(let h=0;h<700;h++){const f=e()*t,g=e()*t,w=5+e()*14,k=128+(e()-.5)*8,P=o.createRadialGradient(f,g,0,f,g,w);P.addColorStop(0,`rgba(${k},${k},${k},0.3)`),P.addColorStop(1,`rgba(${k},${k},${k},0)`),o.fillStyle=P,o.fillRect(f-w,g-w,w*2,w*2)}o.lineCap="round";const c=(h,f,g,w,k,P,i,x)=>{const y=h+Math.cos(g)*w,T=f+Math.sin(g)*w,I=(h+y)/2-Math.sin(g)*k,b=(f+T)/2+Math.cos(g)*k;o.strokeStyle=`rgba(${i},${i},${i},${x})`,o.lineWidth=P;for(const p of[-t,0,t])for(const v of[-t,0,t])Math.max(h,y,I)+p<-4||Math.min(h,y,I)+p>t+4||Math.max(f,T,b)+v<-4||Math.min(f,T,b)+v>t+4||(o.beginPath(),o.moveTo(h+p,f+v),o.quadraticCurveTo(I+p,b+v,y+p,T+v),o.stroke())},r=Math.PI/180;for(let h=0;h<900;h++){const f=6+e()**1.8*t*.16,g=(e()-.5)*30*r+(e()<.5?Math.PI:0),w=(e()-.5)*f*.18,k=e()<.6?112+e()*10:140+e()*10;c(e()*t,e()*t,g,f,w,.45+e()*.35,k,.35+e()*.4)}for(let h=0;h<70;h++){const f=4+e()*26;c(e()*t,e()*t,e()*Math.PI*2,f,(e()-.5)*f*.3,.45,116+e()*8,.4)}for(let h=0;h<22;h++){const f=e()*t,g=e()*t,w=12+e()*70,k=3+Math.floor(e()*6);for(let P=0;P<k;P++){const i=e()*Math.PI*2,x=.5+e()*2.2,y=w+P*(1.5+e()*3),T=(e()-.5)*6,I=(e()-.5)*6,b=e()<.6?118:138;o.strokeStyle=`rgba(${b},${b},${b},${.25+e()*.3})`,o.lineWidth=.45+e()*.3;for(const p of[-t,0,t])for(const v of[-t,0,t])f+p+y<0||f+p-y>t||g+v+y<0||g+v-y>t||(o.beginPath(),o.arc(f+T+p,g+I+v,y,i,i+x),o.stroke())}}const a=o.getImageData(0,0,t,t).data,l=o.createImageData(t,t),u=(h,f)=>a[((f+t)%t*t+(h+t)%t)*4]/255,d=1.2;for(let h=0;h<t;h++)for(let f=0;f<t;f++){const g=u(f-1,h-1),w=u(f,h-1),k=u(f+1,h-1),P=u(f-1,h),i=u(f+1,h),x=u(f-1,h+1),y=u(f,h+1),T=u(f+1,h+1),I=(k+2*i+T-(g+2*P+x))*.25*d,b=(x+2*y+T-(g+2*w+k))*.25*d,p=Math.hypot(I,b,1),v=(h*t+f)*4;l.data[v]=(-I/p*.5+.5)*255,l.data[v+1]=(b/p*.5+.5)*255,l.data[v+2]=(1/p*.5+.5)*255,l.data[v+3]=255}o.putImageData(l,0,0);const m=new Fe(n);return m.colorSpace=Rt,m.wrapS=m.wrapT=Lt,m.anisotropy=8,m}function Cn({size:t=1024,seed:s=21}={}){const e=Ue(s),n=Ht(t,t),o=n.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,t,t);for(let r=0;r<2600;r++){const a=120+e()*135;o.fillStyle=`rgba(${a},${a},${a},${.35+e()*.6})`,o.beginPath(),o.arc(e()*t,e()*t,.5+e()**4*1.8,0,Math.PI*2),o.fill()}o.lineCap="round";for(let r=0;r<70;r++){const a=e()*t,l=e()*t,u=6+e()*26,d=e()*Math.PI*2;o.strokeStyle=`rgba(220,220,220,${.3+e()*.4})`,o.lineWidth=.6+e()*.5,o.beginPath(),o.moveTo(a,l),o.bezierCurveTo(a+Math.cos(d)*u*.4+(e()-.5)*10,l+Math.sin(d)*u*.4+(e()-.5)*10,a+Math.cos(d+1)*u*.7,l+Math.sin(d+1)*u*.7,a+Math.cos(d)*u,l+Math.sin(d)*u),o.stroke()}for(let r=0;r<40;r++){const a=e()*t,l=e()*t,u=3+e()*9,d=o.createRadialGradient(a,l,0,a,l,u);d.addColorStop(0,"rgba(200,200,200,0.35)"),d.addColorStop(1,"rgba(200,200,200,0)"),o.fillStyle=d,o.fillRect(a-u,l-u,u*2,u*2)}const c=new Fe(n);return c.colorSpace=Rt,c.wrapS=c.wrapT=Lt,c.anisotropy=8,c}function Tn({wear:t,scratches:s,scratchRepeat:e=1,dust:n=null}){const o=ko({normalScale:.9}),c=s.clone();c.repeat.set(e,e),c.channel=0;const r=new Ae({color:Io(.62,.6,.7),map:o.map,normalMap:o.normalMap,normalScale:o.normalScale,roughnessMap:o.roughnessMap,roughness:.62,metalness:0,clearcoat:1,clearcoatMap:t,clearcoatRoughness:1,clearcoatRoughnessMap:t,clearcoatNormalMap:c,clearcoatNormalScale:new ae(.075,.075),specularIntensity:.35,envMapIntensity:1});return r.onBeforeCompile=a=>{a.uniforms.uWear={value:t},a.uniforms.uDustMap={value:n},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uWear; uniform sampler2D uDustMap; float shopDust = 0.0;`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          // steeper scan contrast around its mean (linear ≈ 0.06): pores sink,
          // the ribbon figure lifts
          vec3 c = diffuseColor.rgb;
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float lm = 0.0174; // mean luminance of tint x scan
          c *= pow(max(l, 1e-4) / lm, 0.55);
          // a little less orange: pull toward the luminance
          c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 0.86);
          float sh = texture2D(uWear, vClearcoatMapUv).b * 2.0 - 1.0; // -1..1
          // worn polish: the bare wood shows lighter and duller, #8E4E2C
          vec3 worn = vec3(0.16, 0.055, 0.022);
          diffuseColor.rgb = sh > 0.0 ? mix(c, worn, clamp(sh * 3.2, 0.0, 0.75)) : c * (1.0 + sh * 3.0);
          // dust and lint: on the worn front band (where the polish is gone
          // and nobody wipes) and toward the back; grey, matt, lying on top
          vec4 wr = texture2D(uWear, vClearcoatMapUv);
          float where = clamp((0.82 - wr.r) * 1.6, 0.0, 1.0) * 0.8 + 0.2;
          shopDust = texture2D(uDustMap, vMapUv * 1.7).r * where;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.32, 0.27, 0.22), clamp(shopDust * 0.85, 0.0, 0.85));
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        // the scan's roughness, contrast raised: open pores stay matt under the polish
        roughnessFactor = clamp((roughnessFactor - 0.62) * 1.8 + 0.62, 0.25, 1.0);
        roughnessFactor = mix(roughnessFactor, 1.0, shopDust);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        {
          // French polish under a candle 10 cm away: the diffuse pool
          // saturates softly (peak ≈ #A0502A after the curve); the clearcoat
          // carries the highlight, not the wood
          vec3 dd = reflectedLight.directDiffuse;
          float l = dot(dd, vec3(0.2126, 0.7152, 0.0722));
          reflectedLight.directDiffuse = dd / (1.0 + max(l - 0.03, 0.0) / 0.03);
        }`)},r.userData.maps=o,r}function He({rotation:t=0,darken:s=1,clearcoat:e=0,rough:n=.5,normalScale:o=.5}={}){const c=ko({rotation:t,normalScale:o}),r=e>0?Ae:De,a=new r({color:Io(.68*s,.6*s,.68*s),map:c.map,normalMap:c.normalMap,normalScale:c.normalScale,roughnessMap:c.roughnessMap,roughness:n/.55,metalness:0,envMapIntensity:1});return e>0&&(a.clearcoat=e,a.clearcoatRoughness=.22),a}const L=.001,Mt=(t,s=64)=>new Ge(t.map(([e,n])=>new ae(e*L,n*L)),s);function uo(t,s,e){const n=t.attributes.normal,o=new ce,c=new ce;for(let r=0;r<e;r++){const a=r,l=s*e+r;o.fromBufferAttribute(n,a),c.fromBufferAttribute(n,l),o.add(c).normalize(),n.setXYZ(a,o.x,o.y,o.z),n.setXYZ(l,o.x,o.y,o.z)}n.needsUpdate=!0}const et={socketTop:62,candleR:11,candleH:62};function tt(t,s=1){var o;t.userData.probe={value:s};const e=t.onBeforeCompile;t.onBeforeCompile=(c,r)=>{e&&e(c,r),c.uniforms.uBrassProbe=t.userData.probe,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uBrassProbe;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        {
          vec3 rv = reflect(-normalize(vViewPosition), normal);
          vec3 rw = normalize((vec4(rv, 0.0) * viewMatrix).xyz);
          float up = smoothstep(0.3, 1.0, rw.y);
          vec3 probe = mix(vec3(0.16, 0.11, 0.065), vec3(0.035, 0.024, 0.014), up);
          reflectedLight.indirectSpecular += probe * material.specularColor * uBrassProbe;
        }`)};const n=((o=t.customProgramCacheKey)==null?void 0:o.call(t))??"";return t.customProgramCacheKey=()=>n+"|brassProbe",t}function qe({tarnish:t=.35,rough:s=.32,repeat:e=3,env:n=1.8}={}){const o=ze("tex/brass/Metal008_1K-JPG_Roughness.jpg",{repeat:e}),c=ze("tex/brass/Metal008_1K-JPG_NormalGL.jpg",{repeat:e}),r=new ne("#e0b257").lerp(new ne("#8a6a34"),t);return new Ae({color:r,metalness:1,roughness:s/.45,roughnessMap:o,normalMap:c,normalScale:new ae(.25,.25),envMapIntensity:n})}function Rn(){return new De({color:new ne("#e6cc9c").multiplyScalar(.62),roughness:.5,metalness:0,emissive:new ne("#ffa85c"),emissiveIntensity:.42,envMapIntensity:0})}function In({low:t=!1}={}){const s=new ie;s.name="candlestick";const e=tt(qe({tarnish:.2,rough:.24,env:3.2}),1),n=tt(qe({tarnish:.75,rough:.45}),.8),o=new ne("#d6b97b");e.color.copy(o).lerp(new ne("#8a6a34"),.15);const c=t?48:72,r=[];r.push([0,3.6],[35,3.6],[37.5,2.2],[39.5,0],[44,0],[45.6,1]);for(let p=1;p<=8;p++){const v=p/8;r.push([46+20.1*Math.sin(v*Math.PI/2),1.4+12.9*(1-Math.cos(v*Math.PI/2))])}for(let p=1;p<=16;p++){const v=(-150+p/16*340)*Math.PI/180;r.push([68.4+2.6*Math.cos(v),15.6+2.6*Math.sin(v)])}for(let p=1;p<=10;p++){const v=p/10;r.push([65.6-19.6*Math.sin(v*Math.PI/2),6+9.2*Math.cos(v*Math.PI/2)])}r.push([38,6],[24,6],[0,6]);const a=Mt(r,t?c:96),l=qe({tarnish:.2,rough:.22,env:3.2,repeat:2});l.normalScale.set(.16,.16),l.color.set("#dcb262").lerp(new ne("#8a6a34"),.1),l.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPanP;
varying vec3 vPanR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPanP = position;
        vPanR = normalize((modelViewMatrix * vec4(normalize(vec3(position.x, 0.0, position.z) + vec3(1e-6)), 0.0)).xyz);`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPanP;
varying vec3 vPanR;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float panR = length(vPanP.xz);
        {
          // tarnish: the darkest ≈ 20 % of the scan, plus the rim bead and
          // the angle under the bead where the cloth never reaches
          float tn = smoothstep(0.58, 0.72, texelRoughness.g);
          float rim = smoothstep(0.0655, 0.0685, panR);
          // the well round the socket is rubbed bright; the wall foot, where
          // wax and soot collect, stays duller
          float foot = smoothstep(0.040, 0.046, panR) * (1.0 - smoothstep(0.050, 0.058, panR));
          roughnessFactor = mix(0.15 + 0.08 * texelRoughness.g, 0.42, tn);
          roughnessFactor = mix(roughnessFactor, 0.3, rim);
          roughnessFactor = mix(roughnessFactor, 0.36, foot * 0.7);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.157, 0.102, 0.042), max(tn * 0.85, foot * 0.35));
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // spinning rings on the inside of the dish (the top faces only):
          // a fine, uneven radial ripple in the normal, no colour
          float inner = step(0.0059, vPanP.y) * step(panR, 0.0655);
          float rr = panR * 1000.0;
          float rip = sin(rr * 7.0 + sin(rr * 0.9) * 2.0) * 0.6 + sin(rr * 2.3 + 1.3) * 0.4;
          normal = normalize(normal + vPanR * rip * 0.016 * inner);
        }`)},l.customProgramCacheKey=()=>"shopPanBrass4",tt(l,1.4);const u=new N(a,l);u.castShadow=!0,u.receiveShadow=!1,s.add(u);{const p=Ue(11),v=[],A=40;for(let S=0;S<=A;S++){const F=S/A*Math.PI*2,D=23+4*Math.exp(-((Math.atan2(Math.sin(F-.4),Math.cos(F-.4))/.5)**2))*2.2+Math.sin(F*3+1.1)*1.6+Math.sin(F*7)*.7+(p()-.5)*.6;v.push(D)}v[A]=v[0];const B=new Xe;v.forEach((S,F)=>{const D=F/A*Math.PI*2,O=Math.cos(D)*S*L,K=Math.sin(D)*S*L;F===0?B.moveTo(O,K):B.lineTo(O,K)});const C=new Ke(B,{depth:.2*L,bevelEnabled:!0,bevelThickness:1.3*L,bevelSize:2.8*L,bevelSegments:6,curveSegments:4});C.rotateX(-Math.PI/2),C.translate(0,5.9*L,0);const _=new N(C,Rn());_.receiveShadow=!0,s.add(_)}const d=[[0,6],[17,6],[17.5,7.5],[15,9.5],[11,12],[9.2,15],[9.6,17.4],[11.4,18.6],[9.4,20],[8.4,26],[8.2,36],[8.6,42],[10.6,43.6],[8.8,45.2],[9.4,49],[12,53],[15.5,56.5],[17.6,59.6],[18.4,61.2],[17.8,62.4],[16,62.2],[12.6,59.8],[11.6,58],[11.4,30],[0,30]],m=new N(Mt(d,c),e);m.castShadow=!0,m.receiveShadow=!0,s.add(m);const h=new N(new It(2.2*L,12,8),n);h.position.set(Math.sin(.5)*9.4*L,33*L,Math.cos(.5)*9.4*L),s.add(h);const f=new N(new be(2.4*L,22*L,1*L),new St({color:328450}));f.position.set(Math.sin(.5)*8.7*L,34*L,Math.cos(.5)*8.7*L),f.rotation.y=.5,s.add(f);const g=tt(qe({tarnish:.45,rough:.36,env:2.4}),1);g.color.copy(o).lerp(new ne("#8a6a34"),.35);const w=new Xe;w.absarc(0,0,17*L,0,Math.PI*2,!1);const k=new wo;k.absarc(0,0,12.5*L,0,Math.PI*2,!0),w.holes.push(k);const P=new Ke(w,{depth:.8*L,bevelEnabled:!0,bevelThickness:.3*L,bevelSize:.35*L,bevelSegments:2,curveSegments:40});P.rotateX(-Math.PI/2);const i=new N(P,g);i.position.set(-82.5*L,0,0),i.castShadow=!0,i.receiveShadow=!0;const x=new Xe;x.moveTo(-3*L,-7.5*L),x.bezierCurveTo(8*L,-8*L,17*L,-5*L,17*L,0),x.bezierCurveTo(17*L,5*L,8*L,8*L,-3*L,7.5*L),x.lineTo(-3*L,-7.5*L);const y=new Ke(x,{depth:.9*L,bevelEnabled:!0,bevelThickness:.25*L,bevelSize:.5*L,bevelSegments:2,curveSegments:16});y.rotateX(-Math.PI/2);const T=new N(y,g);T.rotation.y=Math.PI,T.position.set(-63*L,1.2*L,0),T.castShadow=!0;const I=new ie,b=new ie;return b.add(i,T),b.position.set(-68*L,16.6*L,0),i.position.x+=68*L,T.position.x+=68*L,b.rotation.z=-.21,I.add(b),I.rotation.y=-.9,s.add(I),{group:s,brass:e,socketTop:et.socketTop*L}}function kn(t){ze("tex/wax/Clay007_1K-JPG_Color.jpg",{srgb:!0,repeat:.25});const s=ze("tex/wax/Clay007_1K-JPG_NormalGL.jpg",{repeat:.5}),e=new Ae({color:new ne("#ede3cf"),roughness:.55,metalness:0,normalMap:s,normalScale:new ae(.15,.15),sheen:.4,sheenRoughness:.5,sheenColor:new ne("#ffe2b0"),envMapIntensity:.45});return e.userData.uniforms={uFlameI:{value:1},uTopY:{value:t},uFlameCol:{value:new ne("#ff8a1f")}},e.onBeforeCompile=n=>{Object.assign(n.uniforms,e.userData.uniforms),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying float vWaxY; varying vec2 vWaxR0;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWaxY = (modelMatrix * vec4(position, 1.0)).y; vWaxR0 = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFlameI; uniform float uTopY; uniform vec3 uFlameCol; varying float vWaxY; varying vec2 vWaxR0;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          // Light carried through the wax (cheap SSS): the top 2-3 cm glow
          // warm and translucent (#FF9A40 under the flame, fading to nothing
          // 3 cm below the rim), the body below is opaque ivory lit from
          // outside; the bottom third sinks into the shadow of the socket.
          // The thin crater lip is no brighter than the wax just under it.
          float d = max(0.0, uTopY - vWaxY);
          float sss = pow(1.0 - smoothstep(0.0, 0.03, d), 1.6);
          // the collapsed side (toward +x+z, where the flame is closest to
          // the wall of wax) carries more light
          vec2 dir = normalize(vec2(sin(0.4), cos(0.4)));
          float side = 0.75 + 0.25 * dot(normalize(vec2(vWaxR0.x, vWaxR0.y) + 1e-5), dir);
          vec3 tintW = mix(vec3(1.0, 0.33, 0.05), vec3(1.0, 0.2, 0.03), smoothstep(0.0, 0.03, d));
          diffuseColor.rgb *= mix(1.0, 0.5, smoothstep(0.04, 0.062, d));
          totalEmissiveRadiance += uFlameI * sss * side * 0.38 * tintW;
          // the bright brass dish below throws the flame's light back up the
          // body: a warm, even fill, so the wax reads ivory, not brown
          totalEmissiveRadiance += diffuseColor.rgb * vec3(0.3, 0.2, 0.1) * 0.45 * uFlameI;
        }`)},e}function Pn({low:t=!1,seed:s=3}={}){const e=Ue(s),n=new ie;n.name="candle";const o=et.candleR,c=et.candleH,r=[[0,-6],[o-.3,-6],[o,-4]];for(let I=0;I<=c-4;I+=6)r.push([o+(e()-.5)*.25,I]);r.push([o-.1,c-2.2],[o-.6,c-.6],[o-1.6,c],[o-2.6,c-.6],[o-3.4,c-3.2],[5,c-6.5],[2,c-7.6],[0,c-7.8]);const a=t?32:56,l=Mt(r,a),u=l.attributes.position,d=.4;for(let I=0;I<u.count;I++){const b=u.getX(I),p=u.getZ(I),v=u.getY(I)/L,A=Math.atan2(b,p),B=Math.cos(A-d);if(v>c-12){const C=ve.smoothstep(v,c-12,c)*Math.max(0,B)**3*4.5;u.setY(I,(v-C)*L)}}l.computeVertexNormals(),uo(l,a,r.length);const m=(et.socketTop+c)*L,h=kn(m),f=new N(l,h);f.position.y=et.socketTop*L,f.castShadow=!0,f.receiveShadow=!0,n.add(f);const g=[];for(let I=0;I<4;I++){const b=d+(I-1.5)*.36+(e()-.5)*.12,p=[24,38,30,18][I]+e()*6,v=2.6+e()*.8,A=[[0,-p-.6]];A.push([.5,-p-.45],[.75,-p],[.9,-p*.85]);for(let D=1;D<=6;D++){const O=D/6;A.push([.9+(v-.9)*Math.pow(O,1.6),-p*.85*(1-O)])}A.push([v*.7,.6],[0,1]);const B=12,C=Mt(A,B);C.scale(1,1,.5);const _=C.attributes.position,S=(e()-.5)*1.4;for(let D=0;D<_.count;D++){const O=_.getY(D)/L;_.setX(D,_.getX(D)+Math.sin(O/p*2.6)*S*L)}const F=new Ye().makeRotationY(b).multiply(new Ye().makeTranslation(0,0,(o+.35)*L));C.applyMatrix4(F),C.translate(0,(et.socketTop+c-2.5-e()*3)*L,0),C.computeVertexNormals(),uo(C,B,A.length),g.push(C)}const k=Mt([[0,0],[17.4,0],[17.2,1.4],[15.2,2.6],[12,3],[0,3]],40);k.translate(0,(et.socketTop-2.2)*L,0),g.push(k);const P=Tt(g),i=new N(P,h);i.castShadow=!0,i.receiveShadow=!0,n.add(i);const x=new bo([new ce(0,m-7.5*L,0),new ce(.2*L,m-2*L,0),new ce(.9*L,m+3*L,.2*L),new ce(2.4*L,m+6.6*L,.6*L)]),y=new N(new yo(x,12,.55*L,6),new De({color:788486,roughness:.9}));n.add(y);const T=new N(new It(.9*L,8,6),new St({color:new ne(3.5,.9,.2)}));return T.position.copy(x.getPoint(1)),n.add(T),{group:n,wax:h,topY:m,wickTip:x.getPoint(1).clone()}}const fo=`
  varying vec2 vUv;
  uniform float uLean; uniform float uStretch;
  void main() {
    vUv = uv;
    // Y-locked billboard: the quad always faces the camera around the vertical
    vec3 wpos = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    vec3 toCam = cameraPosition - wpos;
    toCam.y = 0.0;
    vec3 fwd = normalize(toCam);
    vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), fwd));
    vec3 p = position;
    p.y *= uStretch;
    // lean: the top of the flame bends, the base stays on the wick
    p.x += uLean * pow(max(0.0, p.y) / 0.03, 1.6) * 0.004;
    vec3 world = wpos + right * p.x + vec3(0.0, 1.0, 0.0) * p.y;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }`,An=`
  varying vec2 vUv;
  uniform float uTime; uniform float uI; uniform float uFlick;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  // teardrop: round base at y≈0.18, pointed tip at y≈0.95 (uv space)
  float drop(vec2 uv, float w, float base, float tip) {
    float y = (uv.y - base) / (tip - base);
    float x = (uv.x - 0.5) / w;
    float prof = y < 0.0 ? sqrt(max(0.0, 1.0 - y * y * 9.0)) : pow(max(0.0, 1.0 - y), 0.75) * (1.0 - 0.15 * y);
    return clamp(1.0 - abs(x) / max(prof, 0.0001), 0.0, 1.0) * step(-0.34, y) * step(y, 1.0);
  }
  void main() {
    vec2 uv = vUv;
    float n = noise(vec2(uv.x * 5.0, uv.y * 3.0 - uTime * 4.0));
    uv.x += (n - 0.5) * 0.05 * uv.y * (1.0 + uFlick);
    // luminous body (soot incandescence), widest a third of the way up
    float body = drop(uv, 0.21, 0.2, 0.96);
    float bodySoft = smoothstep(0.0, 0.55, body);
    // white-hot inner zone low in the flame
    float core = smoothstep(0.15, 0.9, drop(uv, 0.12, 0.22, 0.62));
    // blue base cup around the wick
    float blueY = smoothstep(0.12, 0.22, uv.y) * (1.0 - smoothstep(0.22, 0.36, uv.y));
    float blue = blueY * smoothstep(0.0, 0.4, drop(uv, 0.2, 0.14, 0.5)) * (1.0 - core);
    // dark zone just above the wick (unburnt vapour)
    float dark = exp(-pow((uv.x - 0.5) / 0.035, 2.0) - pow((uv.y - 0.25) / 0.05, 2.0));
    vec3 orange = vec3(1.0, 0.42, 0.08);
    vec3 yellow = vec3(1.0, 0.78, 0.35);
    vec3 white = vec3(1.0, 0.95, 0.82);
    float tipRed = smoothstep(0.55, 0.95, uv.y);
    vec3 col = mix(yellow, orange, smoothstep(0.0, 0.7, 1.0 - body) * 0.8 + tipRed * 0.5) * bodySoft * 5.0;
    col += white * core * 6.0;
    col += vec3(0.12, 0.2, 1.0) * blue * 2.2;
    col *= 1.0 - dark * 0.55;
    gl_FragColor = vec4(col * uI, 1.0);
  }`,_n=`
  varying vec2 vUv;
  uniform float uI;
  void main() {
    vec2 d = vUv - 0.5;
    d.y *= 0.8;
    float r = length(d) * 2.0;
    float g = exp(-r * r * 7.0) * 0.55 + exp(-r * 3.0) * 0.18;
    g *= smoothstep(1.0, 0.6, r);
    gl_FragColor = vec4(vec3(1.0, 0.55, 0.18) * g * uI, 1.0);
  }`;function Dn(){const t=new ie;t.name="flame";const s={uTime:{value:0},uI:{value:1},uFlick:{value:0},uLean:{value:0},uStretch:{value:1}},e=new ke(.0182,.036,1,6);e.translate(0,.036*.5-.036*.2,0);const n=new Pe({uniforms:s,vertexShader:fo,fragmentShader:An,transparent:!0,depthWrite:!1,blending:Ct}),o=new N(e,n);o.frustumCulled=!1,o.renderOrder=20,t.add(o);const c=new ke(.075,.09);c.translate(0,.014,0);const r=new Pe({uniforms:{uI:{value:.35},uLean:s.uLean,uStretch:{value:1}},vertexShader:fo,fragmentShader:_n,transparent:!0,depthWrite:!1,blending:Ct}),a=new N(c,r);return a.frustumCulled=!1,a.renderOrder=19,t.add(a),{group:t,uniforms:s,halo:r.uniforms,haloMesh:a}}const _e=.001,Gt=(t,s=48)=>new Ge(t.map(([e,n])=>new ae(e*_e,n*_e)),s);function Fn({low:t=!1}={}){const s=new ie;s.name="balance";const e=qe({tarnish:.45,rough:.34}),n=new Ae({color:"#8c8d8f",metalness:1,roughness:.3,envMapIntensity:1}),o=He({clearcoat:.7,rough:.45,darken:.85}),c=new De({color:"#25371f",roughness:.9}),r=t?32:48,a=(C,_,S=!0)=>{const F=new N(C,_);return F.castShadow=S,F.receiveShadow=!0,s.add(F),F},l=.21,u=.096;a(dt(new be(l,.026,u),{seed:41}),o).position.y=.013;const d=a(dt(new be(l+.008,.008,u+.008),{seed:42}),o);d.position.y=.03,a(dt(new be(.1,.016,.002),{seed:43}),o).position.set(0,.0135,u/2+8e-4),a(new It(.003,12,8),e).position.set(0,.0135,u/2+.0035);const f=0,g=a(Gt([[0,34],[22,34],[22,47],[18,49],[19,52],[12,56],[8,60],[7.2,70],[6.6,200],[8.6,204],[6.6,208],[6.2,290],[8.8,294],[9.4,300],[8.8,306],[5.4,310],[5,316],[0,316]],r),e);g.position.x=f;for(const C of[-1,1])a(new be(.002,.03,.007),e).position.set(f+C*.0045,.33,0);const w=new ie;w.position.set(f,.327,0),s.add(w);const k=.13,P=new Xe;P.moveTo(-k,-.0012),P.quadraticCurveTo(0,-.0042,k,-.0012),P.lineTo(k,.0012),P.quadraticCurveTo(0,.0042,-k,.0012),P.closePath();const i=new Ke(P,{depth:.0026,bevelEnabled:!1,curveSegments:16});i.translate(0,0,-.0013);const x=new N(i,n);x.castShadow=!0,w.add(x);const y=new N(new at(.0045,.0045,.006,16).rotateX(Math.PI/2),n);w.add(y);const T=new N(new Qo(.0012,.07,8).translate(0,.035,0),n);w.add(T);const I=[];for(const C of[-1,1]){const _=new bo([new ce(C*(k-.004),0,0),new ce(C*(k+.004),.004,0),new ce(C*(k+.006),.0105,0),new ce(C*(k+.001),.0125,0),new ce(C*(k-.001),.007,0)]),S=new N(new yo(_,16,.0011,6),n);S.castShadow=!0,w.add(S),I.push(new ce(C*(k+.002),.006,0))}const b=Gt([[0,0],[20,.8],[34,3.4],[40,6.6],[41.2,8.2],[40.6,8.6],[39.4,7.4],[33.4,4.2],[20,1.6],[0,.9]],r),p=[],v=.2;for(const C of I){const _=new ie;_.position.set(f+C.x,.327+C.y-v,0);const S=new N(b,e);S.castShadow=!0,S.receiveShadow=!0,_.add(S);for(let F=0;F<3;F++){const D=F/3*Math.PI*2+.4,O=new ce(Math.cos(D)*.0395,.0082,Math.sin(D)*.0395),K=new ce(0,v,0),re=O.distanceTo(K),Z=new at(45e-5,45e-5,re,4),te=new N(Z,c);te.position.copy(O).add(K).multiplyScalar(.5),te.quaternion.setFromUnitVectors(new ce(0,1,0),K.clone().sub(O).normalize()),te.castShadow=!0,_.add(te)}s.add(_),p.push(_)}const A=[[.04,.0345,.03,.011,.0022,.3],[.066,.0345,.016,.009,.0019,-.2],[-.05,.0345,.028,.012,.0024,.9],[-.07,.0345,-.022,.008,.0017,.1]];for(const[C,_,S,F,D,O]of A){const K=a(new be(F,D,F),e);K.position.set(C,_+D/2,S),K.rotation.y=O}return a(Gt([[0,0],[9,0],[9.4,1],[9.4,6],[8.6,6.6],[0,6.6]],24),e).position.set(.075,.0345,-.02),{group:s,beam:w,pans:p,pillarX:f}}function En(t=7){const s=document.createElement("canvas");s.width=s.height=512;const e=s.getContext("2d");let n=t;const o=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="rgb(128,128,128)",e.fillRect(0,0,512,512);for(let r=0;r<500;r++){const a=o()*512,l=o()*512,u=4+o()*26,d=128+(o()-.5)*22,m=e.createRadialGradient(a,l,0,a,l,u);m.addColorStop(0,`rgba(${d},${d},${d},0.35)`),m.addColorStop(1,`rgba(${d},${d},${d},0)`),e.fillStyle=m,e.fillRect(a-u,l-u,2*u,2*u)}for(let r=0;r<2600;r++){const a=40+o()*50;e.fillStyle=`rgba(${a},${a*.9},${a*.8},${.35+o()*.5})`;const l=.4+o()**3*1.6;e.beginPath(),e.arc(o()*512,o()*512,l,0,Math.PI*2),e.fill()}const c=new Fe(s);return c.wrapS=c.wrapT=Lt,c.colorSpace=Rt,c}function Ln({low:t=!1}={}){const s=new ie;s.name="mortar";const e=t?40:72,n=En(),o=new De({color:"#948e82",roughness:.75,bumpMap:n,bumpScale:.5,envMapIntensity:.25});o.userData.uniforms={uSpeck:{value:n}},o.onBeforeCompile=g=>{g.uniforms.uSpeck=o.userData.uniforms.uSpeck,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMoPos; varying vec3 vMoN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMoPos = position; vMoN = normal;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uSpeck; varying vec3 vMoPos; varying vec3 vMoN;`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          float sp = texture2D(uSpeck, vec2(atan(vMoPos.z, vMoPos.x) * 0.07, vMoPos.y) * 5.0).r; // cylindrical, ≈ 0.4 mm per texel
          diffuseColor.rgb *= 0.86 + 0.28 * sp;
          // the working surface of the bowl (inner faces, normals pointing up
          // and inward, below the rim): grey-brown stain of years of grinding
          float r = length(vMoPos.xz);
          vec3 nn = normalize(vMoN);
          float rd = dot(normalize(vec3(vMoPos.x, 0.0, vMoPos.z) + 1e-5), nn);
          float inner = max(step(rd, -0.05), step(0.8, nn.y) * step(0.015, vMoPos.y));
          float stain = inner * smoothstep(0.066, 0.012, r);
          // the unglazed working surface: abraded grey, grinding rings
          float rings = 0.5 + 0.5 * sin(r * 2400.0 + sp * 6.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.5, 0.48, 0.45) * (0.85 + 0.15 * rings), stain);
          // handled foot and rim a little greyer
          diffuseColor.rgb *= 1.0 - 0.08 * smoothstep(0.012, 0.0, vMoPos.y);
        }`)},o.customProgramCacheKey=()=>"shopMortarWare2";const c=[[0,1.2],[30,1.2],[36,0],[41,0],[42.5,1.5],[42,5],[39,7.5],[38,9.5],[41,11],[47,18],[54,28],[59,40],[62,52],[63.3,60],[63.5,63],[65.2,64.2],[66.2,66.4],[65.4,68.6],[63.6,69.4],[63.4,74],[64.4,77.2],[63.8,79.6],[62,80.2],[59.4,79.4],[57.6,74],[55,62],[49.5,47],[41,34],[28,24.5],[14,21.2],[0,20.6]],r=new Ge(c.map(([g,w])=>new ae(g*_e,w*_e)),e);{const g=r.attributes.position;for(let w=0;w<g.count;w++){const k=g.getX(w),P=g.getZ(w),i=g.getY(w)/_e;if(i<50)continue;const x=Math.atan2(P,k),y=Math.exp(-((x/.36)**2))*Math.pow(ve.smoothstep(i,50,80),1.4),T=Math.hypot(k,P),I=T+y*15*_e,b=P*(1-.25*y);g.setXYZ(w,k/T*I,(i-y*3.5)*_e,b/T*I)}r.computeVertexNormals()}const a=new N(r,o);a.castShadow=a.receiveShadow=!0,s.add(a);const l=new N(new Ge([[0,21.4],[22,22.4],[30,25],[0,23.4]].map(([g,w])=>new ae(g*_e,w*_e)),32),new De({color:"#8a6a40",roughness:.95}));s.add(l);const u=o.clone();u.color=new ne("#a29c8e"),u.onBeforeCompile=o.onBeforeCompile,u.customProgramCacheKey=()=>"shopMortarWare2p";const d=new ie,m=new N(new Ge([[0,0],[9,.8],[15,4],[17.4,10],[16.6,18],[12.4,28],[10.2,40],[9.4,60],[9.6,76],[10.6,80],[0,80]].map(([g,w])=>new ae(g*_e,w*_e)),32),u);m.castShadow=!0;const h=new De({color:"#7a5634",roughness:.45,envMapIntensity:.4}),f=new N(new Ge([[0,78],[9.4,78],[9,82],[10.6,85],[8.4,89],[7.8,110],[8.4,128],[9.6,138],[11.2,143],[12,148],[11.4,153],[9,156],[5,158],[0,158.4]].map(([g,w])=>new ae(g*_e,w*_e)),32),h);return f.castShadow=!0,d.add(m,f),d.rotation.set(-.42,0,.62),d.position.set(.006,.024,.004),s.add(d),{group:s}}const Ze=.001,Et=(t,s)=>new Ge(t.map(([e,n])=>new ae(e*Ze,n*Ze)),s),Vt=t=>new Ae({roughness:.3,clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:.6,...t});function Nn(t,s){const e=s,n=Math.round(s*t.height/t.width),o=P=>{const i=document.createElement("canvas");i.width=e,i.height=n;const x=i.getContext("2d",{willReadFrequently:!0});return P&&(x.filter=`blur(${P}px)`),x.drawImage(t,0,0,e,n),[i,x,x.getImageData(0,0,e,n)]},[c,r,a]=o(0),l=o(s/512)[2].data,u=a.data,d=document.createElement("canvas");d.width=e,d.height=n;const m=d.getContext("2d"),h=m.createImageData(e,n),f=h.data,g=(P,i)=>l[(Math.min(n-1,Math.max(0,i))*e+Math.min(e-1,Math.max(0,P)))*4];for(let P=0;P<n;P++)for(let i=0;i<e;i++){const x=(P*e+i)*4,y=Math.min(1,Math.max(0,(u[x]/255-.14)/.4)),T=Math.min(1,u[x+1]/190),I=(g(i+1,P)-g(i-1,P))/90,b=(g(i,P+1)-g(i,P-1))/90,p=1/Math.hypot(I,b,1);f[x]=127.5-I*p*127.5,f[x+1]=127.5+b*p*127.5,f[x+2]=127.5+p*127.5,f[x+3]=255,u[x]=48+40*T,u[x+1]=6+2*T,u[x+2]=5+1*T,u[x+3]=y*245}r.putImageData(a,0,0),m.putImageData(h,0,0);const w=new Fe(c);w.colorSpace=Ve;const k=new Fe(d);return w.anisotropy=k.anisotropy=8,{map:w,normalMap:k}}function Po(t,[s,e,n,o],c,r){const a=new ke(c,r),l=a.attributes.uv;for(let d=0;d<l.count;d++)l.setXY(d,s+l.getX(d)*n,1-e-o+l.getY(d)*o);const u=new N(a,t);return u.receiveShadow=!0,u}const Bn=(t,s,e)=>{const n=new Xe,o=t/2,c=s/2;return n.moveTo(-o+e,-c).lineTo(o-e,-c).lineTo(o,-c+e).lineTo(o,c-e).lineTo(o-e,c).lineTo(-o+e,c).lineTo(-o,c-e).lineTo(-o,-c+e),n.closePath(),n};function On(t){const s=new ie,e=new ie;e.scale.setScalar(Ze),s.add(e);const n=tt(qe({tarnish:.5,rough:.34,repeat:.02,env:2.4}),1.1),o=tt(new Ae({color:"#8d8a86",metalness:1,roughness:.34,envMapIntensity:1.6}),.8),c=new De({color:"#050302",roughness:1,envMapIntensity:0}),r=(i,x)=>{const y=new N(i,x);return y.castShadow=y.receiveShadow=!0,e.add(y),y},a=(i,x,y,T,I,b=.5)=>{const p=new Ke(Bn(i-b*2,x-b*2,y),{depth:I-T-b*2,bevelThickness:b,bevelSize:b,bevelSegments:2});return p.rotateX(-Math.PI/2).translate(0,T+b,0),r(p,n)};a(57,47,10,0,15),a(59,49,10.5,15,17.2,.8),a(56,46,10,17.2,18.2,.2),a(59,49,10.5,18.2,20.2,.8),a(57,47,10,20.2,39),r(Et([[0,0],[6,0],[6.4,1],[4,2.4],[3.2,5],[3.6,8],[8.4,9.4],[10,10.2],[10.2,11.6],[9,12.6],[6,12.2],[3,12.6],[0,12.8]],40).scale(1e3,1e3,1e3),n).position.set(9,39,4);const l=r(Et([[0,0],[2.4,0],[2.4,3.4],[5.6,4],[6.2,5],[5.8,6.4],[3.4,7.2],[0,7.4]],32).scale(1e3,1e3,1e3),n);l.rotation.z=Math.PI/2,l.position.set(-28.4,30,4),r(new be(24,.3,4.6),c).position.set(-10,39.05,-10);const u=new Xe;u.moveTo(-2.6,0),u.bezierCurveTo(-5,12,-8,16,-6.4,24).bezierCurveTo(-6,28,-8.6,31,-11.6,32.4),u.quadraticCurveTo(-9,34.4,-5.6,31.6),u.bezierCurveTo(-1.4,27,-3.4,18,.4,10).quadraticCurveTo(2.2,5,2.8,0),r(new Ke(u,{depth:2.6,bevelThickness:.4,bevelSize:.4,bevelSegments:2,curveSegments:14}).translate(-14,38,-11.3),o);for(const[i,x,y,T]of[[-14,29,23.5,0],[14,29,23.5,0],[0,8,23.5,0],[-14,29,-23.5,Math.PI],[14,29,-23.5,Math.PI],[28.5,29,0,Math.PI/2]]){const I=new ie,b=new N(new at(2.3,2.3,.6,24).rotateX(Math.PI/2),o),p=new N(new be(4.2,.6,.1),c);p.position.z=.32,p.rotation.z=b.rotation.z=i*.07+.5,I.add(b,p),I.position.set(i,x,y),I.rotation.y=T,e.add(I)}const d=document.createElement("canvas");d.width=d.height=128;const m=d.getContext("2d");m.fillStyle="#a9a49c",m.fillRect(0,0,128,128);for(let i=0;i<60;i++)m.fillStyle=`rgba(${i%2?"255,250,240":"40,30,24"},0.07)`,m.fillRect(0,i*37%128,128,1);for(let i=0;i<26;i++){const x=i*53%128,y=34+i*29%50,T=m.createLinearGradient(0,128,0,128-y);T.addColorStop(0,"rgba(82,6,5,0.95)"),T.addColorStop(.7,"rgba(96,8,6,0.7)"),T.addColorStop(1,"rgba(96,8,6,0)"),m.fillStyle=T,m.fillRect(x-7,128-y,15,y)}const h=new Fe(d);h.colorSpace=Ve;const f=new Ae({map:h,metalness:.55,roughness:.32,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:1.4}),g=new Xe;g.moveTo(-6,1),g.bezierCurveTo(-5.8,-5,-2.7,-8.6,.6,-8.6).bezierCurveTo(3.6,-8.6,5.6,-4,5.8,1),g.closePath();const w=new Ke(g,{depth:.36,bevelThickness:.12,bevelSize:.12,bevelSegments:1,curveSegments:14}),k=w.attributes.uv,P=w.attributes.position;for(let i=0;i<k.count;i++)k.setXY(i,(P.getX(i)+6)/12,(P.getY(i)+8.8)/9.9);for(const i of[-1,1])for(let x=0;x<6;x++){const y=(x-2.5)*6.1+(x<3?-1.6:1.6);r(new be(1.3,.2,18),c).position.set(y,-.06,i*10.6);const T=r(w.clone(),f);T.rotation.y=-Math.PI/2,T.position.set(y+.18,0,i*10.6+(x%2?1.6:-1.6))}if(t){const i=Po(t,[.52,.2,.17,.26],48,40);i.rotation.x=Math.PI/2,i.position.y=-.14,e.add(i)}return e.rotation.x=-Math.PI/2,e.position.y=24.5*Ze,s}function Gn(){const s=104*Math.PI/180,e=96,n=56,o=[],c=[],r=[];for(let m=0;m<=n;m++)for(let h=0;h<=e;h++){const f=h/e*Math.PI*2,g=s*(.9+.1*Math.cos(f)-.05*Math.cos(2*f+.6)),w=m/n*g,k=w*180/Math.PI,P=12.4+1.15*(1-ve.smoothstep(k,8,36)),i=Math.sin(w)*P;o.push(Math.cos(f)*i*1.05,Math.cos(w)*P,-Math.sin(f)*i*.97);const x=w/s*.5;c.push(.5+Math.cos(f)*x,.5+Math.sin(f)*x)}for(let m=0;m<n;m++)for(let h=0;h<e;h++){const f=m*(e+1)+h;r.push(f,f+e+1,f+1,f+1,f+e+1,f+e+2)}const a=new So;a.setAttribute("position",new co(o,3)),a.setAttribute("uv",new co(c,2)),a.setIndex(r),a.computeVertexNormals();const l=new Ae({map:ze("img/eye.jpg",{srgb:!0,wrap:en}),color:"#a39b90",roughness:.3,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.2,side:$t}),u=new N(a,l);u.castShadow=u.receiveShadow=!0,u.scale.setScalar(Ze);const d=new ie;return d.add(u),{group:d,mesh:u}}function zn(t){const s=new ie,e=tt(qe({tarnish:0,rough:.4,repeat:2,env:1.5}),.7);e.color.set("#8b8883");const n=t?48:80,o=[[0,1.4],[24,1.4],[27,0],[31,0],[33,2],[44,8],[52,18],[55,30],[55.6,37],[58,38],[59.2,39.4],[58.4,40.8],[54,40.6]];for(let m=36;m>=12;m-=4){const h=53.6*Math.sqrt(1-((38-m)/37)**2*.72);o.push([h,m+1],[h-.5,m+.5],[h,m])}o.push([40,8],[28,4.4],[0,4]);const c=(m,h)=>{const f=new N(m,h);return f.castShadow=f.receiveShadow=!0,s.add(f),f};c(Et(o,n),e);const r=new Xe;r.moveTo(0,-17).bezierCurveTo(8,-19,12,-14,17,-15).bezierCurveTo(27,-15,33,-8,34,0),r.bezierCurveTo(33,8,27,15,17,15).bezierCurveTo(12,14,8,19,0,17),r.closePath();const a=(m,h,f)=>r.holes.push(new wo().absarc(m,h,f,0,Math.PI*2,!0));a(25,0,4.2),a(14,7.4,3),a(14,-7.4,3),a(13,0,2);const l=new Ke(r,{depth:1.8,bevelThickness:.5,bevelSize:.5,bevelSegments:2,curveSegments:18});l.rotateX(Math.PI/2).translate(56,40.2,0).scale(Ze,Ze,Ze),c(l,e);const u=c(new Jo(.0468,n).rotateX(-Math.PI/2),Vt({color:"#5c0604",roughness:.16,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.4}));u.position.y=.0165,u.castShadow=!1;const d=c(Et([[46.8,16.4],[49.4,19.6],[49.6,19.6]],n),Vt({color:"#2c0503",side:$t}));return d.castShadow=!1,s}function Un({low:t=!1,top:s}){const e=new ie;e.name="grim-props";const n=Vt({color:"#c9b9b9",transparent:!0,depthWrite:!1,normalScale:new ae(1,1),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});n.visible=!1;const o=On(n);o.position.set(.178,s,-.03),o.rotation.y=-.8,e.add(o);const c=zn(t);c.position.set(.285,s,-.135),c.rotation.y=-.5,e.add(c);const r=Gn();r.mesh.rotation.set(.5,.35,.16),r.group.position.set(.106,0,.022),r.group.updateMatrixWorld(!0),r.group.position.y=s-new xo().setFromObject(r.group,!0).min.y,e.add(r.group);const a=(u,d,m,h,f,g)=>{const w=Po(n,u,d,m);w.rotation.set(-Math.PI/2,0,g),w.position.set(h,s+25e-5,f),w.renderOrder=1,e.add(w)};a([.4,0,.6,.72],.27,.216,.135,.04,.12),a([.02,.24,.34,.32],.15,.094,-.02,.165,.5);const l=bn("img/blood.jpg").then(u=>{u&&(Object.assign(n,Nn(u,t?1024:2048)),n.visible=!0,n.needsUpdate=!0)});return{group:e,ready:l}}const ge=.001,Wn=(t,s)=>new ae(t*ge,s*ge),Ee={narrow:{D:88,outer:[[0,1.6],[20,.7],[37,0],[41.4,.4],[43.5,2.1],[44,5],[44,168],[43.6,174],[42.3,180],[39.8,185.5],[36,190],[31,193.6],[26,196],[22,197.8],[19.6,199.4],[18.7,201],[18.5,203],[18.5,219.5],[19.6,220.8],[23.4,221.4],[25.2,222.8],[25.7,225.4],[25.3,228],[24,229.6],[21,230.2],[15,230.2],[13.4,229.4]],inner:[[13,227.5],[12.8,206],[13.6,200],[17.5,196.6],[23,193.4],[28,190.8],[33,187.2],[36.8,183],[39.3,177.5],[40.6,171],[41,165],[41,13],[40.3,10.3],[37.6,8.6],[20,8.9],[0,9.6]],wallTop:165,innerR:41,baseIn:9.6,label:{y0:92,y1:142,arc:.9},stopper:"disc",lipTop:230.2,bore:12.8},wide:{D:88,outer:[[0,1.6],[20,.7],[37,0],[41.4,.4],[43.5,2.1],[44,5],[44,150],[43.4,156],[41.6,160.6],[38.6,164],[35.6,166],[33.6,167.6],[33,169.5],[33,176],[34,177.2],[36.2,177.8],[37.4,179.2],[37.5,181.6],[36.6,183.4],[34.8,184],[30,184],[28.6,183.2]],inner:[[28.4,181],[28.2,168],[30,164.6],[34.5,162],[38.6,158.4],[40.6,154],[41,148],[41,13],[40.3,10.3],[37.6,8.6],[20,8.9],[0,9.6]],wallTop:150,innerR:41,baseIn:9.6,label:{y0:74,y1:122,arc:.92},stopper:"mushroom",lipTop:184,bore:28.2},poison:{D:72,ribs:28,outer:[[0,1.4],[16,.6],[30,0],[34,.4],[35.6,2],[36,5],[36,118],[35.4,124],[33.6,129],[30.4,133],[26,136],[21,138],[17.2,139.4],[15.6,141],[15.4,143],[15.4,152],[16.4,153.2],[19.4,153.8],[20.8,155.2],[21,157.6],[20.4,159.4],[18.6,160],[14,160],[11.6,159.2]],inner:[[11.2,157],[11,144],[12,139],[16,135.6],[21,133],[26.4,129.8],[30.4,125.8],[32.6,120],[33.2,114],[33.2,12],[32.6,9.6],[30.6,8],[16,8.3],[0,9]],wallTop:114,innerR:33.2,baseIn:9,label:{y0:56,y1:90,arc:.95},stopper:"block",lipTop:160,bore:11}};function We(t,s){return new Ge(t.map(([e,n])=>Wn(e,n)),s)}function Ao(t,s=48,{ribSegs:e=6}={}){var r;const n=Ee[t],o=[...n.outer,...n.inner];let c=We(o,n.ribs?n.ribs*e:s);if(n.ribs){const a=c.attributes.position,l=((r=n.outer.find(([,d])=>d>n.wallTop+15))==null?void 0:r[1])??n.wallTop+20,u=1.9;for(let d=0;d<a.count;d++){const m=a.getX(d),h=a.getZ(d),f=a.getY(d)/ge,g=Math.hypot(m,h);if(g<(n.innerR+1.2)*ge||f<4||f>l)continue;const w=Math.atan2(h,m),k=f<n.wallTop+2?ve.smoothstep(f,4,10):1-ve.smoothstep(f,n.wallTop,l);let P=w/(Math.PI*2)*n.ribs+.5;P-=Math.floor(P);const i=Math.sqrt(Math.max(0,1-(2*P-1)**2)),x=g-u*ge*(1-i)*k;a.setX(d,m/g*x),a.setZ(d,h/g*x)}c.computeVertexNormals()}return c}function _o(t,s,e=40){const n=Ee[t],o=n.innerR-.25,c=n.baseIn+.3,r=Math.min(n.wallTop-2,c+s),a=[[0,c],[o-4,c-.6],[o-.8,c+.8],[o,c+2.5],[o,r+1.1],[o-.4,r+.45],[o-1.2,r+.15],[o-3,r+.02],[0,r]];return We(a,e)}function Do(t,s,e=40){const n=Ee[t],o=n.innerR-.25,c=n.baseIn+.3,r=Math.min(n.wallTop-2,c+s);return We([[o,r+1.1],[o-.4,r+.45],[o-1.2,r+.15],[o-3,r+.02],[0,r]],e)}function Fo({color:t="#ffc070",intensity:s=.5}={}){return new Pe({uniforms:{uCol:qt,uTint:{value:new ne(t)},uI:{value:s}},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying float vR;
      void main() {
        #ifdef USE_INSTANCING
          mat4 im = instanceMatrix;
        #else
          mat4 im = mat4(1.0);
        #endif
        vR = length(position.xz);
        vec4 mv = viewMatrix * modelMatrix * im * vec4(position, 1.0);
        vN = normalize(normalMatrix * mat3(im) * normal);
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uCol; uniform vec3 uTint; uniform float uI;
      varying vec3 vN; varying vec3 vV; varying float vR;
      void main() {
        float nv = abs(dot(normalize(vN), normalize(vV)));
        // from below (normal away from the eye) the surface mirrors the lit glass
        float below = step(dot(normalize(vN), normalize(vV)), 0.0);
        float k = mix(0.35, 1.0, below) * (0.25 + 0.75 * pow(1.0 - nv, 2.0));
        gl_FragColor = vec4(uTint * length(uCol) * 0.6 * k * uI, 1.0);
      }`,side:$t,transparent:!0,depthWrite:!1,blending:Ct})}function Yn(t,s,e=40,n=1){const o=Ee[t],c=o.innerR-.3,r=o.baseIn+.3,a=Math.min(o.wallTop-4,r+s),l=[[0,r],[c-2,r-.4],[c,r+2],[c,a-2],[c-3,a+.6],[c*.6,a+3],[c*.25,a+4.2],[0,a+4.4]],u=We(l,e),d=u.attributes.position,h=(Ue(n)()-.5)*6;for(let f=0;f<d.count;f++){const g=d.getY(f)/ge;g>a-2.5&&d.setY(f,(g+d.getX(f)/ge/c*h*.5)*ge)}return u.computeVertexNormals(),u}function Eo(t,s=40){const e=Ee[t],n=e.lipTop;let o,c;e.stopper==="disc"?(o=[[12.4,n-.6],[13.6,n+.3],[11,n+1.8],[8.2,n+4.2],[6.8,n+7.5],[7.2,n+10.2],[9.5,n+11.6],[21.5,n+12.2],[24.2,n+12.8],[25.2,n+14.4],[24.8,n+16.4],[23,n+17.3],[0,n+17.4]],c=[[0,n-25],[10.4,n-24.6],[11.6,n-23],[12.7,n-1],[12.4,n-.6]]):e.stopper==="mushroom"?(o=[[28,n-.5],[29.4,n+.4],[31,n+1.4],[35.5,n+2.6],[37.6,n+4.4],[37.8,n+7],[36.4,n+9.6],[31,n+12.2],[20,n+13.8],[0,n+14.2]],c=[[0,n-16],[26.5,n-15.6],[27.6,n-14],[28.1,n-1],[28,n-.5]]):(o=[[10.6,n-.5],[12.6,n+.5],[12.2,n+2],[10.4,n+3.2],[9.6,n+3.6]],c=[[0,n-18],[9.4,n-17.5],[10.4,n-16],[10.9,n-1],[10.6,n-.5]]);const r=We([[0,n-.6],...o],s);let a=r;if(e.stopper==="block"){const l=new be(18*ge,15*ge,18*ge,3,3,3),u=l.attributes.position;for(let m=0;m<u.count;m++){const h=new ce().fromBufferAttribute(u,m),f=new ce(9*ge,7.5*ge,9*ge),g=h.clone().clamp(f.clone().multiplyScalar(-.78),f.clone().multiplyScalar(.78)),w=h.clone().sub(g);w.length()>0&&w.setLength(Math.min(w.length(),.22*9*ge*1.6)),u.setXYZ(m,g.x+w.x,g.y+w.y,g.z+w.z)}l.deleteAttribute("uv"),l.computeVertexNormals(),l.translate(0,(n+3+7.5)*ge,0),l.rotateY(Math.PI/4+.15);const d=r.toNonIndexed();d.deleteAttribute("uv"),a=Tt([d,l.toNonIndexed()])}return{top:a,plug:We(c,Math.min(32,s))}}function Lo(t){const s=Ee[t],e=(s.D/2+.45)*ge,o=s.label.arc*s.D*ge/e,c=(s.label.y1-s.label.y0)*ge,r=new at(e,e,c,24,1,!0,-o/2,o);return r.translate(0,(s.label.y0+s.label.y1)/2*ge,0),r}const qt={value:new ne(1,.62,.32)},No=`
float shopGraze(vec3 n, vec3 v) { return pow(1.0 - clamp(abs(dot(n, v)), 0.0, 1.0), 2.2); }
`;function ot({tint:t="#e9f1ea",edge:s=.45,dust:e=0,volume:n=0,ribs:o=0,ribY:c=[0,0],ribDepth:r=1.6,fadeTop:a=0,fadeW:l=.0015,baseY:u=0}={}){return new Pe({uniforms:{uTint:{value:new ne(t)},uEdge:{value:s},uDust:{value:e},uVolume:{value:n},uRibs:{value:o},uRibY:{value:new ae(...c)},uRibDepth:{value:r},uFadeTop:{value:a},uFadeW:{value:l},uBaseY:{value:u}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vN; varying vec3 vV; varying vec3 vWN;
      varying vec3 vIC; varying vec3 vObj; varying float vSy;
      void main() {
        vObj = position;
        vec3 transformed = position;
        vec3 objectNormal = normal;
        #ifdef USE_INSTANCING
          mat4 im = instanceMatrix;
        #else
          mat4 im = mat4(1.0);
        #endif
        // (three defines USE_INSTANCING_COLOR only in the vertex stage; the
        // fragment stage gets USE_COLOR, so pass the colour unconditionally)
        #ifdef USE_INSTANCING_COLOR
          vIC = instanceColor;
        #else
          vIC = vec3(1.0);
        #endif
        vec4 wp = modelMatrix * im * vec4(transformed, 1.0);
        vec4 mv = viewMatrix * wp;
        vN = normalize(normalMatrix * mat3(im) * objectNormal);
        vWN = normalize(mat3(modelMatrix) * mat3(im) * objectNormal);
        vV = -mv.xyz;
        vSy = length((modelMatrix * im)[1].xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      uniform vec3 uTint; uniform float uEdge; uniform float uDust; uniform float uVolume;
      uniform float uRibs; uniform vec2 uRibY; uniform float uRibDepth; uniform float uFadeTop; uniform float uFadeW; uniform float uBaseY;
      varying vec3 vN; varying vec3 vV; varying vec3 vWN;
      varying vec3 vIC; varying vec3 vObj; varying float vSy;
      ${No}
      void main() {
        #include <logdepthbuf_fragment>
        vec3 tint = uTint * vIC;
        // Beer-Lambert: two walls; through the middle of a liquid volume the
        // chord is longest (deep colour), thin toward its sides
        float nv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float path = mix(1.0 + 0.6 * (1.0 - nv), 0.25 + 1.75 * nv, uVolume);
        // ribbed (poison) glass: in each groove the light crosses more glass
        // at a steeper angle: a dark valley between two bright crests
        if (uRibs > 0.0) {
          float a = atan(vObj.z, vObj.x);
          float ph = fract(a / 6.2831853 * uRibs + 0.5);
          float ridge = sqrt(max(0.0, 1.0 - (2.0 * ph - 1.0) * (2.0 * ph - 1.0)));
          float inBody = smoothstep(uRibY.x, uRibY.x + 0.004, vObj.y) * (1.0 - smoothstep(uRibY.y - 0.012, uRibY.y, vObj.y));
          path *= 1.0 + inBody * pow(1.0 - ridge, 1.5) * uRibDepth * (0.4 + 0.6 * nv);
        }
        // the thick, uneven base: the light crosses 8-9 mm of glass sideways,
        // a dark band (green-black on the poison rounds), not a glowing ring
        if (uBaseY > 0.0) path *= 1.0 + 3.5 * smoothstep(uBaseY, uBaseY * 0.45, vObj.y);
        vec3 t = pow(clamp(tint, 0.001, 1.0), vec3(path));
        // thick glass at the silhouette: the outer ≈ 8 % of the radius bends
        // the light of the dark room into the lens, a dark refracting edge
        // (no bright outline: the room around a shelf is dark)
        float band = 1.0 - smoothstep(0.2, 0.42, nv);
        t *= 1.0 - uEdge * band * (1.0 - uVolume);
        // a film of dust on upward faces scatters a little light back
        float dust = uDust * smoothstep(0.35, 0.95, vWN.y);
        t = mix(t, vec3(0.7), dust * 0.4);
        // liquid: the top edge melts over ≈ 1.5 mm (meniscus, not a cut line)
        if (uFadeTop > 0.0) t = mix(vec3(1.0), t, smoothstep(uFadeTop, uFadeTop - uFadeW / max(vSy, 1e-3), vObj.y));
        gl_FragColor = vec4(t, 1.0);
      }`,transparent:!0,depthWrite:!1,blending:Co,blendSrc:on,blendDst:tn,blendEquation:Mo})}function nt({roughness:t=.035,env:s=1,dust:e=0,wave:n=.35,frost:o=0,color:c="#ffffff",glint:r=1,rim:a=0,body:l=0,bodyColor:u="#ffffff",streak:d=0,streakW:m=.05,baseY:h=0,base:f=0,ribs:g=0,ribY:w=[0,0],crest:k=0,veil:P=0}={}){const i=new Ae({color:c,roughness:t,metalness:0,ior:1.53,specularIntensity:1,envMapIntensity:s,transparent:!0,depthWrite:!1,blending:Co,blendSrc:an,blendDst:nn,blendEquation:Mo});return i.userData.uniforms={uDust:{value:e},uWave:{value:n},uFrost:{value:o},uGlint:{value:r},uRim:{value:a},uRimCol:qt,uBody:{value:l},uBodyCol:{value:new ne(u)},uStreak:{value:d},uStreakW:{value:m},uBaseY:{value:h},uBase:{value:f},uRibs:{value:g},uRibY:{value:new ae(...w)},uCrest:{value:k},uVeil:{value:P}},i.onBeforeCompile=x=>{Object.assign(x.uniforms,i.userData.uniforms),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vShopObj; varying vec3 vShopWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShopObj = position;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
        #ifdef USE_INSTANCING
          vShopWN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);
        #else
          vShopWN = normalize(mat3(modelMatrix) * objectNormal);
        #endif`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uDust; uniform float uWave; uniform float uFrost; uniform float uGlint; uniform float uRim; uniform vec3 uRimCol; uniform float uBody; uniform vec3 uBodyCol;
        uniform float uStreak; uniform float uStreakW; uniform float uBaseY; uniform float uBase; uniform float uRibs; uniform vec2 uRibY; uniform float uCrest; uniform float uVeil;
        varying vec3 vShopObj; varying vec3 vShopWN;
        ${No}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // hand-blown waviness: slow ripples around the body
          float a = atan(vShopObj.z, vShopObj.x);
          float w = sin(vShopObj.y * 210.0 + sin(a * 3.0) * 2.0) * 0.6 + sin(vShopObj.y * 470.0 + a * 5.0) * 0.4;
          normal = normalize(normal + uWave * 0.035 * w * vec3(0.0, 1.0, 0.0));
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float shopDust = uDust * smoothstep(0.35, 0.95, vShopWN.y);
        roughnessFactor = mix(roughnessFactor, 0.75, max(shopDust, uFrost));`).replace("#include <opaque_fragment>",`{
          float g = shopGraze(normal, normalize(vViewPosition));
          vec3 spec = reflectedLight.directSpecular * uGlint + reflectedLight.indirectSpecular;
          vec3 diff = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
          // dust and frost are diffuse scatterers; clean glass has no body colour
          float scat = max(shopDust * 0.55, uFrost * 0.6);
          float a = clamp(scat + g * 0.12, 0.0, 1.0);
          // thick glass bends the light of the room around its silhouette: a
          // thin bright edge line (cheap stand-in for the refracted rim)
          float rimL = pow(g, 3.0) * uRim;
          // thick coloured glass lit from the side glows in its own colour
          // (light scattered and internally reflected in the wall and ribs)
          vec3 bodyL = uBodyCol * diff * uBody;
          // the two vertical highlights of a cylinder (Beamish rounds): at
          // ±0.6 of the radius the wall reflects the lit room to either side
          // of the lens. Sampled from the room capture (the gas lamps, the
          // window), with the gas colour as a floor so they never vanish.
          float wallK = 1.0 - smoothstep(0.22, 0.5, abs(vShopWN.y));
          vec3 vn = normalize(normal);
          // (outer wall only: the inner far wall would double each line)
          float outer = step(0.0, dot(vShopObj.xz, vShopWN.xz));
          float streak = exp(-pow((abs(vn.x) - 0.6) / uStreakW, 2.0)) * wallK * step(0.0, vn.z) * outer;
          vec3 streakC = uRimCol * 0.22;
          #ifdef ENVMAP_TYPE_CUBE_UV
            vec3 sdir = normalize(vec3(sign(vn.x) * 0.75, 0.35, 0.55));
            streakC = max(streakC, textureCubeUV(envMap, envMapRotation * sdir, 0.2).rgb * envMapIntensity * 1.5);
          #endif
          vec3 streakL = streakC * streak * uStreak;
          // thick base: light entering the 4-9 mm base is trapped and glows
          float baseK = uBaseY > 0.0 ? smoothstep(uBaseY, uBaseY * 0.35, vShopObj.y) * smoothstep(0.0, 0.001, vShopObj.y) : 0.0;
          vec3 baseL = uRimCol * baseK * uBase * (0.4 + 0.6 * wallK);
          // ribs: every crest carries its own thin line of light
          vec3 crestL = vec3(0.0);
          if (uRibs > 0.0) {
            float ra = atan(vShopObj.z, vShopObj.x);
            float ph = fract(ra / 6.2831853 * uRibs + 0.5);
            float ridge = sqrt(max(0.0, 1.0 - (2.0 * ph - 1.0) * (2.0 * ph - 1.0)));
            float inBody = smoothstep(uRibY.x, uRibY.x + 0.004, vShopObj.y) * (1.0 - smoothstep(uRibY.y - 0.012, uRibY.y, vShopObj.y));
            float face = smoothstep(0.1, 0.5, abs(vn.z));
            // light that crossed the emerald: the crest lines are green, a
            // little paler where the surface reflection adds to them
            // only real light draws a crest: the candle and the room (diffuse
            // and specular at this pixel), so the crests on the lit side
            // carry lines that fade to nothing round the far side; the
            // hand-blown waviness breaks each line along its length
            vec3 lum = reflectedLight.directDiffuse * 0.9 + reflectedLight.directSpecular * uGlint * 0.5;
            float brk = 0.45 + 0.55 * smoothstep(-0.6, 0.8, sin(vShopObj.y * 160.0 + ra * 7.0 + sin(vShopObj.y * 57.0) * 2.0));
            crestL = mix(uBodyCol * 2.2, vec3(1.0), 0.12) * dot(lum, vec3(0.333)) * pow(ridge, 6.0) * inBody * face * brk * uCrest;
          }
          // ribbed glass smears what is behind it into vertical streaks: a
          // veil of the glass's own (lit) colour hides the crisp background
          vec3 veilL = uBodyCol * (diff * 0.3 + uRimCol * 0.04) * uVeil;
          a = clamp(a + uVeil, 0.0, 1.0);
          gl_FragColor = vec4(spec * (1.0 - scat * 0.6) + diff * scat + uRimCol * rimL + bodyL + streakL + baseL + crestL + veilL, a);
        }`)},i.customProgramCacheKey=()=>"shopGlassSurface7",i}function Vn({color:t="#3b1a08",distance:s=.03,roughness:e=.02}={}){return new Ae({color:"#ffffff",roughness:e,metalness:0,transmission:1,thickness:.06,ior:1.36,attenuationColor:new ne(t),attenuationDistance:s,specularIntensity:1,envMapIntensity:1})}const jn=["TR. ZINGIB. F.","AMMON. BROMID.","M. SENNÆ C.","CARBO LIGNI","AC. SULPH. D.","TR. OPII","TR. CAMPH. CO.","SYR. SCILLÆ","OL. RICINI","TR. RHEI","AQ. MENTH. PIP.","LIQ. AMMON. ACET.","SP. ÆTH. NIT.","PULV. IPECAC.","POT. BROM.","TR. BELLADON.","EXT. TARAX.","UNG. ZINCI","CONF. ROSÆ"],$n=["TR. ACONITI","BELLADONNA","HYOSCYAMUS","LIQ. ARSENIC.","TR. NUC. VOM.","HYD. PERCHLOR."],bt=512,yt=288,gt=4;function zt(t,s,e,n,o,c){t.beginPath(),t.moveTo(s+c,e),t.arcTo(s+n,e,s+n,e+o,c),t.arcTo(s+n,e+o,s,e+o,c),t.arcTo(s,e+o,s,e,c),t.arcTo(s,e,s+n,e,c),t.closePath()}function Hn(t,s,e,n,o){const c=t.createLinearGradient(s,e,s+n*.3,e+o);return c.addColorStop(0,"#8a6a2c"),c.addColorStop(.3,"#e2c27a"),c.addColorStop(.5,"#b68f45"),c.addColorStop(.75,"#d9b56a"),c.addColorStop(1,"#7c5c24"),c}function qn(t,s,e,n,o,c){const r=bt,a=yt,l=6;t.save(),t.translate(s,e),zt(t,l,l,r-l*2,a-l*2,14),t.fillStyle=Hn(t,0,0,r,a),t.fill(),t.lineWidth=2,t.strokeStyle="#3a2a12",t.stroke(),zt(t,l+13,l+13,r-(l+13)*2,a-(l+13)*2,8),t.lineWidth=3,t.strokeStyle=o==="cream"?"#b23a1e":"#d8b468",t.stroke(),zt(t,l+18,l+18,r-(l+18)*2,a-(l+18)*2,6);const u=l+18,d=l+18,m=r-u*2,h=a-d*2;if(o==="cream"){const y=t.createRadialGradient(r*.45,a*.45,10,r/2,a/2,r*.6);y.addColorStop(0,"#f4efe2"),y.addColorStop(1,"#e4d8bd"),t.fillStyle=y}else{const y=t.createRadialGradient(r*.45,a*.45,10,r/2,a/2,r*.6);y.addColorStop(0,"#b42222"),y.addColorStop(1,"#9a1616"),t.fillStyle=y}t.fill(),t.save(),t.clip();for(let y=0;y<26;y++){const T=u+c()*m,I=d+c()*h,b=2+c()*10;t.fillStyle=o==="cream"?`rgba(150,110,50,${.04+c()*.08})`:`rgba(40,0,0,${.05+c()*.1})`,t.beginPath(),t.arc(T,I,b,0,Math.PI*2),t.fill()}const f=t.createLinearGradient(0,d+h*.6,0,d+h);f.addColorStop(0,"rgba(90,60,20,0)"),f.addColorStop(1,"rgba(90,60,20,0.16)"),t.fillStyle=f,t.fillRect(u,d,m,h),t.restore();const g=m-40;let w=82;t.font=`${w}px ShopDidot, 'GFS Didot', Didot, 'Bodoni 72', serif`;const k=.78;let P=t.measureText(n).width*k;P>g&&(w*=g/P,t.font=`${w}px ShopDidot, 'GFS Didot', Didot, 'Bodoni 72', serif`,P=t.measureText(n).width*k);const i=a/2+w*.34,x=(y,T,I,b)=>{t.save(),t.translate(r/2+y,i+T),t.scale(k,1),t.textAlign="center",b&&(t.lineWidth=b,t.strokeStyle=I,t.strokeText(n,0,0)),t.fillStyle=I,t.fillText(n,0,0),t.restore()};if(o==="cream"?(x(3.5,3.5,"#b8913f",1.5),x(0,0,"#151210",1.2)):(x(3,3,"#2a0606",1.2),x(0,0,"#ecd8a2",.8)),o==="cream"){const y=(b,p,v,A,B,C)=>{for(const[_,S]of[["#b8913f",2.5],["#151210",0]])t.fillStyle=_,t.beginPath(),t.moveTo(b+S,p+S),t.quadraticCurveTo((b+v)/2+S,p+B+S,v+S,A+S),t.quadraticCurveTo((b+v)/2+S,p+B+C+S,b+S,p+S),t.fill()},T=i-w*.95,I=i+w*.42;y(r*.22,T+4,r*.62,T-6,-12,7),y(r*.36,T+16,r*.8,T+8,-10,6),y(r*.2,I+10,r*.64,I+18,14,6),y(r*.52,I+2,r*.78,I-8,12,6)}else t.font=`${Math.round(w*.3)}px ShopDidot, serif`,t.fillStyle="#d8b468",t.textAlign="center",t.fillText("POISON",r/2,a-34);t.restore()}function Xn(){const t=[...jn.map(c=>({t:c,k:"cream"})),...$n.map(c=>({t:c,k:"poison"}))],s=document.createElement("canvas");s.width=bt*gt,s.height=2048;const e=new Fe(s);e.colorSpace=Ve,e.anisotropy=8;const n=t.map((c,r)=>{const a=r%gt*bt,l=Math.floor(r/gt)*yt;return{text:c.t,kind:c.k,rect:[a/s.width,1-(l+yt)/s.height,bt/s.width,yt/s.height]}}),o=()=>{const c=s.getContext("2d");c.clearRect(0,0,s.width,s.height);const r=Ue(77);t.forEach((a,l)=>qn(c,l%gt*bt,Math.floor(l/gt)*yt,a.t,a.k,r)),e.needsUpdate=!0};return o(),{texture:e,cells:n,redraw:o,byText:c=>n.find(r=>r.text===c)}}function Bo(t,{rect:s=null}={}){const e=new Ae({map:t.texture,roughness:.7,metalness:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1});return e.userData.rect={value:new rn(...s||[0,0,1,1])},e.onBeforeCompile=n=>{n.uniforms.uRect=e.userData.rect,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uRect;
#ifdef USE_INSTANCING
attribute vec4 aCell;
#endif`).replace("#include <uv_vertex>",`#include <uv_vertex>
        #ifdef USE_INSTANCING
          vMapUv = aCell.xy + vMapUv * aCell.zw;
        #else
          vMapUv = uRect.xy + vMapUv * uRect.zw;
        #endif`)},e.customProgramCacheKey=()=>"shopLabel",e}const po=[[0,6],[60,3],[120,0],[170,8],[205,28],[232,60],[247,110],[250,165],[246,225],[232,285],[208,340],[176,392],[138,440],[100,484],[70,522],[54,560],[46,610],[42,690],[40,770],[41.5,800],[47,814],[52,826],[51,840],[46,848],[36,850]];function Kn(){const t=We(po,64),s=po.filter(([,l])=>l<=540).map(([l,u])=>[Math.max(0,l-6),Math.max(10,u+(u<20?6:0))]);s[0]=[0,12];const e=540,n=64,o=We([...s,[n-6,e],[n-7,e+1.5],[0,e]],48),r=We([[0,-70],[34,-68],[36,-10],[40,0],[50,8],[46,20],[26,34],[22,60],[32,80],[48,112],[50,150],[44,190],[34,240],[22,300],[11,360],[4,400],[0,420]],8).toNonIndexed();r.computeVertexNormals(),r.translate(0,.85,0);const a=We([[0,-85],[160,-85],[161,-70],[154,-62],[158,-52],[148,-40],[128,-30],[118,-16],[112,-2],[0,0]].map(([l,u])=>[l,u]),48);return{shell:t,liquid:o,stopper:r,stand:a}}function ho({color:t="#0c2f7a",glow:s=1,spire:e=!1}={}){return new Pe({uniforms:{uColor:{value:new ne(t)},uGlow:{value:s},uHot:{value:new ce(.02,.25,0)},uTime:{value:0}},defines:e?{SPIRE:1}:{},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        vP = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uGlow; uniform vec3 uHot; uniform float uTime;
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        float nv = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
        // values are scene-linear before exposure/ACES (tuned on screen):
        // face-on ≈ #0C2F7A, grazing ≈ #061030
        vec3 face = vec3(0.0022, 0.0075, 0.038);
        vec3 graze = vec3(0.0007, 0.0022, 0.01);
        vec3 col = mix(graze, face, smoothstep(0.08, 0.8, nv));
        float flick = 0.95 + 0.05 * sin(uTime * 7.3) * sin(uTime * 3.1 + 1.0);
        #ifdef SPIRE
          // cut facets: each flat face is either dark or carries the jet's
          // light through it (facet normal toward the lens and slightly up)
          vec3 n = normalize(vN);
          float lit = smoothstep(0.55, 0.9, nv) * (0.5 + 0.5 * smoothstep(-0.2, 0.4, n.y));
          col = mix(graze, face, smoothstep(0.2, 0.7, nv)) * 0.6 + vec3(0.02, 0.06, 0.3) * lit * 0.07 * flick;
        #else
          // the jet behind, seen through the globe: one soft core about a
          // third of the body wide (#3A6AFF at its edge, #9AB8FF at its heart)
          vec2 d = vP.xy - uHot.xy;
          float core = exp(-d.x * d.x / 0.0055 - d.y * d.y / 0.013);
          float heart = exp(-d.x * d.x / 0.0012 - d.y * d.y / 0.0035);
          col += (vec3(0.01, 0.036, 0.22) * core + vec3(0.09, 0.15, 0.32) * heart) * flick * smoothstep(0.25, 0.75, nv);
        #endif
        gl_FragColor = vec4(col * uGlow, 1.0);
      }`})}const Oo={wallZ:-2,benchTop:.9,benchFront:-1.45,shelfFront:-1.74,shelfX0:-.86,shelfX1:.64,shelves:[1.2,1.47,1.73,1.98,2.2],cornice:2.42,drawerX0:.7,drawerX1:1.95,drawerFront:-1.68,window:{x0:-1.62,x1:-1.04,y0:1.02,y1:2.28}},Zn={flint:"#e4ede6",amber:"#b8692a",cobalt:"#2c46b4",green:"#2f7a3a"},xt=[{p:.4,type:"narrow",items:[["TR. ZINGIB. F.","#4a2a10"],["TR. OPII","#3b1a08"],["M. SENNÆ C.","#4e2c0e"],["TR. CAMPH. CO.","#5a3412"],["TR. RHEI","#47200a"],["TR. BELLADON.","#3a2a0c"]]},{p:.2,type:"narrow",items:[["SYR. SCILLÆ","#c68a2e"],["CONF. ROSÆ","#b8762a"],["EXT. TARAX.","#a86a22"],["SYR. SCILLÆ","#d09a3a"]]},{p:.15,type:"narrow",items:[["OL. RICINI","#d9c27a"],["AQ. MENTH. PIP.","#e6eedc"],["LIQ. AMMON. ACET.","#eceee6"],["AC. SULPH. D.","#f0f2ea"]]},{p:.15,type:"wide",items:[["AMMON. BROMID.",null,"#e8e2d2"],["PULV. IPECAC.",null,"#b88a3e"],["POT. BROM.",null,"#ece8de"],["UNG. ZINCI",null,"#e8e2d2"],["CARBO LIGNI",null,"#1b1917"],["EXT. TARAX.",null,"#8d8f6a"]]},{p:.1,type:"narrow",items:[["SP. ÆTH. NIT.","#efe9cf",null,"cobalt"],["TR. OPII","#c08a3a",null,"amber"],["AQ. MENTH. PIP.","#e6eedc",null,"green"],["TR. RHEI","#d09a3a",null,"amber"],["POT. BROM.",null,"#ece8de","cobalt","wide"]]}];function Qn(t,s){let e=t(),n=0;for(;n<xt.length-1&&e>xt[n].p;)e-=xt[n++].p;const o=xt[n],[c,r,a,l,u]=o.items[s[n]++%o.items.length];return{t:c,liq:r||void 0,pow:a||void 0,glass:l||"flint",type:u||o.type}}const mo=["TR. ACONITI","BELLADONNA","HYOSCYAMUS","LIQ. ARSENIC.","TR. NUC. VOM.","HYD. PERCHLOR."],vo=["RAD. RHEI","FOL. SENNÆ","PULV. GLYCYRR.","FLOR. CHAMOM.","SEM. LINI","CORT. CINCH.","RAD. GENT.","HERB. LOBEL.","FOL. DIGIT.","RAD. VALER.","CAMPHORA","SAPO DUR.","ALUMEN","MYRRHA","GALLÆ","CERA ALBA","SULPHUR","MAGNES. CARB.","RAD. IPECAC.","SEM. SINAP.","FOL. UVÆ URSI","CORT. QUERC.","FLOR. SAMBUC.","RAD. ZINGIB.","CARDAMOM.","CARYOPH.","CROCUS","ACONITUM","HERB. CONII","SEM. STRAMON.","RAD. ALTHÆÆ","LYCOPOD."];function Jn(){const n=document.createElement("canvas");n.width=256*4,n.height=1024;const o=new Fe(n);o.colorSpace=Ve,o.anisotropy=4;const c=vo.map((a,l)=>[l%4*256/n.width,1-(Math.floor(l/4)+1)*80/n.height,256/n.width,80/n.height]),r=()=>{const a=n.getContext("2d");vo.forEach((l,u)=>{const d=u%4*256,m=Math.floor(u/4)*80,h=a.createLinearGradient(d,m,d,m+80);h.addColorStop(0,"#0c0b0a"),h.addColorStop(1,"#050404"),a.fillStyle=h,a.fillRect(d,m,256,80),a.strokeStyle="#b8913f",a.lineWidth=2,a.strokeRect(d+7,m+7,242,66);let f=34;a.font=`${f}px ShopDidot, serif`;const g=a.measureText(l).width*.8;g>226&&(f*=226/g),a.font=`${f}px ShopDidot, serif`,a.save(),a.translate(d+256/2,m+80/2+f*.34),a.scale(.8,1),a.textAlign="center";const w=a.createLinearGradient(0,-f,0,0);w.addColorStop(0,"#f2d58e"),w.addColorStop(.5,"#b8913f"),w.addColorStop(1,"#e8c77a"),a.fillStyle=w,a.fillText(l,0,0),a.restore()}),o.needsUpdate=!0};return r(),{texture:o,cells:c,redraw:r}}function ea(){const t=document.createElement("canvas");t.width=512,t.height=512;const s=t.getContext("2d"),e=Ue(31);s.fillStyle="#ffffff",s.fillRect(0,0,512,512);const n=14,o=512/n;for(let a=0;a<n;a++){const l=236+e()*16;s.fillStyle=`rgb(${l},${l-4},${l-10})`,s.fillRect(a*o+2,0,o-3,512);for(let u=0;u<6;u++)s.fillStyle=`rgba(120,100,70,${.03+e()*.05})`,s.fillRect(a*o+e()*o,0,1+e()*3,512);s.fillStyle="rgba(40,30,20,0.55)",s.fillRect(a*o,0,2,512)}const c=s.createLinearGradient(0,0,0,512);c.addColorStop(0,"rgba(150,110,50,0.22)"),c.addColorStop(.5,"rgba(150,110,50,0.05)"),c.addColorStop(1,"rgba(60,40,20,0.12)"),s.fillStyle=c,s.fillRect(0,0,512,512);const r=new Fe(t);return r.colorSpace=Ve,r.anisotropy=4,r}function ta(){const t=document.createElement("canvas");t.width=128,t.height=512;const s=t.getContext("2d");s.fillStyle="#0d0907",s.fillRect(0,0,128,512),s.strokeStyle="#c49a4c",s.lineWidth=4,s.strokeRect(10,6,108,500),s.lineWidth=3,s.beginPath();for(let n=0;n<=512;n+=4){const o=64+Math.sin(n/512*Math.PI*6)*22;n===0?s.moveTo(o,n):s.lineTo(o,n)}s.stroke();for(let n=0;n<12;n++){const o=20+n*42,r=64+(n%2?1:-1)*26;s.fillStyle=n%3?"#c49a4c":"#8e2a1e";for(let a=0;a<5;a++){const l=a/5*Math.PI*2;s.beginPath(),s.ellipse(r+Math.cos(l)*7,o+Math.sin(l)*7,6,3.5,l,0,Math.PI*2),s.fill()}s.fillStyle="#e6c477",s.beginPath(),s.arc(r,o,3.5,0,Math.PI*2),s.fill()}const e=new Fe(t);return e.colorSpace=Ve,e}function oa({low:t=!1,labelAtlas:s,seed:e=1885}={}){const n=Ue(e),o=new ie;o.name="shop-back";const c=[],r=V=>(c.push(V),V),a=r(He({darken:.55,rough:.5,clearcoat:t?0:.5}));r(He({darken:.5,rough:.5,rotation:Math.PI/2}));const l={value:1.6},u=(V,U=1)=>(V.onBeforeCompile=Q=>{Q.uniforms.uBounce=l,Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
uniform float uBounce;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.85, 0.5) * uBounce * ${U.toFixed(2)};`)},V.customProgramCacheKey=()=>"shopBounce"+U,V),d=r(u(He({darken:.62,rough:.45,clearcoat:t?0:.5}))),m=r(u(He({darken:.55,rough:.5,rotation:Math.PI/2}))),h=r(u(He({darken:.55,rough:.5,clearcoat:t?0:.5}),1.3)),f=r(new De({color:"#4a1410",roughness:.85,normalMap:ze("tex/paper/Paper006_1K-JPG_NormalGL.jpg",{repeat:3}),normalScale:new ae(.4,.4)})),g=r(ea()),w=r(new De({color:"#d8cfbf",map:g,roughness:.78})),k=r(qe({tarnish:.45,rough:.34,repeat:6})),P=(V,U,Q,he,me,Ie,Te,{seed:M=0,grain:R="long",cast:E=!1}={})=>{const G=dt(new be(V,U,Q),{seed:M||Math.floor(n()*1e4),grain:R}),W=new N(G,he);return W.position.set(me,Ie,Te),W.castShadow=E,W.receiveShadow=!0,o.add(W),W},i=Oo,x=new N(new ke(6,3.4),f);x.position.set(0,1.7,i.wallZ),o.add(x);for(const V of[-1,1]){const U=new N(new ke(4,3.4),f);U.rotation.y=-V*Math.PI/2,U.position.set(V*2.4,1.7,-.2),o.add(U)}const y=r(He({darken:.3,rough:.7})),T=new N(new ke(6,5),y);T.rotation.x=-Math.PI/2,T.geometry.attributes.uv.array.forEach((V,U,Q)=>Q[U]=V*(U%2?5:6)/.55),T.position.set(0,0,-.5),o.add(T);const I=new N(new ke(6,5),new De({color:"#120a08",roughness:.9}));I.rotation.x=Math.PI/2,I.position.set(0,3.2,-.5),o.add(I);const b=-1,p=2,v=p-b,A=(b+p)/2;P(v,.035,.55+.02,a,A,i.benchTop-.0175,(i.wallZ+i.benchFront)/2+.01),P(v,i.benchTop-.035,.02,m,A,(i.benchTop-.035)/2,i.benchFront+.04);const B=[];{const U=v/10;for(let Q=0;Q<2;Q++)for(let he=0;he<10;he++){const me=i.benchTop-.11-Q*.17;P(U-.014,.148,.016,d,b+U*(he+.5),me,i.benchFront+.055),B.push([b+U*(he+.5),me-.02,i.benchFront+.063])}for(const Q of[i.benchTop-.028,i.benchTop-.195,i.benchTop-.365])P(v,.018,.012,m,A,Q,i.benchFront+.056);for(let Q=0;Q<=10;Q++)P(.012,.35,.012,m,b+U*Q,i.benchTop-.2,i.benchFront+.056)}const C=i.shelfX0,_=i.shelfX1,S=_-C,F=(C+_)/2,D=new N(new ke(S,i.cornice-i.benchTop),w);D.position.set(F,(i.cornice+i.benchTop)/2,i.wallZ+.021),o.add(D);for(const V of i.shelves){P(S,.022,-.24,a,F,V-.011,(i.shelfFront+i.wallZ+.02)/2);const U=new N(new at(.011,.011,S,10,1,!1).rotateZ(Math.PI/2),a);U.position.set(F,V-.011,i.shelfFront),o.add(U)}const O=ta(),K=r(new Ae({map:O,roughness:.45,clearcoat:.6,clearcoatRoughness:.25,metalness:.25})),re=[C-.035,-.11,_+.035];for(const V of re){const U=new N(new be(.07,i.cornice-i.benchTop,.05),[a,a,a,a,K,a]);U.position.set(V,(i.cornice+i.benchTop)/2,i.shelfFront+.005),o.add(U)}P(S+.2,.09,.32,a,F,i.cornice+.045,i.shelfFront-.12),P(S+.26,.03,.36,a,F,i.cornice+.105,i.shelfFront-.12);const Z=i.drawerX0,te=i.drawerX1,Y=2.32,X=6,fe=9,xe=(te-Z)/X,ye=(Y-i.benchTop-.04)/fe;P(te-Z+.04,Y-i.benchTop+.02,.3,a,(Z+te)/2,(Y+i.benchTop)/2,i.drawerFront-.16),P(te-Z+.12,.08,.36,a,(Z+te)/2,Y+.05,i.drawerFront-.16);const oe=Jn();c.push(oe.texture);{const V=X*fe,U=new it(dt(new be(xe-.008,ye-.008,.018)),h,V),Q=new ke(xe*.56,ye*.26),he=r(new Ae({map:oe.texture,roughness:.15,clearcoat:1,clearcoatRoughness:.05,metalness:0}));he.onBeforeCompile=J=>{J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = aCell.xy + vMapUv * aCell.zw;`)};const me=new it(Q,he,V),Ie=new Float32Array(V*4),Te=xe*.56,M=ye*.26,R=[new be(Te+.008,.004,.003).translate(0,M/2+.002,0),new be(Te+.008,.004,.003).translate(0,-M/2-.002,0),new be(.004,M,.003).translate(Te/2+.002,0,0),new be(.004,M,.003).translate(-Te/2-.002,0,0)],E=new it(Tt(R),k,V),G=new Ge([[0,0],[.016,0],[.0185,.004],[.019,.009],[.0178,.0095],[.0165,.0045],[0,.002]].map(([J,H])=>new ae(J,H)),20,0,Math.PI);G.rotateX(-Math.PI/2),G.rotateZ(Math.PI);const W=new it(G,k,V),j=new it(G,k,B.length);B.forEach(([J,H,z],se)=>j.setMatrixAt(se,new Ye().makeTranslation(J,H,z))),o.add(j);const $=new Ye,de=new ne;let le=0;for(let J=0;J<fe;J++)for(let H=0;H<X;H++){const z=Z+xe*(H+.5),se=i.benchTop+.02+ye*(J+.5),st=i.drawerFront;$.makeTranslation(z,se,st),U.setMatrixAt(le,$);const mt=.85+n()*.3;U.setColorAt(le,de.setRGB(mt,mt*.97,mt*.95)),$.makeTranslation(z,se+ye*.17,st+.0095),me.setMatrixAt(le,$),$.makeTranslation(z,se+ye*.17,st+.0105),E.setMatrixAt(le,$),$.makeTranslation(z,se-ye*.2,st+.0095),W.setMatrixAt(le,$);const Pt=oe.cells[(J*7+H*3+Math.floor(n()*3))%oe.cells.length];Ie.set(Pt,le*4),le++}me.geometry.setAttribute("aCell",new To(Ie,4)),o.add(U,me,E,W)}const Se=aa({low:t});Se.group.position.set((i.window.x0+i.window.x1)/2,(i.window.y0+i.window.y1)/2,i.wallZ+.005),Se.group.scale.set(i.window.x1-i.window.x0,i.window.y1-i.window.y0,1),o.add(Se.group);{const V=r(new De({color:"#1a0f0a",roughness:.6})),U=(i.window.x0+i.window.x1)/2,Q=(i.window.y0+i.window.y1)/2,he=i.window.x1-i.window.x0,me=i.window.y1-i.window.y0,Ie=(Te,M,R,E)=>{const G=new N(new be(Te,M,.05),V);G.position.set(R,E,i.wallZ+.03),o.add(G)};Ie(he+.12,.06,U,i.window.y0-.03),Ie(he+.12,.06,U,i.window.y1+.03),Ie(.06,me,i.window.x0-.03,Q),Ie(.06,me,i.window.x1+.03,Q),Ie(.025,me,U,Q);for(let Te=1;Te<4;Te++)Ie(he,.022,U,i.window.y0+me*Te/4)}const Le=na({low:t,labelAtlas:s,R:n});o.add(Le.group),c.push(...Le.disposables);const Qe=[],je=r(new Pe({uniforms:{uI:{value:1}},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ vP = position; vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform float uI; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){
          float nv = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
          vec3 warm = vec3(1.0, 0.52, 0.17);   // lands on ~#FFD9A0 after ACES
          vec3 amber = vec3(0.58, 0.25, 0.066); // #C88A4A (linear)
          vec3 c = mix(amber * 0.35, warm, pow(nv, 0.9));
          // the jet low in the globe: a soft hotter patch
          float core = exp(-dot(vP.xz, vP.xz) / 0.003) * exp(-pow((vP.y + 0.015) / 0.05, 2.0)) * pow(nv, 1.5);
          c += vec3(1.0, 0.75, 0.45) * core * 0.6;
          gl_FragColor = vec4(c * 0.95 * uI, 1.0);
        }`}));for(const[V,U]of[[-.42,-1.33],[.98,-1.3]]){const Q=new ie,he=2.1;Q.position.set(V,he,U);const me=new N(new at(.007,.007,3.2-he-.12,10),k);me.position.y=(3.2-he+.12)/2,Q.add(me);const Ie=new N(new Ge([[0,.36],[.02,.36],[.05,.33],[.085,.3],[.092,.295],[0,.295]].map(([E,G])=>new ae(E,G)),24),k);Q.add(Ie);const Te=new N(new Ge([[0,.14],[.016,.14],[.02,.12],[.05,.11],[.056,.095],[.05,.085],[.046,.09],[0,.1]].map(([E,G])=>new ae(E,G)),24),k);Q.add(Te);const M=new N(new It(.095,32,22,0,Math.PI*2,.33,Math.PI-.33-.3),je);Q.add(M);const R=new Yt(16751164,1,0,2);R.position.set(0,0,0),Q.add(R),o.add(Q),Qe.push({group:Q,light:R,globe:M})}const q=new ie;q.name="carboy";const ue=Kn(),pe=.62,Re={x:.23,z:-1.62};q.scale.setScalar(pe),q.position.set(Re.x,i.benchTop+.085*pe,Re.z);const Ne=new N(ue.stand,a);q.add(Ne);const Be=r(ho({color:"#0c2f7a",glow:1})),ft=new N(ue.liquid,Be);q.add(ft);const rt=r(ot({tint:"#d8e4f0",edge:.5})),Oe=r(nt({roughness:.09,env:.22,dust:.45,glint:.12,rim:0,streak:.12,streakW:.05,wave:.6})),we=new N(ue.shell,rt);we.renderOrder=4;const Me=new N(ue.shell,Oe);Me.renderOrder=5,q.add(we,Me);const pt=r(ho({color:"#0c2f7a",glow:1,spire:!0})),$e=r(nt({roughness:.02,env:.6,glint:3,wave:0})),Bt=new N(ue.stopper,pt),kt=new N(ue.stopper,$e);kt.renderOrder=5,q.add(Bt,kt);const Ce=new Yt(3494080,0,.5,2);Ce.visible=!1,Ce.position.set(0,.25,.3),q.add(Ce),o.add(q);const Je=new N(new ke(.26,.12),r(new Pe({uniforms:{uI:{value:1},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform float uI; uniform float uTime; varying vec2 vUv;
          float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float vn(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
            return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
          void main(){
            vec2 d = (vUv - vec2(0.5, 0.55)) * vec2(1.0, 1.6);
            float r = length(d);
            float c = exp(-r * r * 10.0);
            // a brighter focused caustic line inside the patch, broken up
            float line = exp(-pow((r - 0.18) / 0.05, 2.0));
            float n = vn(vUv * vec2(9.0, 6.0) + vec2(0.0, uTime * 0.05)) * 0.6 + vn(vUv * vec2(23.0, 15.0) - uTime * 0.03) * 0.4;
            c = (c * 0.8 + line * 0.6) * (0.55 + 0.9 * n);
            gl_FragColor = vec4(vec3(0.023, 0.069, 0.52) * 0.3 * c * uI, 1.0);
          }`,transparent:!0,depthWrite:!1,blending:Ct})));Je.rotation.x=-Math.PI/2,Je.position.set(Re.x,i.benchTop+.001,Re.z+.11),o.add(Je),Go(o);const ht=(V,U)=>{Se.update(V,U),Be.uniforms.uTime.value=U,pt.uniforms.uTime.value=U,pt.uniforms.uGlow.value=Be.uniforms.uGlow.value,Je.material.uniforms.uTime.value=U};return{group:o,lamps:Qe,lampMat:je,carboy:{group:q,light:Ce,liquid:Be,pool:Je.material},window:Se,bounce:l,labelRedraw:()=>oe.redraw(),update:ht,dispose(){c.forEach(V=>{var U;return(U=V.dispose)==null?void 0:U.call(V)}),Se.dispose()}}}function Go(t){t.updateMatrix();const s=new Map;for(const e of[...t.children]){if(!e.isMesh||e.isInstancedMesh||Array.isArray(e.material))continue;const n=e.material;if(!(n.isMeshStandardMaterial||n.isMeshPhysicalMaterial)||n.transparent||e.renderOrder)continue;const o=e.geometry;if(!o.index||!o.attributes.normal||!o.attributes.uv||Object.keys(o.attributes).length!==3)continue;const c=`${n.uuid}|${e.castShadow}|${e.receiveShadow}`;s.has(c)||s.set(c,[]),s.get(c).push(e)}for(const e of s.values()){if(e.length<2)continue;const n=e.map(r=>(r.updateMatrix(),r.geometry.clone().applyMatrix4(r.matrix))),o=Tt(n);if(n.forEach(r=>r.dispose()),!o)continue;const c=new N(o,e[0].material);c.castShadow=e[0].castShadow,c.receiveShadow=e[0].receiveShadow,c.name="merged-static";for(const r of e)t.remove(r),r.geometry.dispose();t.add(c)}}function na({low:t,labelAtlas:s,R:e}){const n=new ie;n.name="rounds";const o=[],c=Oo,r=[],a=(c.shelfFront+c.wallZ)/2+.025,l=[];for(let C=0;C<c.shelves.length;C++){const _=c.shelves[C];l.push([_,c.shelfX0+.01,-.15,a,C]),l.push([_,-.07,c.shelfX1-.01,a,C])}l.push([c.benchTop,-.98,.07,-1.78,"bench"]);const u=xt.map(()=>0);let d=0;for(const[C,_,S,F,D]of l){let O=_;const K=D===2;for(;;){let re,Z;K&&e()<.8?(re="poison",Z={t:mo[d++%mo.length],liq:"#3a4a18",glass:"green",poison:!0}):(Z=Qn(e,u),re=Z.type);const Y=D==="bench"?1+e()*.15:re==="poison"?.82+e()*.22:.58+e()*.36,X=Ee[re].D*.001*Y,fe=e()<.12?.03+e()*.05:.003+e()*.014;if(O+X>S)break;const xe=O+X/2,ye=Z.glass;r.push({type:re,entry:{...Z,glass:ye},x:xe,y:C+5e-4,z:F+(e()-.5)*.03-(e()<.15?.03:0),scale:Y,rot:(e()-.5)*.5,fill:(()=>{const oe=e();return oe<.18?.3+e()*.12:oe>.8?.82+e()*.08:.42+e()*.4})(),dust:.3+e()*.7,labelDy:(e()-.5)*.016/Y,noLabel:e()<.08}),O+=X+fe}}const m=["narrow","wide","poison"],h=new Ye,f=new sn,g=new ce,w=new ce,k=new ne,P=new ce(0,1,0),i={narrow:ot({tint:"#ffffff",edge:.7,dust:.6,baseY:.0096}),wide:ot({tint:"#ffffff",edge:.7,dust:.6,baseY:.0096}),poison:ot({tint:"#ffffff",edge:.75,dust:.5,baseY:.009,ribs:Ee.poison.ribs,ribY:[.004,.13],ribDepth:1.8})},x=i.narrow,y=nt({roughness:.04,dust:.55,wave:.3,glint:2.5,rim:0,streak:.7,streakW:.028,baseY:.0095,base:.04}),T=nt({roughness:.04,dust:.45,wave:.2,glint:2,rim:0,streak:.6,streakW:.03,baseY:.009,base:.05,body:.9,bodyColor:"#1a5a28",ribs:Ee.poison.ribs,ribY:[.004,.13],crest:.35,veil:.3}),I=nt({roughness:.6,frost:.55}),b=100,p=ot({tint:"#ffffff",volume:1,fadeTop:(Ee.narrow.baseIn+.3+b+.6)*.001,fadeW:.0016}),v=Fo({intensity:.35}),A=new De({color:"#ffffff",roughness:.95}),B=Bo(s);o.push(i.narrow,i.wide,i.poison,y,T,I,p,v,A,B);for(const C of m){const _=r.filter(q=>q.type===C);if(!_.length)continue;const S=Ao(C,t?14:18,{ribSegs:2}),F=Eo(C,12),D=Lo(C),O=C==="wide"?null:_o(C,b,t?12:16),K=O?Do(C,b,t?12:16):null,re=C==="wide"?Yn(C,b,t?12:16):null;o.push(S,F.top,F.plug,D);const Z=_.length,te=(q,ue,pe)=>{const Re=new it(q,ue,Z);return Re.renderOrder=pe,Re.frustumCulled=!1,n.add(Re),Re},Y=C==="poison"?T:y,X=te(S,i[C],2),fe=te(S,Y,3),xe=te(F.top,x,2),ye=te(F.top,Y,3),oe=te(F.plug,I,3),Se=te(D,B,1),Le=new Float32Array(Z*4),Qe=O?te(O,p,1):te(re,A,0),je=K?te(K,v,4):null;K&&o.push(K),_.forEach((q,ue)=>{f.setFromAxisAngle(P,q.rot),g.setScalar(q.scale),w.set(q.x,q.y,q.z),h.compose(w,f,g);for(const Oe of[X,fe,xe,ye,oe])Oe.setMatrixAt(ue,h);{const Oe=new Ye().makeTranslation(0,q.labelDy,0);Se.setMatrixAt(ue,q.noLabel?new Ye().makeScale(0,0,0):h.clone().multiply(Oe))}const pe=Zn[q.entry.glass||(C==="poison"?"green":"flint")];k.set(pe),X.setColorAt(ue,k),xe.setColorAt(ue,k),fe.setColorAt(ue,k.setRGB(1,1,1)),ye.setColorAt(ue,k),oe.setColorAt(ue,k);const Re=s.byText(q.entry.t)||s.cells[ue%s.cells.length];Le.set(Re.rect,ue*4);const Ne=Ee[C],rt=(Ne.wallTop-Ne.baseIn-6)*q.fill/b;g.set(q.scale,q.scale*rt,q.scale),w.set(q.x,q.y+Ne.baseIn*.001*q.scale*(1-rt),q.z),h.compose(w,f,g),Qe.setMatrixAt(ue,h),k.set(q.entry.liq||q.entry.pow||"#3b1a08"),je&&je.setMatrixAt(ue,h),O&&k.setRGB(Math.sqrt(k.r),Math.sqrt(k.g),Math.sqrt(k.b)),Qe.setColorAt(ue,k)}),D.setAttribute("aCell",new To(Le,4))}return{group:n,disposables:o,items:r}}function aa({low:t}){const s=new ie,e=ze("tex/rain-glass/Leaking013A_1K-JPG_NormalGL.jpg",{repeat:1}),n=ze("tex/rain-glass/Leaking013A_1K-JPG_Color.jpg",{repeat:1}),o=new Pe({uniforms:{tN:{value:e},tM:{value:n},uTime:{value:0},uI:{value:1},uFlash:{value:0},uAspect:{value:.46}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      uniform sampler2D tN; uniform sampler2D tM; uniform float uTime; uniform float uI; uniform float uFlash; uniform float uAspect;
      varying vec2 vUv;
      // a night street out of focus: wet blue-grey dark, two warm gas lamps
      // across the road and a cold one further off, each a soft disc
      vec3 lampAt(vec2 p, vec2 c, float r, vec3 col) {
        vec2 d = (p - c) * vec2(1.0, 1.15);
        return col * exp(-dot(d, d) / (r * r));
      }
      vec3 street(vec2 p) {
        vec3 c = mix(vec3(0.010, 0.014, 0.024), vec3(0.045, 0.06, 0.095), smoothstep(0.3, 1.0, p.y));
        c += lampAt(p, vec2(0.68, 0.64), 0.075, vec3(1.0, 0.6, 0.28) * 1.6);
        c += lampAt(p, vec2(0.68, 0.64), 0.02, vec3(1.0, 0.8, 0.5) * 2.5);
        c += lampAt(p, vec2(0.22, 0.47), 0.05, vec3(1.0, 0.55, 0.22) * 0.9);
        c += lampAt(p, vec2(0.86, 0.3), 0.06, vec3(0.45, 0.6, 0.9) * 0.55);
        // reflections of the lamps on the wet road
        c += vec3(1.0, 0.6, 0.3) * exp(-pow((p.x - 0.68) * 12.0, 2.0)) * smoothstep(0.32, 0.0, p.y) * 0.18;
        c += vec3(0.25, 0.32, 0.45) * exp(-dot(p - vec2(0.2, 0.85), p - vec2(0.2, 0.85)) * 30.0) * 0.12;
        // lightning: the cloud lights up behind the dark roofs across the road
        float roof = 0.60 + 0.07 * step(0.33, p.x) - 0.10 * step(0.62, p.x) + 0.05 * step(0.86, p.x);
        roof += 0.07 * step(abs(p.x - 0.42), 0.035); // a chimney stack
        c += uFlash * vec3(0.62, 0.74, 1.0) * mix(0.10, 1.5, smoothstep(roof - 0.03, roof + 0.03, p.y));
        return c;
      }
      void main() {
        vec2 uv = vUv;
        vec2 ruv = uv * vec2(uAspect, 1.0) * 1.6;
        vec3 n1 = texture2D(tN, ruv + vec2(0.0, uTime * 0.035)).xyz * 2.0 - 1.0;
        vec3 n2 = texture2D(tN, ruv * 0.7 + vec2(0.37, uTime * 0.09)).xyz * 2.0 - 1.0;
        float m1 = texture2D(tM, ruv + vec2(0.0, uTime * 0.035)).g;
        // each drop is a small lens: it refracts (and inverts) a patch of the
        // street, so the lamps break up into many bright beads
        vec2 off = (n1.xy * 0.16 + n2.xy * 0.08);
        vec3 c = street(uv + off);
        float rim = clamp(length(n1.xy) * 1.3, 0.0, 1.0);
        c += vec3(0.03, 0.04, 0.06) * rim + vec3(0.02, 0.03, 0.05) * m1;
        gl_FragColor = vec4(c * uI * 0.9, 1.0);
      }`}),c=new N(new ke(1,1),o);return s.add(c),{group:s,material:o,update(r,a){o.uniforms.uTime.value=a},dispose(){o.dispose(),c.geometry.dispose()}}}const wt=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,zo=`
uniform sampler2D tDepth;
uniform float uNear; uniform float uFar;
float viewDist(vec2 uv) {
  float d = texture2D(tDepth, uv).x;
  float z = d * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
}`,Uo=`
uniform float uFocus; uniform float uFocal; uniform float uFStop; uniform float uPxPerMM; uniform float uMaxCoc;
float cocPx(float dist) {
  float f = uFocal;                     // mm
  float s = uFocus * 1000.0;            // mm
  float d = dist * 1000.0;
  float A = f / uFStop;                 // aperture diameter, mm
  float c = A * f * (d - s) / (d * (s - f)); // signed diameter on the sensor, mm
  // the near field (the counter between the lens and the key) is capped at
  // 30 % of the far blur: the grain survives as a soft texture, not a smear
  return clamp(c * 0.5 * uPxPerMM, -0.3 * uMaxCoc, uMaxCoc); // radius in px
}`,ra=`
uniform sampler2D tColor; uniform vec2 uTexel;
varying vec2 vUv;
${zo}
${Uo}
void main() {
  // 4-tap box downsample of colour; CoC from the nearest depth (keeps
  // foreground silhouettes from shrinking)
  // 4 bilinear taps at ±1 texel = a 4x4 tent of full-res pixels: a single
  // bright glint spreads over ~2 half-res pixels (round discs, no lattice)
  vec3 c = vec3(0.0);
  float dmin = 1e9;
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(float(i - (i / 2) * 2) * 2.0 - 1.0, float(i / 2) * 2.0 - 1.0) * uTexel;
    c += texture2D(tColor, vUv + o).rgb;
    dmin = min(dmin, viewDist(vUv + o * 0.5));
  }
  c *= 0.25;
  // NaN / negative guard (a single bad sample would spread into a square of
  // half-res pixels in the gather), then clamp fireflies: a tiny specular on
  // thin brass (the chamberstick ring) must not become a column of discs
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  if (!(l < 1e5) || !(l >= 0.0)) { c = vec3(0.0); l = 0.0; }
  c = max(c, vec3(0.0));
  float coc = cocPx(dmin);
  // firefly ceiling: low in the near and mid field, high in the far field so
  // a glint on a shelf round keeps the energy to fill a visible bokeh disc
  c *= min(1.0, mix(14.0, FAR_CEIL, smoothstep(6.0, 10.0, coc)) / max(l, 1e-4));
  // Sparkle guard for the mid-blur (the glass silhouettes in front of the
  // focus plane and just behind it): a sub-pixel specular there would spread
  // into a ragged fringe of tiny discs. Clamp to 4x the local average
  // luminance (8 taps at ±3 px). The far field (shelf glints at full blur)
  // keeps its energy and becomes round bokeh.
  float near = 1.0 - smoothstep(GUARD0, GUARD1, abs(coc));
  if (near > 0.0) {
    float avg = l;
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.785398;
      avg += dot(texture2D(tColor, vUv + vec2(cos(a), sin(a)) * uTexel * 3.0).rgb, vec3(0.2126, 0.7152, 0.0722));
    }
    avg /= 9.0;
    float lim = 4.0 * avg + 0.02;
    float k = min(1.0, lim / max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-4));
    c *= mix(1.0, k, near);
  }
  gl_FragColor = vec4(c, coc);
}`,sa=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uMaxCoc; uniform float uRadScale;
varying vec2 vUv;
const float GOLDEN = 2.39996323;
void main() {
  vec4 center = texture2D(tSrc, vUv);
  float cSize = abs(center.a);
  vec3 col = center.rgb;
  float tot = 1.0;
  float radius = uRadScale;
  // white-noise rotation of the spiral per pixel (grain, not a lattice; the
  // fill pass smooths it)
  vec3 p3 = fract(vec3(gl_FragCoord.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  float ang = 6.2831853 * fract((p3.x + p3.y) * p3.z);
  for (int i = 0; i < 200; i++) {
    if (radius >= uMaxCoc) break;
    vec2 tc = vUv + vec2(cos(ang), sin(ang)) * uTexel * radius;
    vec4 s = texture2D(tSrc, tc);
    float sSize = abs(s.a);
    // a background sample may not spread over a sharper foreground pixel
    if (s.a > center.a) sSize = clamp(sSize, 0.0, cSize * 2.0);
    float m = smoothstep(radius - 0.5, radius + 0.5, sSize);
    col += mix(col / tot, s.rgb, m);
    tot += 1.0;
    radius += uRadScale / radius;
    ang += GOLDEN;
  }
  gl_FragColor = vec4(col / tot, center.a);
}`,ca=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uOff;
varying vec2 vUv;
void main() {
  vec2 o = uTexel * uOff;
  vec3 c = texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb + texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb
         + texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,ia=`
uniform sampler2D tSrc; uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  // smooth the gathered discs (9-tap tent sized by the CoC)
  vec4 c = texture2D(tSrc, vUv);
  float r = clamp(abs(c.a) * 0.12, 0.0, 1.5);
  vec3 s = c.rgb * 4.0;
  vec2 o = uTexel * r;
  s += (texture2D(tSrc, vUv + vec2(o.x, 0.0)).rgb + texture2D(tSrc, vUv - vec2(o.x, 0.0)).rgb + texture2D(tSrc, vUv + vec2(0.0, o.y)).rgb + texture2D(tSrc, vUv - vec2(0.0, o.y)).rgb) * 2.0;
  s += texture2D(tSrc, vUv + o).rgb + texture2D(tSrc, vUv - o).rgb + texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb;
  gl_FragColor = vec4(s / 16.0, c.a);
}`,la=`
uniform sampler2D tColor; uniform sampler2D tBlur; uniform sampler2D tGlow;
uniform vec2 uHalfTexel; uniform float uGlow; uniform float uExposure; uniform float uVignette; uniform float uGrain; uniform float uTime;
uniform vec2 uRes; uniform float uDof; uniform vec3 uWB; uniform float uFloor;
varying vec2 vUv;
${zo}
${Uo}
float hash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main() {
  vec3 sharp = texture2D(tColor, vUv).rgb;
  vec4 blur = texture2D(tBlur, vUv);
  float coc = abs(cocPx(viewDist(vUv)));
  // full-res coc of this pixel; blend in the gathered image once it
  // exceeds ≈ 1 half-res pixel. Foreground blur (negative) also uses the
  // gathered alpha so near edges soften outward.
  float k = smoothstep(0.35, 1.4, max(coc, abs(min(blur.a, 0.0)) * 0.8)) * uDof;
  vec3 col = mix(sharp, blur.rgb, k);
  col += texture2D(tGlow, vUv).rgb * uGlow;
  col *= uExposure * uWB;
  // a touch of desaturation (film, not video)
  col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 0.88);
  // vignette (lens fall-off) before the curve, so highlights survive it
  vec2 v = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float vig = 1.0 - uVignette * smoothstep(0.25, 0.95, length(v * vec2(1.0, 0.85)));
  vig *= 1.0 - uFloor * smoothstep(0.3, 0.0, vUv.y);
  col *= vig;
  // the near counter (bottom fifth) loses saturation toward a dark
  // oxblood-brown (#3A1A10) with the fall-off, so the blurred polish reads
  // as wood in shadow, not as red plastic
  float nearK = smoothstep(0.32, 0.0, vUv.y) * uDof;
  float ly = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col, ly * vec3(1.9, 0.75, 0.42), nearK * 0.6);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // grain after the curve (sRGB), luminance-weighted
  float g = hash(vUv * uRes + fract(uTime * 13.17)) - 0.5;
  gl_FragColor.rgb += g * uGrain * (0.35 + 0.65 * (1.0 - gl_FragColor.g));
}`;function ua(t,{quality:s="high",renderScale:e}={}){const n=s==="low",o=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,c=e??(n||o?.75:1),r=t.capabilities.isWebGL2,a=new ae(1,1),l=lt,u=new cn(1,1);u.type=ln;const d=new io(1,1,{type:l,samples:r&&!n?2:0,depthTexture:u,depthBuffer:!0}),m=()=>new io(1,1,{type:l,depthBuffer:!1}),h=m(),f=m(),g=m(),w=m(),k=new un(-1,1,1,-1,0,1),P=new N(new ke(2,2));P.frustumCulled=!1;const i=new jt;i.add(P);const x={uFocus:{value:.6},uFocal:{value:40},uFStop:{value:2.8},uPxPerMM:{value:10},uMaxCoc:{value:n?9:12},uNear:{value:.02},uFar:{value:40},tDepth:{value:u}},y=new Pe({defines:n?{FAR_CEIL:"40.0",GUARD0:"6.0",GUARD1:"9.0"}:{FAR_CEIL:"160.0",GUARD0:"4.5",GUARD1:"7.5"},uniforms:{...x,tColor:{value:d.texture},uTexel:{value:new ae}},vertexShader:wt,fragmentShader:ra,depthTest:!1,depthWrite:!1}),T=new Pe({uniforms:{tSrc:{value:h.texture},uTexel:{value:new ae},uMaxCoc:x.uMaxCoc,uRadScale:{value:n?2:1.4}},vertexShader:wt,fragmentShader:sa,depthTest:!1,depthWrite:!1}),I=new Pe({uniforms:{tSrc:{value:null},uTexel:{value:new ae}},vertexShader:wt,fragmentShader:ia,depthTest:!1,depthWrite:!1}),b=new Pe({uniforms:{tSrc:{value:null},uTexel:{value:new ae},uOff:{value:1}},vertexShader:wt,fragmentShader:ca,depthTest:!1,depthWrite:!1}),p=new Pe({uniforms:{...x,tColor:{value:d.texture},tBlur:{value:h.texture},tGlow:{value:w.texture},uHalfTexel:{value:new ae},uGlow:{value:.12},uExposure:{value:1},uVignette:{value:.42},uGrain:{value:.022},uTime:{value:0},uRes:{value:new ae},uDof:{value:1},uWB:{value:new ce(.95,1,1.05)},uFloor:{value:.3}},vertexShader:wt,fragmentShader:la,depthTest:!1,depthWrite:!1,toneMapped:!0}),v=(_,S)=>{P.material=_,t.setRenderTarget(S),t.render(i,k)},A={enabled:!0,time:0};function B(_,S){const F=t.getPixelRatio()*c*(_>1440?Math.min(1,1.5/t.getPixelRatio()):1),D=Math.max(1,Math.round(_*F)),O=Math.max(1,Math.round(S*F));a.set(D,O),d.setSize(D,O);const K=Math.max(1,D>>1),re=Math.max(1,O>>1);h.setSize(K,re),f.setSize(K,re),g.setSize(Math.max(1,D>>2),Math.max(1,O>>2)),w.setSize(Math.max(1,D>>2),Math.max(1,O>>2)),y.uniforms.uTexel.value.set(1/D,1/O),T.uniforms.uTexel.value.set(1/K,1/re),p.uniforms.uHalfTexel.value.set(1/K,1/re),p.uniforms.uRes.value.set(D,O)}function C(_,S){const F=12/Math.tan(ve.degToRad(S.fov)/2);x.uFocal.value=F,x.uNear.value=S.near,x.uFar.value=S.far;const D=a.y/2/24;p.uniforms.uTime.value=A.time,p.uniforms.uDof.value=A.enabled?1:0,t.setRenderTarget(d),t.render(_,S),A.enabled?(x.uPxPerMM.value=D,v(y,h),T.uniforms.tSrc.value=h.texture,v(T,f),I.uniforms.uTexel.value.set(1/f.width,1/f.height),I.uniforms.tSrc.value=f.texture,v(I,h),I.uniforms.tSrc.value=h.texture,v(I,f),I.uniforms.tSrc.value=f.texture,v(I,h)):(x.uPxPerMM.value=D,v(y,h)),b.uniforms.tSrc.value=h.texture,b.uniforms.uTexel.value.set(1/h.width,1/h.height),b.uniforms.uOff.value=1,v(b,g),b.uniforms.tSrc.value=g.texture,b.uniforms.uTexel.value.set(1/g.width,1/g.height),b.uniforms.uOff.value=1.5,v(b,w),b.uniforms.tSrc.value=w.texture,b.uniforms.uOff.value=2.5,v(b,g),b.uniforms.tSrc.value=g.texture,b.uniforms.uOff.value=3.5,v(b,w),v(p,null)}return{render:C,setSize:B,state:A,get focus(){return x.uFocus.value},set focus(_){x.uFocus.value=_},get fStop(){return x.uFStop.value},set fStop(_){x.uFStop.value=_},uniforms:{...p.uniforms,uMaxCoc:x.uMaxCoc,uRadScale:T.uniforms.uRadScale},dispose(){[d,h,f,g,w].forEach(_=>_.dispose()),[y,T,I,b,p].forEach(_=>_.dispose()),P.geometry.dispose(),u.dispose()}}}function ma(t,s,e={}){return ua(t,e)}const ee=.95,da={x0:-1.3,x1:1.3,zFar:-.44,zNear:.28,thick:.045},Ut={calm:{candle:1,gas:1,win:1,carboy:1,amb:1,flick:1},reveal:{candle:.62,gas:.42,win:1.7,carboy:1.35,amb:.7,flick:3},reading:{candle:.9,gas:.6,win:1.5,carboy:1.2,amb:4,flick:.8},readLeft:{candle:2.1,gas:.6,win:1.5,carboy:1.2,amb:70,flick:.5},readRight:{candle:.42,gas:.6,win:1.5,carboy:1.2,amb:125,flick:.5},closing:{candle:.04,gas:0,win:.05,carboy:.08,amb:.02,flick:1}},fa={readLeft:1.1,readRight:1.1,calm:2,reveal:2.4,closing:3.6};function go(t){t.updateMatrixWorld(!0);const s=new Ye().copy(t.matrixWorld).invert(),e=new Map;t.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||o.isInstancedMesh||o.isSkinnedMesh)return;const c=o.geometry;if(c.morphAttributes&&Object.keys(c.morphAttributes).length)return;const r=Object.keys(c.attributes).sort().map(l=>`${l}${c.attributes[l].itemSize}`).join(",")+(c.index?"|i":"|n"),a=`${o.material.uuid}|${r}|${o.castShadow}|${o.receiveShadow}|${o.renderOrder}`;e.has(a)||e.set(a,[]),e.get(a).push(o)});const n=new Ye;for(const o of e.values()){if(o.length<2)continue;const c=o.map(l=>l.geometry.clone().applyMatrix4(n.multiplyMatrices(s,l.matrixWorld)));c.forEach(l=>l.clearGroups());const r=Tt(c);if(c.forEach(l=>l.dispose()),!r)continue;const a=new N(r,o[0].material);a.castShadow=o[0].castShadow,a.receiveShadow=o[0].receiveShadow,a.renderOrder=o[0].renderOrder,a.name="merged:"+o[0].name;for(const l of o)l.parent.remove(l);t.add(a)}}const Wt=t=>Math.sin(t*6.1+Math.sin(t*1.7)*1.3)*.5+Math.sin(t*9.7+1.3)*.3+Math.sin(t*12.3+Math.sin(t*.7)*2)*.2;function va(t={}){const s=t.reducedMotion??(typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches),e=t.quality==="low",n=Ue(1885),o=new ie;o.name="shop";const c=new ae,r=[],a=M=>(r.push(M),M),l=t.renderer?xn(t.renderer,{intensity:.28}):null,u=l?l.texture:null,d=da,m=d.x1-d.x0,h=d.zNear-d.zFar,f=a(Sn({w:e?1024:2048,h:e?256:512,lengthM:m,depthM:h,stains:[{u:(.17-d.x0)/m,v:(-.02-d.zFar)/h,r:.043,k:.9},{u:(.23-d.x0)/m,v:(.05-d.zFar)/h,r:.04,k:.5},{u:(-.2-d.x0)/m,v:(-.12-d.zFar)/h,r:.031,k:.7},{u:(-.12-d.x0)/m,v:(.12-d.zFar)/h,r:.044,k:.45},{u:(.42-d.x0)/m,v:(-.2-d.zFar)/h,r:.036,k:.8}]})),g=a(Mn({size:e?512:1024})),w=a(Cn({size:e?512:1024})),k=a(Tn({wear:f,scratches:g,scratchRepeat:1,dust:w}));{const M=new ke(m,h,1,1);M.rotateX(-Math.PI/2),M.translate((d.x0+d.x1)/2,ee,(d.zNear+d.zFar)/2);const R=M.attributes.position,E=new Float32Array(R.count*2),G=new Float32Array(R.count*2);for(let z=0;z<R.count;z++)E[z*2]=(R.getX(z)+3.1)/ut,E[z*2+1]=(R.getZ(z)+1.7)/ut,G[z*2]=(R.getX(z)-d.x0)/m,G[z*2+1]=(R.getZ(z)-d.zFar)/h;M.setAttribute("uv",new ct(E,2)),M.setAttribute("uv1",new ct(G,2));const W=new N(M,k);W.name="counterTop",W.receiveShadow=!0,o.add(W);const j=d.thick/2,$=new at(j,j,m,20,1,!0,0,Math.PI);$.rotateZ(Math.PI/2),$.translate((d.x0+d.x1)/2,ee-j,d.zNear);const de=$.attributes.position,le=new Float32Array(de.count*2),J=new Float32Array(de.count*2);for(let z=0;z<de.count;z++)le[z*2]=(de.getX(z)+3.1)/ut,le[z*2+1]=(de.getY(z)*3+1.7)/ut,J[z*2]=(de.getX(z)-d.x0)/m,J[z*2+1]=.999;$.setAttribute("uv",new ct(le,2)),$.setAttribute("uv1",new ct(J,2));const H=new N($,k);H.rotation.set(0,0,0),H.receiveShadow=!0,o.add(H)}const P=a(He({darken:.7,rough:.45,clearcoat:e?0:.6,rotation:Math.PI/2}));{const M=(R,E,G,W,j,$)=>{const de=new N(dt(new be(R,E,G),{seed:Math.floor(n()*999)}),P);de.position.set(W,j,$),de.receiveShadow=!0,o.add(de)};M(m,d.thick,.02,0,ee-d.thick/2,d.zFar+.01),M(m-.04,ee-d.thick,h-.06,0,(ee-d.thick)/2,(d.zNear+d.zFar)/2-.01)}const i=(M,R,E)=>new ce(M,R,E),x=i(0,ee+.235,.62),y=ve.degToRad(9.5),T={counterTop:i(0,ee,0),envelopeSpot:i(.005,ee,-.1),keySpot:i(.035,ee,.14),bookSpot:i(-.2,ee,-.16),candleSpot:i(-.074,ee,.045),cameraStart:{pos:x.clone(),target:x.clone().add(i(0,-Math.tan(y),-1))},cameraEnvelope:{pos:i(.07,ee+.36,.2),target:i(.005,ee,-.1)},cameraLetter:{pos:i(0,ee+.5,.38),target:i(0,ee,.02)},cameraKey:{pos:i(-.075,ee+.29,.42),target:i(.042,ee,.132)},cameraBook:{pos:i(-.2,ee+.46,.2),target:i(-.2,ee,-.16)}},I=In({low:e}),b=Pn({low:e}),p=new ie;p.name="candle-root",p.position.copy(T.candleSpot),p.rotation.y=.35,p.add(I.group,b.group),o.add(p);const v=Dn();v.group.position.copy(b.wickTip).add(i(0,.0015,0)),p.add(v.group),p.updateMatrixWorld(!0);const A=v.group.getWorldPosition(new ce);b.wax.userData.uniforms.uTopY.value=ee+b.topY,A.y+=.012;const B=Fn({low:e});B.group.position.set(.47,ee,-.3),B.group.rotation.y=-.5,Go(B.group),o.add(B.group);const C=Ln({low:e});C.group.position.set(.07,ee,-.235),C.group.rotation.y=-.5,o.add(C.group);const _=Un({low:e,top:ee});go(_.group),o.add(_.group);const S=Xn();r.push(S.texture);const F=[],D=({type:M,text:R,glass:E,liquid:G,fill:W,scale:j=1,at:$,rot:de=0,transmit:le=!e})=>{const J=new ie;J.name=`round:${R}`;const H=Ee[M],z=a(Ao(M,96,{ribSegs:e?6:10})),se=E==="green",st={flint:"#e6eee8",amber:"#b8692a",cobalt:"#2c46b4",green:"#2a6a30"},mt=H.ribs?{ribs:H.ribs,ribY:[.004,.13],ribDepth:1.8}:{},Pt=a(ot({tint:st[E],edge:se?.6:.7,dust:.35,baseY:H.baseIn*.001,...mt})),Xt=a(nt({roughness:.025,dust:.3,wave:.1,glint:1.5,rim:0,streak:se?.6:1,streakW:.028,baseY:H.baseIn*.001,base:se?.03:.08,body:{green:.7,amber:.8,cobalt:.8,flint:0}[E],bodyColor:{green:"#1a5a28",amber:"#b5651d",cobalt:"#0b2a8a",flint:"#ffffff"}[E],...H.ribs?{ribs:H.ribs,ribY:[.004,.13],crest:.6,veil:.5}:{}})),Kt=(H.wallTop-H.baseIn-6)*W,Wo=a(_o(M,Kt,64)),Yo=a(le?Vn({color:G.color,distance:G.dist}):ot({tint:G.color,volume:1})),Zt=new N(Wo,Yo);Zt.renderOrder=1;const Qt=new N(a(Do(M,Kt,64)),a(Fo({intensity:.35})));Qt.renderOrder=4;const Jt=new N(z,Pt);Jt.renderOrder=2;const eo=new N(z,Xt);eo.renderOrder=3;const vt=Eo(M);a(vt.top),a(vt.plug);const to=new N(vt.top,Pt);to.renderOrder=2;const oo=new N(vt.top,Xt);oo.renderOrder=3;const no=new N(vt.plug,a(nt({roughness:.6,frost:.6,color:se?"#2a6a38":"#ffffff"})));no.renderOrder=3;const Vo=S.byText(R),ao=new N(a(Lo(M)),a(Bo(S,{rect:Vo.rect})));ao.castShadow=!0,J.add(Zt,Qt,Jt,eo,to,oo,no,ao);const Ot=new N(z,a(new St({colorWrite:!1,depthWrite:!0,transparent:!0})));return Ot.renderOrder=6,Ot.castShadow=!0,J.add(Ot),J.scale.setScalar(j),J.position.copy($),J.rotation.y=de,o.add(J),F.push(J),J};D({type:"poison",text:"TR. ACONITI",glass:"green",liquid:{color:"#0a2410",dist:.025},fill:.6,scale:1.32,at:i(-.076,ee,-.33),rot:.12}),D({type:"narrow",text:"TR. ZINGIB. F.",glass:"flint",liquid:{color:"#b0601e",dist:.05},fill:.62,scale:.92,at:i(.035,ee,-.43),rot:-.1});let O=null;const K={hi:null,building:!1},re=t.keyDetail??(e?12:10),Z=-.6,te=M=>{M.rotation.set(-Math.PI/2,0,0);const R=new ie;R.add(M),R.rotation.y=Z,R.updateMatrixWorld(!0);const E=new xo().setFromObject(R),G=E.getCenter(new ce);return R.position.set(T.keySpot.x-G.x,ee-E.min.y+4e-4,T.keySpot.z-G.z),R.traverse(W=>{W.isMesh&&(W.castShadow=!0,W.receiveShadow=!0)}),R};if(t.heroKey!==!1){const M=ro({length:.17,finish:"show",detail:re});if(M.name="heroKey",t.mergeKey!==!1&&go(M),O=te(M),O.name="heroKeyHolder",o.add(O),t.keyDetailHi===!0){let R=null;if(O.traverse(E=>{!R&&E.isMesh&&(R=E)}),R){const E=R.onBeforeRender;R.onBeforeRender=function(G,W,j,...$){var J;if(E.call(this,G,W,j,...$),K.building||K.hi||!j.isPerspectiveCamera||(J=j.parent)!=null&&J.isCubeCamera)return;const de=o.localToWorld(T.keySpot.clone());if(j.position.distanceTo(de)>.37)return;K.building=!0,(typeof requestIdleCallback=="function"?requestIdleCallback:H=>setTimeout(H,30))(()=>{const H=ro({length:.17,finish:"show",detail:4});H.name="heroKey";const z=te(H);z.name="heroKeyHolder",z.visible=O.visible,o.add(z),o.remove(O),O.traverse(se=>{se.isMesh&&se.geometry.dispose()}),O=z,K.hi=z})}}}}{const M=document.createElement("canvas");M.width=M.height=128;const R=M.getContext("2d"),E=R.createRadialGradient(64,64,0,64,64,64);E.addColorStop(0,"rgba(0,0,0,1)"),E.addColorStop(.5,"rgba(0,0,0,0.55)"),E.addColorStop(1,"rgba(0,0,0,0)"),R.fillStyle=E,R.fillRect(0,0,128,128);const G=a(new Fe(M)),W=a(new St({map:G,transparent:!0,depthWrite:!1,color:0,opacity:.75,polygonOffset:!0,polygonOffsetFactor:-2})),j=($,de,le,J,H=0,z=.75)=>{const se=new N(new ke(le,J),z===.75?W:W.clone());z!==.75&&(se.material.opacity=z),se.rotation.set(-Math.PI/2,0,H),se.position.set($,ee+3e-4,de),se.renderOrder=-1,o.add(se)};j(T.candleSpot.x,T.candleSpot.z,.19,.19,0,.6),j(.47,-.3,.27,.13,.5,.55),j(C.group.position.x,C.group.position.z,.17,.17,0,.6),O&&(j(T.keySpot.x,T.keySpot.z,.06,.19,Z,.5),j(T.keySpot.x,T.keySpot.z,.2,.3,Z,.32));for(const $ of F)j($.position.x,$.position.z,.11*$.scale.x,.11*$.scale.x,0,.5)}const Y=oa({low:e,labelAtlas:S});o.add(Y.group);const X=new ie;X.name="shop-lights",o.add(X);const fe=new ne("#ff9236"),xe=new Yt(fe,0,0,2);xe.visible=!1;const ye=.42,oe=new _t(fe,ye,1.1,1.3,.45,2);oe.position.copy(A),oe.target.position.set(A.x+.05,ee-.3,A.z-.08),oe.castShadow=!0,oe.shadow.mapSize.set(e?512:1024,e?512:1024),oe.shadow.camera.near=.004,oe.shadow.camera.far=1.2,oe.shadow.bias=-3e-4,oe.shadow.normalBias=.0015,oe.shadow.radius=7,oe.shadow.blurSamples=12,X.add(oe,oe.target);const Se=document.createElement("canvas");Se.width=Se.height=128;const Le=a(new Fe(Se));Le.colorSpace=Ve;const Qe=Array.from({length:40},()=>({x:n()*128,y:n()*128,v:8+n()*30,l:6+n()*22})),je=M=>{const R=Se.getContext("2d");R.fillStyle="#ffffff",R.fillRect(0,0,128,128),R.fillStyle="#1a1a1a",R.fillRect(62,0,4,128);for(let E=1;E<4;E++)R.fillRect(0,E*32-2,128,4);R.fillRect(0,0,128,3),R.fillRect(0,125,128,3),R.fillRect(0,0,3,128),R.fillRect(125,0,3,128);for(const E of Qe){const G=(E.y+M*E.v)%140-12,W=R.createLinearGradient(0,G-E.l,0,G);W.addColorStop(0,"rgba(60,60,60,0)"),W.addColorStop(1,"rgba(60,60,60,0.55)"),R.fillStyle=W,R.fillRect(E.x,G-E.l,2,E.l),R.fillStyle="rgba(0,0,0,0.5)",R.beginPath(),R.arc(E.x+1,G,1.8,0,Math.PI*2),R.fill()}Le.needsUpdate=!0};je(0);const q=i(-1.33,1.65,-1.95),ue=.55,pe=new _t(new ne("#6f86b8"),ue,0,.36,.8,2);pe.position.copy(q),pe.target.position.set(.1,ee+.3,-.6),pe.map=Le,pe.castShadow=!1,pe.shadow.mapSize.set(512,512),pe.shadow.camera.near=.5,pe.shadow.camera.far=5,pe.shadow.bias=-4e-4,pe.shadow.radius=6,X.add(pe,pe.target);const Re=2.2,Ne=new _t(16751164,Re,0,.8,1,2);Ne.position.set(.35,1.35,-.35),Ne.target.position.set(.35,.62,-1.45),X.add(Ne.target);const Be=new _t(16751164,.5,1.4,.5,.7,2);Be.position.set(-.55,ee+.75,-.75),Be.target.position.set(-.02,ee+.1,-.34),X.add(Be,Be.target),X.add(Ne);const ft=new dn(1709588,2757128,.06);X.add(ft);const rt=Y.lamps.map(M=>M.light.intensity=.9),Oe=(()=>{const M=e?16:40,R=new So,E=new Float32Array(M*3),G=new Float32Array(M);for(let $=0;$<M;$++){const de=n()*Math.PI*2,le=.04+Math.sqrt(n())*.26;E[$*3]=A.x+Math.cos(de)*le,E[$*3+1]=ee+.04+n()*.3,E[$*3+2]=A.z+Math.sin(de)*le*.8,G[$]=n()}R.setAttribute("position",new ct(E,3)),R.setAttribute("aSeed",new ct(G,1));const W=new Pe({uniforms:{uTime:{value:0},uLight:{value:A.clone()},uI:{value:1},uPx:{value:900},uFocus:{value:.6}},vertexShader:`
        attribute float aSeed; uniform float uTime; uniform vec3 uLight; uniform float uI; uniform float uPx; uniform float uFocus;
        varying float vB;
        void main() {
          vec3 p = position;
          float t = uTime * (0.04 + aSeed * 0.05);
          p.x += sin(t * 3.0 + aSeed * 40.0) * 0.03;
          p.y += mod(t * 0.3 + aSeed, 1.0) * 0.06 - 0.03 + sin(t * 2.0 + aSeed * 9.0) * 0.02;
          p.z += cos(t * 2.3 + aSeed * 21.0) * 0.03;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float z = -mv.z;
          float d = distance(p, uLight);
          // lit only inside the candle's reach; tumbling glints
          float lit = uI * 0.05 / (d * d + 0.004) * smoothstep(0.32, 0.12, d);
          lit *= 0.55 + 0.45 * sin(uTime * (1.3 + aSeed * 2.0) + aSeed * 30.0);
          // a 0.5 mm mote; blur disc from the lens (f/2.8, 28 mm, in px of uPx)
          float core = 0.0005 * uPx / z;
          float blur = abs(z - uFocus) / z * uPx * 0.0045;
          float size = clamp(max(core * 2.0, blur) + 2.0, 2.5, 18.0);
          vB = lit * (6.0 / (size * size));
          gl_PointSize = size;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying float vB;
        void main() {
          float r = length(gl_PointCoord - 0.5) * 2.0;
          float a = smoothstep(1.0, 0.35, r);
          gl_FragColor = vec4(vec3(1.0, 0.72, 0.45) * vB * a, 1.0);
        }`,transparent:!0,depthWrite:!1,blending:Ct}),j=new fn(R,W);return j.frustumCulled=!1,j.renderOrder=30,o.add(j),a(R),a(W),{mat:W,pts:j}})();Oe.pts.onBeforeRender=(M,R,E)=>{if(!E.isPerspectiveCamera)return;const G=M.getDrawingBufferSize(c).y;Oe.mat.uniforms.uPx.value=G/2/Math.tan(ve.degToRad(E.fov)/2),Oe.mat.uniforms.uFocus.value=t.focusDistance??E.position.distanceTo(o.localToWorld(T.keySpot.clone()))};const we={...Ut.calm};let Me=null;function pt(M,{duration:R}={}){const E=Ut[M]||Ut.calm,G={...we},W=R??(s?.6:fa[M]||2);return Me&&Me.resolve(),new Promise(j=>{if(W<=0){Object.assign(we,E),j(),Me=null;return}Me={from:G,to:E,t:0,d:W,resolve:j}})}let $e=null;function Bt(M=1){$e={t:0,s:M*we.win>.2?M:0}}function kt(M){if(!$e)return 0;const R=$e.t+=M;if(R>1.6)return $e=null,0;if(s)return $e.s*.35*Math.sin(Math.PI*R/1.6);const E=(G,W,j)=>R<G?0:Math.min(1,(R-G)/W)*Math.exp(-(R-G)/j);return $e.s*(.75*E(0,.03,.09)+1.15*E(.36,.04,.3))}let Ce=null;function Je(M=1){return Ce&&Ce.resolve(),new Promise(R=>{Ce={t:0,d:s?.6:1.6,s:M,resolve:R}})}const ht=new ne;let V=0;function U(M,R){if(Me){Me.t+=M;const H=Math.min(1,Me.t/Me.d),z=H*H*(3-2*H);for(const se of Object.keys(we))we[se]=ve.lerp(Me.from[se],Me.to[se],z);if(H>=1){const se=Me.resolve;Me=null,e||me(),se()}}let E=0;if(Ce){Ce.t+=M;const H=Ce.t/Ce.d;if(E=Math.sin(Math.min(1,H)*Math.PI)*Ce.s,H>=1){const z=Ce.resolve;Ce=null,z()}}const G=s?.25:1,W=Wt(R)*.15*G*we.flick+Wt(R*.31+5)*.05,j=Math.max(.05,(1+W-E*.65)*we.candle),$=(Math.sin(R*.9)*.35+Wt(R*.5+2)*.25)*G+E*4.5;v.uniforms.uTime.value=R,v.uniforms.uI.value=j,v.uniforms.uLean.value=$,v.uniforms.uFlick.value=Math.abs(W)*3+E,v.uniforms.uStretch.value=1+W*.6-E*.35,v.halo.uI.value=.5*j,ht.copy(fe).lerp(new ne("#ff6a10"),Math.max(0,-W)*2+E*.3),xe.color.copy(ht),oe.color.copy(ht),oe.intensity=ye*j;const de=$*.0025;oe.position.set(A.x+de,A.y+W*.002,A.z),xe.position.copy(oe.position),b.wax.userData.uniforms.uFlameI.value=j,Oe.mat.uniforms.uTime.value=R,Oe.mat.uniforms.uI.value=j;const le=we.gas*(1+Math.sin(R*1.3)*.015);Y.lamps.forEach((H,z)=>H.light.intensity=rt[z]*le),Y.lampMat.uniforms.uI.value=Math.max(.02,we.gas);const J=kt(M);pe.intensity=ue*we.win*(1+J*14),Y.window.material.uniforms.uFlash.value=J,Ne.intensity=Re*le,Be.intensity=.5*le,qt.value.setRGB(1,.62,.32).multiplyScalar(.25+.75*Math.max(le,we.candle*.6)),Y.window.material.uniforms.uI.value=.3+.7*we.win,Y.carboy.liquid.uniforms.uGlow.value=we.carboy,Y.carboy.pool.uniforms.uI.value=we.carboy,Y.carboy.light.intensity=0,ft.intensity=.06*(we.amb+Math.min(we.amb,5)*J*5),Y.bounce.value=2*le,Y.update(M,R),V+=M,V>1/12&&!s&&(V=0,je(R))}const Q=Promise.all([wn(),_.ready,l?l.ready:Promise.resolve(),yn().then(()=>{S.redraw(),Y.labelRedraw()})]).then(()=>(me(),!0)),he=i(0,ee+.14,.02);{const M=new N(new It(.9,24,12,0,Math.PI*2,0,Math.PI*.25),new St({color:new ne(.2,.11,.045),side:pn}));M.position.copy(he).setY(ee-.1),M.layers.set(1),M.name="reflection-bounce-card",o.add(M),a(M.geometry),a(M.material)}function me(){if(!l||!t.renderer)return;let M=o;for(;M.parent;)M=M.parent;let R=null;M===o&&(R=new jt,R.add(o),M=R),o.updateMatrixWorld(!0);const E=Y.lampMat.uniforms.uI.value;Y.lampMat.uniforms.uI.value=E*.1,v.haloMesh.visible=!1,l.capture(M,o.localToWorld(he.clone())),v.haloMesh.visible=!0,Y.lampMat.uniforms.uI.value=E,R&&R.remove(o)}return U(0,0),{group:o,anchors:T,environment:u,fovFor:M=>ve.clamp(2*ve.radToDeg(Math.atan(.195/M)),42,46),focusFor:(M,R)=>M.position.distanceTo(R),ready:Q,captureEnvironment:me,update:U,setMood:pt,flickerCandle:Je,lightning:Bt,get heroKey(){return O},setHeroKey(M){O&&(O.visible=M)},lights:{candlePoint:xe,candleSpot:oe,windowLight:pe},dispose(){r.forEach(M=>{var R;return(R=M.dispose)==null?void 0:R.call(M)}),Y.dispose(),l&&l.dispose(),o.traverse(M=>{M.geometry&&M.geometry.dispose()})}}}export{ee as TOP,ma as createBackdropBlur,va as createShop,ua as createShopPost};
