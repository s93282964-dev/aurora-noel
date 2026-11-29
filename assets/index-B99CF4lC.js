import{G as K,C as he,M as R,D as je,V as S,a as y,B as ae,F as se,P as ot,A as Y,b as Me,S as Pt,E as At,c as rt,d as Et,e as Rt,f as I,g as H,h as It,T as Bt,i as Ie,I as Be,O as nt,j as zt,k as Dt,l as fe,m as we,R as Xe,n as lt,o as A,p as Ft,q as ct,r as V,N as Lt,s as Ut,U as de,W as le,H as ce,t as Gt,u as Nt,v as Ot,w as kt,x as Vt,L as Qt,y as Ht,z as Wt,J as ut,K as Yt,Q as jt,X as Xt,Y as Kt,Z as Ke,_ as qt,$ as Zt,a0 as qe,a1 as Jt,a2 as $t,a3 as Ze,a4 as ze}from"./three-BhU_uAbK.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();const M={tree:{startY:-5.2,height:14.6,radius:5.9},palette:{gold:"#ffd98a",red:"#ff5964"},ornament:{gift:220,ball:180},sky:{stars:4e3,snow:1400},render:{dprMax:1.45,exposure:1.12,bloomStrength:.82,bloomRadius:.45,bloomThreshold:.72},input:{burstHold:220}};function W(s=1){let e=s>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const k=Math.PI*2,U=M.tree.startY,P=M.tree.height,J=M.tree.radius;function me(s){const e=Math.max(0,1-s);return J*Math.pow(e,.82)*(.86+.14*Math.min(1,s*9))}let _e=null;function ht(){if(_e)return _e;const s=128,e=document.createElement("canvas");e.width=e.height=s;const t=e.getContext("2d"),a=t.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.18,"rgba(255,255,255,0.92)"),a.addColorStop(.42,"rgba(255,255,255,0.28)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,s,s);const o=new fe(e);return o.colorSpace=we,_e=o,o}let Pe=null;function es(){if(Pe)return Pe;const s=128,e=document.createElement("canvas");e.width=e.height=s;const t=e.getContext("2d"),a=s/2,o=t.createRadialGradient(a,a,0,a,a,a*.28);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,s,s),t.globalCompositeOperation="lighter",((n,l,h)=>{t.globalAlpha=h;const c=t.createLinearGradient(0,0,s,0);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,"rgba(255,255,255,1)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(0,a-l/2,s,l),t.save(),t.translate(a,a),t.rotate(Math.PI/2),t.translate(-a,-a),t.fillRect(0,a-n/2,s,n),t.restore()})(2.2,1.6,.85),t.globalAlpha=1;const r=new fe(e);return r.colorSpace=we,Pe=r,r}function ts(s){const e=new ae;e.setAttribute("position",new se(s,3));const t=new ot({size:1.1,map:es(),transparent:!0,opacity:.9,depthWrite:!1,blending:Y,sizeAttenuation:!0}),a=new Me(e,t);return a.frustumCulled=!1,a}function ss(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#123b2b",t.fillRect(0,0,512,512);const a=W(77712),o=["#0d2f22","#17452f","#1f5539","#28604080","#3a7a56","#0a2519","#2e6b4a"];for(let u=0;u<5200;u++){const d=a()*512,g=a()*512,x=7+a()*20,v=-Math.PI/2+(a()-.5)*1.5;t.strokeStyle=o[Math.floor(a()*o.length)],t.lineWidth=.9+a()*1.9,t.lineCap="round",t.beginPath(),t.moveTo(d,g),t.lineTo(d+Math.cos(v)*x,g+Math.sin(v)*x),t.stroke()}for(let u=0;u<900;u++){const d=a()*512,g=a()*512;t.fillStyle="rgba(220,240,245,"+(.12+a()*.45).toFixed(3)+")",t.beginPath(),t.arc(d,g,.6+a()*1.5,0,Math.PI*2),t.fill()}const i=new fe(e);i.wrapS=i.wrapT=Xe,i.repeat.set(9,5),i.colorSpace=we,i.anisotropy=4;const r=t.getImageData(0,0,512,512).data,n=document.createElement("canvas");n.width=n.height=512;const l=n.getContext("2d"),h=l.createImageData(512,512),c=(u,d)=>{const g=((d+512)%512*512+(u+512)%512)*4;return(r[g]*.299+r[g+1]*.587+r[g+2]*.114)/255};for(let u=0;u<512;u++)for(let d=0;d<512;d++){const g=c(d+1,u)-c(d-1,u),x=c(d,u+1)-c(d,u-1),v=-g*2.2,Q=-x*2.2,B=1,G=Math.hypot(v,Q,B),z=(u*512+d)*4;h.data[z]=(v/G*.5+.5)*255,h.data[z+1]=(Q/G*.5+.5)*255,h.data[z+2]=(B/G*.5+.5)*255,h.data[z+3]=255}l.putImageData(h,0,0);const m=new fe(n);return m.wrapS=m.wrapT=Xe,m.repeat.set(9,5),{map:i,normal:m}}let Ae=null;function is(){return Ae||(Ae=ss()),Ae}function as(s){const{map:e,normal:t}=is(),a=new K,i=[{h:P*.62,r:J*1,y:U},{h:P*.42,r:J*.66,y:U+P*.58},{h:P*.2,r:J*.34,y:U+P*.8}].map(n=>{const l=new he(n.r,n.h,48,1,!0),h=new R({color:"#8fd7a8",map:e,normalMap:t,normalScale:new S(1.6,1.6),roughness:.85,metalness:.04,side:je}),c=new y(l,h);return c.position.y=n.y+n.h/2,c.rotation.y=Math.random()*Math.PI,c});a.add(...i);const r=7;for(let n=0;n<r;n++){const l=n/r,h=me(l)*1.03,c=U+P*l,m=new y(new he(h,P/r*1.25,48,1,!0),new R({color:"#1a4a34",map:e,normalMap:t,normalScale:new S(1.2,1.2),roughness:.9,metalness:.03,side:je,transparent:!0,opacity:.96}));m.position.y=c+P/r*.42,m.rotation.y=n*.7,a.add(m)}return{group:a,material:i[0].material,glintRows:[]}}function os(){const s=new K,e=["#ffc774","#ffdf9e","#fff0c6","#ff9295","#83ead7"].map(u=>new I(u)),t=[],a=[],o=320,i=7.15;for(let u=0;u<o;u++){const d=.06+u/(o-1)*.88,g=d*k*i,x=d*.94+.02,v=me(x)*1.02+.1,Q=U+P*d+Math.sin(g*2+.9)*.12;t.push(Math.cos(g)*v,Q,Math.sin(g)*v);const B=u%11===4||u%11===8,G=u%23===0,z=e[G?2:B?u%2?3:4:u%3===0?1:0],D=G?1.7:1.32;a.push(z.r*D,z.g*D,z.b*D)}const r=new ae;r.setAttribute("position",new se(t,3)),r.setAttribute("color",new se(a,3));const n=new ot({size:.3,map:ht(),vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:Y,sizeAttenuation:!0}),l=new Me(r,n);l.frustumCulled=!1,s.add(l);const h=[];for(let u=0;u<=700;u++){const d=u/700,g=d*k*i,x=d*.94+.02,v=me(x)*1.02+.1;h.push(new H(Math.cos(g)*v,U+P*d+Math.sin(g*2+.9)*.12,Math.sin(g)*v))}const c=new It(h),m=new y(new Bt(c,700,.02,5,!1),new R({color:"#c9a227",metalness:.75,roughness:.3,emissive:"#ffad48",emissiveIntensity:.85}));return s.add(m),{group:s,bulbs:l,bulbMat:n}}function rs(){const s=new K;s.position.y=U+P+.62;const e=new Pt,t=.95,a=.4;for(let h=0;h<10;h++){const c=Math.PI/2+h*k/10,m=h%2?a:t,u=Math.cos(c)*m,d=Math.sin(c)*m;h===0?e.moveTo(u,d):e.lineTo(u,d)}e.closePath();const o=new At(e,{depth:.18,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});o.center();const i=new R({color:"#ffd48c",emissive:"#ff9d47",emissiveIntensity:1.4,metalness:.65,roughness:.25}),r=new y(o,i),n=new rt("#ffc179",18,18,2);n.position.set(0,.2,0);const l=new Et(new Rt({map:ht(),color:"#ffd48c",transparent:!0,opacity:.85,blending:Y,depthWrite:!1}));return l.scale.setScalar(4.2),s.add(r,l,n),{group:s,mesh:r,lamp:n,halo:l}}let Je=600;function ns(s){const e=W(88117),t=["#ffd98a","#ff5964","#f4f7fb","#8fd8ff","#e0b0ff","#ffb347"],a=new Ie(1,18,12),o=new Be(a,new R({metalness:.9,roughness:.15,envMapIntensity:1.6}),Je),i=new nt,r=new I;for(let n=0;n<Je;n++){const l=.06+e()*.86,h=e()*k,c=me(l)*(.9+e()*.1);i.position.set(Math.cos(h)*c,U+P*l+(e()-.5)*.2,Math.sin(h)*c),i.scale.setScalar(.14+e()*.13),i.rotation.set(e()*k,e()*k,e()*k),i.updateMatrix(),o.setMatrixAt(n,i.matrix),r.set(t[Math.floor(e()*t.length)]),o.setColorAt(n,r)}return o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.count=Math.max(0,Math.min(600,s)),o.frustumCulled=!1,o}let Ee=600;function ls(s){const e=W(50123),t=new K,a=new zt(1,1,1),o=["#d43f4c","#1f7a4d","#c9a227","#2b4c7e","#8f3b52","#e8e2d0"],i=new Be(a,new R({metalness:.12,roughness:.65}),Ee),r=new Be(a,new R({metalness:.7,roughness:.28,emissive:"#c9a227",emissiveIntensity:.25}),Ee),n=new nt,l=new I,h=U-.05;for(let m=0;m<Ee;m++){const u=e()*k,d=J*(.3+e()*.95),g=.3+e()*.52,x=e()<.3?g*.95:0;n.position.set(Math.cos(u)*d,h+g/2+x,Math.sin(u)*d*.92),n.rotation.set(0,e()*k,0),n.scale.set(g,g*(.68+e()*.4),g),n.updateMatrix(),i.setMatrixAt(m,n.matrix),l.set(o[Math.floor(e()*o.length)]).multiplyScalar(.6+e()*.45),i.setColorAt(m,l),n.scale.set(g*.16,g*(.68+.4)*1.03,g*1.03),n.updateMatrix(),r.setMatrixAt(m,n.matrix)}i.instanceMatrix.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0);const c=Math.max(0,Math.min(600,s));return i.count=c,r.count=c,i.frustumCulled=r.frustumCulled=!1,t.add(i,r),t}function cs(){const s=new Dt(.42,.62,1.6,12,1),e=new R({color:"#4a3524",metalness:.1,roughness:.9}),t=new y(s,e);return t.position.y=U-.6,t}const us=`
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,hs=`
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
`;function fs(){const s=new lt(2,2,1,1),e=new A({vertexShader:us,fragmentShader:hs,transparent:!0,depthWrite:!1,depthTest:!1,blending:Y,uniforms:{uTime:{value:0},uColorA:{value:new I("#0f6b52")},uColorB:{value:new I("#38d9b0")},uColorC:{value:new I("#9ef1ff")},uIntensity:{value:1}}}),t=new y(s,e);return t.renderOrder=-10,{mesh:t,material:e}}function ds(s=M.sky.stars){const e=W(1337),t=new Float32Array(s*3),a=new Float32Array(s),o=new Float32Array(s),i=new Float32Array(s*3),r=new I;for(let c=0;c<s;c++){const m=e()*Math.PI*2,u=Math.acos(1-e()*.9),d=90+e()*40;t[c*3]=Math.sin(u)*Math.cos(m)*d,t[c*3+1]=Math.cos(u)*d*.8+8,t[c*3+2]=Math.sin(u)*Math.sin(m)*d,a[c]=.6+Math.pow(e(),3)*3.4,o[c]=e(),r.setHSL(.55+e()*.12,.25+e()*.3,.7+e()*.3),i[c*3]=r.r,i[c*3+1]=r.g,i[c*3+2]=r.b}const n=new ae;n.setAttribute("position",new V(t,3)),n.setAttribute("aSize",new V(a,1)),n.setAttribute("aSeed",new V(o,1)),n.setAttribute("aColor",new V(i,3));const l=new A({transparent:!0,depthWrite:!1,blending:Y,uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:`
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
    `}),h=new Me(n,l);return h.frustumCulled=!1,h}function ms(s=M.sky.snow){const e=W(4242),t=new Float32Array(s*3),a=new Float32Array(s),o=new Float32Array(s),i=new Float32Array(s);for(let h=0;h<s;h++)t[h*3]=(e()-.5)*46,t[h*3+1]=e()*30-8,t[h*3+2]=(e()-.5)*46,a[h]=.9+e()*2.4,o[h]=e()*100,i[h]=.35+e()*.7;const r=new ae;r.setAttribute("position",new V(t,3)),r.setAttribute("aSize",new V(a,1)),r.setAttribute("aSeed",new V(o,1)),r.setAttribute("aVel",new V(i,1));const n=new A({transparent:!0,depthWrite:!1,blending:Lt,uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:`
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
    `}),l=new Me(r,n);return l.frustumCulled=!1,l}function ps(){const s=new K,e=new lt(160,160,90,90),t=W(9090),a=e.attributes.position;for(let l=0;l<a.count;l++){const h=a.getX(l),c=a.getY(l),m=Math.hypot(h,c),u=Math.sin(h*.18)*Math.cos(c*.21)*.55+Math.sin(m*.24)*.4;a.setZ(l,u*Math.min(1,m/14)+(t()-.5)*.08)}e.computeVertexNormals();const o=new y(e,new R({color:"#cddcea",roughness:.92,metalness:.05}));o.rotation.x=-Math.PI/2,o.position.y=-6.6,s.add(o);const i=42,r=26,n=W(77);for(let l=0;l<r;l++){const h=l/r*Math.PI*2+n()*.1,c=7+n()*12,m=6+n()*7,u=new y(new he(m/2,c,4,1),new R({color:"#1b2b3d",roughness:.95,flatShading:!0}));u.position.set(Math.cos(h)*i,-6.6+c/2-1.2,Math.sin(h)*i),u.rotation.y=n()*Math.PI,s.add(u);const d=new y(new he(m/2*.42,c*.34,4,1),new R({color:"#dbe7f2",roughness:.85,flatShading:!0}));d.position.set(u.position.x,u.position.y+c*.33,u.position.z),d.rotation.y=u.rotation.y,s.add(d)}return s}function gs(){const s=new Ft(9,64),e=new ct({color:"#ffb85c",transparent:!0,opacity:.18,blending:Y,depthWrite:!1}),t=new y(s,e);return t.rotation.x=-Math.PI/2,t.position.y=-6.58,t}const ue={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class q{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const vs=new Ut(-1,1,1,-1,0,1);class Ms extends ae{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}}const ws=new Ms;class Ge{constructor(e){this._mesh=new y(ws,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vs)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class bs extends q{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof A?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=de.clone(e.uniforms),this.material=new A({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ge(this.material)}render(e,t,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $e extends q{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,a){const o=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),i.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),i.buffers.stencil.setClear(n),i.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(o.EQUAL,1,4294967295),i.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),i.buffers.stencil.setLocked(!0)}}class xs extends q{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Cs{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const a=e.getSize(new S);this._width=a.width,this._height=a.height,t=new le(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ce}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bs(ue),this.copyPass.material.blending=Gt,this.clock=new Nt}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let a=!1;for(let o=0,i=this.passes.length;o<i;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),r.needsSwap){if(a){const n=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}$e!==void 0&&(r instanceof $e?a=!0:r instanceof xs&&(a=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new S);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const a=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(a,o),this.renderTarget2.setSize(a,o);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(a,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ss extends q{constructor(e,t,a=null,o=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=a,this.clearColor=o,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new I}render(e,t,a){const o=e.autoClear;e.autoClear=!1;let i,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}const Ts={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class X extends q{constructor(e,t=1,a,o){super(),this.strength=t,this.radius=a,this.threshold=o,this.resolution=e!==void 0?new S(e.x,e.y):new S(256,256),this.clearColor=new I(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new le(i,r,{type:ce}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const m=new le(i,r,{type:ce});m.texture.name="UnrealBloomPass.h"+c,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const u=new le(i,r,{type:ce});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),i=Math.round(i/2),r=Math.round(r/2)}const n=Ts;this.highPassUniforms=de.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new A({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new S(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=de.clone(ue.uniforms),this.blendMaterial=new A({uniforms:this.copyUniforms,vertexShader:ue.vertexShader,fragmentShader:ue.fragmentShader,blending:Y,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new I,this._oldClearAlpha=1,this._basic=new ct,this._fsQuad=new Ge(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let a=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(a,o);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(a,o),this.renderTargetsVertical[i].setSize(a,o),this.separableBlurMaterials[i].uniforms.invSize.value=new S(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2)}render(e,t,a,o,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=X.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=X.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),n=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],a=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(a*a))/a);return new A({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new S(.5,.5)},direction:{value:new S(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new A({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}X.BlurDirectionX=new S(1,0);X.BlurDirectionY=new S(0,1);const oe={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ys extends q{constructor(){super(),this.uniforms=de.clone(oe.uniforms),this.material=new Ot({name:oe.name,uniforms:this.uniforms,vertexShader:oe.vertexShader,fragmentShader:oe.fragmentShader}),this._fsQuad=new Ge(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},kt.getTransfer(this._outputColorSpace)===Vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ht?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ut?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===jt?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function _s(s,e={}){const t=!!e.lite,a=new Kt({canvas:s,antialias:!t,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1:M.render.dprMax)),a.toneMapping=ut,a.toneMappingExposure=M.render.exposure,a.outputColorSpace=we;const o=new Ke;o.fog=new qt("#050a12",.012);const i=new Zt(46,1,.1,400),r=new Jt(a),n=new Ke,l=new Ie(50,32,16),h=new A({side:qe,uniforms:{},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP;
      void main(){
        float h = normalize(vP).y * 0.5 + 0.5;
        vec3 top = vec3(0.05, 0.14, 0.20);
        vec3 mid = vec3(0.10, 0.30, 0.26);
        vec3 bot = vec3(0.55, 0.60, 0.66);
        vec3 c = mix(bot, mid, smoothstep(0.30, 0.55, h));
        c = mix(c, top, smoothstep(0.55, 0.95, h));
        gl_FragColor = vec4(c, 1.0);
      }`});n.add(new y(l,h));const c=r.fromScene(n,.04);o.environment=c.texture;const m=new $t("#9fe8d6","#0b1420",.75);o.add(m);const u=new Ze("#ffd9a8",1.15);u.position.set(6,12,7),o.add(u);const d=new Ze("#5ce1c0",.8);d.position.set(-9,6,-8),o.add(d);const g=new rt("#ffb85c",22,22,2);g.position.set(0,-2.2,3.2),o.add(g);const x=new y(new Ie(180,32,16),new A({side:qe,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP;
        void main(){
          float h = clamp(normalize(vP).y * 0.5 + 0.5, 0.0, 1.0);
          vec3 low  = vec3(0.020, 0.035, 0.055);
          vec3 mid  = vec3(0.015, 0.060, 0.070);
          vec3 high = vec3(0.008, 0.014, 0.030);
          vec3 c = mix(low, mid, smoothstep(0.30, 0.55, h));
          c = mix(c, high, smoothstep(0.60, 1.0, h));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}));x.frustumCulled=!1,o.add(x);const v=fs();v.mesh.frustumCulled=!1,o.add(v.mesh);const Q={gold:M.palette.gold,red:M.palette.red},B=as(),G={points:B.group,material:B.material},z=ts([]),D=rs(),Qe=os(),be=ns(t?80:M.ornament.ball),He=ls(t?90:M.ornament.gift),wt=cs(),bt=ps(),xe=gs(),Ce=ds(t?1200:M.sky.stars),Se=ms(t?400:M.sky.snow),F=new K;F.add(G.points,z,D.group,Qe.group,be,He,wt),o.add(F),o.add(bt,xe,Ce,Se);const N=new Cs(a),xt=new Ss(o,i);N.addPass(xt),v.mesh.renderOrder=-5;const We=new X(new S(window.innerWidth,window.innerHeight),t?.45:M.render.bloomStrength,M.render.bloomRadius,M.render.bloomThreshold);N.addPass(We),N.addPass(new ys);const w={azimuth:.42,polar:1.22,distance:27,targetY:-.4,targetAzimuth:.42,targetPolar:1.22,targetDistance:27,minDistance:12,maxDistance:46},j={value:0,target:0},Z={value:0,target:0};let _=0,Ye="tree",Te=0;function Ct(p,b){a.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1:M.render.dprMax)),a.setSize(p,b,!1),N.setSize(p,b),i.aspect=p/b,i.fov=p/b<.85?58:46,i.updateProjectionMatrix(),We.setSize(p,b);const O=a.getPixelRatio();[Ce.material,Se.material].forEach(L=>{L.uniforms&&L.uniforms.uPixelRatio&&(L.uniforms.uPixelRatio.value=O)})}function St(p){const b=1-Math.pow(.0015,p);w.azimuth+=(w.targetAzimuth-w.azimuth)*b,w.polar+=(w.targetPolar-w.polar)*b,w.distance+=(w.targetDistance-w.distance)*b;const O=w.azimuth,L=w.polar,ye=w.distance*Math.sin(L)*Math.sin(O),yt=w.distance*Math.cos(L)+w.targetY,_t=w.distance*Math.sin(L)*Math.cos(O);i.position.set(ye,yt,_t),i.lookAt(0,w.targetY+1.2,0)}function Tt(p){if(_+=p,j.value+=(j.target-j.value)*Math.min(1,p*6),Z.value+=(Z.target-Z.value)*Math.min(1,p*10),Ce.material.uniforms.uTime.value=_,Se.material.uniforms.uTime.value=_,v.material.uniforms.uTime.value=_,F.scale.setScalar(1+.012*Math.sin(_*.9)+j.value*.16),B.group.rotation.y+=p*.05,Qe.bulbs.material.opacity=.8+.16*Math.sin(_*3.1),D.mesh.rotation.y+=p*.65,D.mesh.rotation.z=Math.sin(_*.5)*.08,D.lamp.intensity=14+5*Math.sin(_*1.8)+Z.value*10,D.halo&&(D.halo.material.opacity=.6+.28*Math.sin(_*2.2)),xe.material.opacity=.12+.08*Math.sin(_*1.2)+j.value*.12,xe.scale.setScalar(1+.03*Math.sin(_*1.2)),Ye==="float"){Te+=p;const ye=Math.min(1,Te*.7)*.55+.25*Math.sin(_*.6);G.material.opacity=Math.min(1,.55+ye),F.rotation.y+=p*.18,F.position.y=Math.min(1.6,F.position.y+p*.5)}else Te=0,F.rotation.y+=p*.06,F.position.y+=(0-F.position.y)*Math.min(1,p*3);v.mesh.lookAt(i.position);const b=i.position.length(),O=b*2.2;v.mesh.scale.set(O*1.6,O*1,1),v.mesh.position.copy(i.position).add(i.getWorldDirection(new H).multiplyScalar(-b*.85)),x.position.copy(i.position),St(p),N.render(p)}return{scene:o,camera:i,renderer:a,composer:N,solid:B,cam:w,spread:j,audio:Z,tick:Tt,resize:Ct,setIsLite:()=>{},setTreeCount:p=>{},setPalette:p=>{Object.assign(Q,p);{B.material.color.set(Q.gold);return}},setMode:p=>{Ye=p,p==="tree"&&(F.position.y=0)},getBallCount:()=>be.count,setOrnamentCounts:({ball:p,gift:b})=>{if(typeof p=="number"&&(be.count=Math.max(0,Math.min(600,p))),typeof b=="number"){const O=Math.max(0,Math.min(600,b));He.children.forEach(L=>{L.count=O})}},dispose(){var p;(p=N.dispose)==null||p.call(N),a.dispose(),c.dispose(),r.dispose()}}}const pe=document.getElementById("loading"),E=document.getElementById("stage"),re=document.getElementById("hint"),et=document.getElementById("drawer");let f=null,ft=!1;try{f=_s(E,{lite:new URLSearchParams(location.search).has("lite")})}catch(s){pe.textContent="当前浏览器无法启用 WebGL",pe.classList.remove("hide"),console.error(s),ft=!0}function Ne(){f&&f.resize(window.innerWidth,window.innerHeight)}Ne();window.addEventListener("resize",Ne);window.addEventListener("orientationchange",()=>setTimeout(Ne,220));const T=new Map;let Oe=!1,ge=0,ve=0,De=0,dt=0,$=0,Fe=!1,tt=null;const C=f?f.cam:null;function ke(s){re.textContent=s,re.style.color="rgba(255,217,138,.75)",clearTimeout(tt),tt=setTimeout(()=>{re.style.color="rgba(190,210,225,.42)",re.textContent="拖动旋转 · 双指/滚轮缩放 · 按住绽放"},2200)}function mt(){const s=[...T.values()];return s.length<2?0:Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y)}E.addEventListener("pointerdown",s=>{var e;f&&((e=E.setPointerCapture)==null||e.call(E,s.pointerId),T.set(s.pointerId,{x:s.clientX,y:s.clientY}),Fe=!1,performance.now(),T.size===1?(Oe=!0,ge=s.clientX,ve=s.clientY,clearTimeout($),$=setTimeout(()=>{Fe||(f.spread.target=1,f.audio.target=.5,ke("星光在绽放 ✦"),navigator.vibrate&&navigator.vibrate(18))},M.input.burstHold)):T.size===2&&(clearTimeout($),De=mt(),dt=C.targetDistance))},{passive:!0});E.addEventListener("pointermove",s=>{if(!(!f||!T.has(s.pointerId))){if(T.get(s.pointerId),T.set(s.pointerId,{x:s.clientX,y:s.clientY}),T.size===1&&Oe){const e=s.clientX-ge,t=s.clientY-ve;Math.abs(e)+Math.abs(t)>3&&(Fe=!0,clearTimeout($),f.spread.target>0&&(f.spread.target=0)),C.targetAzimuth-=e*.0055,C.targetPolar=ze.clamp(C.targetPolar-t*.004,.55,1.52),ge=s.clientX,ve=s.clientY}else if(T.size===2){const e=mt();if(De>0&&e>0){const t=De/e;C.targetDistance=ze.clamp(dt*t,C.minDistance,C.maxDistance)}}}},{passive:!0});function Ve(s){if(f){if(T.delete(s.pointerId),clearTimeout($),T.size===0)Oe=!1,Ps();else if(T.size===1){const e=[...T.values()][0];ge=e.x,ve=e.y}}}function Ps(){f&&(f.spread.target=0,f.audio.target=0)}E.addEventListener("pointerup",Ve,{passive:!0});E.addEventListener("pointercancel",Ve,{passive:!0});E.addEventListener("pointerleave",Ve,{passive:!0});E.addEventListener("wheel",s=>{f&&(s.preventDefault(),C.targetDistance=ze.clamp(C.targetDistance+s.deltaY*.02,C.minDistance,C.maxDistance))},{passive:!1});window.addEventListener("keydown",s=>{f&&s.code==="Space"&&(s.preventDefault(),f.spread.target=f.spread.target>0?0:1,f.audio.target=f.spread.target*.5)});E.addEventListener("dblclick",()=>{f&&(C.targetAzimuth=.42,C.targetPolar=1.22,C.targetDistance=27)});document.querySelectorAll("[data-mode]").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll("[data-mode]").forEach(e=>e.classList.remove("on")),s.classList.add("on"),f&&(f.setMode(s.dataset.mode),ke(s.dataset.mode==="float"?"星光漂浮模式":"圣诞树模式"))})});document.getElementById("togglePanel").addEventListener("click",s=>{et.classList.toggle("show"),s.currentTarget.classList.toggle("on",et.classList.contains("show"))});document.getElementById("toggleLite").addEventListener("click",s=>{const e=new URL(location.href);e.searchParams.has("lite")?e.searchParams.delete("lite"):e.searchParams.set("lite","1"),location.href=e.toString(),s.currentTarget.classList.add("on")});const ie=document.getElementById("pCount"),pt=document.getElementById("vCount"),ee=document.getElementById("pGift"),gt=document.getElementById("vGift"),te=document.getElementById("pBall"),vt=document.getElementById("vBall"),st=document.getElementById("pMain"),it=document.getElementById("pAccent");pt.textContent=ie.value;gt.textContent=ee.value;vt.textContent=te.value;ie.addEventListener("input",()=>{pt.textContent=ie.value});ie.addEventListener("change",()=>{As(parseInt(ie.value,10))});let Le=parseInt(te.value,10);te.addEventListener("input",()=>{vt.textContent=te.value,Le=parseInt(te.value,10),f&&f.setOrnamentCounts({ball:Le,gift:parseInt(ee.value,10)})});ee.addEventListener("input",()=>{gt.textContent=ee.value,f&&f.setOrnamentCounts({ball:Le,gift:parseInt(ee.value,10)})});st.addEventListener("input",()=>{var s;f&&((s=f.setPalette)==null||s.call(f,{gold:st.value}))});it.addEventListener("input",()=>{var s;f&&((s=f.setPalette)==null||s.call(f,{red:it.value}))});function As(s){var e;f&&((e=f.setTreeCount)==null||e.call(f,s))}let Ue=performance.now(),Re=0,ne=0,at=60;function Mt(s){const e=Math.min(.05,(s-Ue)/1e3);Ue=s,!ft&&f&&(f.tick(e),Re++,ne+=e,ne>=1&&(at=Re/ne,Re=0,ne=0,at<24&&!location.search.includes("lite")&&!sessionStorage.getItem("fpsWarned")&&(sessionStorage.setItem("fpsWarned","1"),ke("帧率偏低，可点「低配」降低开销")))),requestAnimationFrame(Mt)}requestAnimationFrame(()=>{pe.classList.add("hide"),setTimeout(()=>pe.remove(),900),Ue=performance.now(),requestAnimationFrame(Mt)});
