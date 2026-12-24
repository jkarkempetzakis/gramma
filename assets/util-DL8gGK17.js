const x=t=>t<0?0:t>1?1:t,_=(t,a,n)=>{const o=x((n-t)/(a-t));return o*o*(3-2*o)};function w(t){let a=t>>>0;return()=>{a=a+1831565813>>>0;let n=a;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function C(t){const a=w(t),n=256,o=new Uint16Array(n*2),e=new Float32Array(n);for(let s=0;s<n;s++)o[s]=s,e[s]=a();for(let s=n-1;s>0;s--){const i=a()*(s+1)|0,r=o[s];o[s]=o[i],o[i]=r}for(let s=0;s<n;s++)o[n+s]=o[s];const c=(s,i)=>e[o[o[s&255]+i&511]],l=(s,i)=>{const r=Math.floor(s),f=Math.floor(i),h=s-r,p=i-f,u=h*h*(3-2*h),d=p*p*(3-2*p),m=c(r,f),g=c(r+1,f),v=c(r,f+1),y=c(r+1,f+1);return m+(g-m)*u+(v-m)*d+(m-g-v+y)*u*d};return{noise:l,fbm:(s,i,r=4)=>{let f=0,h=.5,p=1,u=0;for(let d=0;d<r;d++)f+=l(s*p,i*p)*h,u+=h,h*=.5,p*=2.03;return f/u}}}const b={linear:t=>t,inCubic:t=>t*t*t,outCubic:t=>1-(1-t)**3,outQuart:t=>1-(1-t)**4,inOutCubic:t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,inOutSine:t=>-(Math.cos(Math.PI*t)-1)/2,outSine:t=>Math.sin(t*Math.PI/2),inSine:t=>1-Math.cos(t*Math.PI/2)};class L{constructor(){this.items=[]}tween(a,n,o=b.inOutCubic,e=0){return new Promise(c=>{this.items.push({t:0,duration:Math.max(a,1e-4),delay:e,onUpdate:n,easing:o,resolve:c})})}wait(a){return this.tween(a,S,b.linear)}update(a){const n=this.items;for(let o=n.length-1;o>=0;o--){const e=n[o];if(e.t+=a,e.t<e.delay)continue;const c=x((e.t-e.delay)/e.duration);e.onUpdate(e.easing(c),c),c>=1&&(n[o]=n[n.length-1],n.pop(),e.resolve())}}clear(){this.items.length=0}}function S(){}function A(){return typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}const P=`
vec4 foldPanel(float d, float r, float a, float k) {
  r = max(r, 1e-5);
  float L = r * a;
  if (d <= L) {
    float phi = d / r;
    return vec4(r * sin(phi), r * (1.0 - cos(phi)), -sin(phi), cos(phi));
  }
  float s = d - L;
  float y0 = r * sin(a);
  float z0 = r * (1.0 - cos(a));
  float ang = a + k * s;
  float y; float z;
  if (abs(k) < 1e-4) {
    y = y0 + s * cos(a);
    z = z0 + s * sin(a);
  } else {
    y = y0 + (sin(ang) - sin(a)) / k;
    z = z0 + (cos(a) - cos(ang)) / k;
  }
  return vec4(y, z, -sin(ang), cos(ang));
}
`;function N(t,a,n,o,e){a=Math.max(a,1e-5);const c=a*n;if(t<=c){const r=t/a;return e.along=a*Math.sin(r),e.up=a*(1-Math.cos(r)),e.nAlong=-Math.sin(r),e.nUp=Math.cos(r),e}const l=t-c,M=a*Math.sin(n),s=a*(1-Math.cos(n)),i=n+o*l;return Math.abs(o)<1e-4?(e.along=M+l*Math.cos(n),e.up=s+l*Math.sin(n)):(e.along=M+(Math.sin(i)-Math.sin(n))/o,e.up=s+(Math.cos(n)-Math.cos(i))/o),e.nAlong=-Math.sin(i),e.nUp=Math.cos(i),e}function j(t,a,n){Object.assign(t.uniforms,a),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
${P}
${n}`).replace("#include <begin_vertex>","vec3 transformed; vec3 _paperN; paperVertex(position, transformed, _paperN);"),t.vertexShader.includes("#include <beginnormal_vertex>")&&(t.vertexShader=t.vertexShader.replace("#include <beginnormal_vertex>","vec3 _paperP0; vec3 objectNormal; paperVertex(position, _paperP0, objectNormal);"))}function O(t,a){const n=document.createElement("canvas");n.width=n.height=t;const o=n.getContext("2d"),e=o.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(const[c,l]of a)e.addColorStop(c,l);return o.fillStyle=e,o.fillRect(0,0,t,t),n}export{L as A,w as a,O as b,x as c,b as e,N as f,j as i,C as m,A as p,_ as s};
