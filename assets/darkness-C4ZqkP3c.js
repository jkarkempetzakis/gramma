import{l as Y}from"./assets-Dy11FSTP.js";import{e as M,A as z}from"./util-DL8gGK17.js";import{a1 as E,L as O,x as w,G as U,V as T,w as q,X as D,R as W,a as S,P as A,p as X,a2 as N,a3 as Z,a4 as G}from"./main-BOEAhUPq.js";let m=null;function _(){if(m)return m;const t=256,u=new Uint8Array(t*t);let x=90210;for(let s=0;s<u.length;s++)x=Math.imul(x,1664525)+1013904223>>>0,u[s]=x>>>24;const v=new Uint8Array(t*t*4);for(let s=0;s<t;s++)for(let a=0;a<t;a++){const l=s*t+a;v[l*4]=u[l],v[l*4+1]=u[(s+17)%t*t+(a+37)%t],v[l*4+3]=255}return m=new q(v,t,t,D),m.wrapS=m.wrapT=W,m.minFilter=m.magFilter=O,m.needsUpdate=!0,m}const B=`
  uniform sampler2D uNoise; uniform float uT;
  float n3(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    vec2 g = textureLod(uNoise, (i.xy + vec2(37.0, 17.0) * mod(i.z, 256.0) + f.xy + 0.5) / 256.0, 0.0).rg;
    return mix(g.r, g.g, f.z);
  }
  float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n3(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
  float fbm3(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 3; i++) { s += a * n3(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
  float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
  // streams outward from c, thinning over R beyond a shape's edge d
  float smoke(vec2 p, vec2 c, float d, float R, float reach) {
    float most = reach - d / R + 1.0;
    if (most <= 0.0) return 0.0;
    vec2 v = p - c;
    v += (vec2(fbm3(vec3(p * 0.010, uT * 0.16)), fbm3(vec3(p * 0.010 + 31.0, uT * 0.16))) - 0.44) * 130.0;
    v += (vec2(n3(vec3(p * 0.035, uT * 0.4)), n3(vec3(p * 0.035 + 9.0, uT * 0.4))) - 0.5) * 22.0;
    float l = length(v);
    vec2 dir = v / max(l, 1.0);
    float b = fbm(vec3(v * 0.016, uT * 0.3));
    float a = mix(b, fbm(vec3(dir * 2.6 + 5.0, l * 0.0075 - uT * 0.3 + 60.0)), smoothstep(30.0, 130.0, l));
    return smoothstep(0.0, 0.62, reach - d / R + (a * 0.8 + b * 0.35 - 0.56) * 2.6);
  }`,C=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>`,K=t=>new X({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:G,blendSrc:Z,blendDst:N,...t});function I({group:t,flip:u,body:x,size:v,tip:s}){const{w:a,h:l,mm:R}=v,h={uNoise:{value:_()},uT:{value:0},uHalf:{value:new w(a/2,l/2)},uTip:{value:new w(s.x,s.y)}},y="varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",p={...h,uK:{value:0}},c=new S(new A(a*2.3,l*2.6),K({uniforms:p,vertexShader:y,fragmentShader:`
        varying vec2 vP; uniform vec2 uHalf, uTip; uniform float uK;
        ${B}
        void main() {
          float d = box(vP, uHalf - 3.0);
          float s = smoke(vP * 3.0, vec2(0.0), max(d, 0.0) * 3.0, 165.0, uK * 1.35 - 0.24);
          vec2 e = smoothstep(vec2(1.0), vec2(0.72), abs(vP) / (uHalf * vec2(2.3, 2.6)));
          gl_FragColor = vec4(0.0, 0.0, 0.0, s * e.x * e.y * 0.97);
          ${C}
        }`}));c.scale.setScalar(R),c.position.z=2e-5,c.renderOrder=1,t.add(c);const f={...h,uK:{value:0},uBurst:{value:0}},r=new S(new A(a*1.9,l*2.2),K({uniforms:f,vertexShader:y,fragmentShader:`
        varying vec2 vP; uniform vec2 uHalf, uTip; uniform float uK, uBurst;
        ${B}
        float seg(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, r = b - a; return length(q - r * clamp(dot(q, r) / dot(r, r), 0.0, 1.0)); }
        void main() {
          vec2 top = vec2(uHalf.x - 1.2, uHalf.y);
          float d = min(seg(vP, vec2(-top.x, top.y), uTip), seg(vP, top, uTip));
          // it shows as a line of dark first, then smokes
          float line = 1.0 - smoothstep(0.0, 1.5, d + (n3(vec3(vP * 0.5, uT * 0.5)) - 0.35) * 1.4);
          float s = smoke(vP * 3.0, uTip * 3.0, d * 3.0, mix(46.0, 120.0, uBurst), uK * 0.62 + uBurst * 0.95 - 0.22);
          vec2 e = smoothstep(vec2(1.0), vec2(0.7), abs(vP) / (uHalf * vec2(1.9, 2.2)));
          float seal = smoothstep(9.0, 13.5, length(vP - uTip)); // the wax stays clear of it
          gl_FragColor = vec4(0.0, 0.0, 0.0, max(line * uK, s) * e.x * e.y * mix(seal, 1.0, uBurst) * 0.95);
          ${C}
        }`}));r.position.z=3.4,r.renderOrder=7,x.add(r);const n=(o,g,d,P)=>{const e=o.value;return P.tween(d,i=>o.value=e+(g-e)*i,M.inOutSine)};return{update(o){h.uT.value=o,c.position.x=u.position.x,c.position.y=u.position.y,c.visible=p.uK.value>.01,r.visible=f.uK.value+f.uBurst.value>.01},to:(o,g,d)=>n(p.uK,o,g,d),seams:(o,g,d)=>n(f.uK,o,g,d),burst(o){return n(p.uK,1,.5,o).then(()=>n(p.uK,.5,3,o)),n(f.uBurst,1,.45,o).then(()=>Promise.all([n(f.uBurst,0,1.5,o),n(f.uK,0,1.3,o)]))},dispose(){for(const o of[c,r])o.geometry.dispose(),o.material.dispose()}}}const J={half:277.5,y:622,H:960};function Q({letter:t,camera:u,renderer:x}){const v=new z,s=new E;s.generateMipmaps=!1,s.minFilter=O;const a={uNoise:{value:_()},uT:{value:0},uEyes:{value:s},uRes:{value:new w(1,1)},uC:{value:new w},uX:{value:new w(1,0)},uY:{value:new w(0,1)},uAura:{value:0},uRise:{value:0},uBlack:{value:0}},l=`
    uniform vec2 uRes, uC, uX, uY; uniform float uAura, uRise, uBlack; uniform sampler2D uEyes;
    ${B}
    vec2 at() { return vec2((gl_FragCoord.x - uRes.x * 0.5) / uRes.y * 960.0 + 270.0, 960.0 - gl_FragCoord.y / uRes.y * 960.0); }
    float sheet(vec2 p) { vec2 r = p - uC, b = vec2(length(uX), length(uY)); return box(vec2(dot(r, uX) / b.x, dot(r, uY) / b.y), b); }`,R=(e,i)=>{const b={...a,uZ:{value:0}},k=new S(new A(2,2),K({uniforms:b,vertexShader:"uniform float uZ; void main() { gl_Position = vec4(position.xy, uZ, 1.0); }",fragmentShader:e}));return k.frustumCulled=!1,k.renderOrder=i,k.visible=!1,k},h=R(`${l}
    // c: the middle of the eye line; w: the engraving's width
    vec3 engraved(vec2 p, vec2 c, float w) {
      vec2 q = (p - c) / w + vec2(0.493, 0.315);
      vec2 uv = vec2(q.x, 1.0 - q.y * 1.8);
      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec3(0.0);
      return textureLod(uEyes, uv, 0.0).rgb;
    }
    float sockets(vec2 p, vec2 c, float w) {
      vec2 a = p - c + vec2(0.189, 0.0) * w, b = p - c - vec2(0.184, 0.0) * w;
      return min(length(a * vec2(1.0, 1.5)), length(b * vec2(1.0, 1.5))) / w;
    }
    void main() {
      vec2 p = at();
      float d = sheet(p), breathe = 0.5 + 0.5 * sin(uT * 1.1);
      float top = uC.y - length(uY);
      vec2 c = vec2(270.0, top - 140.0);
      const float w = 640.0;
      float dark = smoke(p, uC, max(d, 0.0), 105.0, uAura * (1.15 + 0.08 * breathe) - 0.3) * 0.96;
      vec3 light = vec3(0.0);
      if (uRise > 0.001) {
        dark = max(dark, 0.99 * smoke(p, c + vec2(0.0, 25.0), max(length((p - c - vec2(0.0, 95.0)) * vec2(1.0, 0.62)) - 120.0, 0.0), 260.0, uRise * 1.5 - 0.25));
        dark = max(dark, 0.72 * uRise); // the rest of the room sinks with it
        vec3 e = engraved(p, c, w);
        float veil = smoothstep(0.36, 0.03, sockets(p, c, w) + (fbm(vec3(p * 0.013, uT * 0.22)) - 0.5) * 0.28);
        // the candle, from below, finds only the sockets and the bridge of the nose
        float below = mix(0.35, 1.25, smoothstep(c.y - 90.0, c.y + 70.0, p.y));
        float show = smoothstep(0.3, 0.85, uRise);
        light = pow(vec3(1.0, 0.55, 0.26) * pow(1.0 - e.r, 2.1) * 0.45 * below, vec3(2.2)) * 2.3 * e.b * show * veil;
        // human eyes catch the light; then nothing in them does
        light *= mix(1.0 + e.g * 2.6, 1.0 - e.g, uBlack);
        vec2 g1 = p - c + vec2(0.183, 0.012) * w, g2 = p - c - vec2(0.186, -0.012) * w;
        light += vec3(1.0, 0.45, 0.16) * (exp(-dot(g1, g1) / 5.0) + exp(-dot(g2, g2) / 5.0)) * 0.42 * uBlack * show;
      }
      gl_FragColor = vec4(light, dark);
      ${C}
    }`,4),y=R(`${l}
    void main() {
      vec2 p = at();
      float d = sheet(p);
      if (d > 14.0) discard; // the sheet curls a little past its flat outline
      float k = max(uRise, uAura * 0.72), top = uC.y - length(uY);
      float a = smoke(p, vec2(270.0, uC.y - 62.0), max(-d, 0.0), 26.0, k * 0.95 - 0.3);
      if (uRise > 0.001) a = max(a, smoke(p, vec2(270.0, top - 115.0), max(p.y - top, 0.0), 70.0, uRise - 0.35));
      gl_FragColor = vec4(0.0, 0.0, 0.0, a * 0.9);
      ${C}
    }`,8),p=new U;p.name="stare",p.add(h,y);const{width:c,height:f}=t.size,r=[new T,new T(c/2,0,0),new T(0,-f/2,0)].map(e=>({local:e,w:new T,s:new w})),n=new T,o=new w;function g(e){return n.copy(r[0].w).sub(u.position).multiplyScalar(e).add(u.position).project(u),n.z}function d(){t.group.updateWorldMatrix(!0,!1),u.updateMatrixWorld();for(const e of r)e.w.copy(e.local).applyMatrix4(t.group.matrixWorld),n.copy(e.w).project(u),e.s.set(n.x*480*u.aspect+270,480-n.y*480);a.uC.value.copy(r[0].s),a.uX.value.copy(r[1].s).sub(r[0].s),a.uY.value.copy(r[2].s).sub(r[0].s)}const P=Y("img/stare.png").then(e=>{if(!e)return;const i=document.createElement("canvas");i.width=e.width,i.height=e.height,i.getContext("2d").drawImage(e,0,0),s.image=i,s.needsUpdate=!0});return{group:p,ready:P,place:d,get sheet(){return d(),{centre:a.uC.value,half:a.uY.value.length()}},tween(e,i,b,k=M.inOutSine){const F=a[{aura:"uAura",rise:"uRise",black:"uBlack"}[e]],H=F.value;return v.tween(b,$=>F.value=H+(i-H)*$,k)},update(e,i){v.update(e),a.uT.value=i;const b=a.uAura.value>.01||a.uRise.value>.01;h.visible=y.visible=b,b&&(x.getDrawingBufferSize(o),a.uRes.value.copy(o),d(),h.material.uniforms.uZ.value=g(1.16),y.material.uniforms.uZ.value=g(.8))},dispose(){for(const e of[h,y])e.geometry.dispose(),e.material.dispose();s.dispose()}}}export{J as S,I as a,Q as c};
