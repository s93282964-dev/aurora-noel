import{C as F,B as ie,a as P,S as E,A as J,P as ce,G as fe,b as bt,E as wt,M as V,c as U,d as et,F as A,V as q,e as xt,T as Mt,f as Ae,I as Re,O as tt,g as Ct,h as St,i as it,j as He,k as Tt,l as st,N as yt,m as _t,U as we,n as I,W as ge,H as ve,o as Pt,p as At,R as Rt,q as Et,r as zt,L as Ft,s as Bt,t as Dt,u as at,v as It,w as Lt,x as Ut,y as Gt,z as Nt,D as We,J as Ot,K as kt,Q as je,X as Vt,Y as Qt,Z as Ye,_ as Ee}from"./three-CEwr-xBw.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();const w={tree:{startY:-5.2,height:14.6,radius:5.9,count:6e3,liteCount:1500},palette:{gold:"#ffd98a",red:"#ff5964",cream:"#fff2d5",ice:"#a6defb",weights:[.62,.18,.12,.08]},ornament:{gift:220,ball:180},sky:{stars:4e3,snow:1400},render:{dprMax:1.45,exposure:1.12,bloomStrength:.82,bloomRadius:.45,bloomThreshold:.72},input:{burstHold:220}};function W(i=1){let e=i>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const N=Math.PI*2,{startY:Z,height:le,radius:ot}=w.tree;function xe(i){const e=Math.max(0,1-i);return ot*Math.pow(e,.82)*(.86+.14*Math.min(1,i*9))}const Ie=`
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aSeed;
  attribute float aKind;     // 0 普通粒子 1 高光粒子
  attribute vec3 aDrift;     // 绽放时的位移方向
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSpread;     // 0=归位 1=完全绽放
  uniform float uAudio;      // 音乐/交互脉冲
  varying vec3 vColor;
  varying float vKind;
  varying float vFade;

  void main() {
    vec3 pos = position + aDrift * uSpread;
    // 呼吸 + 每颗粒子独立闪烁
    float tw = 0.55 + 0.45 * sin(uTime * 2.6 + aSeed * 31.4);
    float breathe = 1.0 + 0.035 * sin(uTime * 0.9 + aSeed * 6.28);
    pos.xz *= breathe;
    pos.y += 0.05 * sin(uTime * 1.4 + aSeed * 9.7);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float depth = clamp((mv.z + 24.0) / 34.0, 0.0, 1.0);
    float size = aSize * (0.75 + 0.45 * tw + 0.35 * uAudio) * breathe;
    gl_PointSize = size * uPixelRatio * (26.0 / max(1.0, -mv.z));
    gl_PointSize = max(1.0, min(gl_PointSize, 42.0));

    vColor = aColor * (0.72 + 0.5 * tw + 0.35 * uAudio);
    vKind = aKind;
    vFade = mix(0.45, 1.0, depth) * (1.0 - 0.15 * uSpread);
  }
`,Le=`
  varying vec3 vColor;
  varying float vKind;
  varying float vFade;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float core = exp(-r * r * 26.0);
    float halo = exp(-r * r * 5.2) * (1.0 - smoothstep(0.62, 1.0, r));
    // 十字星芒（只在 kind 为 1 的高光粒子上出现）
    float glint = exp(-abs(p.x) * 34.0 - abs(p.y) * 5.0) + exp(-abs(p.y) * 34.0 - abs(p.x) * 5.0);
    float b = halo * 0.62 + core * 0.9 + glint * vKind * 0.55;
    vec3 col = vColor + core * 0.62;
    gl_FragColor = vec4(col, b * vFade);
    #include <colorspace_fragment>
  }
`;function _e(i=w.tree.count,e){const t=W(20261225),o=Object.assign({},w.palette,e||{}),a=[o.gold,o.red,o.cream,o.ice].map(c=>new F(c)),s=o.weights,r=[s[0],s[0]+s[1],s[0]+s[1]+s[2],1],l=i,n=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*3),d=new Float32Array(l),p=new Float32Array(l),b=new Float32Array(l),x=new F;for(let c=0;c<l;c++){const _=Math.pow(t(),1.34)*.995,S=t()*N,Q=xe(_)*(.52+t()*.5),ae=(t()-.5)*.42,O=Math.cos(S)*Q,j=Z+le*_+ae,Y=Math.sin(S)*Q;n[c*3]=O,n[c*3+1]=j,n[c*3+2]=Y;const $=t(),ee=7+t()*9;h[c*3]=Math.cos(S)*ee*(.4+$),h[c*3+1]=1.5+t()*5.5,h[c*3+2]=Math.sin(S)*ee*(.4+$);const K=t(),T=K<r[0]?0:K<r[1]?1:K<r[2]?2:3,D=.35+t()*.65;x.copy(a[T]).multiplyScalar(D),u[c*3]=x.r,u[c*3+1]=x.g,u[c*3+2]=x.b;const he=t()>.985;b[c]=he?1:0,d[c]=he?5.5+t()*3.5:.85+t()*t()*2.6,p[c]=t()}const M=new ie;M.setAttribute("position",new P(n,3)),M.setAttribute("aDrift",new P(h,3)),M.setAttribute("aColor",new P(u,3)),M.setAttribute("aSize",new P(d,1)),M.setAttribute("aSeed",new P(p,1)),M.setAttribute("aKind",new P(b,1));const g=new E({vertexShader:Ie,fragmentShader:Le,transparent:!0,depthWrite:!1,blending:J,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uSpread:{value:0},uAudio:{value:0}}}),y=new ce(M,g);return y.frustumCulled=!1,{points:y,material:g}}function Ht(){const i=new fe;i.position.y=Z+le+.62;const e=new bt,t=.95,o=.4;for(let d=0;d<10;d++){const p=Math.PI/2+d*N/10,b=d%2?o:t,x=Math.cos(p)*b,M=Math.sin(p)*b;d===0?e.moveTo(x,M):e.lineTo(x,M)}e.closePath();const a=new wt(e,{depth:.16,bevelEnabled:!0,bevelSize:.045,bevelThickness:.045,bevelSegments:2});a.center();const s=new V({color:"#ffd48c",emissive:"#ff9d47",emissiveIntensity:1.15,metalness:.6,roughness:.28}),r=new U(a,s),l=new et("#ffc179",16,16,2);l.position.set(0,.2,0);const n=new ie;n.setAttribute("position",new A([0,0,0],3)),n.setAttribute("aDrift",new A([0,0,0],3)),n.setAttribute("aColor",new A([1,.86,.6],3)),n.setAttribute("aSize",new A([7.5],1)),n.setAttribute("aSeed",new A([.4],1)),n.setAttribute("aKind",new A([1],1));const h=new E({vertexShader:Ie,fragmentShader:Le,transparent:!0,depthWrite:!1,blending:J,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uSpread:{value:0},uAudio:{value:0}}}),u=new ce(n,h);return i.add(r,u,l),{group:i,mesh:r,lamp:l,glowMat:h}}function Wt(){const i=W(36093),e=new fe,t=[],o=[],a=[],s=[],r=[],l=["#ffc774","#ffdf9e","#fff0c6","#ff9295","#83ead7"].map(g=>new F(g)),n=7.15,h=320;for(let g=0;g<h;g++){const y=.06+g/(h-1)*.88,c=y*N*n,_=y*.94+.02,S=xe(_)*1.02+.1,Q=Z+le*y+Math.sin(c*2+.9)*.12;t.push(Math.cos(c)*S,Q,Math.sin(c)*S);const ae=g%11===4||g%11===8,O=g%23===0,j=l[O?2:ae?g%2?3:4:g%3===0?1:0],Y=O?1.8:1.35;o.push(j.r*Y,j.g*Y,j.b*Y),a.push(O?6.4:ae?3.4:2.3+i()*1.1),s.push(i()),r.push(O?1:0)}const u=new ie;u.setAttribute("position",new A(t,3)),u.setAttribute("aDrift",new A(new Float32Array(t.length),3)),u.setAttribute("aColor",new A(o,3)),u.setAttribute("aSize",new A(a,1)),u.setAttribute("aSeed",new A(s,1)),u.setAttribute("aKind",new A(r,1));const d=new E({vertexShader:Ie,fragmentShader:Le,transparent:!0,depthWrite:!1,blending:J,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uSpread:{value:0},uAudio:{value:0}}}),p=new ce(u,d);p.frustumCulled=!1,e.add(p);const b=[];for(let g=0;g<=700;g++){const y=g/700,c=y*N*n,_=y*.94+.02,S=xe(_)*1.02+.1;b.push(new q(Math.cos(c)*S,Z+le*y+Math.sin(c*2+.9)*.12,Math.sin(c)*S))}const x=new xt(b),M=new U(new Mt(x,700,.018,4,!1),new V({color:"#f3ad56",metalness:.7,roughness:.35,emissive:"#ffad48",emissiveIntensity:.7}));return e.add(M),{group:e,bulbs:p,bulbMat:d}}function jt(i=w.ornament.ball){const e=W(88117),t=["#ffd98a","#ff5964","#f4f7fb","#8fd8ff","#e0b0ff","#ffb347"],o=new Ae(1,20,14),a=new Re(o,new V({metalness:.85,roughness:.18,envMapIntensity:1.4}),Math.max(1,i));a.count=i;const s=new tt,r=new F;for(let l=0;l<i;l++){const n=.06+e()*.86,h=e()*N,u=xe(n)*(.92+e()*.1);s.position.set(Math.cos(h)*u,Z+le*n+(e()-.5)*.2,Math.sin(h)*u);const d=.16+e()*.14;s.scale.setScalar(d),s.rotation.set(e()*N,e()*N,e()*N),s.updateMatrix(),a.setMatrixAt(l,s.matrix),r.set(t[Math.floor(e()*t.length)]),a.setColorAt(l,r)}return a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.frustumCulled=!1,a}function Yt(i=w.ornament.gift){const e=W(50123),t=new fe,o=new Ct(1,1,1),a=["#d43f4c","#1f7a4d","#c9a227","#2b4c7e","#8f3b52","#e8e2d0"],s=Math.max(1,i),r=new Re(o,new V({metalness:.15,roughness:.62}),s),l=new Re(o,new V({metalness:.65,roughness:.3,emissive:"#c9a227",emissiveIntensity:.22}),s);r.count=l.count=i;const n=new tt,h=new F,u=Z+.02;for(let d=0;d<i;d++){const p=e()*N,b=ot*(.35+e()*.85),x=.32+e()*.5,M=u+x/2+(e()<.28?x*.95:0);n.position.set(Math.cos(p)*b,M,Math.sin(p)*b*.9),n.rotation.set(0,e()*N,0),n.scale.set(x,x*(.7+e()*.4),x),n.updateMatrix(),r.setMatrixAt(d,n.matrix),h.set(a[Math.floor(e()*a.length)]).multiplyScalar(.55+e()*.5),r.setColorAt(d,h),n.scale.set(x*.18,x*(.7+.4)*1.02,x*1.02),n.updateMatrix(),l.setMatrixAt(d,n.matrix)}return r.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),t.add(r,l),t.frustumCulled=!1,t}function Kt(){const i=new St(.42,.62,1.6,12,1),e=new V({color:"#4a3524",metalness:.1,roughness:.9}),t=new U(i,e);return t.position.y=Z-.55,t}const Xt=`
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,qt=`
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uIntensity;

  // 2D 值噪声
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1,0)), u.x),
               mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
  }
  float fbm(vec2 p){
    float v = 0.0, amp = 0.5;
    for (int i = 0; i < 5; i++) { v += amp * noise(p); p *= 2.02; amp *= 0.5; }
    return v;
  }

  void main(){
    vec2 uv = vUv;
    float t = uTime * 0.045;

    // 横向流动的极光帘幕
    float n = fbm(vec2(uv.x * 3.2 + t, uv.y * 1.6 - t * 0.6));
    float n2 = fbm(vec2(uv.x * 6.4 - t * 1.3, uv.y * 2.8 + t * 0.4));

    // 竖向光柱
    float curtain = pow(max(0.0, 1.0 - abs(n * 2.0 - 1.0)), 2.2);
    curtain *= smoothstep(0.02, 0.35, uv.y) * (1.0 - smoothstep(0.55, 1.0, uv.y));

    float band = smoothstep(0.28, 0.72, uv.y) * (1.0 - smoothstep(0.72, 1.0, uv.y));
    float glow = curtain * (0.55 + 0.45 * n2) * band;

    vec3 col = mix(uColorA, uColorB, n2);
    col = mix(col, uColorC, pow(curtain, 3.0) * 0.55);

    // 天顶到地平线渐变压暗
    float horizon = smoothstep(0.0, 0.85, uv.y);
    col *= uIntensity * (0.35 + 0.65 * horizon);

    float alpha = clamp(glow * 1.35, 0.0, 1.0) * 0.9;
    gl_FragColor = vec4(col * glow * 1.25, alpha);
    #include <colorspace_fragment>
  }
`;function Zt(){const i=new it(2,2,1,1),e=new E({vertexShader:Xt,fragmentShader:qt,transparent:!0,depthWrite:!1,depthTest:!1,blending:J,uniforms:{uTime:{value:0},uColorA:{value:new F("#0f6b52")},uColorB:{value:new F("#38d9b0")},uColorC:{value:new F("#9ef1ff")},uIntensity:{value:1}}}),t=new U(i,e);return t.renderOrder=-10,{mesh:t,material:e}}function Jt(i=w.sky.stars){const e=W(1337),t=new Float32Array(i*3),o=new Float32Array(i),a=new Float32Array(i),s=new Float32Array(i*3),r=new F;for(let u=0;u<i;u++){const d=e()*Math.PI*2,p=Math.acos(1-e()*.9),b=90+e()*40;t[u*3]=Math.sin(p)*Math.cos(d)*b,t[u*3+1]=Math.cos(p)*b*.8+8,t[u*3+2]=Math.sin(p)*Math.sin(d)*b,o[u]=.6+Math.pow(e(),3)*3.4,a[u]=e(),r.setHSL(.55+e()*.12,.25+e()*.3,.7+e()*.3),s[u*3]=r.r,s[u*3+1]=r.g,s[u*3+2]=r.b}const l=new ie;l.setAttribute("position",new P(t,3)),l.setAttribute("aSize",new P(o,1)),l.setAttribute("aSeed",new P(a,1)),l.setAttribute("aColor",new P(s,3));const n=new E({transparent:!0,depthWrite:!1,blending:J,uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:`
      attribute float aSize; attribute float aSeed; attribute vec3 aColor;
      uniform float uTime; uniform float uPixelRatio;
      varying vec3 vC; varying float vA;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float tw = 0.6 + 0.4 * sin(uTime * 1.7 + aSeed * 40.0);
        gl_PointSize = aSize * uPixelRatio * tw;
        vC = aColor; vA = tw;
      }
    `,fragmentShader:`
      varying vec3 vC; varying float vA;
      void main(){
        vec2 p = gl_PointCoord * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = exp(-r * r * 3.6);
        gl_FragColor = vec4(vC, a * vA * 0.9);
      }
    `}),h=new ce(l,n);return h.frustumCulled=!1,h}function $t(i=w.sky.snow){const e=W(4242),t=new Float32Array(i*3),o=new Float32Array(i),a=new Float32Array(i),s=new Float32Array(i);for(let h=0;h<i;h++)t[h*3]=(e()-.5)*46,t[h*3+1]=e()*30-8,t[h*3+2]=(e()-.5)*46,o[h]=.9+e()*2.4,a[h]=e()*100,s[h]=.35+e()*.7;const r=new ie;r.setAttribute("position",new P(t,3)),r.setAttribute("aSize",new P(o,1)),r.setAttribute("aSeed",new P(a,1)),r.setAttribute("aVel",new P(s,1));const l=new E({transparent:!0,depthWrite:!1,blending:yt,uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:`
      attribute float aSize; attribute float aSeed; attribute float aVel;
      uniform float uTime; uniform float uPixelRatio;
      varying float vA;
      void main(){
        vec3 p = position;
        float fall = mod(uTime * aVel + aSeed * 30.0, 30.0);
        p.y = 22.0 - fall;
        p.x += sin(uTime * 0.6 + aSeed) * 1.6;
        p.z += cos(uTime * 0.45 + aSeed * 1.7) * 1.4;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * uPixelRatio * (90.0 / max(1.0, -mv.z));
        vA = clamp(1.0 - fall / 30.0, 0.0, 1.0) * 0.85;
      }
    `,fragmentShader:`
      varying float vA;
      void main(){
        vec2 p = gl_PointCoord * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = smoothstep(1.0, 0.15, r) * vA;
        gl_FragColor = vec4(0.92, 0.96, 1.0, a);
      }
    `}),n=new ce(r,l);return n.frustumCulled=!1,n}function ei(){const i=new fe,e=new it(160,160,90,90),t=W(9090),o=e.attributes.position;for(let n=0;n<o.count;n++){const h=o.getX(n),u=o.getY(n),d=Math.hypot(h,u),p=Math.sin(h*.18)*Math.cos(u*.21)*.55+Math.sin(d*.24)*.4;o.setZ(n,p*Math.min(1,d/14)+(t()-.5)*.08)}e.computeVertexNormals();const a=new U(e,new V({color:"#cddcea",roughness:.92,metalness:.05}));a.rotation.x=-Math.PI/2,a.position.y=-6.6,i.add(a);const s=42,r=26,l=W(77);for(let n=0;n<r;n++){const h=n/r*Math.PI*2+l()*.1,u=7+l()*12,d=6+l()*7,p=new U(new He(d/2,u,4,1),new V({color:"#1b2b3d",roughness:.95,flatShading:!0}));p.position.set(Math.cos(h)*s,-6.6+u/2-1.2,Math.sin(h)*s),p.rotation.y=l()*Math.PI,i.add(p);const b=new U(new He(d/2*.42,u*.34,4,1),new V({color:"#dbe7f2",roughness:.85,flatShading:!0}));b.position.set(p.position.x,p.position.y+u*.33,p.position.z),b.rotation.y=p.rotation.y,i.add(b)}return i}function ti(){const i=new Tt(9,64),e=new st({color:"#ffb85c",transparent:!0,opacity:.18,blending:J,depthWrite:!1}),t=new U(i,e);return t.rotation.x=-Math.PI/2,t.position.y=-6.58,t}const be={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class se{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ii=new _t(-1,1,1,-1,0,1);class si extends ie{constructor(){super(),this.setAttribute("position",new A([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new A([0,2,0,0,2,0],2))}}const ai=new si;class Ue{constructor(e){this._mesh=new U(ai,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ii)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class oi extends se{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof E?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=we.clone(e.uniforms),this.material=new E({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ue(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ke extends se{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(l),s.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class ri extends se{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ni{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const o=e.getSize(new I);this._width=o.width,this._height=o.height,t=new ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ve}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oi(be),this.copyPass.material.blending=Pt,this.clock=new At}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let o=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),r.needsSwap){if(o){const l=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Ke!==void 0&&(r instanceof Ke?o=!0:r instanceof ri&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new I);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const o=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(o,a),this.renderTarget2.setSize(o,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(o,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class li extends se{constructor(e,t,o=null,a=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=o,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new F}render(e,t,o){const a=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=a}}const ui={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new F(0)},defaultOpacity:{value:0}},vertexShader:`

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

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class te extends se{constructor(e,t=1,o,a){super(),this.strength=t,this.radius=o,this.threshold=a,this.resolution=e!==void 0?new I(e.x,e.y):new I(256,256),this.clearColor=new F(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ge(s,r,{type:ve}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new ge(s,r,{type:ve});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new ge(s,r,{type:ve});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),r=Math.round(r/2)}const l=ui;this.highPassUniforms=we.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new E({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const n=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new I(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=we.clone(be.uniforms),this.blendMaterial=new E({uniforms:this.copyUniforms,vertexShader:be.vertexShader,fragmentShader:be.fragmentShader,blending:J,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new F,this._oldClearAlpha=1,this._basic=new st,this._fsQuad=new Ue(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(o,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(o,a),this.renderTargetsVertical[s].setSize(o,a),this.separableBlurMaterials[s].uniforms.invSize.value=new I(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2)}render(e,t,o,a,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[n].uniforms.direction.value=te.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=te.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],o=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(o*o))/o);return new E({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new I(.5,.5)},direction:{value:new I(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
						diffuseSum += ( sample1 + sample2 ) * w;
					}
					gl_FragColor = vec4( diffuseSum, 1.0 );
				}`})}_getCompositeMaterial(e){return new E({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}te.BlurDirectionX=new I(1,0);te.BlurDirectionY=new I(0,1);const de={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ci extends se{constructor(){super(),this.uniforms=we.clone(de.uniforms),this.material=new Rt({name:de.name,uniforms:this.uniforms,vertexShader:de.vertexShader,fragmentShader:de.fragmentShader}),this._fsQuad=new Ue(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Et.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ft?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===at?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===It?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lt?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ut&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function fi(i,e={}){const t=!!e.lite,o=new Gt({canvas:i,antialias:!t,powerPreference:"high-performance"});o.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1:w.render.dprMax)),o.toneMapping=at,o.toneMappingExposure=w.render.exposure,o.outputColorSpace=Nt;const a=new We;a.fog=new Ot("#050a12",.012);const s=new kt(46,1,.1,400),r=new Vt(o),l=new We,n=new Ae(50,32,16),h=new E({side:je,uniforms:{},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP;
      void main(){
        float h = normalize(vP).y * 0.5 + 0.5;
        vec3 top = vec3(0.05, 0.14, 0.20);
        vec3 mid = vec3(0.10, 0.30, 0.26);
        vec3 bot = vec3(0.55, 0.60, 0.66);
        vec3 c = mix(bot, mid, smoothstep(0.30, 0.55, h));
        c = mix(c, top, smoothstep(0.55, 0.95, h));
        gl_FragColor = vec4(c, 1.0);
      }`});l.add(new U(n,h));const u=r.fromScene(l,.04);a.environment=u.texture;const d=new Qt("#9fe8d6","#0b1420",.75);a.add(d);const p=new Ye("#ffd9a8",1.15);p.position.set(6,12,7),a.add(p);const b=new Ye("#5ce1c0",.8);b.position.set(-9,6,-8),a.add(b);const x=new et("#ffb85c",22,22,2);x.position.set(0,-2.2,3.2),a.add(x);const M=new U(new Ae(180,32,16),new E({side:je,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP;
        void main(){
          float h = clamp(normalize(vP).y * 0.5 + 0.5, 0.0, 1.0);
          vec3 low  = vec3(0.020, 0.035, 0.055);
          vec3 mid  = vec3(0.015, 0.060, 0.070);
          vec3 high = vec3(0.008, 0.014, 0.030);
          vec3 c = mix(low, mid, smoothstep(0.30, 0.55, h));
          c = mix(c, high, smoothstep(0.60, 1.0, h));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}));M.frustumCulled=!1,a.add(M);const g=Zt();g.mesh.frustumCulled=!1,a.add(g.mesh);const y={gold:w.palette.gold,red:w.palette.red},c=_e(t?w.tree.liteCount:w.tree.count),_=Ht(),S=Wt(),Q=jt(t?80:w.ornament.ball),O=Yt(t?90:w.ornament.gift),j=Kt(),Y=ei(),$=ti(),ee=Jt(t?1200:w.sky.stars),K=$t(t?400:w.sky.snow),T=new fe;T.add(c.points,_.group,S.group,Q,O,j),a.add(T),a.add(Y,$,ee,K);const D=new ni(o),he=new li(a,s);D.addPass(he),g.mesh.renderOrder=-5;const Ve=new te(new I(window.innerWidth,window.innerHeight),t?.45:w.render.bloomStrength,w.render.bloomRadius,w.render.bloomThreshold);D.addPass(Ve),D.addPass(new ci);const C={azimuth:.42,polar:1.22,distance:27,targetY:-.4,targetAzimuth:.42,targetPolar:1.22,targetDistance:27,minDistance:12,maxDistance:46},X={value:0,target:0},H={value:0,target:0};let B=0,Qe="tree",Te=0;function dt(m,v){o.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1:w.render.dprMax)),o.setSize(m,v,!1),D.setSize(m,v),s.aspect=m/v,s.fov=m/v<.85?58:46,s.updateProjectionMatrix(),Ve.setSize(m,v);const k=o.getPixelRatio();[c.material,_.glowMat,S.bulbMat,ee.material,K.material].forEach(G=>{G.uniforms&&G.uniforms.uPixelRatio&&(G.uniforms.uPixelRatio.value=k)})}function mt(m){const v=1-Math.pow(.0015,m);C.azimuth+=(C.targetAzimuth-C.azimuth)*v,C.polar+=(C.targetPolar-C.polar)*v,C.distance+=(C.targetDistance-C.distance)*v;const k=C.azimuth,G=C.polar,ye=C.distance*Math.sin(G)*Math.sin(k),gt=C.distance*Math.cos(G)+C.targetY,vt=C.distance*Math.sin(G)*Math.cos(k);s.position.set(ye,gt,vt),s.lookAt(0,C.targetY+1.2,0)}function pt(m){if(B+=m,X.value+=(X.target-X.value)*Math.min(1,m*6),H.value+=(H.target-H.value)*Math.min(1,m*10),ee.material.uniforms.uTime.value=B,K.material.uniforms.uTime.value=B,c.material.uniforms.uTime.value=B,c.material.uniforms.uSpread.value=X.value,c.material.uniforms.uAudio.value=H.value,_.glowMat.uniforms.uTime.value=B,_.glowMat.uniforms.uAudio.value=H.value,S.bulbMat.uniforms.uTime.value=B,S.bulbMat.uniforms.uSpread.value=X.value*.6,S.bulbMat.uniforms.uAudio.value=H.value,g.material.uniforms.uTime.value=B,_.mesh.rotation.y+=m*.65,_.mesh.rotation.z=Math.sin(B*.5)*.08,_.lamp.intensity=14+5*Math.sin(B*1.8)+H.value*10,$.material.opacity=.12+.08*Math.sin(B*1.2)+X.value*.12,$.scale.setScalar(1+.03*Math.sin(B*1.2)),Qe==="float"){Te+=m;const ye=Math.min(1,Te*.7)*.55+.25*Math.sin(B*.6);c.material.uniforms.uSpread.value=Math.max(c.material.uniforms.uSpread.value,ye),T.rotation.y+=m*.18,T.position.y=Math.min(1.6,T.position.y+m*.5)}else Te=0,T.rotation.y+=m*.06,T.position.y+=(0-T.position.y)*Math.min(1,m*3);g.mesh.lookAt(s.position);const v=s.position.length(),k=v*2.2;g.mesh.scale.set(k*1.6,k*1,1),g.mesh.position.copy(s.position).add(s.getWorldDirection(new q).multiplyScalar(-v*.85)),M.position.copy(s.position),mt(m),D.render(m)}return{scene:a,camera:s,renderer:o,composer:D,cam:C,spread:X,audio:H,tick:pt,resize:dt,setIsLite:()=>{},setTreeCount:m=>{const v=_e(Math.max(500,Math.min(1e4,m|0)));T.remove(c.points),c.points.geometry.dispose(),c.points.material.dispose(),c.points=v.points,c.material=v.material,c.material.uniforms.uPixelRatio.value=o.getPixelRatio(),T.add(v.points)},setPalette:m=>{const v=_e(c.points.geometry.attributes.position.count,{gold:m.gold||y.gold,red:m.red||y.red});Object.assign(y,m),T.remove(c.points),c.points.geometry.dispose(),c.points.material.dispose(),c.points=v.points,c.material=v.material,c.material.uniforms.uPixelRatio.value=o.getPixelRatio(),T.add(v.points)},setMode:m=>{Qe=m,m==="tree"&&(T.position.y=0)},getBallCount:()=>Q.count,setOrnamentCounts:({ball:m,gift:v})=>{if(typeof m=="number"&&(Q.count=Math.max(0,Math.min(600,m))),typeof v=="number"){const k=Math.max(0,Math.min(600,v));O.children.forEach(G=>{G.count=k})}},dispose(){var m;(m=D.dispose)==null||m.call(D),o.dispose(),u.dispose(),r.dispose()}}}const Me=document.getElementById("loading"),L=document.getElementById("stage"),me=document.getElementById("hint"),Xe=document.getElementById("drawer");let f=null,rt=!1;try{f=fi(L,{lite:new URLSearchParams(location.search).has("lite")})}catch(i){Me.textContent="当前浏览器无法启用 WebGL",Me.classList.remove("hide"),console.error(i),rt=!0}function Ge(){f&&f.resize(window.innerWidth,window.innerHeight)}Ge();window.addEventListener("resize",Ge);window.addEventListener("orientationchange",()=>setTimeout(Ge,220));const z=new Map;let Ne=!1,Ce=0,Se=0,ze=0,nt=0,oe=0,Fe=!1,qe=null;const R=f?f.cam:null;function Oe(i){me.textContent=i,me.style.color="rgba(255,217,138,.75)",clearTimeout(qe),qe=setTimeout(()=>{me.style.color="rgba(190,210,225,.42)",me.textContent="拖动旋转 · 双指/滚轮缩放 · 按住绽放"},2200)}function lt(){const i=[...z.values()];return i.length<2?0:Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)}L.addEventListener("pointerdown",i=>{var e;f&&((e=L.setPointerCapture)==null||e.call(L,i.pointerId),z.set(i.pointerId,{x:i.clientX,y:i.clientY}),Fe=!1,performance.now(),z.size===1?(Ne=!0,Ce=i.clientX,Se=i.clientY,clearTimeout(oe),oe=setTimeout(()=>{Fe||(f.spread.target=1,f.audio.target=.5,Oe("星光在绽放 ✦"),navigator.vibrate&&navigator.vibrate(18))},w.input.burstHold)):z.size===2&&(clearTimeout(oe),ze=lt(),nt=R.targetDistance))},{passive:!0});L.addEventListener("pointermove",i=>{if(!(!f||!z.has(i.pointerId))){if(z.get(i.pointerId),z.set(i.pointerId,{x:i.clientX,y:i.clientY}),z.size===1&&Ne){const e=i.clientX-Ce,t=i.clientY-Se;Math.abs(e)+Math.abs(t)>3&&(Fe=!0,clearTimeout(oe),f.spread.target>0&&(f.spread.target=0)),R.targetAzimuth-=e*.0055,R.targetPolar=Ee.clamp(R.targetPolar-t*.004,.55,1.52),Ce=i.clientX,Se=i.clientY}else if(z.size===2){const e=lt();if(ze>0&&e>0){const t=ze/e;R.targetDistance=Ee.clamp(nt*t,R.minDistance,R.maxDistance)}}}},{passive:!0});function ke(i){if(f){if(z.delete(i.pointerId),clearTimeout(oe),z.size===0)Ne=!1,hi();else if(z.size===1){const e=[...z.values()][0];Ce=e.x,Se=e.y}}}function hi(){f&&(f.spread.target=0,f.audio.target=0)}L.addEventListener("pointerup",ke,{passive:!0});L.addEventListener("pointercancel",ke,{passive:!0});L.addEventListener("pointerleave",ke,{passive:!0});L.addEventListener("wheel",i=>{f&&(i.preventDefault(),R.targetDistance=Ee.clamp(R.targetDistance+i.deltaY*.02,R.minDistance,R.maxDistance))},{passive:!1});window.addEventListener("keydown",i=>{f&&i.code==="Space"&&(i.preventDefault(),f.spread.target=f.spread.target>0?0:1,f.audio.target=f.spread.target*.5)});L.addEventListener("dblclick",()=>{f&&(R.targetAzimuth=.42,R.targetPolar=1.22,R.targetDistance=27)});document.querySelectorAll("[data-mode]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-mode]").forEach(e=>e.classList.remove("on")),i.classList.add("on"),f&&(f.setMode(i.dataset.mode),Oe(i.dataset.mode==="float"?"星光漂浮模式":"圣诞树模式"))})});document.getElementById("togglePanel").addEventListener("click",i=>{Xe.classList.toggle("show"),i.currentTarget.classList.toggle("on",Xe.classList.contains("show"))});document.getElementById("toggleLite").addEventListener("click",i=>{const e=new URL(location.href);e.searchParams.has("lite")?e.searchParams.delete("lite"):e.searchParams.set("lite","1"),location.href=e.toString(),i.currentTarget.classList.add("on")});const ue=document.getElementById("pCount"),ut=document.getElementById("vCount"),re=document.getElementById("pGift"),ct=document.getElementById("vGift"),ne=document.getElementById("pBall"),ft=document.getElementById("vBall"),Ze=document.getElementById("pMain"),Je=document.getElementById("pAccent");ut.textContent=ue.value;ct.textContent=re.value;ft.textContent=ne.value;ue.addEventListener("input",()=>{ut.textContent=ue.value});ue.addEventListener("change",()=>{di(parseInt(ue.value,10))});let Be=parseInt(ne.value,10);ne.addEventListener("input",()=>{ft.textContent=ne.value,Be=parseInt(ne.value,10),f&&f.setOrnamentCounts({ball:Be,gift:parseInt(re.value,10)})});re.addEventListener("input",()=>{ct.textContent=re.value,f&&f.setOrnamentCounts({ball:Be,gift:parseInt(re.value,10)})});Ze.addEventListener("input",()=>{var i;f&&((i=f.setPalette)==null||i.call(f,{gold:Ze.value}))});Je.addEventListener("input",()=>{var i;f&&((i=f.setPalette)==null||i.call(f,{red:Je.value}))});function di(i){var e;f&&((e=f.setTreeCount)==null||e.call(f,i))}let De=performance.now(),Pe=0,pe=0,$e=60;function ht(i){const e=Math.min(.05,(i-De)/1e3);De=i,!rt&&f&&(f.tick(e),Pe++,pe+=e,pe>=1&&($e=Pe/pe,Pe=0,pe=0,$e<24&&!location.search.includes("lite")&&!sessionStorage.getItem("fpsWarned")&&(sessionStorage.setItem("fpsWarned","1"),Oe("帧率偏低，可点「低配」降低开销")))),requestAnimationFrame(ht)}requestAnimationFrame(()=>{Me.classList.add("hide"),setTimeout(()=>Me.remove(),900),De=performance.now(),requestAnimationFrame(ht)});
