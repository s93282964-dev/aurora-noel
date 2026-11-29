import{C as A,B as K,a as z,P as Ue,A as V,b as ae,F as te,G as oe,S as yt,E as _t,M as N,c as F,d as ot,e as Pt,f as At,V as H,g as Rt,T as Et,h as Ee,I as ze,O as rt,i as zt,j as Bt,k as nt,l as Ge,m as lt,n as B,o as Xe,p as It,q as ct,N as Ft,r as Lt,U as pe,s as E,W as he,H as fe,t as Dt,u as Ut,R as Gt,v as Nt,w as Ot,L as kt,x as Vt,y as Qt,z as ut,D as Ht,J as Wt,K as Yt,Q as jt,X as Ke,Y as Xt,Z as Kt,_ as qe,$ as qt,a0 as Zt,a1 as Ze,a2 as Be}from"./three-BT8aEFWj.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const M={tree:{startY:-5.2,height:14.6,radius:5.9,count:6e3,liteCount:1500},palette:{gold:"#ffd98a",red:"#ff5964",cream:"#fff2d5",ice:"#a6defb",weights:[.62,.18,.12,.08]},ornament:{gift:220,ball:180},sky:{stars:4e3,snow:1400},render:{dprMax:1.45,exposure:1.12,bloomStrength:.82,bloomRadius:.45,bloomThreshold:.72},input:{burstHold:220}};function W(s=1){let e=s>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const D=Math.PI*2,Y=M.tree.startY,se=M.tree.height,ht=M.tree.radius;function me(s){const e=Math.max(0,1-s);return ht*Math.pow(e,.82)*(.86+.14*Math.min(1,s*9))}let ye=null;function Ne(){if(ye)return ye;const s=128,e=document.createElement("canvas");e.width=e.height=s;const t=e.getContext("2d"),o=t.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.18,"rgba(255,255,255,0.92)"),o.addColorStop(.42,"rgba(255,255,255,0.28)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,s,s);const i=new nt(e);return i.colorSpace=Ge,ye=i,i}let _e=null;function Jt(){if(_e)return _e;const s=128,e=document.createElement("canvas");e.width=e.height=s;const t=e.getContext("2d"),o=s/2,i=t.createRadialGradient(o,o,0,o,o,o*.28);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,s,s),t.globalCompositeOperation="lighter",((n,l,h)=>{t.globalAlpha=h;const c=t.createLinearGradient(0,0,s,0);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,"rgba(255,255,255,1)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(0,o-l/2,s,l),t.save(),t.translate(o,o),t.rotate(Math.PI/2),t.translate(-o,-o),t.fillRect(0,o-n/2,s,n),t.restore()})(2.2,1.6,.85),t.globalAlpha=1;const r=new nt(e);return r.colorSpace=Ge,_e=r,r}function Pe(s,e){const t=Math.max(200,s|0||M.tree.count),o=W(20261225),i=Object.assign({},M.palette,e||{}),a=[i.gold,i.red,i.cream,i.ice].map(p=>new A(p)),r=i.weights,n=[r[0],r[0]+r[1],r[0]+r[1]+r[2],1],l=new Float32Array(t*3),h=new Float32Array(t*3),c=new Float32Array(t),g=[],u=new A;for(let p=0;p<t;p++){const O=Math.pow(o(),1.34)*.995,b=o()*D,k=me(O)*(.55+o()*.45),y=Math.cos(b)*k,U=Y+se*O+(o()-.5)*.42,j=Math.sin(b)*k,re=o(),ne=re<n[0]?0:re<n[1]?1:re<n[2]?2:3,be=.42+o()*.58;o()>.972?g.push(y,U,j):(l[p*3]=y,l[p*3+1]=U,l[p*3+2]=j,u.copy(a[ne]).multiplyScalar(be),h[p*3]=u.r,h[p*3+1]=u.g,h[p*3+2]=u.b,c[p]=.075+o()*.085)}const m=new K;m.setAttribute("position",new z(l,3)),m.setAttribute("color",new z(h,3));const v=new Ue({size:.26,map:Ne(),vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:V,sizeAttenuation:!0}),R=new ae(m,v);return R.frustumCulled=!1,m.setAttribute("aSize",new z(c,1)),v.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute float aSize;`).replace("gl_PointSize = size;","gl_PointSize = size * aSize * 4.0;").replace("gl_PointSize = size;","gl_PointSize = size * aSize * 4.0;"),p.vertexShader=p.vertexShader.replace(/gl_PointSize = size;/g,"gl_PointSize = size * aSize * 4.0;")},{points:R,material:v,glintRows:g}}function $t(s){const e=new K;e.setAttribute("position",new te(s,3));const t=new Ue({size:1.1,map:Jt(),transparent:!0,opacity:.9,depthWrite:!1,blending:V,sizeAttenuation:!0}),o=new ae(e,t);return o.frustumCulled=!1,o}function es(){const s=new oe,e=["#ffc774","#ffdf9e","#fff0c6","#ff9295","#83ead7"].map(u=>new A(u)),t=[],o=[],i=320,a=7.15;for(let u=0;u<i;u++){const m=.06+u/(i-1)*.88,v=m*D*a,R=m*.94+.02,p=me(R)*1.02+.1,O=Y+se*m+Math.sin(v*2+.9)*.12;t.push(Math.cos(v)*p,O,Math.sin(v)*p);const b=u%11===4||u%11===8,k=u%23===0,y=e[k?2:b?u%2?3:4:u%3===0?1:0],U=k?1.7:1.32;o.push(y.r*U,y.g*U,y.b*U)}const r=new K;r.setAttribute("position",new te(t,3)),r.setAttribute("color",new te(o,3));const n=new Ue({size:.3,map:Ne(),vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:V,sizeAttenuation:!0}),l=new ae(r,n);l.frustumCulled=!1,s.add(l);const h=[];for(let u=0;u<=700;u++){const m=u/700,v=m*D*a,R=m*.94+.02,p=me(R)*1.02+.1;h.push(new H(Math.cos(v)*p,Y+se*m+Math.sin(v*2+.9)*.12,Math.sin(v)*p))}const c=new Rt(h),g=new F(new Et(c,700,.02,5,!1),new N({color:"#c9a227",metalness:.75,roughness:.3,emissive:"#ffad48",emissiveIntensity:.85}));return s.add(g),{group:s,bulbs:l,bulbMat:n}}function ts(){const s=new oe;s.position.y=Y+se+.62;const e=new yt,t=.95,o=.4;for(let h=0;h<10;h++){const c=Math.PI/2+h*D/10,g=h%2?o:t,u=Math.cos(c)*g,m=Math.sin(c)*g;h===0?e.moveTo(u,m):e.lineTo(u,m)}e.closePath();const i=new _t(e,{depth:.18,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});i.center();const a=new N({color:"#ffd48c",emissive:"#ff9d47",emissiveIntensity:1.4,metalness:.65,roughness:.25}),r=new F(i,a),n=new ot("#ffc179",18,18,2);n.position.set(0,.2,0);const l=new Pt(new At({map:Ne(),color:"#ffd48c",transparent:!0,opacity:.85,blending:V,depthWrite:!1}));return l.scale.setScalar(4.2),s.add(r,l,n),{group:s,mesh:r,lamp:n,halo:l}}let Je=600;function ss(s){const e=W(88117),t=["#ffd98a","#ff5964","#f4f7fb","#8fd8ff","#e0b0ff","#ffb347"],o=new Ee(1,18,12),i=new ze(o,new N({metalness:.9,roughness:.15,envMapIntensity:1.6}),Je),a=new rt,r=new A;for(let n=0;n<Je;n++){const l=.06+e()*.86,h=e()*D,c=me(l)*(.9+e()*.1);a.position.set(Math.cos(h)*c,Y+se*l+(e()-.5)*.2,Math.sin(h)*c),a.scale.setScalar(.14+e()*.13),a.rotation.set(e()*D,e()*D,e()*D),a.updateMatrix(),i.setMatrixAt(n,a.matrix),r.set(t[Math.floor(e()*t.length)]),i.setColorAt(n,r)}return i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.count=Math.max(0,Math.min(600,s)),i.frustumCulled=!1,i}let Ae=600;function is(s){const e=W(50123),t=new oe,o=new zt(1,1,1),i=["#d43f4c","#1f7a4d","#c9a227","#2b4c7e","#8f3b52","#e8e2d0"],a=new ze(o,new N({metalness:.12,roughness:.65}),Ae),r=new ze(o,new N({metalness:.7,roughness:.28,emissive:"#c9a227",emissiveIntensity:.25}),Ae),n=new rt,l=new A,h=Y-.05;for(let g=0;g<Ae;g++){const u=e()*D,m=ht*(.3+e()*.95),v=.3+e()*.52,R=e()<.3?v*.95:0;n.position.set(Math.cos(u)*m,h+v/2+R,Math.sin(u)*m*.92),n.rotation.set(0,e()*D,0),n.scale.set(v,v*(.68+e()*.4),v),n.updateMatrix(),a.setMatrixAt(g,n.matrix),l.set(i[Math.floor(e()*i.length)]).multiplyScalar(.6+e()*.45),a.setColorAt(g,l),n.scale.set(v*.16,v*(.68+.4)*1.03,v*1.03),n.updateMatrix(),r.setMatrixAt(g,n.matrix)}a.instanceMatrix.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0);const c=Math.max(0,Math.min(600,s));return a.count=c,r.count=c,a.frustumCulled=r.frustumCulled=!1,t.add(a,r),t}function as(){const s=new Bt(.42,.62,1.6,12,1),e=new N({color:"#4a3524",metalness:.1,roughness:.9}),t=new F(s,e);return t.position.y=Y-.6,t}const os=`
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,rs=`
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
`;function ns(){const s=new lt(2,2,1,1),e=new B({vertexShader:os,fragmentShader:rs,transparent:!0,depthWrite:!1,depthTest:!1,blending:V,uniforms:{uTime:{value:0},uColorA:{value:new A("#0f6b52")},uColorB:{value:new A("#38d9b0")},uColorC:{value:new A("#9ef1ff")},uIntensity:{value:1}}}),t=new F(s,e);return t.renderOrder=-10,{mesh:t,material:e}}function ls(s=M.sky.stars){const e=W(1337),t=new Float32Array(s*3),o=new Float32Array(s),i=new Float32Array(s),a=new Float32Array(s*3),r=new A;for(let c=0;c<s;c++){const g=e()*Math.PI*2,u=Math.acos(1-e()*.9),m=90+e()*40;t[c*3]=Math.sin(u)*Math.cos(g)*m,t[c*3+1]=Math.cos(u)*m*.8+8,t[c*3+2]=Math.sin(u)*Math.sin(g)*m,o[c]=.6+Math.pow(e(),3)*3.4,i[c]=e(),r.setHSL(.55+e()*.12,.25+e()*.3,.7+e()*.3),a[c*3]=r.r,a[c*3+1]=r.g,a[c*3+2]=r.b}const n=new K;n.setAttribute("position",new z(t,3)),n.setAttribute("aSize",new z(o,1)),n.setAttribute("aSeed",new z(i,1)),n.setAttribute("aColor",new z(a,3));const l=new B({transparent:!0,depthWrite:!1,blending:V,uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:`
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
    `}),h=new ae(n,l);return h.frustumCulled=!1,h}function cs(s=M.sky.snow){const e=W(4242),t=new Float32Array(s*3),o=new Float32Array(s),i=new Float32Array(s),a=new Float32Array(s);for(let h=0;h<s;h++)t[h*3]=(e()-.5)*46,t[h*3+1]=e()*30-8,t[h*3+2]=(e()-.5)*46,o[h]=.9+e()*2.4,i[h]=e()*100,a[h]=.35+e()*.7;const r=new K;r.setAttribute("position",new z(t,3)),r.setAttribute("aSize",new z(o,1)),r.setAttribute("aSeed",new z(i,1)),r.setAttribute("aVel",new z(a,1));const n=new B({transparent:!0,depthWrite:!1,blending:Ft,uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:`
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
    `}),l=new ae(r,n);return l.frustumCulled=!1,l}function us(){const s=new oe,e=new lt(160,160,90,90),t=W(9090),o=e.attributes.position;for(let l=0;l<o.count;l++){const h=o.getX(l),c=o.getY(l),g=Math.hypot(h,c),u=Math.sin(h*.18)*Math.cos(c*.21)*.55+Math.sin(g*.24)*.4;o.setZ(l,u*Math.min(1,g/14)+(t()-.5)*.08)}e.computeVertexNormals();const i=new F(e,new N({color:"#cddcea",roughness:.92,metalness:.05}));i.rotation.x=-Math.PI/2,i.position.y=-6.6,s.add(i);const a=42,r=26,n=W(77);for(let l=0;l<r;l++){const h=l/r*Math.PI*2+n()*.1,c=7+n()*12,g=6+n()*7,u=new F(new Xe(g/2,c,4,1),new N({color:"#1b2b3d",roughness:.95,flatShading:!0}));u.position.set(Math.cos(h)*a,-6.6+c/2-1.2,Math.sin(h)*a),u.rotation.y=n()*Math.PI,s.add(u);const m=new F(new Xe(g/2*.42,c*.34,4,1),new N({color:"#dbe7f2",roughness:.85,flatShading:!0}));m.position.set(u.position.x,u.position.y+c*.33,u.position.z),m.rotation.y=u.rotation.y,s.add(m)}return s}function hs(){const s=new It(9,64),e=new ct({color:"#ffb85c",transparent:!0,opacity:.18,blending:V,depthWrite:!1}),t=new F(s,e);return t.rotation.x=-Math.PI/2,t.position.y=-6.58,t}const de={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class q{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const fs=new Lt(-1,1,1,-1,0,1);class ds extends K{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const ps=new ds;class Oe{constructor(e){this._mesh=new F(ps,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fs)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ms extends q{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof B?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pe.clone(e.uniforms),this.material=new B({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Oe(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $e extends q{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){const i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class gs extends q{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vs{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const o=e.getSize(new E);this._width=o.width,this._height=o.height,t=new he(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fe}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ms(de),this.copyPass.material.blending=Dt,this.clock=new Ut}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let o=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),r.needsSwap){if(o){const n=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}$e!==void 0&&(r instanceof $e?o=!0:r instanceof gs&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new E);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const o=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(o,i),this.renderTarget2.setSize(o,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(o,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ms extends q{constructor(e,t,o=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=o,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new A}render(e,t,o){const i=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}}const bs={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new A(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class X extends q{constructor(e,t=1,o,i){super(),this.strength=t,this.radius=o,this.threshold=i,this.resolution=e!==void 0?new E(e.x,e.y):new E(256,256),this.clearColor=new A(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new he(a,r,{type:fe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const g=new he(a,r,{type:fe});g.texture.name="UnrealBloomPass.h"+c,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const u=new he(a,r,{type:fe});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),r=Math.round(r/2)}const n=bs;this.highPassUniforms=pe.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new B({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new E(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pe.clone(de.uniforms),this.blendMaterial=new B({uniforms:this.copyUniforms,vertexShader:de.vertexShader,fragmentShader:de.fragmentShader,blending:V,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new A,this._oldClearAlpha=1,this._basic=new ct,this._fsQuad=new Oe(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(o,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(o,i),this.renderTargetsVertical[a].setSize(o,i),this.separableBlurMaterials[a].uniforms.invSize.value=new E(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2)}render(e,t,o,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=X.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=X.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),n=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],o=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(o*o))/o);return new B({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new E(.5,.5)},direction:{value:new E(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new B({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}X.BlurDirectionX=new E(1,0);X.BlurDirectionY=new E(0,1);const le={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ws extends q{constructor(){super(),this.uniforms=pe.clone(le.uniforms),this.material=new Gt({name:le.name,uniforms:this.uniforms,vertexShader:le.vertexShader,fragmentShader:le.fragmentShader}),this._fsQuad=new Oe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Nt.getTransfer(this._outputColorSpace)===Ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ut?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ht?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wt?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function xs(s,e={}){const t=!!e.lite,o=new jt({canvas:s,antialias:!t,powerPreference:"high-performance"});o.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1:M.render.dprMax)),o.toneMapping=ut,o.toneMappingExposure=M.render.exposure,o.outputColorSpace=Ge;const i=new Ke;i.fog=new Xt("#050a12",.012);const a=new Kt(46,1,.1,400),r=new qt(o),n=new Ke,l=new Ee(50,32,16),h=new B({side:qe,uniforms:{},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP;
      void main(){
        float h = normalize(vP).y * 0.5 + 0.5;
        vec3 top = vec3(0.05, 0.14, 0.20);
        vec3 mid = vec3(0.10, 0.30, 0.26);
        vec3 bot = vec3(0.55, 0.60, 0.66);
        vec3 c = mix(bot, mid, smoothstep(0.30, 0.55, h));
        c = mix(c, top, smoothstep(0.55, 0.95, h));
        gl_FragColor = vec4(c, 1.0);
      }`});n.add(new F(l,h));const c=r.fromScene(n,.04);i.environment=c.texture;const g=new Zt("#9fe8d6","#0b1420",.75);i.add(g);const u=new Ze("#ffd9a8",1.15);u.position.set(6,12,7),i.add(u);const m=new Ze("#5ce1c0",.8);m.position.set(-9,6,-8),i.add(m);const v=new ot("#ffb85c",22,22,2);v.position.set(0,-2.2,3.2),i.add(v);const R=new F(new Ee(180,32,16),new B({side:qe,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP;
        void main(){
          float h = clamp(normalize(vP).y * 0.5 + 0.5, 0.0, 1.0);
          vec3 low  = vec3(0.020, 0.035, 0.055);
          vec3 mid  = vec3(0.015, 0.060, 0.070);
          vec3 high = vec3(0.008, 0.014, 0.030);
          vec3 c = mix(low, mid, smoothstep(0.30, 0.55, h));
          c = mix(c, high, smoothstep(0.60, 1.0, h));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}));R.frustumCulled=!1,i.add(R);const p=ns();p.mesh.frustumCulled=!1,i.add(p.mesh);const O={gold:M.palette.gold,red:M.palette.red},b=Pe(t?M.tree.liteCount:M.tree.count),k=$t(b.glintRows),y=ts(),U=es(),j=ss(t?80:M.ornament.ball),ne=is(t?90:M.ornament.gift),be=as(),We=us(),we=hs(),xe=ls(t?1200:M.sky.stars),Ce=cs(t?400:M.sky.snow),C=new oe;C.add(b.points,k,y.group,U.group,j,ne,be),i.add(C),i.add(We,we,xe,Ce);const G=new vs(o),bt=new Ms(i,a);G.addPass(bt),p.mesh.renderOrder=-5;const Ye=new X(new E(window.innerWidth,window.innerHeight),t?.45:M.render.bloomStrength,M.render.bloomRadius,M.render.bloomThreshold);G.addPass(Ye),G.addPass(new ws);const x={azimuth:.42,polar:1.22,distance:27,targetY:-.4,targetAzimuth:.42,targetPolar:1.22,targetDistance:27,minDistance:12,maxDistance:46},Q={value:0,target:0},Z={value:0,target:0};let S=0,je="tree",Se=0;function wt(d,w){o.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1:M.render.dprMax)),o.setSize(d,w,!1),G.setSize(d,w),a.aspect=d/w,a.fov=d/w<.85?58:46,a.updateProjectionMatrix(),Ye.setSize(d,w);const _=o.getPixelRatio();[xe.material,Ce.material].forEach(L=>{L.uniforms&&L.uniforms.uPixelRatio&&(L.uniforms.uPixelRatio.value=_)})}function xt(d){const w=1-Math.pow(.0015,d);x.azimuth+=(x.targetAzimuth-x.azimuth)*w,x.polar+=(x.targetPolar-x.polar)*w,x.distance+=(x.targetDistance-x.distance)*w;const _=x.azimuth,L=x.polar,Te=x.distance*Math.sin(L)*Math.sin(_),St=x.distance*Math.cos(L)+x.targetY,Tt=x.distance*Math.sin(L)*Math.cos(_);a.position.set(Te,St,Tt),a.lookAt(0,x.targetY+1.2,0)}function Ct(d){if(S+=d,Q.value+=(Q.target-Q.value)*Math.min(1,d*6),Z.value+=(Z.target-Z.value)*Math.min(1,d*10),xe.material.uniforms.uTime.value=S,Ce.material.uniforms.uTime.value=S,p.material.uniforms.uTime.value=S,C.scale.setScalar(1+.018*Math.sin(S*.9)+Q.value*.18),b.points.rotation.y+=d*.05,b.material.opacity=.82+.12*Math.sin(S*1.8)+Q.value*.1,U.bulbs.material.opacity=.8+.16*Math.sin(S*3.1),k.material.opacity=.55+.4*Math.abs(Math.sin(S*1.6)),y.mesh.rotation.y+=d*.65,y.mesh.rotation.z=Math.sin(S*.5)*.08,y.lamp.intensity=14+5*Math.sin(S*1.8)+Z.value*10,y.halo&&(y.halo.material.opacity=.6+.28*Math.sin(S*2.2)),we.material.opacity=.12+.08*Math.sin(S*1.2)+Q.value*.12,we.scale.setScalar(1+.03*Math.sin(S*1.2)),je==="float"){Se+=d;const Te=Math.min(1,Se*.7)*.55+.25*Math.sin(S*.6);b.material.opacity=Math.min(1,.55+Te),C.rotation.y+=d*.18,C.position.y=Math.min(1.6,C.position.y+d*.5)}else Se=0,C.rotation.y+=d*.06,C.position.y+=(0-C.position.y)*Math.min(1,d*3);p.mesh.lookAt(a.position);const w=a.position.length(),_=w*2.2;p.mesh.scale.set(_*1.6,_*1,1),p.mesh.position.copy(a.position).add(a.getWorldDirection(new H).multiplyScalar(-w*.85)),R.position.copy(a.position),xt(d),G.render(d)}return{scene:i,camera:a,renderer:o,composer:G,cam:x,spread:Q,audio:Z,tick:Ct,resize:wt,setIsLite:()=>{},setTreeCount:d=>{const w=Pe(Math.max(500,Math.min(1e4,d|0)),O);C.remove(b.points),b.points.geometry.dispose(),b.points.material.dispose(),b.points=w.points,b.material=w.material,C.add(w.points)},setPalette:d=>{Object.assign(O,d);const w=b.points.geometry.attributes.position.count,_=Pe(w,O);C.remove(b.points),b.points.geometry.dispose(),b.points.material.dispose(),b.points=_.points,b.material=_.material,C.add(_.points)},setMode:d=>{je=d,d==="tree"&&(C.position.y=0)},getBallCount:()=>j.count,setOrnamentCounts:({ball:d,gift:w})=>{if(typeof d=="number"&&(j.count=Math.max(0,Math.min(600,d))),typeof w=="number"){const _=Math.max(0,Math.min(600,w));ne.children.forEach(L=>{L.count=_})}},dispose(){var d;(d=G.dispose)==null||d.call(G),o.dispose(),c.dispose(),r.dispose()}}}const ge=document.getElementById("loading"),I=document.getElementById("stage"),ce=document.getElementById("hint"),et=document.getElementById("drawer");let f=null,ft=!1;try{f=xs(I,{lite:new URLSearchParams(location.search).has("lite")})}catch(s){ge.textContent="当前浏览器无法启用 WebGL",ge.classList.remove("hide"),console.error(s),ft=!0}function ke(){f&&f.resize(window.innerWidth,window.innerHeight)}ke();window.addEventListener("resize",ke);window.addEventListener("orientationchange",()=>setTimeout(ke,220));const P=new Map;let Ve=!1,ve=0,Me=0,Ie=0,dt=0,J=0,Fe=!1,tt=null;const T=f?f.cam:null;function Qe(s){ce.textContent=s,ce.style.color="rgba(255,217,138,.75)",clearTimeout(tt),tt=setTimeout(()=>{ce.style.color="rgba(190,210,225,.42)",ce.textContent="拖动旋转 · 双指/滚轮缩放 · 按住绽放"},2200)}function pt(){const s=[...P.values()];return s.length<2?0:Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y)}I.addEventListener("pointerdown",s=>{var e;f&&((e=I.setPointerCapture)==null||e.call(I,s.pointerId),P.set(s.pointerId,{x:s.clientX,y:s.clientY}),Fe=!1,performance.now(),P.size===1?(Ve=!0,ve=s.clientX,Me=s.clientY,clearTimeout(J),J=setTimeout(()=>{Fe||(f.spread.target=1,f.audio.target=.5,Qe("星光在绽放 ✦"),navigator.vibrate&&navigator.vibrate(18))},M.input.burstHold)):P.size===2&&(clearTimeout(J),Ie=pt(),dt=T.targetDistance))},{passive:!0});I.addEventListener("pointermove",s=>{if(!(!f||!P.has(s.pointerId))){if(P.get(s.pointerId),P.set(s.pointerId,{x:s.clientX,y:s.clientY}),P.size===1&&Ve){const e=s.clientX-ve,t=s.clientY-Me;Math.abs(e)+Math.abs(t)>3&&(Fe=!0,clearTimeout(J),f.spread.target>0&&(f.spread.target=0)),T.targetAzimuth-=e*.0055,T.targetPolar=Be.clamp(T.targetPolar-t*.004,.55,1.52),ve=s.clientX,Me=s.clientY}else if(P.size===2){const e=pt();if(Ie>0&&e>0){const t=Ie/e;T.targetDistance=Be.clamp(dt*t,T.minDistance,T.maxDistance)}}}},{passive:!0});function He(s){if(f){if(P.delete(s.pointerId),clearTimeout(J),P.size===0)Ve=!1,Cs();else if(P.size===1){const e=[...P.values()][0];ve=e.x,Me=e.y}}}function Cs(){f&&(f.spread.target=0,f.audio.target=0)}I.addEventListener("pointerup",He,{passive:!0});I.addEventListener("pointercancel",He,{passive:!0});I.addEventListener("pointerleave",He,{passive:!0});I.addEventListener("wheel",s=>{f&&(s.preventDefault(),T.targetDistance=Be.clamp(T.targetDistance+s.deltaY*.02,T.minDistance,T.maxDistance))},{passive:!1});window.addEventListener("keydown",s=>{f&&s.code==="Space"&&(s.preventDefault(),f.spread.target=f.spread.target>0?0:1,f.audio.target=f.spread.target*.5)});I.addEventListener("dblclick",()=>{f&&(T.targetAzimuth=.42,T.targetPolar=1.22,T.targetDistance=27)});document.querySelectorAll("[data-mode]").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll("[data-mode]").forEach(e=>e.classList.remove("on")),s.classList.add("on"),f&&(f.setMode(s.dataset.mode),Qe(s.dataset.mode==="float"?"星光漂浮模式":"圣诞树模式"))})});document.getElementById("togglePanel").addEventListener("click",s=>{et.classList.toggle("show"),s.currentTarget.classList.toggle("on",et.classList.contains("show"))});document.getElementById("toggleLite").addEventListener("click",s=>{const e=new URL(location.href);e.searchParams.has("lite")?e.searchParams.delete("lite"):e.searchParams.set("lite","1"),location.href=e.toString(),s.currentTarget.classList.add("on")});const ie=document.getElementById("pCount"),mt=document.getElementById("vCount"),$=document.getElementById("pGift"),gt=document.getElementById("vGift"),ee=document.getElementById("pBall"),vt=document.getElementById("vBall"),st=document.getElementById("pMain"),it=document.getElementById("pAccent");mt.textContent=ie.value;gt.textContent=$.value;vt.textContent=ee.value;ie.addEventListener("input",()=>{mt.textContent=ie.value});ie.addEventListener("change",()=>{Ss(parseInt(ie.value,10))});let Le=parseInt(ee.value,10);ee.addEventListener("input",()=>{vt.textContent=ee.value,Le=parseInt(ee.value,10),f&&f.setOrnamentCounts({ball:Le,gift:parseInt($.value,10)})});$.addEventListener("input",()=>{gt.textContent=$.value,f&&f.setOrnamentCounts({ball:Le,gift:parseInt($.value,10)})});st.addEventListener("input",()=>{var s;f&&((s=f.setPalette)==null||s.call(f,{gold:st.value}))});it.addEventListener("input",()=>{var s;f&&((s=f.setPalette)==null||s.call(f,{red:it.value}))});function Ss(s){var e;f&&((e=f.setTreeCount)==null||e.call(f,s))}let De=performance.now(),Re=0,ue=0,at=60;function Mt(s){const e=Math.min(.05,(s-De)/1e3);De=s,!ft&&f&&(f.tick(e),Re++,ue+=e,ue>=1&&(at=Re/ue,Re=0,ue=0,at<24&&!location.search.includes("lite")&&!sessionStorage.getItem("fpsWarned")&&(sessionStorage.setItem("fpsWarned","1"),Qe("帧率偏低，可点「低配」降低开销")))),requestAnimationFrame(Mt)}requestAnimationFrame(()=>{ge.classList.add("hide"),setTimeout(()=>ge.remove(),900),De=performance.now(),requestAnimationFrame(Mt)});
