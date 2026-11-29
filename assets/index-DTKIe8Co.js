import{G as K,C as ue,M as T,a as R,B as ie,F as te,P as at,A as Y,b as ve,S as _t,E as Pt,c as ot,d as At,e as Rt,f as E,V as Q,g as Et,T as It,h as Ee,I as Ie,O as rt,i as Bt,j as zt,D as Dt,k as _,l as he,m as Me,R as je,n as nt,o as P,p as Ft,q as lt,r as V,N as Lt,s as Ut,U as fe,W as ne,H as le,t as Gt,u as Nt,v as Ot,w as kt,x as Vt,L as Ht,y as Qt,z as Wt,J as ct,K as Yt,Q as jt,X as Xt,Y as Kt,Z as Xe,_ as qt,$ as Zt,a0 as Ke,a1 as Jt,a2 as $t,a3 as qe,a4 as Be}from"./three-DSzcLzNU.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();const w={tree:{startY:-5.2,height:14.6,radius:5.9},palette:{gold:"#ffd98a",red:"#ff5964"},ornament:{gift:220,ball:180},sky:{stars:4e3,snow:260},render:{dprMax:1.45,exposure:1.12,bloomStrength:.82,bloomRadius:.45,bloomThreshold:.72},input:{burstHold:220}};function W(s=1){let e=s>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const O=Math.PI*2,k=w.tree.startY,N=w.tree.height,Ue=w.tree.radius;function de(s){const e=Math.max(0,1-s);return Ue*Math.pow(e,.82)*(.86+.14*Math.min(1,s*9))}let ye=null;function ut(){if(ye)return ye;const s=128,e=document.createElement("canvas");e.width=e.height=s;const t=e.getContext("2d"),a=t.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.18,"rgba(255,255,255,0.92)"),a.addColorStop(.42,"rgba(255,255,255,0.28)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,s,s);const o=new he(e);return o.colorSpace=Me,ye=o,o}let _e=null;function es(){if(_e)return _e;const s=128,e=document.createElement("canvas");e.width=e.height=s;const t=e.getContext("2d"),a=s/2,o=t.createRadialGradient(a,a,0,a,a,a*.28);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,s,s),t.globalCompositeOperation="lighter",((n,c,h)=>{t.globalAlpha=h;const u=t.createLinearGradient(0,0,s,0);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(.5,"rgba(255,255,255,1)"),u.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=u,t.fillRect(0,a-c/2,s,c),t.save(),t.translate(a,a),t.rotate(Math.PI/2),t.translate(-a,-a),t.fillRect(0,a-n/2,s,n),t.restore()})(2.2,1.6,.85),t.globalAlpha=1;const r=new he(e);return r.colorSpace=Me,_e=r,r}function ts(s){const e=new ie;e.setAttribute("position",new te(s,3));const t=new at({size:1.1,map:es(),transparent:!0,opacity:.9,depthWrite:!1,blending:Y,sizeAttenuation:!0}),a=new ve(e,t);return a.frustumCulled=!1,a}function ss(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#123b2b",t.fillRect(0,0,512,512);const a=W(77712),o=["#0d2f22","#17452f","#1f5539","#28604080","#3a7a56","#0a2519","#2e6b4a"];for(let l=0;l<5200;l++){const d=a()*512,p=a()*512,M=7+a()*20,v=-Math.PI/2+(a()-.5)*1.5;t.strokeStyle=o[Math.floor(a()*o.length)],t.lineWidth=.9+a()*1.9,t.lineCap="round",t.beginPath(),t.moveTo(d,p),t.lineTo(d+Math.cos(v)*M,p+Math.sin(v)*M),t.stroke()}for(let l=0;l<900;l++){const d=a()*512,p=a()*512;t.fillStyle="rgba(220,240,245,"+(.12+a()*.45).toFixed(3)+")",t.beginPath(),t.arc(d,p,.6+a()*1.5,0,Math.PI*2),t.fill()}const i=new he(e);i.wrapS=i.wrapT=je,i.repeat.set(9,5),i.colorSpace=Me,i.anisotropy=4;const r=t.getImageData(0,0,512,512).data,n=document.createElement("canvas");n.width=n.height=512;const c=n.getContext("2d"),h=c.createImageData(512,512),u=(l,d)=>{const p=((d+512)%512*512+(l+512)%512)*4;return(r[p]*.299+r[p+1]*.587+r[p+2]*.114)/255};for(let l=0;l<512;l++)for(let d=0;d<512;d++){const p=u(d+1,l)-u(d-1,l),M=u(d,l+1)-u(d,l-1),v=-p*2.2,H=-M*2.2,I=1,L=Math.hypot(v,H,I),B=(l*512+d)*4;h.data[B]=(v/L*.5+.5)*255,h.data[B+1]=(H/L*.5+.5)*255,h.data[B+2]=(I/L*.5+.5)*255,h.data[B+3]=255}c.putImageData(h,0,0);const m=new he(n);return m.wrapS=m.wrapT=je,m.repeat.set(9,5),{map:i,normal:m}}let Pe=null;function is(){return Pe||(Pe=ss()),Pe}function as(){const{map:s,normal:e}=is(),t=new K,a=9,o=()=>new R({color:"#2f8a5e",map:s,normalMap:e,normalScale:new _(.9,.9),roughness:.82,metalness:.03,side:Dt});let i=k;const r=[];for(let c=0;c<a;c++){const h=c/a,u=de(h)*1.04,m=N/a*1.55,l=k+N*h-N/a*.18,d=new ue(u,m,56,1,!0),p=o();r.push(p),p.color.setHSL(.39,.42,.2+c*.016);const M=new T(d,p);M.position.y=l+m/2,M.rotation.y=c*.42,t.add(M),i=l+m}const n=new T(new ue(Ue*.99,N,32,1,!1),new R({color:"#123522",roughness:.95,metalness:0}));return n.position.y=k+N/2,t.add(n),{group:t,material:r[0],mats:r,glintRows:[],topY:i}}function os(){const s=new K,e=["#ffc774","#ffdf9e","#fff0c6","#ff9295","#83ead7"].map(l=>new E(l)),t=[],a=[],o=320,i=7.15;for(let l=0;l<o;l++){const d=.06+l/(o-1)*.88,p=d*O*i,M=d*.94+.02,v=de(M)*1.02+.1,H=k+N*d+Math.sin(p*2+.9)*.12;t.push(Math.cos(p)*v,H,Math.sin(p)*v);const I=l%11===4||l%11===8,L=l%23===0,B=e[L?2:I?l%2?3:4:l%3===0?1:0],z=L?1.7:1.32;a.push(B.r*z,B.g*z,B.b*z)}const r=new ie;r.setAttribute("position",new te(t,3)),r.setAttribute("color",new te(a,3));const n=new at({size:.3,map:ut(),vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:Y,sizeAttenuation:!0}),c=new ve(r,n);c.frustumCulled=!1,s.add(c);const h=[];for(let l=0;l<=700;l++){const d=l/700,p=d*O*i,M=d*.94+.02,v=de(M)*1.02+.1;h.push(new Q(Math.cos(p)*v,k+N*d+Math.sin(p*2+.9)*.12,Math.sin(p)*v))}const u=new Et(h),m=new T(new It(u,700,.02,5,!1),new R({color:"#c9a227",metalness:.75,roughness:.3,emissive:"#ffad48",emissiveIntensity:.85}));return s.add(m),{group:s,bulbs:c,bulbMat:n}}function rs(){const s=new K;s.position.y=k+N+.62;const e=new _t,t=.95,a=.4;for(let h=0;h<10;h++){const u=Math.PI/2+h*O/10,m=h%2?a:t,l=Math.cos(u)*m,d=Math.sin(u)*m;h===0?e.moveTo(l,d):e.lineTo(l,d)}e.closePath();const o=new Pt(e,{depth:.18,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});o.center();const i=new R({color:"#ffd48c",emissive:"#ff9d47",emissiveIntensity:1.4,metalness:.65,roughness:.25}),r=new T(o,i),n=new ot("#ffc179",18,18,2);n.position.set(0,.2,0);const c=new At(new Rt({map:ut(),color:"#ffd48c",transparent:!0,opacity:.85,blending:Y,depthWrite:!1}));return c.scale.setScalar(4.2),s.add(r,c,n),{group:s,mesh:r,lamp:n,halo:c}}let Ze=600;function ns(s){const e=W(88117),t=["#ffd98a","#ff5964","#f4f7fb","#8fd8ff","#e0b0ff","#ffb347"],a=new Ee(1,18,12),o=new Ie(a,new R({metalness:.9,roughness:.15,envMapIntensity:1.6}),Ze),i=new rt,r=new E;for(let n=0;n<Ze;n++){const c=.06+e()*.86,h=e()*O,u=de(c)*(.9+e()*.1);i.position.set(Math.cos(h)*u,k+N*c+(e()-.5)*.2,Math.sin(h)*u),i.scale.setScalar(.14+e()*.13),i.rotation.set(e()*O,e()*O,e()*O),i.updateMatrix(),o.setMatrixAt(n,i.matrix),r.set(t[Math.floor(e()*t.length)]),o.setColorAt(n,r)}return o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.count=Math.max(0,Math.min(600,s)),o.frustumCulled=!1,o}let Ae=600;function ls(s){const e=W(50123),t=new K,a=new Bt(1,1,1),o=["#d43f4c","#1f7a4d","#c9a227","#2b4c7e","#8f3b52","#e8e2d0"],i=new Ie(a,new R({metalness:.12,roughness:.65}),Ae),r=new Ie(a,new R({metalness:.7,roughness:.28,emissive:"#c9a227",emissiveIntensity:.25}),Ae),n=new rt,c=new E,h=k-.05;for(let m=0;m<Ae;m++){const l=e()*O,d=Ue*(.3+e()*.95),p=.3+e()*.52,M=e()<.3?p*.95:0;n.position.set(Math.cos(l)*d,h+p/2+M,Math.sin(l)*d*.92),n.rotation.set(0,e()*O,0),n.scale.set(p,p*(.68+e()*.4),p),n.updateMatrix(),i.setMatrixAt(m,n.matrix),c.set(o[Math.floor(e()*o.length)]).multiplyScalar(.6+e()*.45),i.setColorAt(m,c),n.scale.set(p*.16,p*(.68+.4)*1.03,p*1.03),n.updateMatrix(),r.setMatrixAt(m,n.matrix)}i.instanceMatrix.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0);const u=Math.max(0,Math.min(600,s));return i.count=u,r.count=u,i.frustumCulled=r.frustumCulled=!1,t.add(i,r),t}function cs(){const s=new zt(.42,.62,1.6,12,1),e=new R({color:"#4a3524",metalness:.1,roughness:.9}),t=new T(s,e);return t.position.y=k-.6,t}const us=`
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
`;function fs(){const s=new nt(2,2,1,1),e=new P({vertexShader:us,fragmentShader:hs,transparent:!0,depthWrite:!1,depthTest:!1,blending:Y,uniforms:{uTime:{value:0},uColorA:{value:new E("#0f6b52")},uColorB:{value:new E("#38d9b0")},uColorC:{value:new E("#9ef1ff")},uIntensity:{value:1}}}),t=new T(s,e);return t.renderOrder=-10,{mesh:t,material:e}}function ds(s=w.sky.stars){const e=W(1337),t=new Float32Array(s*3),a=new Float32Array(s),o=new Float32Array(s),i=new Float32Array(s*3),r=new E;for(let u=0;u<s;u++){const m=e()*Math.PI*2,l=Math.acos(1-e()*.9),d=90+e()*40;t[u*3]=Math.sin(l)*Math.cos(m)*d,t[u*3+1]=Math.cos(l)*d*.8+8,t[u*3+2]=Math.sin(l)*Math.sin(m)*d,a[u]=.6+Math.pow(e(),3)*3.4,o[u]=e(),r.setHSL(.55+e()*.12,.25+e()*.3,.7+e()*.3),i[u*3]=r.r,i[u*3+1]=r.g,i[u*3+2]=r.b}const n=new ie;n.setAttribute("position",new V(t,3)),n.setAttribute("aSize",new V(a,1)),n.setAttribute("aSeed",new V(o,1)),n.setAttribute("aColor",new V(i,3));const c=new P({transparent:!0,depthWrite:!1,blending:Y,uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:`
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
    `}),h=new ve(n,c);return h.frustumCulled=!1,h}function ms(s=w.sky.snow){const e=W(4242),t=new Float32Array(s*3),a=new Float32Array(s),o=new Float32Array(s),i=new Float32Array(s);for(let h=0;h<s;h++)t[h*3]=(e()-.5)*56,t[h*3+1]=e()*30-8,t[h*3+2]=(e()-.5)*56,a[h]=.1+e()*.16,o[h]=e()*100,i[h]=.16+e()*.34;const r=new ie;r.setAttribute("position",new V(t,3)),r.setAttribute("aSize",new V(a,1)),r.setAttribute("aSeed",new V(o,1)),r.setAttribute("aVel",new V(i,1));const n=new P({transparent:!0,depthWrite:!1,blending:Lt,uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:`
      attribute float aSize; attribute float aSeed; attribute float aVel;
      uniform float uTime; uniform float uPixelRatio;
      varying float vA;
      void main(){
        vec3 p = position;
        float fall = mod(uTime * aVel + aSeed * 30.0, 30.0);
        p.y = 22.0 - fall;
        p.x += sin(uTime * 0.35 + aSeed) * 1.1;
        p.z += cos(uTime * 0.28 + aSeed * 1.7) * 0.9;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        // 用真实投影计算点大小，远小近大
        gl_PointSize = aSize * uPixelRatio * (30.0 / max(1.0, -mv.z)) * 8.0;
        gl_PointSize = clamp(gl_PointSize, 0.7, 2.6 * uPixelRatio);
        vA = clamp(1.0 - fall / 30.0, 0.0, 1.0) * 0.42;
      }
    `,fragmentShader:`
      varying float vA;
      void main(){
        vec2 p = gl_PointCoord * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = smoothstep(1.0, 0.0, r) * vA;
        gl_FragColor = vec4(0.94, 0.97, 1.0, a);
      }
    `}),c=new ve(r,n);return c.frustumCulled=!1,c}function ps(){const s=new K,e=new nt(160,160,90,90),t=W(9090),a=e.attributes.position;for(let c=0;c<a.count;c++){const h=a.getX(c),u=a.getY(c),m=Math.hypot(h,u),l=Math.sin(h*.18)*Math.cos(u*.21)*.55+Math.sin(m*.24)*.4;a.setZ(c,l*Math.min(1,m/14)+(t()-.5)*.08)}e.computeVertexNormals();const o=new T(e,new R({color:"#cddcea",roughness:.92,metalness:.05}));o.rotation.x=-Math.PI/2,o.position.y=-6.6,s.add(o);const i=42,r=26,n=W(77);for(let c=0;c<r;c++){const h=c/r*Math.PI*2+n()*.1,u=7+n()*12,m=6+n()*7,l=new T(new ue(m/2,u,4,1),new R({color:"#1b2b3d",roughness:.95,flatShading:!0}));l.position.set(Math.cos(h)*i,-6.6+u/2-1.2,Math.sin(h)*i),l.rotation.y=n()*Math.PI,s.add(l);const d=new T(new ue(m/2*.42,u*.34,4,1),new R({color:"#dbe7f2",roughness:.85,flatShading:!0}));d.position.set(l.position.x,l.position.y+u*.33,l.position.z),d.rotation.y=l.rotation.y,s.add(d)}return s}function gs(){const s=new Ft(9,64),e=new lt({color:"#ffb85c",transparent:!0,opacity:.18,blending:Y,depthWrite:!1}),t=new T(s,e);return t.rotation.x=-Math.PI/2,t.position.y=-6.58,t}const ce={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class q{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const vs=new Ut(-1,1,1,-1,0,1);class Ms extends ie{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const ws=new Ms;class Ge{constructor(e){this._mesh=new T(ws,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vs)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class bs extends q{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof P?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fe.clone(e.uniforms),this.material=new P({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ge(this.material)}render(e,t,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Je extends q{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,a){const o=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),i.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),i.buffers.stencil.setClear(n),i.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(o.EQUAL,1,4294967295),i.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),i.buffers.stencil.setLocked(!0)}}class xs extends q{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Cs{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const a=e.getSize(new _);this._width=a.width,this._height=a.height,t=new ne(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:le}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bs(ce),this.copyPass.material.blending=Gt,this.clock=new Nt}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let a=!1;for(let o=0,i=this.passes.length;o<i;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),r.needsSwap){if(a){const n=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Je!==void 0&&(r instanceof Je?a=!0:r instanceof xs&&(a=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new _);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const a=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(a,o),this.renderTarget2.setSize(a,o);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(a,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ss extends q{constructor(e,t,a=null,o=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=a,this.clearColor=o,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new E}render(e,t,a){const o=e.autoClear;e.autoClear=!1;let i,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}const Ts={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new E(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class X extends q{constructor(e,t=1,a,o){super(),this.strength=t,this.radius=a,this.threshold=o,this.resolution=e!==void 0?new _(e.x,e.y):new _(256,256),this.clearColor=new E(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ne(i,r,{type:le}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const m=new ne(i,r,{type:le});m.texture.name="UnrealBloomPass.h"+u,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const l=new ne(i,r,{type:le});l.texture.name="UnrealBloomPass.v"+u,l.texture.generateMipmaps=!1,this.renderTargetsVertical.push(l),i=Math.round(i/2),r=Math.round(r/2)}const n=Ts;this.highPassUniforms=fe.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new P({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new _(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fe.clone(ce.uniforms),this.blendMaterial=new P({uniforms:this.copyUniforms,vertexShader:ce.vertexShader,fragmentShader:ce.fragmentShader,blending:Y,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new E,this._oldClearAlpha=1,this._basic=new lt,this._fsQuad=new Ge(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let a=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(a,o);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(a,o),this.renderTargetsVertical[i].setSize(a,o),this.separableBlurMaterials[i].uniforms.invSize.value=new _(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2)}render(e,t,a,o,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let n=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[c].uniforms.direction.value=X.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=X.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),n=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],a=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(a*a))/a);return new P({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new _(.5,.5)},direction:{value:new _(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new P({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}X.BlurDirectionX=new _(1,0);X.BlurDirectionY=new _(0,1);const ae={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ys extends q{constructor(){super(),this.uniforms=fe.clone(ae.uniforms),this.material=new Ot({name:ae.name,uniforms:this.uniforms,vertexShader:ae.vertexShader,fragmentShader:ae.fragmentShader}),this._fsQuad=new Ge(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},kt.getTransfer(this._outputColorSpace)===Vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ht?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ct?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===jt?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function _s(s,e={}){const t=!!e.lite,a=new Kt({canvas:s,antialias:!t,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1:w.render.dprMax)),a.toneMapping=ct,a.toneMappingExposure=w.render.exposure,a.outputColorSpace=Me;const o=new Xe;o.fog=new qt("#050a12",.012);const i=new Zt(46,1,.1,400),r=new Jt(a),n=new Xe,c=new Ee(50,32,16),h=new P({side:Ke,uniforms:{},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP;
      void main(){
        float h = normalize(vP).y * 0.5 + 0.5;
        vec3 top = vec3(0.05, 0.14, 0.20);
        vec3 mid = vec3(0.10, 0.30, 0.26);
        vec3 bot = vec3(0.55, 0.60, 0.66);
        vec3 c = mix(bot, mid, smoothstep(0.30, 0.55, h));
        c = mix(c, top, smoothstep(0.55, 0.95, h));
        gl_FragColor = vec4(c, 1.0);
      }`});n.add(new T(c,h));const u=r.fromScene(n,.04);o.environment=u.texture;const m=new $t("#9fe8d6","#0b1420",.75);o.add(m);const l=new qe("#ffd9a8",1.15);l.position.set(6,12,7),o.add(l);const d=new qe("#5ce1c0",.8);d.position.set(-9,6,-8),o.add(d);const p=new ot("#ffb85c",22,22,2);p.position.set(0,-2.2,3.2),o.add(p);const M=new T(new Ee(180,32,16),new P({side:Ke,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP;
        void main(){
          float h = clamp(normalize(vP).y * 0.5 + 0.5, 0.0, 1.0);
          vec3 low  = vec3(0.020, 0.035, 0.055);
          vec3 mid  = vec3(0.015, 0.060, 0.070);
          vec3 high = vec3(0.008, 0.014, 0.030);
          vec3 c = mix(low, mid, smoothstep(0.30, 0.55, h));
          c = mix(c, high, smoothstep(0.60, 1.0, h));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}));M.frustumCulled=!1,o.add(M);const v=fs();v.mesh.frustumCulled=!1,o.add(v.mesh);const H={gold:w.palette.gold,red:w.palette.red},I=as(),L={points:I.group,material:I.material},B=ts([]),z=rs(),He=os(),we=ns(t?80:w.ornament.ball),Qe=ls(t?90:w.ornament.gift),Mt=cs(),wt=ps(),be=gs(),xe=ds(t?1200:w.sky.stars),Ce=ms(t?120:w.sky.snow),D=new K;D.add(L.points,B,z.group,He.group,we,Qe,Mt),o.add(D),o.add(wt,be,xe,Ce);const U=new Cs(a),bt=new Ss(o,i);U.addPass(bt),v.mesh.renderOrder=-5;const We=new X(new _(window.innerWidth,window.innerHeight),t?.45:w.render.bloomStrength,w.render.bloomRadius,w.render.bloomThreshold);U.addPass(We),U.addPass(new ys);const b={azimuth:.42,polar:1.22,distance:27,targetY:-.4,targetAzimuth:.42,targetPolar:1.22,targetDistance:27,minDistance:12,maxDistance:46},j={value:0,target:0},Z={value:0,target:0};let y=0,Ye="tree",Se=0;function xt(g,x){a.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1:w.render.dprMax)),a.setSize(g,x,!1),U.setSize(g,x),i.aspect=g/x,i.fov=g/x<.85?58:46,i.updateProjectionMatrix(),We.setSize(g,x);const G=a.getPixelRatio();[xe.material,Ce.material].forEach(F=>{F.uniforms&&F.uniforms.uPixelRatio&&(F.uniforms.uPixelRatio.value=G)})}function Ct(g){const x=1-Math.pow(.0015,g);b.azimuth+=(b.targetAzimuth-b.azimuth)*x,b.polar+=(b.targetPolar-b.polar)*x,b.distance+=(b.targetDistance-b.distance)*x;const G=b.azimuth,F=b.polar,Te=b.distance*Math.sin(F)*Math.sin(G),Tt=b.distance*Math.cos(F)+b.targetY,yt=b.distance*Math.sin(F)*Math.cos(G);i.position.set(Te,Tt,yt),i.lookAt(0,b.targetY+1.2,0)}function St(g){if(y+=g,j.value+=(j.target-j.value)*Math.min(1,g*6),Z.value+=(Z.target-Z.value)*Math.min(1,g*10),xe.material.uniforms.uTime.value=y,Ce.material.uniforms.uTime.value=y,v.material.uniforms.uTime.value=y,D.scale.setScalar(1+.012*Math.sin(y*.9)+j.value*.16),I.group.rotation.y+=g*.05,He.bulbs.material.opacity=.8+.16*Math.sin(y*3.1),z.mesh.rotation.y+=g*.65,z.mesh.rotation.z=Math.sin(y*.5)*.08,z.lamp.intensity=14+5*Math.sin(y*1.8)+Z.value*10,z.halo&&(z.halo.material.opacity=.6+.28*Math.sin(y*2.2)),be.material.opacity=.12+.08*Math.sin(y*1.2)+j.value*.12,be.scale.setScalar(1+.03*Math.sin(y*1.2)),Ye==="float"){Se+=g;const Te=Math.min(1,Se*.7)*.55+.25*Math.sin(y*.6);L.material.opacity=Math.min(1,.55+Te),D.rotation.y+=g*.18,D.position.y=Math.min(1.6,D.position.y+g*.5)}else Se=0,D.rotation.y+=g*.06,D.position.y+=(0-D.position.y)*Math.min(1,g*3);v.mesh.lookAt(i.position);const x=i.position.length(),G=x*2.2;v.mesh.scale.set(G*1.6,G*1,1),v.mesh.position.copy(i.position).add(i.getWorldDirection(new Q).multiplyScalar(-x*.85)),M.position.copy(i.position),Ct(g),U.render(g)}return{scene:o,camera:i,renderer:a,composer:U,solid:I,cam:b,spread:j,audio:Z,tick:St,resize:xt,setIsLite:()=>{},setTreeCount:g=>{},setPalette:g=>{Object.assign(H,g);{I.material.color.set(H.gold);return}},setMode:g=>{Ye=g,g==="tree"&&(D.position.y=0)},getBallCount:()=>we.count,setOrnamentCounts:({ball:g,gift:x})=>{if(typeof g=="number"&&(we.count=Math.max(0,Math.min(600,g))),typeof x=="number"){const G=Math.max(0,Math.min(600,x));Qe.children.forEach(F=>{F.count=G})}},dispose(){var g;(g=U.dispose)==null||g.call(U),a.dispose(),u.dispose(),r.dispose()}}}const me=document.getElementById("loading"),A=document.getElementById("stage"),oe=document.getElementById("hint"),$e=document.getElementById("drawer");let f=null,ht=!1;try{f=_s(A,{lite:new URLSearchParams(location.search).has("lite")})}catch(s){me.textContent="当前浏览器无法启用 WebGL",me.classList.remove("hide"),console.error(s),ht=!0}function Ne(){f&&f.resize(window.innerWidth,window.innerHeight)}Ne();window.addEventListener("resize",Ne);window.addEventListener("orientationchange",()=>setTimeout(Ne,220));const S=new Map;let Oe=!1,pe=0,ge=0,ze=0,ft=0,J=0,De=!1,et=null;const C=f?f.cam:null;function ke(s){oe.textContent=s,oe.style.color="rgba(255,217,138,.75)",clearTimeout(et),et=setTimeout(()=>{oe.style.color="rgba(190,210,225,.42)",oe.textContent="拖动旋转 · 双指/滚轮缩放 · 按住绽放"},2200)}function dt(){const s=[...S.values()];return s.length<2?0:Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y)}A.addEventListener("pointerdown",s=>{var e;f&&((e=A.setPointerCapture)==null||e.call(A,s.pointerId),S.set(s.pointerId,{x:s.clientX,y:s.clientY}),De=!1,performance.now(),S.size===1?(Oe=!0,pe=s.clientX,ge=s.clientY,clearTimeout(J),J=setTimeout(()=>{De||(f.spread.target=1,f.audio.target=.5,ke("星光在绽放 ✦"),navigator.vibrate&&navigator.vibrate(18))},w.input.burstHold)):S.size===2&&(clearTimeout(J),ze=dt(),ft=C.targetDistance))},{passive:!0});A.addEventListener("pointermove",s=>{if(!(!f||!S.has(s.pointerId))){if(S.get(s.pointerId),S.set(s.pointerId,{x:s.clientX,y:s.clientY}),S.size===1&&Oe){const e=s.clientX-pe,t=s.clientY-ge;Math.abs(e)+Math.abs(t)>3&&(De=!0,clearTimeout(J),f.spread.target>0&&(f.spread.target=0)),C.targetAzimuth-=e*.0055,C.targetPolar=Be.clamp(C.targetPolar-t*.004,.55,1.52),pe=s.clientX,ge=s.clientY}else if(S.size===2){const e=dt();if(ze>0&&e>0){const t=ze/e;C.targetDistance=Be.clamp(ft*t,C.minDistance,C.maxDistance)}}}},{passive:!0});function Ve(s){if(f){if(S.delete(s.pointerId),clearTimeout(J),S.size===0)Oe=!1,Ps();else if(S.size===1){const e=[...S.values()][0];pe=e.x,ge=e.y}}}function Ps(){f&&(f.spread.target=0,f.audio.target=0)}A.addEventListener("pointerup",Ve,{passive:!0});A.addEventListener("pointercancel",Ve,{passive:!0});A.addEventListener("pointerleave",Ve,{passive:!0});A.addEventListener("wheel",s=>{f&&(s.preventDefault(),C.targetDistance=Be.clamp(C.targetDistance+s.deltaY*.02,C.minDistance,C.maxDistance))},{passive:!1});window.addEventListener("keydown",s=>{f&&s.code==="Space"&&(s.preventDefault(),f.spread.target=f.spread.target>0?0:1,f.audio.target=f.spread.target*.5)});A.addEventListener("dblclick",()=>{f&&(C.targetAzimuth=.42,C.targetPolar=1.22,C.targetDistance=27)});document.querySelectorAll("[data-mode]").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll("[data-mode]").forEach(e=>e.classList.remove("on")),s.classList.add("on"),f&&(f.setMode(s.dataset.mode),ke(s.dataset.mode==="float"?"星光漂浮模式":"圣诞树模式"))})});document.getElementById("togglePanel").addEventListener("click",s=>{$e.classList.toggle("show"),s.currentTarget.classList.toggle("on",$e.classList.contains("show"))});document.getElementById("toggleLite").addEventListener("click",s=>{const e=new URL(location.href);e.searchParams.has("lite")?e.searchParams.delete("lite"):e.searchParams.set("lite","1"),location.href=e.toString(),s.currentTarget.classList.add("on")});const se=document.getElementById("pCount"),mt=document.getElementById("vCount"),$=document.getElementById("pGift"),pt=document.getElementById("vGift"),ee=document.getElementById("pBall"),gt=document.getElementById("vBall"),tt=document.getElementById("pMain"),st=document.getElementById("pAccent");mt.textContent=se.value;pt.textContent=$.value;gt.textContent=ee.value;se.addEventListener("input",()=>{mt.textContent=se.value});se.addEventListener("change",()=>{As(parseInt(se.value,10))});let Fe=parseInt(ee.value,10);ee.addEventListener("input",()=>{gt.textContent=ee.value,Fe=parseInt(ee.value,10),f&&f.setOrnamentCounts({ball:Fe,gift:parseInt($.value,10)})});$.addEventListener("input",()=>{pt.textContent=$.value,f&&f.setOrnamentCounts({ball:Fe,gift:parseInt($.value,10)})});tt.addEventListener("input",()=>{var s;f&&((s=f.setPalette)==null||s.call(f,{gold:tt.value}))});st.addEventListener("input",()=>{var s;f&&((s=f.setPalette)==null||s.call(f,{red:st.value}))});function As(s){var e;f&&((e=f.setTreeCount)==null||e.call(f,s))}let Le=performance.now(),Re=0,re=0,it=60;function vt(s){const e=Math.min(.05,(s-Le)/1e3);Le=s,!ht&&f&&(f.tick(e),Re++,re+=e,re>=1&&(it=Re/re,Re=0,re=0,it<24&&!location.search.includes("lite")&&!sessionStorage.getItem("fpsWarned")&&(sessionStorage.setItem("fpsWarned","1"),ke("帧率偏低，可点「低配」降低开销")))),requestAnimationFrame(vt)}requestAnimationFrame(()=>{me.classList.add("hide"),setTimeout(()=>me.remove(),900),Le=performance.now(),requestAnimationFrame(vt)});
