import{g as I,S as G,a as Re,L as Be}from"./gsap-Y_E3kEJN.js";import{M as xe,O as De,B as Ce,F as fe,S as ve,U as _e,V as ge,W as Fe,H as He,N as je,C as Ae,a as ce,b as ze,c as se,d as Oe,e as Ue,P as We,A as Ve,D as Ge,f as Ne,g as Je,h as Ke,i as Xe,T as Qe,j as Ze,k as Ye,l as et,G as tt,m as st,n as it,o as at}from"./three-XjaRqj9x.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const t of n)if(t.type==="childList")for(const c of t.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function a(n){const t={};return n.integrity&&(t.integrity=n.integrity),n.referrerPolicy&&(t.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?t.credentials="include":n.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function r(n){if(n.ep)return;n.ep=!0;const t=a(n);fetch(n.href,t)}})();let ee=null,Y=null;async function Pe(){return ee||Y||(Y=fetch("/projects.json").then(s=>{if(!s.ok)throw new Error("Could not load projects.json, status "+s.status);return s.json()}).then(s=>(ee=Array.isArray(s.projects)?s.projects:[],ee)).catch(s=>{throw Y=null,s}),Y)}function nt(s,e){return s.find(a=>a.slug===e)||null}function rt(s,e){const a=s.findIndex(r=>r.slug===e);return a===-1?s[0]||null:s[(a+1)%s.length]}const Le=["All","Branding","Social Media","AI Video","Presentations"];function ot(s,e){return!e||e==="All"?s:s.filter(a=>a.category===e)}function lt(s){const e={All:s.length};for(const a of Le.slice(1))e[a]=s.filter(r=>r.category===a).length;return e}function de(s){if(s.videos&&s.videos.length){const a=s.videos[0];return{type:"video",src:a.src,poster:a.poster||null}}const e=s.images&&s.images[0];return{type:"image",src:e?e.image:null,poster:null}}const ct="expo.out";function dt({onEnter:s}){var y;const e=document.getElementById("loader");window.CSS&&CSS.registerProperty&&((y=e.querySelector(".loader-mark"))==null||y.classList.add("has-sweep"));const a=document.getElementById("loaderProgressFill"),r=document.getElementById("loaderPercent"),n=document.getElementById("loaderEnter"),t=document.getElementById("loaderEnterQuiet");let c=!1,g=0;function M(T){g=Math.max(g,Math.min(100,Math.round(T))),a.style.width=g+"%",r.textContent=g+"%",g>=100&&(n.disabled=!1,n.focus())}function h(){c||(c=!0,I.to(e,{yPercent:-100,duration:1.1,ease:ct,onComplete:()=>{e.remove()}}))}return n.addEventListener("click",h),t.addEventListener("click",h),e.addEventListener("keydown",T=>{T.key==="Enter"&&!n.disabled&&h()}),{setProgress:M,enter:h,isEntered:()=>c}}function ut(){const s=document.getElementById("cursor"),e=document.getElementById("cursorLabel");if(!s)return{setState(){},setLabel(){},destroy(){}};if(!window.matchMedia("(pointer: fine)").matches)return s.remove(),{setState(){},setLabel(){},destroy(){}};let r=window.innerWidth/2,n=window.innerHeight/2,t=r,c=n,g=0,M="default";function h(){t+=(r-t)*.18,c+=(n-c)*.18,s.style.transform=`translate(${t}px, ${c}px)`,g=requestAnimationFrame(h)}g=requestAnimationFrame(h);function y(B){B!==M&&(M=B,s.setAttribute("data-state",B))}function T(B){e.textContent=B||""}function E(B){r=B.clientX,n=B.clientY;const D=B.target;if(!(!D||!D.closest)){if(D.closest(".cs-slider")){y("drag"),T("Drag");return}if(D.closest("video")){const d=D.closest("video");y(d.paused?"video-play":"video-pause"),T(d.paused?"Play":"Pause");return}if(D.closest("a, button, .filter-chip")){y("hover"),T("");return}y("default"),T("")}}function q(){y("default"),T("")}return window.addEventListener("pointermove",E,{passive:!0}),document.documentElement.addEventListener("mouseleave",q),{setState:y,setLabel:T,destroy(){cancelAnimationFrame(g),window.removeEventListener("pointermove",E),document.documentElement.removeEventListener("mouseleave",q)}}}const me="expo.out";function pt({onNavigate:s}){const e=document.getElementById("menuToggle"),a=document.getElementById("menuOverlay"),r=Array.from(a.querySelectorAll(".menu-item"));let n=!1;I.set(a,{clipPath:"inset(0 0 100% 0)",visibility:"hidden"});function t(M){for(const h of r){const y=h.getAttribute("data-menu-route"),T=h.getAttribute("data-menu-anchor"),E=y===M&&!T;h.classList.toggle("is-current",E)}}function c(){n=!0,e.setAttribute("aria-expanded","true"),a.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",I.to(a,{clipPath:"inset(0 0 0% 0)",visibility:"visible",duration:.8,ease:me}),I.fromTo(r,{y:60,opacity:0},{y:0,opacity:1,duration:.9,stagger:.07,delay:.15,ease:me,overwrite:!0}),I.fromTo(a.querySelector(".menu-footer"),{opacity:0},{opacity:1,duration:.6,delay:.5})}function g(){n&&(n=!1,e.setAttribute("aria-expanded","false"),a.setAttribute("aria-hidden","true"),document.body.style.overflow="",I.to(a,{clipPath:"inset(0 0 100% 0)",duration:.7,ease:"power3.inOut",onComplete:()=>I.set(a,{visibility:"hidden"})}))}return e.addEventListener("click",()=>n?g():c()),document.addEventListener("keydown",M=>{M.key==="Escape"&&n&&g()}),a.addEventListener("click",M=>{const h=M.target.closest("a[data-nav]");if(!h)return;M.preventDefault(),M.stopPropagation();const y=h.getAttribute("href"),T=h.closest(".menu-item"),E=T?T.getAttribute("data-menu-anchor"):"";g(),setTimeout(()=>{s&&s(y,E)},350)}),{openMenu:c,closeMenu:g,markCurrent:t,isOpen:()=>n}}function ht({onSelect:s}){const e=document.getElementById("filterChips");let a="All";function r(n){const t=lt(n);e.innerHTML="";for(const c of Le){const g=document.createElement("button");g.type="button",g.className="filter-chip",g.setAttribute("aria-pressed",c===a?"true":"false"),g.innerHTML=`${c}<sup>${t[c]||0}</sup>`,g.addEventListener("click",()=>{c!==a&&(a=c,r(n),s&&s(c))}),e.appendChild(g)}}return{render:r,close(){},get active(){return a},setActive(n){a=n}}}const ft={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class re{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const vt=new De(-1,1,1,-1,0,1);class gt extends Ce{constructor(){super(),this.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new fe([0,2,0,0,2,0],2))}}const mt=new gt;class yt{constructor(e){this._mesh=new xe(mt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Me extends re{constructor(e,a){super(),this.textureID=a!==void 0?a:"tDiffuse",e instanceof ve?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_e.clone(e.uniforms),this.material=new ve({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new yt(this.material)}render(e,a,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ye extends re{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,r){const n=e.getContext(),t=e.state;t.buffers.color.setMask(!1),t.buffers.depth.setMask(!1),t.buffers.color.setLocked(!0),t.buffers.depth.setLocked(!0);let c,g;this.inverse?(c=0,g=1):(c=1,g=0),t.buffers.stencil.setTest(!0),t.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),t.buffers.stencil.setFunc(n.ALWAYS,c,4294967295),t.buffers.stencil.setClear(g),t.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),t.buffers.color.setLocked(!1),t.buffers.depth.setLocked(!1),t.buffers.color.setMask(!0),t.buffers.depth.setMask(!0),t.buffers.stencil.setLocked(!1),t.buffers.stencil.setFunc(n.EQUAL,1,4294967295),t.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),t.buffers.stencil.setLocked(!0)}}class bt extends re{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class wt{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const r=e.getSize(new ge);this._width=r.width,this._height=r.height,a=new Fe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:He}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Me(ft),this.copyPass.material.blending=je,this.clock=new Ae}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let r=!1;for(let n=0,t=this.passes.length;n<t;n++){const c=this.passes[n];if(c.enabled!==!1){if(c.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),c.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),c.needsSwap){if(r){const g=this.renderer.getContext(),M=this.renderer.state.buffers.stencil;M.setFunc(g.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),M.setFunc(g.EQUAL,1,4294967295)}this.swapBuffers()}ye!==void 0&&(c instanceof ye?r=!0:c instanceof bt&&(r=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const r=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(r,n),this.renderTarget2.setSize(r,n);for(let t=0;t<this.passes.length;t++)this.passes[t].setSize(r,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class kt extends re{constructor(e,a,r=null,n=null,t=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=r,this.clearColor=n,this.clearAlpha=t,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ce}render(e,a,r){const n=e.autoClear;e.autoClear=!1;let t,c;this.overrideMaterial!==null&&(c=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(t=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(t),this.overrideMaterial!==null&&(this.scene.overrideMaterial=c),e.autoClear=n}}const be=328969,Et=16758531,oe=4.6,le=2.42,St=3.4,we=-10.5,xt=.09,Ct={uniforms:{tDiffuse:{value:null},amount:{value:.0016}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float amount;
    varying vec2 vUv;
    void main() {
      vec2 dir = vUv - 0.5;
      float r2 = dot(dir, dir);
      vec2 offset = dir * amount * r2 * 4.0;
      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      gl_FragColor = vec4(r, g, b, 1.0);
    }
  `};function At(s,e){return(s%e+e)%e}function Pt(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d"),a=e.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.4,"rgba(255,255,255,0.5)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,0,64,64);const r=new Ze(s);return r.colorSpace=se,r}function Lt({canvas:s,onFrame:e}){let a=e||null,r=null,n=null,t=null,c=null,g=new Ae,M=!0;try{r=new ze({canvas:s,antialias:!0,powerPreference:"high-performance"})}catch{M=!1}if(r&&(r.getContext()||(M=!1)),!M||!r)return{webglOK:!1,setProjects(){},setScrollProgress(){},show(){},hide(){},setBackground(){},destroy(){}};const h=window.innerWidth<768;r.setPixelRatio(Math.min(window.devicePixelRatio||1,h?1.5:2)),r.setSize(window.innerWidth,window.innerHeight),r.outputColorSpace=se,t=new Oe,t.background=new ce(be),t.fog=new Ue(be,14,30),c=new We(38,window.innerWidth/window.innerHeight,.1,100),c.position.set(0,0,0),c.lookAt(0,0,-1);const y=new Ve(16777215,1.15);t.add(y);const T=new Ge(16777215,.9);T.position.set(4,6,4),t.add(T);const E=260,q=new Ce,B=new Float32Array(E*3),D=new Float32Array(E);for(let f=0;f<E;f++)B[f*3]=(Math.random()-.5)*24,B[f*3+1]=(Math.random()-.5)*13,B[f*3+2]=8-Math.random()*38,D[f]=Math.random()*Math.PI*2;q.setAttribute("position",new Ne(B.slice(),3));const d=new Je({color:Et,size:.14,map:Pt(),transparent:!0,opacity:.55,depthWrite:!1,blending:Ke,sizeAttenuation:!0}),p=new Xe(q,d);t.add(p);let S=!0;try{n=new wt(r),n.addPass(new kt(t,c));const f=new Me(Ct);n.addPass(f)}catch{S=!1,n=null}const A=new Qe;A.setCrossOrigin("anonymous");let x=[],P=[],v=0,b=0,w=0,_=!0,l=!1;const i=new et;function o(f){return new Promise(L=>{A.load(f,m=>{m.colorSpace=se,m.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy()),L(m)},void 0,()=>L(null))})}function u(f){f.traverse(L=>{if(L.isMesh){L.geometry&&L.geometry.dispose();const m=Array.isArray(L.material)?L.material:[L.material];for(const z of m){if(z.map&&z.map.isVideoTexture){const F=z.map.image;F&&F.pause&&F.pause()}z.map&&z.map.dispose(),z.dispose()}}}),t.remove(f)}async function k(f){const L=new tt;L.userData.project=f;const m=new st(oe,le),z=f.videos&&f.videos.length?f.videos[0]:null;let F=null;if(z){F=await o(z.poster||f.images[0]&&f.images[0].image);const U=document.createElement("video");U.muted=!0,U.loop=!0,U.playsInline=!0,U.preload="metadata",U.src=z.src,U.addEventListener("canplay",()=>{if(l)return;const J=new it(U);J.colorSpace=se;const K=L.children[0];K&&(K.material.map&&K.material.map.dispose(),K.material.map=J,K.material.needsUpdate=!0),L.userData.videoEl=U}),U.load()}else f.images&&f.images[0]&&(F=await o(f.images[0].image));const V=new at({color:16777215,transparent:!0,fog:!0});F&&(V.map=F);const N=new xe(m,V);return N.userData.isCard=!0,L.add(N),L.position.z=we,t.add(L),L}async function H(f){for(const m of P)u(m);P=[],x=f.slice(),v=0,b=0;const L=await Promise.all(x.map(m=>k(m)));l||(P=L.filter(Boolean))}function j(f){v=Math.max(0,Math.min(1,f))*Math.max(x.length,1)}function C(f,L,m){return i.set(f,L,m).project(c),{x:(i.x*.5+.5)*window.innerWidth,y:(-i.y*.5+.5)*window.innerHeight,behind:i.z>1}}function R(){if(l||!_)return;Math.min(g.getDelta(),.05);const f=g.elapsedTime;w=v-b,b+=w*xt;const L=q.attributes.position;for(let F=0;F<E;F++){const V=D[F];L.array[F*3]=B[F*3]+Math.sin(f*.12+V)*.6,L.array[F*3+1]=B[F*3+1]+Math.sin(f*.09+V*1.7)*.45}L.needsUpdate=!0;const m=Math.max(P.length,1),z=[];for(let F=0;F<P.length;F++){const V=P[F],N=At(F-b,m),U=we-N*St;V.position.z=U,V.position.y=Math.sin(f*.5+F*1.3)*.08,V.rotation.y=Ye.clamp(w*.02,-.08,.08),V.visible=U>-30;const J=V.userData.videoEl;J&&(N<1.2&&J.paused&&J.play().catch(()=>{}),N>2.5&&!J.paused&&J.pause());const K=C(0,0,U),pe=C(0,-le/2,U),Ie=C(0,le/2,U),qe=Math.abs(C(oe/2,0,U).x-C(-oe/2,0,U).x),he=N<.6?1:N<1.6?.9:N<2.6?.4:0;z.push({project:V.userData.project,depth:N,x:K.x,y:pe.y,height:Math.abs(pe.y-Ie.y),width:qe,opacity:he,visible:V.visible&&!K.behind&&he>0})}S&&n?n.render():r.render(t,c),a&&a(z)}I.ticker.add(R);function O(){c.aspect=window.innerWidth/window.innerHeight,c.updateProjectionMatrix(),r.setSize(window.innerWidth,window.innerHeight),n&&n.setSize(window.innerWidth,window.innerHeight)}window.addEventListener("resize",O);function W(f,L=!0){const m=new ce(f);if(!L){t.background=m,t.fog.color.copy(m);return}I.to(t.background,{r:m.r,g:m.g,b:m.b,duration:1.1,ease:"expo.out"}),I.to(t.fog.color,{r:m.r,g:m.g,b:m.b,duration:1.1,ease:"expo.out"})}return{webglOK:!0,setProjects:H,setScrollProgress:j,setFrameHandler(f){a=f},show(){_=!0,s.style.display=""},hide(){_=!1,s.style.display="none"},setBackground:W,destroy(){l=!0,I.ticker.remove(R),window.removeEventListener("resize",O);for(const f of P)u(f);q.dispose(),d.dispose(),n&&n.dispose(),r.dispose()}}}I.registerPlugin(G);const ke="power3.inOut";function Mt({app:s,stream:e,filters:a,lenis:r,menu:n,loadProjects:t,renderListing:c,renderCaseStudy:g,renderHome:M,onView:h}){let y=null,T=!1,E=[];function q(){const x=document.querySelectorAll(".page-wipe-panel");return I.set(x,{transformOrigin:"bottom",scaleY:0}),I.to(x,{scaleY:1,duration:.65,stagger:.08,ease:ke})}function B(){const x=document.querySelectorAll(".page-wipe-panel");return I.set(x,{transformOrigin:"top",scaleY:1}),I.to(x,{scaleY:0,duration:.65,stagger:.08,ease:ke})}function D(x){const P=x.replace(/\/+$/,"")||"/";if(P==="/")return{name:"home"};if(P==="/projects")return{name:"listing"};const v=P.match(/^\/projects\/([a-z0-9-]+)$/);return v?{name:"case-study",slug:v[1]}:{name:"home"}}async function d(x,P){const v=D(x),b=await t();if(E=b,y&&y.destroy&&y.destroy(),y=null,v.name==="home"){document.body.setAttribute("data-route","home");const w=M(s,{projects:b,stream:e,router:A,lenis:r});y=w,h&&h("home",w)}else if(v.name==="listing"){document.body.setAttribute("data-route","projects");const w=c(s,{projects:b,stream:e,router:A,filters:a,lenis:r});y=w,h&&h("listing",w)}else{const w=nt(b,v.slug);if(!w){A.go("/projects",{replace:!0});return}document.body.setAttribute("data-route","case-study");const _=rt(b,v.slug),l=g(s,{project:w,next:_,router:A,stream:e});y=l,h&&h("case-study",l)}n&&n.markCurrent(v.name==="home"?"/":v.name==="listing"?"/projects":"/projects/"+v.slug),G.refresh(),P&&requestAnimationFrame(()=>{const w=document.getElementById(P);w&&(r?r.scrollTo(w,{offset:-80}):w.scrollIntoView({behavior:"smooth"}))})}async function p(x,{replace:P=!1,anchor:v=""}={}){if(T)return;const b=new URL(x,window.location.origin),w=b.pathname,_=v||b.hash.replace("#","");w===window.location.pathname&&!_||(T=!0,r&&r.stop(),n&&n.closeMenu(),a&&a.close(),await q(),P?window.history.replaceState({},"",w+(_?"#"+_:"")):window.history.pushState({},"",w+(_?"#"+_:"")),window.scrollTo(0,0),await d(w,_),await B(),r&&r.start(),T=!1)}function S(){const x=window.location.pathname;d(x,window.location.hash.replace("#",""))}window.addEventListener("popstate",S);const A={go:p,async start(){await d(window.location.pathname,window.location.hash.replace("#",""))},get projects(){return E},destroy(){window.removeEventListener("popstate",S),y&&y.destroy&&y.destroy()}};return A}I.registerPlugin(G);const Tt="expo.out",Z=6,$t=65,It=95,qt=22,Ee=.12;function Rt(){return`
  <footer class="projects-footer" id="contact">
    <h2>Selected <span class="serif-accent">Projects</span></h2>
    <p class="projects-footer-about" id="about">Cornelius Chiemika is a Social Media Branding and AI Video Content Creator based in Nigeria. He builds brands, social systems and short video ads for small teams that are actively promoting online.</p>
    <div class="projects-footer-contact">
      <div>
        <p class="cs-label">Say hello</p>
        <a href="mailto:cornechrys@gmail.com">cornechrys@gmail.com</a><br />
        <a href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2BHZqGSmb9yETQ2szUt-K9wJyzTR8wUHy74JMJxfzsRLvS3IvO89488cWNVAKyWjOf4ywAGrT0" target="_blank" rel="noopener">Book a discovery call</a>
      </div>
      <div>
        <p class="cs-label">Elsewhere</p>
        <a href="https://www.instagram.com/chryscorneldesign" target="_blank" rel="noopener">Instagram</a><br />
        <a href="https://www.tiktok.com/@chryscorneldesign" target="_blank" rel="noopener">TikTok</a><br />
        <a href="https://www.behance.net/cornelichiemik" target="_blank" rel="noopener">Behance</a>
      </div>
    </div>
    <div class="projects-footer-meta">
      <span>&copy; 2026 Cornelius Chiemika</span>
      <span>Social Media Branding and AI Video Content Creator</span>
      <span>Nigeria</span>
    </div>
  </footer>`}function X(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Bt(s,{projects:e,stream:a,router:r,filters:n,lenis:t}){document.body.setAttribute("data-route","projects"),document.body.classList.remove("dark-ui"),document.body.style.backgroundColor="",document.documentElement.style.setProperty("--project-bg","#050509"),a&&a.setBackground&&a.setBackground("#050509",!1),a&&a.hide&&a.hide();const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let g=e.slice(),M=!1,h=0,y=null;s.innerHTML=`
    <div class="projects-page">
      <div class="grid-intro" id="gridIntro">
        <h1><span class="serif-accent">Selected</span><span>Projects</span></h1>
      </div>
      <section class="grid-list" aria-label="Projects">
        <ul class="grid" id="projectGrid"></ul>
      </section>
      ${Rt()}
    </div>`;const T=document.getElementById("gridIntro"),E=document.getElementById("projectGrid");let q=[];function B(l){const i=de(l);let o="";i.type==="video"?o=`<video src="${i.src}" poster="${i.poster||""}" muted loop playsinline preload="none" aria-label="${X(l.title)} video"></video>`:i.src&&(o=`<img src="${i.src}" alt="${X(l.title)} project visual" loading="lazy" />`);let u="";for(let k=0;k<Z;k++)u+=`<div class="fold-strip" data-strip="${k}"><div class="fold-strip-inner" style="transform: translateY(${(-k*100/Z).toFixed(3)}%)">${o}</div></div>`;return u}function D(l){return`<li class="grid-card">
      <article>
        <a href="/projects/${l.slug}" data-nav data-card-link="${l.slug}" aria-label="${X(l.title)}, ${X(l.descriptor)}">
          <div class="grid-card-media">${B(l)}</div>
          <div class="grid-card-info">
            <div class="grid-card-title">${X(l.title)}</div>
            <div class="grid-card-desc">${X(l.descriptor)}</div>
            <div class="grid-card-rule"><span>${X(l.category)}</span><span class="arrow">&searr;</span></div>
          </div>
        </a>
      </article>
    </li>`}function d(){y&&y.disconnect();const l=new Map(q.map(i=>[i.media,i]));y=new IntersectionObserver(i=>{for(const o of i){if(M)return;const u=l.get(o.target);if(u)if(c){const k=u.videos;o.isIntersecting?k.forEach(H=>H.play().catch(()=>{})):k.forEach(H=>H.pause())}else u.inView=o.isIntersecting}},{threshold:.25}),q.forEach(i=>y.observe(i.media))}function p(l){if(!l.videos||l.videos.length<2)return;const i=l.videos[0],o=()=>{if(!M)for(let u=1;u<l.videos.length;u++){const k=l.videos[u];Math.abs(k.currentTime-i.currentTime)>.12&&(k.currentTime=i.currentTime)}};i.addEventListener("timeupdate",o),l.unsync=()=>i.removeEventListener("timeupdate",o)}function S(l){E.innerHTML=l.map(D).join(""),q=[...E.querySelectorAll(".grid-card")].map(i=>{const o=i.querySelector(".grid-card-media"),u=i.querySelector(".grid-card-info"),k=[...i.querySelectorAll(".fold-strip")].map(C=>({el:C})),H=[...o.querySelectorAll("video")],j={el:i,media:o,info:u,strips:k,videos:H,fold:0,entry:1,inView:!1,playing:!1,frameH:o.offsetWidth*.75,infoH:u.offsetHeight,restH:0,unsync:null};return j.restH=j.frameH+j.infoH,p(j),j}),d()}function A(l,i,o){return Math.max(i,Math.min(o,l))}function x(l){return l*l*(3-2*l)}function P(l){const i=l.fold,o=2+l.entry*10,u=l.frameH/Z;let k=0;for(let R=0;R<Z;R++){const O=R/(Z-1)*.25,W=x(A((i-O)/.65,0,1)),f=W*$t+o,L=u*Math.cos(f*Math.PI/180),m=l.strips[R];m.el.style.top=(k-R).toFixed(1)+"px",m.el.style.height=u.toFixed(1)+"px";const z=R===0?Math.round(W*qt):0,F=1-W*.05;m.el.style.transform=`perspective(1100px) rotateX(${f.toFixed(2)}deg) scaleX(${F.toFixed(3)})`,m.el.style.borderRadius=z>0?`50% 50% 0 0 / ${z}px ${z}px 0 0`:"",k+=L}l.media.style.height=Math.max(0,k-(Z-1)).toFixed(1)+"px";const H=A((i-.55)/.45,0,1),j=H*It+l.entry*4,C=Math.max(0,l.infoH*Math.cos(Math.min(j,90)*Math.PI/180));l.info.style.height=C.toFixed(1)+"px",l.info.style.transform=`perspective(1100px) rotateX(${j.toFixed(2)}deg)`,l.info.style.opacity=String(1-A((H-.6)/.4,0,1)*.9)}function v(){if(M||(h=requestAnimationFrame(v),c))return;const l=window.innerHeight,i=T.getBoundingClientRect().bottom;for(const o of q){const u=o.el.getBoundingClientRect();if(u.bottom<-80||u.top>l+400)continue;const k=A((i-u.top)/(o.restH*.85),0,1),H=A((u.top-l*.62)/(l*.38),0,1);if(o.fold+=(k-o.fold)*Ee,o.entry+=(H-o.entry)*Ee,P(o),o.videos.length){const j=o.inView&&o.fold<.5;j!==o.playing&&(o.playing=j,o.videos.forEach(C=>{j?C.play().catch(()=>{}):C.pause()}))}o.el.style.pointerEvents=o.fold>.6?"none":""}}function b(){for(const l of q)l.info.style.height="",l.frameH=l.media.offsetWidth*.75,l.infoH=l.info.offsetHeight,l.restH=l.frameH+l.infoH}window.addEventListener("resize",b),S(g),c||(h=requestAnimationFrame(v));async function w(l,i){const o=de(l),u=document.createElement("div");u.setAttribute("aria-hidden","true"),u.style.cssText="position:fixed;z-index:170;overflow:hidden;background:#000;pointer-events:none;";const k=i.getBoundingClientRect();u.style.left=k.left+"px",u.style.top=k.top+"px",u.style.width=k.width+"px",u.style.height=k.height+"px",o.type==="video"?u.innerHTML=`<video src="${o.src}" poster="${o.poster||""}" muted loop playsinline autoplay style="width:100%;height:100%;object-fit:cover;"></video>`:o.src&&(u.innerHTML=`<img src="${o.src}" alt="" style="width:100%;height:100%;object-fit:cover;" />`),document.body.appendChild(u),a&&a.webglOK&&a.setBackground&&a.setBackground(l.bg_color||"#050509"),I.to(document.body,{backgroundColor:l.bg_color||"#050509",duration:1,ease:Tt}),await I.to(u,{left:0,top:0,width:"100vw",height:"100vh",duration:1.1,ease:"power3.inOut"}),u.remove(),r.go(`/projects/${l.slug}`)}function _(l){const i=l.target.closest("[data-card-link]");if(!i)return;l.preventDefault(),l.stopPropagation();const o=i.getAttribute("data-card-link"),u=g.find(k=>k.slug===o);u&&w(u,i.querySelector(".grid-card-media"))}return E.addEventListener("click",_),{destroy(){M=!0,cancelAnimationFrame(h),y&&y.disconnect();for(const l of q)l.unsync&&l.unsync();window.removeEventListener("resize",b),E.removeEventListener("click",_),s.innerHTML=""},applyFilter(l){g=l.slice(),S(g),t?t.scrollTo(0,{immediate:!0}):window.scrollTo(0,0)}}}I.registerPlugin(G);const te="expo.out";function $(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Te(s){const e=s.aspect==="4:5"?"4 / 5":"9 / 16";return`<figure class="cs-full-frame">
    <video src="${s.src}" ${s.poster?`poster="${s.poster}"`:""} muted loop playsinline preload="none" style="aspect-ratio: ${e}; object-fit: contain" aria-label="${$((s.alt||"Project video")+", full frame")}"></video>
    <figcaption>Full frame</figcaption>
  </figure>`}function Se(s,{lazy:e=!0,includeFullFrame:a=!0}={}){if(s.type==="video"){const r=`<figure>
      <video src="${s.src}" ${s.poster?`poster="${s.poster}"`:""} muted loop playsinline preload="none" aria-label="${$(s.alt||"Project video")}"></video>
      ${s.caption?`<figcaption>${$(s.caption)}</figcaption>`:""}
    </figure>`;return s.tall&&a?r+Te(s):r}return`<figure>
    <img src="${s.src}" alt="${$(s.alt||"Project visual")}" ${e?'loading="lazy"':""} />
    ${s.caption?`<figcaption>${$(s.caption)}</figcaption>`:""}
  </figure>`}function Dt(s,e){return s.map(a=>{const r=a.images.map(n=>`<figure class="${a.layout==="feature"?"cs-concept-feature-item":"cs-concept-pair-item"}"><img src="${n.src}" alt="${$(n.alt||e.title+" concept")}" loading="lazy" draggable="false" />${n.caption?`<figcaption>${$(n.caption)}</figcaption>`:""}</figure>`).join("");return a.layout==="feature"?`<div class="cs-concept-feature">${r}</div>`:`<div class="cs-concept-pair">${r}</div>`}).join("")}function _t(s,{project:e,next:a,router:r,stream:n}){const t=e.sections||{},c=t.hero_media||null,g=c&&c.type==="video"&&c.tall&&(t.narrative||[]).length?Te({...c,alt:e.title+" hero media"}):null,M=e.tags&&e.tags.length?e.tags:[e.category],h=[],y=[],T=[];let E=!1,q=null;n&&n.hide(),document.body.setAttribute("data-route","case-study"),document.body.classList.toggle("dark-ui",!e.light_mode),document.body.style.backgroundColor=e.bg_color||"#f6f4ef",document.documentElement.style.setProperty("--project-bg",e.bg_color||"#f6f4ef");const B=c&&c.type==="video"?c.poster||e.images[0]&&e.images[0].image:c&&c.src||e.images[0]&&e.images[0].image,D=[];e.date&&D.push(["Date",e.date]),e.client&&D.push(["Client",e.client]),e.location&&D.push(["Location",e.location]);const d=e.services&&e.services.length||D.length>0;s.innerHTML=`
  <article class="case-study ${e.light_mode?"":"dark-ui"}">
    <section class="cs-section cs-hero">
      ${B?`<div class="cs-hero-visual" aria-hidden="true"><img src="${B}" alt="" /></div>`:""}
      <p class="cs-hero-kicker">${$(e.title)} and Cornelius Chiemika</p>
      <h1>
        <span class="mask-line"><span class="serif-accent">Projects/</span></span>
        <span class="mask-line"><span>${$(e.title)}</span></span>
      </h1>
      <div class="cs-hero-tags">
        ${M.map((i,o)=>`<span class="cs-hero-tag ${o%2===1?"serif-accent":""}">${$(i)}</span>`).join("")}
      </div>
    </section>

    ${t.overview||d?`
    <section class="cs-section cs-overview">
      ${t.overview?`<p>${$(t.overview)}</p>`:""}
    </section>
    ${d?`
    <section class="cs-section cs-meta">
      <div class="cs-meta-block">
        <h3>Services</h3>
        <ul>${(e.services||[]).map(i=>`<li>${$(i)}</li>`).join("")}</ul>
      </div>
      <div class="cs-meta-block">
        <dl>
          ${D.map(([i,o])=>`<div><dt>${$(i)}</dt><dd>${$(o)}</dd></div>`).join("")}
        </dl>
        ${e.link?`<a class="pill cs-view-project" href="${e.link}" target="_blank" rel="noopener"><span class="pill-label"><span>View project &searr;</span><span aria-hidden="true">View project &searr;</span></span></a>`:""}
      </div>
    </section>`:""}`:""}

    ${c?`<section class="cs-hero-media">${Se({...c,alt:e.title+" hero media"},{lazy:!1,includeFullFrame:!g})}</section>`:""}

    ${t.concept?`
    <section class="cs-section cs-concept">
      <div class="cs-concept-head">
        <p class="cs-label">${$(t.concept.label||"Concept exploration")}</p>
        ${t.concept.caption?`<p>${$(t.concept.caption)}</p>`:""}
      </div>
      ${t.concept.groups&&t.concept.groups.length?Dt(t.concept.groups,e):`
      <div class="cs-slider" data-slider>
        <div class="cs-slider-track">
          ${t.concept.images.map(i=>`<figure class="cs-slider-item"><img src="${i.src}" alt="${$(i.alt||e.title+" concept")}" loading="lazy" draggable="false" />${i.caption?`<figcaption>${$(i.caption)}</figcaption>`:""}</figure>`).join("")}
        </div>
      </div>`}
    </section>`:""}

    ${(t.narrative||[]).map((i,o)=>`
    <section class="cs-section cs-narrative" data-narrative>
      <h2>${$(i.heading)}</h2>
      <p data-words>${$(i.text)}</p>
    </section>${o===0&&g?`
    <section class="cs-section cs-stack">
      ${g}
    </section>`:""}`).join("")}

    ${t.stack&&t.stack.length?`
    <section class="cs-section cs-stack">
      ${t.stack.map(i=>Se(i)).join("")}
    </section>`:""}

    ${t.collage&&t.collage.images&&t.collage.images.length?`
    <section class="cs-section cs-collage">
      <div class="cs-collage-track" data-collage>
        ${t.collage.images.map(i=>`<figure><img src="${i}" alt="${$(e.title)} collage visual" loading="lazy" /></figure>`).join("")}
      </div>
    </section>`:""}

    ${t.brand?`
    <section class="cs-section cs-brand">
      <h2>${$(t.brand.heading)}</h2>
      ${t.brand.text?`<p>${$(t.brand.text)}</p>`:""}
      ${t.brand.images&&t.brand.images.length?`
      <div class="cs-brand-gallery">
        ${t.brand.images.map(i=>`<figure><img src="${i.src}" alt="${$(i.alt||e.title+" brand visual")}" loading="lazy" />${i.caption?`<figcaption>${$(i.caption)}</figcaption>`:""}</figure>`).join("")}
      </div>`:""}
    </section>`:""}

    ${t.delivered&&t.delivered.length?`
    <section class="cs-section cs-recognition">
      <h2>What was delivered</h2>
      <ul>
        ${t.delivered.map(i=>`<li><span class="recognition-row"><span class="recognition-arrow">&nearr;</span>${$(i)}</span></li>`).join("")}
      </ul>
    </section>`:""}

    ${t.recognition&&t.recognition.length?`
    <section class="cs-section cs-recognition">
      <h2>Awards and Recognition</h2>
      <ul>
        ${t.recognition.map(i=>i.link?`<li><a href="${i.link}" target="_blank" rel="noopener"><span class="recognition-arrow">&nearr;</span>${$(i.title)}</a></li>`:`<li><span class="recognition-row"><span class="recognition-arrow">&nearr;</span>${$(i.title)}</span></li>`).join("")}
      </ul>
    </section>`:""}

    ${a?`
    <section class="cs-section cs-next" data-next>
      <p class="cs-label">Next</p>
      <h2>
        <span class="mask-line"><span class="serif-accent">Projects/</span></span>
        <span class="mask-line"><span>${$(a.title)}</span></span>
      </h2>
      <p class="cs-next-keep">(Keep scrolling)</p>
      <svg class="cs-next-ring" viewBox="0 0 92 92" aria-hidden="true">
        <circle class="ring-bg" cx="46" cy="46" r="42"></circle>
        <circle class="ring-fill" id="nextRingFill" cx="46" cy="46" r="42"></circle>
      </svg>
      <a class="cs-next-link" href="/projects/${a.slug}" data-nav>Open the next project, ${$(a.title)}</a>
    </section>`:""}

    <footer class="cs-footer">
      <p><a href="/projects" data-nav>&larr; All projects</a> &nbsp;.&nbsp; <a href="mailto:cornechrys@gmail.com">Say hello</a></p>
    </footer>
  </article>`;const p=s.querySelectorAll(".cs-hero .mask-line > span");I.fromTo(p,{yPercent:110},{yPercent:0,duration:1.1,stagger:.08,ease:te,delay:.15}),s.querySelectorAll(".cs-hero-media figure, .cs-stack figure, .cs-brand-gallery figure, .cs-concept-pair figure, .cs-concept-feature figure").forEach(i=>{const o=G.create({trigger:i,start:"top 88%",once:!0,onEnter:()=>I.fromTo(i,{clipPath:"inset(12% 4% 12% 4%)",scale:1.04},{clipPath:"inset(0% 0% 0% 0%)",scale:1,duration:1.1,ease:te})});h.push(o)}),s.querySelectorAll("[data-words]").forEach(i=>{const o=new Re(i,{types:"words"});T.push(o),I.set(o.words,{opacity:.18});const u=G.create({trigger:i,start:"top 82%",end:"bottom 45%",scrub:.6,onUpdate:k=>{const H=o.words.length,j=Math.floor(k.progress*H);o.words.forEach((C,R)=>{C.style.opacity=R<j?"1":"0.18"})}});h.push(u)});const x=s.querySelector("[data-slider]");if(x){let O=function(){return{min:Math.min(0,x.clientWidth-i.scrollWidth-24),max:0}},W=function(){i.style.transform=`translateX(${o}px)`},f=function(){if(k)return;u*=.94,o+=u;const m=O();o<m.min&&(o=m.min,u=0),o>m.max&&(o=m.max,u=0),W(),Math.abs(u)>.2&&(R=requestAnimationFrame(f))},L=function(){k&&(k=!1,R=requestAnimationFrame(f))};const i=x.querySelector(".cs-slider-track");let o=0,u=0,k=!1,H=0,j=0,C=0,R=0;x.addEventListener("pointerdown",m=>{k=!0,H=m.clientX,C=m.clientX,j=o,u=0,cancelAnimationFrame(R),x.setPointerCapture(m.pointerId)}),x.addEventListener("pointermove",m=>{if(!k)return;u=m.clientX-C,C=m.clientX,o=j+(m.clientX-H);const z=O();o<z.min-60&&(o=z.min-60),o>z.max+60&&(o=z.max+60),W()}),x.addEventListener("pointerup",L),x.addEventListener("pointercancel",L)}const P=s.querySelector("[data-collage]");if(P){const i=G.create({trigger:P,start:"top bottom",end:"bottom top",scrub:.8,onUpdate:o=>{I.set(P,{x:-140+o.progress*280})}});h.push(i)}const v=s.querySelectorAll("video"),b=new IntersectionObserver(i=>{for(const o of i){const u=o.target;if(E)return;o.isIntersecting?u.play().catch(()=>{}):u.pause()}},{threshold:.35});v.forEach(i=>b.observe(i)),y.push(b),v.forEach(i=>{i.addEventListener("click",()=>{i.paused?i.play().catch(()=>{}):i.pause()})});const w=s.querySelectorAll(".cs-recognition li");if(w.length){I.set(w,{y:28,opacity:0});const i=G.create({trigger:w[0].closest(".cs-recognition"),start:"top 85%",once:!0,onEnter:()=>I.to(w,{y:0,opacity:1,duration:.8,stagger:.07,ease:te})});h.push(i)}const _=s.querySelector("[data-next]");if(_&&a){const i=document.getElementById("nextRingFill"),o=264,u=G.create({trigger:_,start:"top 75%",end:"bottom 55%",scrub:.4,onUpdate:k=>{if(E)return;const H=k.progress;i&&(i.style.strokeDashoffset=String(o-o*H)),H>=.995?q||(q=setTimeout(()=>{E||(I.to(document.body,{backgroundColor:a.bg_color||"#f6f4ef",duration:.9,ease:te}),r.go(`/projects/${a.slug}`))},650)):q&&(clearTimeout(q),q=null)}});h.push(u)}return s.querySelectorAll("img").forEach(i=>{i.complete||i.addEventListener("load",()=>G.refresh(),{once:!0})}),requestAnimationFrame(()=>G.refresh()),window.scrollTo(0,0),{destroy(){E=!0,q&&clearTimeout(q),h.forEach(i=>i.kill()),y.forEach(i=>i.disconnect()),T.forEach(i=>{try{i.revert()}catch{}}),s.innerHTML=""}}}const Ft=`<section class="hero" id="hero">
<div aria-hidden="true" class="hero-rail">
<span>brand.01 identity</span>
<span>decks.02 pitch</span>
<div class="badge">CC</div>
<span>social.03 content</span>
<span>strategy.04 growth</span>
</div>
<div class="hero-photo-bg">
<img alt="Cornelius Chiemika portrait" class="hero-portrait" src="/home/images/hero-portrait.webp"/>
<div class="scrim-left"></div>
<div class="scrim-bottom"></div>
<div class="scrim-top"></div>
</div>
<div class="ghost-word">PORTFOLIO</div>
<div class="wrap hero-grid">
<div class="hero-top-tag">
<div class="big">Chryscornel Design</div>
<div class="small">Designing brands that pitch themselves</div>
</div>
<div class="hero-copy">
<div class="hero-hi">Hi, I'm</div>
<div class="hero-name"><span class="gold-line">Cornelius</span><span class="white-line">Chiemika</span></div>
<div class="hero-role">Social Media Branding &amp; AI Video Ads Expert</div>
<p class="hero-desc">I design brand systems that make businesses look consistent everywhere, pitch decks that communicate clearly, and social media branding with AI video ads that stop the scroll. Based in Owerri, Nigeria, working with clients worldwide.</p>

</div>
</div>
<div class="hero-btns hero-btns-row">
<a class="btn btn-outline" href="#work">View Portfolio</a>
<a class="btn btn-solid" href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2BHZqGSmb9yETQ2szUt-K9wJyzTR8wUHy74JMJxfzsRLvS3IvO89488cWNVAKyWjOf4ywAGrT0" rel="noopener" target="_blank">Book a Call</a>
</div>
<!-- Trusted industries marquee: lives inside the hero, directly above Scroll Down -->
<div class="hero-industries" aria-label="Trusted across industries">
  <div class="hero-industries-label">Trusted across industries</div>
  <div class="marquee-track-wrap">
    <div class="marquee-track" id="marqueeTrack"><!-- filled by JS for seamless loop --></div>
  </div>
</div>
<div class="scroll-cue">
<span>Scroll Down</span>
<div class="mouse"></div>
</div>
</section>
<section class="intro-video-section" id="intro-video">
<div class="wrap">
<div class="eyebrow reveal">Introduction</div>
<h2 class="section-head reveal">A little more about the work.</h2>
<div class="intro-video-wrap reveal">
<div class="intro-video-frame">
<span class="vframe-corner tl" aria-hidden="true"></span>
<span class="vframe-corner tr" aria-hidden="true"></span>
<span class="vframe-corner bl" aria-hidden="true"></span>
<span class="vframe-corner br" aria-hidden="true"></span>
<div class="vframe-inner">
<span class="vframe-tag" aria-hidden="true">REEL 01</span>
<video src="/home/videos/intro.mp4" controls="" controlslist="nodownload" id="introLocalVideo" muted="" playsinline="" preload="metadata" poster="/home/images/intro-poster.webp" title="Chryscornel Design Intro Video"></video>
<button class="vframe-play" id="vframePlay" type="button" aria-label="Play intro video"><span></span></button>
</div>
</div>
</div>
</div>
<p class="intro-video-caption reveal"><strong>Welcome to Chryscornel Design.</strong> A quick introduction to the thinking, visual craft, and brand-focused work behind the portfolio.</p>
</div>
</section>
<section id="about">
<div class="wrap about-grid">
<div class="about-photo reveal">
<img alt="Cornelius Chiemika portrait" src="/home/images/about-portrait.webp"/>
</div>
<div>
<div class="eyebrow reveal">Who's Behind It</div>
<h2 class="about-headline reveal">ABOUT<br/><span class="line2">ME.</span></h2>
<p class="about-bio reveal">Chryscornel Design started as a way to make small teams and solo founders look like they had a full creative department behind them. Five years and dozens of pitch decks, brand kits, and content calendars later, that's still the job. Every project starts with the pain point, not the mood board, because clients hire for outcomes first and polish second. Design should make the next decision obvious, whether that's a click, a reply, or a signature on a term sheet.</p>
<div class="about-cards reveal stagger" id="aboutCards">
<div class="mini-card" style="--i:0"><div class="num">01</div><h4>Brand Identity</h4><p>Logos, colour systems, and guidelines that hold up across every touchpoint.</p></div>
<div class="mini-card" style="--i:1"><div class="num">02</div><h4>Pitch Deck &amp; Presentation Design</h4><p>Investor and client decks built to be understood in one read-through.</p></div>
<div class="mini-card" style="--i:2"><div class="num">03</div><h4>Social Media Branding</h4><p>Branding, templates and AI video ads that keep posting fast and on-brand.</p></div>
<div class="mini-card" style="--i:3"><div class="num">04</div><h4>Creative Strategy</h4><p>The thinking behind the visuals, mapped to a real business goal.</p></div>
</div>
<blockquote class="pull-quote reveal"><span>“</span>Design that has to be explained wasn't finished.</blockquote>
<div class="stat-row reveal stagger" id="statRow">
<div class="stat" style="--i:0"><div class="n"><span class="count" data-target="150">150</span>+</div><div class="cap">Projects Delivered</div></div>
<div class="stat" style="--i:1"><div class="n"><span class="count" data-target="5">5</span>+</div><div class="cap">Years Freelancing</div></div>
<div class="stat" style="--i:2"><div class="n"><span class="count" data-target="3">3</span></div><div class="cap">Platforms Served</div></div>
<div class="stat" style="--i:3"><div class="n"><span class="count" data-target="98">98</span>%</div><div class="cap">Client Satisfaction</div></div>
</div>
</div>
</div>
</section>
<section id="skills">
<div class="wrap">
<div class="eyebrow reveal">Expertise</div>
<h2 class="section-head reveal">Skills &amp; Tools.</h2>
<div class="skills-grid reveal stagger" id="skillsGrid">
<div class="skill-card" style="--i:0">
<div class="skill-top"><div aria-hidden="true" class="skill-icon"><svg viewbox="0 0 24 24"><rect height="13" rx="2" width="18" x="3" y="4"></rect><path d="M8 21h8M12 17v4"></path></svg></div><h4>Design Software</h4></div>
<div class="pills"><span class="tool-pill"><img alt="Adobe Photoshop logo" loading="eager" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';" src="/home/images/tools/adobe-photoshop-logo.webp"/><span class="tool-fallback" style="display:none;">PS</span>Photoshop</span><span class="tool-pill"><img alt="Adobe Illustrator logo" loading="eager" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';" src="/home/images/tools/adobe-illustrator-logo.webp"/><span class="tool-fallback" style="display:none;">Ai</span>Illustrator</span><span class="tool-pill"><img alt="Canva logo" loading="eager" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';" src="/home/images/tools/canva-logo.webp"/><span class="tool-fallback" style="display:none;">C</span>Canva</span><span class="tool-pill"><img alt="Figma logo" loading="eager" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';" src="/home/images/tools/figma-logo.webp"/><span class="tool-fallback" style="display:none;">F</span>Figma</span></div>
</div>
<div class="skill-card" style="--i:1">
<div class="skill-top"><div aria-hidden="true" class="skill-icon"><svg viewbox="0 0 24 24"><rect height="14" rx="2" width="18" x="3" y="4"></rect><path d="M12 18v3M8 21h8M7 8h10M7 12h6"></path></svg></div><h4>Presentation &amp; Pitch</h4></div>
<div class="pills"><span class="tool-pill"><img alt="Canva logo" loading="eager" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';" src="/home/images/tools/canva-logo.webp"/><span class="tool-fallback" style="display:none;">C</span>Canva</span><span class="tool-pill"><img alt="Microsoft PowerPoint logo" loading="eager" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';" src="/home/images/tools/microsoft-powerpoint-logo.webp"/><span class="tool-fallback" style="display:none;">P</span>PowerPoint</span><span class="pill">WeasyPrint and PDF workflows</span></div>
</div>
<div class="skill-card" style="--i:2">
<div class="skill-top"><div aria-hidden="true" class="skill-icon"><svg viewbox="0 0 24 24"><path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.4l6.1-.9L12 3z"></path></svg></div><h4>Brand Systems</h4></div>
<div class="pills"><span class="pill">Brand Kits</span><span class="pill">Style Guides</span><span class="pill">Visual Identity</span></div>
</div>
<div class="skill-card" style="--i:3">
<div class="skill-top"><div aria-hidden="true" class="skill-icon"><svg viewbox="0 0 24 24"><rect height="18" rx="4" width="18" x="3" y="3"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1"></circle></svg></div><h4>Social Media Branding</h4></div>
<div class="pills"><span class="pill">Content Calendars</span><span class="pill">Instagram and Threads Branding</span><span class="pill">AI Video Ads</span></div>
</div>
<div class="skill-card" style="--i:6">
<div class="skill-top"><div aria-hidden="true" class="skill-icon"><svg viewbox="0 0 24 24"><path d="M4 5h16v11H4z"></path><path d="M8 21h8M12 16v5"></path><path d="M8 9h8M8 12h5"></path></svg></div><h4>AI Video Creation</h4></div>
<div class="pills"><span class="pill">AI Video Ads</span><span class="pill">UGC and Product Video</span><span class="pill">Video Editing</span><span class="pill">Walkthrough Videos</span></div>
</div>
<div class="skill-card" style="--i:4">
<div class="skill-top"><div aria-hidden="true" class="skill-icon"><svg viewbox="0 0 24 24"><path d="M4 5h16v11H4z"></path><path d="M8 21h8M12 16v5"></path><path d="M8 9h8M8 12h5"></path></svg></div><h4>Client Tools</h4></div>
<div class="pills"><span class="tool-pill"><img alt="Upwork logo" loading="eager" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';" src="/home/images/tools/upwork-logo.svg"/><span class="tool-fallback" style="display:none;">U</span>Upwork</span><span class="tool-pill"><img alt="Fiverr logo" loading="eager" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';" src="/home/images/tools/fiverr-logo.svg"/><span class="tool-fallback" style="display:none;">fi</span>Fiverr</span><span class="tool-pill"><img alt="Notion logo" loading="eager" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';" src="/home/images/tools/notion-logo.webp"/><span class="tool-fallback" style="display:none;">N</span>Notion</span><span class="tool-pill"><img alt="Google Workspace logo" loading="eager" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';" src="/home/images/tools/google-workspace-logo.webp"/><span class="tool-fallback" style="display:none;">G</span>Google Workspace</span></div>
</div>
<div class="skill-card" style="--i:5">
<div class="skill-top"><div aria-hidden="true" class="skill-icon"><svg viewbox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"></path><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"></path></svg></div><h4>AI-Assisted Workflow</h4></div>
<div class="pills"><span class="pill">Prompt-Built Proposals</span><span class="pill">Automation</span></div>
</div>
</div>
</div>
</section>
<!--__TEASER__-->
<section id="process">
<div class="wrap">
<div class="eyebrow reveal">How I Work</div>
<h2 class="section-head reveal">Discover. Design. Deliver.</h2>
<div class="process-row reveal stagger" id="processRow">
<div class="process-step" style="--i:0">
<div class="process-num">01</div>
<h4>Discover</h4>
<p>Understanding the brand, the audience, and the actual goal behind the request, not just the brief on paper.</p>
</div>
<div class="process-step" style="--i:1">
<div class="process-num">02</div>
<h4>Design</h4>
<p>Crafting the visual system or pitch asset, with revision rounds built in so the direction gets sharper, not just different.</p>
</div>
<div class="process-step" style="--i:2">
<div class="process-num">03</div>
<h4>Deliver</h4>
<p>Final files, brand guidelines, and support after handoff, so the work keeps working once the project ends.</p>
</div>
</div>
</div>
</section>
<section id="certifications">
<div class="wrap">
<div class="eyebrow reveal">Certifications</div>
<h2 class="section-head reveal">Credentials that back the work.</h2>
<p class="cert-intro reveal">A few of the design, presentation and strategy certifications I have completed alongside the client work.</p>
<div class="credential-layout reveal">

<aside class="credential-profile">
<div class="credential-portrait"><img alt="Cornelius Chiemika portrait" loading="lazy" src="/home/images/about-portrait.webp"/></div>
<div class="credential-profile-body">
<span class="credential-profile-eyebrow">Your design partner</span>
<h3>Cornelius Chiemika</h3>
<p>Brand system and pitch deck designer, focused on visual work that carries a business argument, not just a look.</p>
</div>
</aside>

<div class="credential-grid stagger">
<article class="credential-card" style="--i:0">
<div class="credential-thumb"><img alt="Meet Canva's Visual Suite certificate" loading="lazy" src="/home/images/certs/meet-canva-s-visual-suite-certificate.webp"/></div>
<div class="credential-body">
<span class="credential-issuer">Canva Design School</span>
<h4>Meet Canva's Visual Suite</h4>
<span class="credential-date">Issued June 2026</span>
</div>
</article>
<article class="credential-card" style="--i:1">
<div class="credential-thumb"><img alt="Graphic Design Essentials certificate" loading="lazy" src="/home/images/certs/graphic-design-essentials-certificate.webp"/></div>
<div class="credential-body">
<span class="credential-issuer">Canva Design School</span>
<h4>Graphic Design Essentials</h4>
<span class="credential-date">Issued April 2026</span>
</div>
</article>
<article class="credential-card" style="--i:2">
<div class="credential-thumb"><img alt="Nano Tips for Pitching with a Former Dragons' Den Investor certificate" loading="lazy" src="/home/images/certs/nano-tips-for-pitching-with-a-former-dragons-den-investor-certificate.webp"/></div>
<div class="credential-body">
<span class="credential-issuer">LinkedIn Learning</span>
<h4>Nano Tips for Pitching with a Former Dragons' Den Investor</h4>
<span class="credential-date">Issued July 2026</span>
</div>
</article>
<article class="credential-card" style="--i:3">
<div class="credential-thumb"><img alt="Nano Tips for a Pitch That Persuades without Pressure certificate" loading="lazy" src="/home/images/certs/nano-tips-for-a-pitch-that-persuades-without-pressure-certificate.webp"/></div>
<div class="credential-body">
<span class="credential-issuer">LinkedIn Learning</span>
<h4>Nano Tips for a Pitch That Persuades without Pressure</h4>
<span class="credential-date">Issued June 2026</span>
</div>
</article>
</div>

</div>
</div>
</section>
<section id="beyond">
<div class="wrap">
<div class="eyebrow reveal">My Passions</div>
<h2 class="section-head reveal">Beyond The Design.</h2>
<div class="beyond-strip reveal" id="beyondStrip">
<div class="beyond-card" style="background-image:url('/home/images/beyond/public-speaking.webp');">
<div class="content"><h5>Public Speaking</h5><p>Running design challenges and standing in front of a team, not just a screen.</p></div>
</div>
<div class="beyond-card" style="background-image:url('/home/images/beyond/sales-psychology.webp');">
<div class="content"><h5>Sales Psychology</h5><p>Studying persuasion and buyer behaviour, from Brian Tracy to The Compound Effect.</p></div>
</div>
<div class="beyond-card" style="background-image:url('/home/images/beyond/team-training.webp');">
<div class="content"><h5>Team Training</h5><p>Mentoring a team through design challenges and social media fundamentals.</p></div>
</div>
<div class="beyond-card" style="background-image:url('/home/images/beyond/personal-development.webp');">
<div class="content"><h5>Personal Development</h5><p>Compounding small daily habits into a business that keeps growing.</p></div>
</div>
</div>
</div>
</section>
<section id="testimonials">
<div class="wrap">
<div class="eyebrow reveal" style="justify-content:center;display:flex;">What Clients Say</div>
<h2 class="section-head reveal" style="text-align:center;">Trusted by Founders,<br/>Backed by Results.</h2>
<p class="rev-intro reveal">Verified reviews and endorsements from completed projects, straight from the people who commissioned the work.</p>
<div class="rev-carousel reveal">
<button class="rev-arrow prev" id="revPrev" type="button" aria-label="Previous review">←</button>
<button class="rev-arrow next" id="revNext" type="button" aria-label="Next review">→</button>
<div class="rev-stage" id="revStage">
<div class="rev-track" id="revTrack">
<article class="rev-card" style="--i:0">

<span class="rev-kind">Upwork Review</span>
<div class="rev-rating"><span class="rev-stars" aria-hidden="true">★★★★★</span><em>5.0</em></div>
<h4 class="rev-title">Board Meeting Presentation, Business Development Update</h4>
<span class="rev-date">12 to 15 July 2026</span>
<div class="rev-quote-wrap">
<blockquote class="rev-quote">Cornelius delivered an exceptional board deck that exceeded my expectations. He quickly understood the objective, transformed scattered notes into a polished, executive-ready presentation, and presented our data in a way that made the story clear and compelling. His strategic thinking and attention to detail were evident throughout the project. Communication was excellent, revisions were handled thoughtfully, and he delivered ahead of schedule. It was clear that executive presentations are his specialty, and the final deck struck the perfect balance between professionalism and clarity. I would gladly work with Cornelius again and highly recommend him.</blockquote>
<button class="rev-more" type="button" hidden="">Read full review</button>
</div>
<ul class="rev-tags"><li>Business Presentation</li><li>Presentation Design</li><li>Reliable</li></ul>
<div class="rev-author">Verified Upwork client</div>
</article>
<article class="rev-card" style="--i:1">
<span class="rev-kind">Upwork Review</span>
<div class="rev-rating"><span class="rev-stars" aria-hidden="true">★★★★★</span><em>5.0</em></div>
<h4 class="rev-title">Investor Pitch Deck for Seed Round</h4>
<span class="rev-date">16 to 19 July 2026</span>
<div class="rev-quote-wrap">
<blockquote class="rev-quote">Exactly what we needed for our seed round. Our content was buried in a doc and spreadsheet, not a deck, and Cornelius turned it into something we were excited to bring into the room. He asked early which slides mattered most and built around traction and market size, exactly the two investors kept coming back to. The data visualization made the numbers land instantly. Revisions came with clear reasoning, no guesswork. Delivered two days early, right before our partner meeting. Real presentation strategy behind this, not just design. Already planning to bring him back for our Series A deck.</blockquote>
<button class="rev-more" type="button" hidden="">Read full review</button>
</div>
<ul class="rev-tags"><li>Pitch Deck</li><li>Fundraising Presentation</li><li>Startup Pitchbook</li></ul>
<div class="rev-author">Verified Upwork client</div>
</article>
<article class="rev-card" style="--i:2">

<span class="rev-kind">Upwork Review</span>
<div class="rev-rating"><span class="rev-stars" aria-hidden="true">★★★★★</span><em>5.0</em></div>
<h4 class="rev-title">Graphic Designer Needed, Solar Company</h4>
<span class="rev-date">16 to 21 May 2026</span>
<div class="rev-quote-wrap">
<blockquote class="rev-quote">The templates were cohesive, professionally structured, and designed with real posting strategy in mind, not just aesthetics.</blockquote>
<button class="rev-more" type="button" hidden="">Read full review</button>
</div>
<ul class="rev-tags"><li>Committed to Quality</li><li>Clear Communicator</li><li>Detail Oriented</li></ul>
<div class="rev-author">Verified Upwork client</div>
</article>
<article class="rev-card" style="--i:3">

<span class="rev-kind">Client Endorsement</span>
<div class="rev-rating"><span class="rev-verified">Verified</span></div>
<h4 class="rev-title">Creative Direction, Team Xcel</h4>
<span class="rev-date">April 2026</span>
<div class="rev-quote-wrap">
<blockquote class="rev-quote">Cornelius delivered exceptional work as our design lead at Team Xcel. Every design was professional, polished, and got our team genuinely engaged with our materials in a way they never had before. A true perfectionist who takes real ownership of the brief. I would hire him again without hesitation.</blockquote>
<button class="rev-more" type="button" hidden="">Read full review</button>
</div>
<ul class="rev-tags"><li>Creative Director</li><li>Visibility</li></ul>
<div class="rev-author">Silas T., Founder</div>
</article>
<article class="rev-card" style="--i:4">

<span class="rev-kind">Client Endorsement</span>
<div class="rev-rating"><span class="rev-verified">Verified</span></div>
<h4 class="rev-title">Brand and Flyer Design</h4>
<span class="rev-date">June 2025</span>
<div class="rev-quote-wrap">
<blockquote class="rev-quote">Working with Cornelius, the creative behind Chryscornel_Design was such a breath of fresh air! I explained my idea briefly, and what I got back completely blew my mind. The flyer design was not only stunning but perfectly captured the energy and message I wanted to share. Just with a little instruction on what I wanted, he did a spectacular job. When I saw the designs, I said, “This is it! He will be my graphic designer.” Since then he has been the one designing for my organization. If you are looking for someone who truly uses designs and brings your vision to life effortlessly, I highly recommend Cornelius. Thank you again for the magic, Cornel!</blockquote>
<button class="rev-more" type="button" hidden="">Read full review</button>
</div>
<ul class="rev-tags"><li>Branding</li><li>Flyer Design</li></ul>
<div class="rev-author">Joy C., Director and Tutor, JC Online Chemistry</div>
</article>
</div>
</div>
<div class="rev-dots" id="revDots"></div>
</div>
</div>
</section>
<section id="contact">
<div class="wrap">
<div class="eyebrow reveal">Let's Collaborate</div>
<h2 class="section-head reveal">Start a Project.</h2>
<div class="contact-grid">
<div class="contact-left reveal">
<p>Have a pitch deck, brand, or content calendar that needs to look like it was built by a full creative team? Use the form, email me, or book a call directly. Everything reaches the same inbox.</p>
<div class="contact-channels">
  <a class="channel-btn channel-mail" href="mailto:cornechrys@gmail.com">
    <span class="channel-ic" aria-hidden="true">&#9993;</span>
    <span class="channel-copy"><strong>Email</strong>cornechrys@gmail.com</span>
  </a>
  <a class="channel-btn channel-ig" href="https://www.instagram.com/chryscorneldesign" rel="noopener" target="_blank">
    <span class="channel-ic" aria-hidden="true">&#128247;</span>
    <span class="channel-copy"><strong>Instagram</strong>@chryscorneldesign</span>
  </a>
  <a class="channel-btn channel-tt" href="https://www.tiktok.com/@chryscorneldesign" rel="noopener" target="_blank">
    <span class="channel-ic" aria-hidden="true">&#127926;</span>
    <span class="channel-copy"><strong>TikTok</strong>@chryscorneldesign</span>
  </a>
  <a class="channel-btn channel-cal" href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2BHZqGSmb9yETQ2szUt-K9wJyzTR8wUHy74JMJxfzsRLvS3IvO89488cWNVAKyWjOf4ywAGrT0" rel="noopener" target="_blank">
    <span class="channel-ic" aria-hidden="true">&#128197;</span>
    <span class="channel-copy"><strong>Book a Call</strong>Pick a time that suits you</span>
  </a>
</div>
</div>
<form action="https://formsubmit.co/cornechrys@gmail.com" class="contact-form reveal" method="POST">
<input name="_subject" type="hidden" value="New enquiry from Chryscornel Design site"/>
<input name="_captcha" type="hidden" value="false"/>
<input name="_template" type="hidden" value="table"/>
<input autocomplete="off" name="_honey" style="display:none" tabindex="-1" type="text"/>
<div class="form-row">
<input class="field" name="name" placeholder="Your Name" required="" type="text"/>
<input class="field" name="email" placeholder="Your Email" required="" type="email"/>
</div>
<textarea class="field" name="message" placeholder="Your Message" required=""></textarea>
<button class="btn btn-solid" type="submit">Send Message &#8594;</button>
<p class="form-status" id="formStatus" role="status" hidden=""></p>
<p class="form-note">Goes straight to cornechrys@gmail.com. Replies usually within one working day.</p>
</form>
</div>
</div>
</section>
<section id="closing-cta">
<div class="wrap">
<div class="cta-arc" id="ctaArc" aria-hidden="true"></div>
<div class="cta-body reveal">
<h2 class="cta-head">Let's Create Something Exceptional</h2>
<p class="cta-sub">Whether it is an investor deck, a full brand system, or a content engine that keeps posting on brand, let's build the thing that does the convincing for you.</p>
<div class="cta-btns">
<a class="btn btn-solid" href="mailto:cornechrys@gmail.com">Start a Project</a>
<a class="btn btn-outline" href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2BHZqGSmb9yETQ2szUt-K9wJyzTR8wUHy74JMJxfzsRLvS3IvO89488cWNVAKyWjOf4ywAGrT0" rel="noopener" target="_blank">Book a Call</a>
</div>
</div>
</div>
</section>
<footer>
<div class="wrap">
<div class="footer-top">
<div class="footer-brand">
<img alt="Chryscornel Design logo" src="/home/images/logo.webp"/>
</div>
<div class="footer-tag">Designing brands that pitch themselves.</div>
<div class="footer-social">
<a aria-label="Behance" href="https://www.behance.net/cornelichiemik" rel="noopener" target="_blank">Be</a>
<a aria-label="Email" href="mailto:cornechrys@gmail.com">✉</a>
<a aria-label="Book a call" href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2BHZqGSmb9yETQ2szUt-K9wJyzTR8wUHy74JMJxfzsRLvS3IvO89488cWNVAKyWjOf4ywAGrT0" rel="noopener" target="_blank">📅</a>
</div>
</div>
<div class="footer-bottom">
<span>© 2026 Chryscornel Design. All rights reserved.</span>
<span>Owerri, Imo State, Nigeria</span>
</div>
</div>
</footer>`,Ht=["koordi","crocs","linea-nova","calle-villalar"],jt=["SaaS and AI","Health and Wellness","E-commerce and DTC","Real Estate","Hospitality","Fashion","Education","Fitness"];function Q(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function zt(s){return`
  <section id="work">
    <div class="wrap">
      <div class="eyebrow reveal">Selected Work</div>
      <h2 class="section-head reveal"><span class="serif-accent">Selected</span> Projects</h2>
      <p class="work-intro reveal">A few favourites from the full list, brand identity, social media branding, AI video and video editing.</p>
      <div class="projects-grid" id="projectsGrid">${Ht.map(r=>s.find(n=>n.slug===r)).filter(Boolean).map(r=>{const n=de(r);let t="";return n.type==="video"?t=`<video src="${n.src}" poster="${n.poster||""}" muted loop playsinline autoplay preload="metadata" aria-label="${Q(r.title)} video"></video>`:n.src&&(t=`<img src="${n.src}" alt="${Q(r.title)} project visual" loading="lazy" />`),`<article class="project-card reveal" data-category="${Q(r.category)}">
      <a class="project-card-link" href="/projects/${r.slug}" data-nav aria-label="${Q(r.title)}, ${Q(r.descriptor)}, view case study">
        <div class="project-media">${t}</div>
        <div class="project-meta">
          <div class="project-meta-text">
            <h3>${Q(r.title)}</h3>
            <p>${Q(r.descriptor)}</p>
          </div>
          <span class="project-arrow" aria-hidden="true">&#8599;</span>
        </div>
      </a>
    </article>`}).join("")}</div>
      <p class="reveal"><a class="btn btn-solid" href="/projects" data-nav>View all projects</a></p>
    </div>
  </section>`}function Ot(s,{projects:e,stream:a}){document.body.setAttribute("data-route","home"),document.body.classList.remove("dark-ui"),document.body.style.backgroundColor="",document.documentElement.style.setProperty("--project-bg","#050509"),a&&a.hide&&a.hide();const r=[];let n=!1;s.innerHTML=`<div class="home-page">${Ft.replace("<!--__TEASER__-->",zt(e))}</div>`;const t=s.querySelector(".home-page"),c=t.querySelectorAll(".reveal");if("IntersectionObserver"in window){const d=new IntersectionObserver(p=>{p.forEach(S=>{S.isIntersecting&&(S.target.classList.add("in"),d.unobserve(S.target))})},{threshold:.12});c.forEach(p=>d.observe(p)),r.push(()=>d.disconnect())}else c.forEach(d=>d.classList.add("in"));const g=t.querySelector("#statRow");if(g&&"IntersectionObserver"in window){const d=Array.from(g.querySelectorAll(".count"));let p=!1;const S=new IntersectionObserver(A=>{A.forEach(x=>{!x.isIntersecting||p||(p=!0,S.disconnect(),d.forEach(P=>{const v=parseInt(P.getAttribute("data-target")||"0",10),b=performance.now(),w=1200,_=l=>{const i=Math.min(1,(l-b)/w),o=1-Math.pow(1-i,3);P.textContent=String(Math.round(v*o)),i<1&&!n&&requestAnimationFrame(_)};requestAnimationFrame(_)}))})},{threshold:.4});S.observe(g),r.push(()=>S.disconnect())}const M=t.querySelector("#marqueeTrack");if(M){const d=jt.map(p=>`<span class="chip">${p}</span>`).join("");M.innerHTML=d+d}const h=t.querySelector("#introLocalVideo"),y=t.querySelector("#vframePlay");if(h&&y){const d=()=>{y.hidden=!0},p=()=>{y.hidden=!1},S=()=>{h.muted=!1;const A=h.play();A&&A.catch&&A.catch(()=>{h.muted=!0,h.play().catch(()=>{})})};h.addEventListener("play",d),h.addEventListener("pause",p),h.addEventListener("ended",p),y.addEventListener("click",S),r.push(()=>{h.removeEventListener("play",d),h.removeEventListener("pause",p),h.removeEventListener("ended",p),y.removeEventListener("click",S)})}const T=Array.from(t.querySelectorAll(".project-media video"));if(h&&T.push(h),T.length&&"IntersectionObserver"in window){const d=new IntersectionObserver(p=>{p.forEach(S=>{const A=S.target;S.isIntersecting?A.play().catch(()=>{}):A.pause()})},{threshold:.25});T.forEach(p=>d.observe(p)),r.push(()=>d.disconnect())}t.querySelectorAll(".rev-card").forEach(d=>{const p=d.querySelector(".rev-quote"),S=d.querySelector(".rev-more");if(!p||!S)return;requestAnimationFrame(()=>{p.scrollHeight>p.clientHeight+4&&(S.hidden=!1)});const A=()=>{const x=d.classList.toggle("open");S.textContent=x?"Show less":"Read full review"};S.addEventListener("click",A),r.push(()=>S.removeEventListener("click",A))});const E=t.querySelector("#revStage"),q=t.querySelector("#revTrack"),B=t.querySelector("#revDots");if(E&&q){let x=function(){const C=E.clientWidth;return C<620?Math.min(C-34,400):C<1e3?400:380},P=function(){const C=x();q.style.setProperty("--cardw",C+"px");const R=E.clientWidth/2-(p*(C+A)+C/2);q.style.transform="translateX("+R+"px)",d.forEach((O,W)=>O.classList.toggle("is-active",W===p)),B&&B.querySelectorAll(".rev-dot").forEach((O,W)=>{O.classList.toggle("active",W===p),O.setAttribute("aria-current",W===p?"true":"false")})},v=function(C){p=(C+d.length)%d.length,P()},b=function(){clearInterval(S),S=setInterval(()=>v(p+1),6500)};const d=Array.from(q.querySelectorAll(".rev-card"));let p=Math.floor(d.length/2),S=null;const A=24;B&&d.forEach((C,R)=>{const O=document.createElement("button");O.className="rev-dot",O.type="button",O.setAttribute("aria-label","Go to review "+(R+1)),O.addEventListener("click",()=>{v(R),b()}),B.appendChild(O)}),d.forEach((C,R)=>{C.addEventListener("click",O=>{O.target.closest(".rev-more")||R!==p&&(v(R),b())})});const w=t.querySelector("#revPrev"),_=t.querySelector("#revNext");w&&w.addEventListener("click",()=>{v(p-1),b()}),_&&_.addEventListener("click",()=>{v(p+1),b()});const l=()=>clearInterval(S),i=()=>b();E.addEventListener("mouseenter",l),E.addEventListener("mouseleave",i),E.addEventListener("focusin",l);const o=C=>{const R=E.getBoundingClientRect();R.top>window.innerHeight||R.bottom<0||(C.key==="ArrowLeft"&&(v(p-1),b()),C.key==="ArrowRight"&&(v(p+1),b()))};document.addEventListener("keydown",o);let u=null;const k=C=>{u=C.touches[0].clientX},H=C=>{if(u===null)return;const R=C.changedTouches[0].clientX-u;Math.abs(R)>45&&(v(p+(R<0?1:-1)),b()),u=null};E.addEventListener("touchstart",k,{passive:!0}),E.addEventListener("touchend",H,{passive:!0});const j=()=>P();window.addEventListener("resize",j),P(),b(),r.push(()=>{clearInterval(S),E.removeEventListener("mouseenter",l),E.removeEventListener("mouseleave",i),E.removeEventListener("focusin",l),document.removeEventListener("keydown",o),E.removeEventListener("touchstart",k),E.removeEventListener("touchend",H),window.removeEventListener("resize",j)})}const D=t.querySelector("#ctaArc");if(D){const d=[];if(t.querySelectorAll("#projectsGrid .project-media img").forEach(p=>{d.indexOf(p.src)===-1&&d.push(p.src)}),t.querySelectorAll("#projectsGrid .project-media video[poster]").forEach(p=>{d.indexOf(p.poster)===-1&&d.push(p.poster)}),!d.length)D.style.display="none";else{const p=[-69,-46,-23,0,23,46,69],S=[0,.5,.82,1,.82,.5,0],A=p.length,x=[];for(let v=0;v<A;v++){const b=document.createElement("div");b.className="arc-tile no-anim";const w=document.createElement("img");w.alt="",w.loading="lazy",w.src=d[v%d.length],b.appendChild(w),b.style.setProperty("--a",p[v]+"deg"),b.style.opacity=S[v],D.appendChild(b),x.push({el:b,img:w,slot:v,src:v%d.length})}requestAnimationFrame(()=>{x.forEach(v=>v.el.classList.remove("no-anim"))});let P=null;if(d.length>=2){let v=A%d.length,b=!1;const w=()=>{b=!0},_=()=>{b=!1};D.addEventListener("mouseenter",w),D.addEventListener("mouseleave",_),r.push(()=>{D.removeEventListener("mouseenter",w),D.removeEventListener("mouseleave",_)}),window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||(P=setInterval(()=>{b||document.hidden||n||x.forEach(i=>{i.slot-=1,i.slot>=0?(i.el.style.setProperty("--a",p[i.slot]+"deg"),i.el.style.opacity=S[i.slot]):(i.el.style.setProperty("--a",p[0]-23+"deg"),i.el.style.opacity=0,setTimeout(()=>{n||(i.el.classList.add("no-anim"),i.slot=A-1,i.img.src=d[v],v=(v+1)%d.length,i.el.style.setProperty("--a",p[i.slot]+"deg"),i.el.style.opacity=S[i.slot],requestAnimationFrame(()=>{requestAnimationFrame(()=>i.el.classList.remove("no-anim"))}))},800))})},2600))}P&&r.push(()=>clearInterval(P))}}return{destroy(){n=!0,r.forEach(d=>{try{d()}catch{}}),t.querySelectorAll("video").forEach(d=>d.pause()),s.innerHTML=""}}}I.registerPlugin(G);const Ut=document.getElementById("app"),Wt=document.getElementById("gl"),Vt=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let ie=null;Vt||(ie=new Be({lerp:.09,smoothWheel:!0}),ie.on("scroll",G.update),I.ticker.add(s=>ie.raf(s*1e3)),I.ticker.lagSmoothing(0));const Gt=Lt({canvas:Wt});ut();let ae=null,ne=[];const $e=ht({onSelect:s=>{ae&&ae.applyFilter&&ae.applyFilter(ot(ne,s))}}),Nt=pt({onNavigate:(s,e)=>ue.go(s,{anchor:e})}),ue=Mt({app:Ut,stream:Gt,filters:$e,lenis:ie,menu:Nt,loadProjects:Pe,renderListing:Bt,renderCaseStudy:_t,renderHome:Ot,onView:(s,e)=>{ae=e}});document.addEventListener("click",s=>{const e=s.target.closest("a[data-nav]");if(!e)return;s.preventDefault();const a=e.getAttribute("href");ue.go(a)});function Jt(s){const e=s.slice(0,6).map(a=>{const r=a.videos&&a.videos.length?a.videos[0]:null,n=r&&r.poster||a.images[0]&&a.images[0].image;return n?new Promise(t=>{const c=new Image;c.onload=t,c.onerror=t,c.src=n,setTimeout(t,4e3)}):Promise.resolve()});return Promise.allSettled(e)}async function Kt(){const s=dt({onEnter:()=>{}});s.setProgress(10);try{ne=await Pe(),s.setProgress(35),$e.render(ne),await Jt(ne),s.setProgress(85),await ue.start(),s.setProgress(100)}catch{const a=document.querySelector(".loader-line");a&&(a.textContent="Sorry, the projects could not be loaded. Please reload the page.")}}Kt();
