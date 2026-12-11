import{g as R,S as V,a as Re,L as Be}from"./gsap-Y_E3kEJN.js";import{M as xe,O as De,B as Ce,F as fe,S as ve,U as _e,V as ge,W as Fe,H as He,N as je,C as Ae,a as ce,b as ze,c as se,d as Oe,e as Ue,P as We,A as Ve,D as Ge,f as Ne,g as Je,h as Ke,i as Xe,T as Qe,j as Ze,k as Ye,l as et,G as tt,m as st,n as it,o as at}from"./three-XjaRqj9x.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function a(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(n){if(n.ep)return;n.ep=!0;const s=a(n);fetch(n.href,s)}})();let ee=null,Y=null;async function Pe(){return ee||Y||(Y=fetch("/projects.json").then(i=>{if(!i.ok)throw new Error("Could not load projects.json, status "+i.status);return i.json()}).then(i=>(ee=Array.isArray(i.projects)?i.projects:[],ee)).catch(i=>{throw Y=null,i}),Y)}function nt(i,e){return i.find(a=>a.slug===e)||null}function rt(i,e){const a=i.findIndex(r=>r.slug===e);return a===-1?i[0]||null:i[(a+1)%i.length]}const Le=["All","Branding","Social Media","AI Video","Presentations"];function ot(i,e){return!e||e==="All"?i:i.filter(a=>a.category===e)}function lt(i){const e={All:i.length};for(const a of Le.slice(1))e[a]=i.filter(r=>r.category===a).length;return e}function de(i){if(i.videos&&i.videos.length){const a=i.videos[0];return{type:"video",src:a.src,poster:a.poster||null}}const e=i.images&&i.images[0];return{type:"image",src:e?e.image:null,poster:null}}const ct="expo.out";function dt({onEnter:i}){var y;const e=document.getElementById("loader");window.CSS&&CSS.registerProperty&&((y=e.querySelector(".loader-mark"))==null||y.classList.add("has-sweep"));const a=document.getElementById("loaderProgressFill"),r=document.getElementById("loaderPercent"),n=document.getElementById("loaderEnter"),s=document.getElementById("loaderEnterQuiet");let l=!1,v=0;function T(M){v=Math.max(v,Math.min(100,Math.round(M))),a.style.width=v+"%",r.textContent=v+"%",v>=100&&(n.disabled=!1,n.focus())}function h(){l||(l=!0,R.to(e,{yPercent:-100,duration:1.1,ease:ct,onComplete:()=>{e.remove()}}))}return n.addEventListener("click",h),s.addEventListener("click",h),e.addEventListener("keydown",M=>{M.key==="Enter"&&!n.disabled&&h()}),{setProgress:T,enter:h,isEntered:()=>l}}function ut(){const i=document.getElementById("cursor"),e=document.getElementById("cursorLabel");if(!i)return{setState(){},setLabel(){},destroy(){}};if(!window.matchMedia("(pointer: fine)").matches)return i.remove(),{setState(){},setLabel(){},destroy(){}};let r=window.innerWidth/2,n=window.innerHeight/2,s=r,l=n,v=0,T="default";function h(){s+=(r-s)*.18,l+=(n-l)*.18,i.style.transform=`translate(${s}px, ${l}px)`,v=requestAnimationFrame(h)}v=requestAnimationFrame(h);function y(D){D!==T&&(T=D,i.setAttribute("data-state",D))}function M(D){e.textContent=D||""}function S(D){r=D.clientX,n=D.clientY;const _=D.target;if(!(!_||!_.closest)){if(_.closest(".cs-slider")){y("drag"),M("Drag");return}if(_.closest("video")){const d=_.closest("video");y(d.paused?"video-play":"video-pause"),M(d.paused?"Play":"Pause");return}if(_.closest("a, button, .filter-chip")){y("hover"),M("");return}y("default"),M("")}}function B(){y("default"),M("")}return window.addEventListener("pointermove",S,{passive:!0}),document.documentElement.addEventListener("mouseleave",B),{setState:y,setLabel:M,destroy(){cancelAnimationFrame(v),window.removeEventListener("pointermove",S),document.documentElement.removeEventListener("mouseleave",B)}}}const me="expo.out";function pt({onNavigate:i}){const e=document.getElementById("menuToggle"),a=document.getElementById("menuOverlay"),r=Array.from(a.querySelectorAll(".menu-item"));let n=!1;R.set(a,{clipPath:"inset(0 0 100% 0)",visibility:"hidden"});function s(T){for(const h of r){const y=h.getAttribute("data-menu-route"),M=h.getAttribute("data-menu-anchor"),S=y===T&&!M;h.classList.toggle("is-current",S)}}function l(){n=!0,e.setAttribute("aria-expanded","true"),a.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",R.to(a,{clipPath:"inset(0 0 0% 0)",visibility:"visible",duration:.8,ease:me}),R.fromTo(r,{y:60,opacity:0},{y:0,opacity:1,duration:.9,stagger:.07,delay:.15,ease:me,overwrite:!0}),R.fromTo(a.querySelector(".menu-footer"),{opacity:0},{opacity:1,duration:.6,delay:.5})}function v(){n&&(n=!1,e.setAttribute("aria-expanded","false"),a.setAttribute("aria-hidden","true"),document.body.style.overflow="",R.to(a,{clipPath:"inset(0 0 100% 0)",duration:.7,ease:"power3.inOut",onComplete:()=>R.set(a,{visibility:"hidden"})}))}return e.addEventListener("click",()=>n?v():l()),document.addEventListener("keydown",T=>{T.key==="Escape"&&n&&v()}),a.addEventListener("click",T=>{const h=T.target.closest("a[data-nav]");if(!h)return;T.preventDefault(),T.stopPropagation();const y=h.getAttribute("href"),M=h.closest(".menu-item"),S=M?M.getAttribute("data-menu-anchor"):"";v(),setTimeout(()=>{i&&i(y,S)},350)}),{openMenu:l,closeMenu:v,markCurrent:s,isOpen:()=>n}}function ht({onSelect:i}){const e=document.getElementById("filterChips");let a="All";function r(n){const s=lt(n);e.innerHTML="";for(const l of Le){const v=document.createElement("button");v.type="button",v.className="filter-chip",v.setAttribute("aria-pressed",l===a?"true":"false"),v.innerHTML=`${l}<sup>${s[l]||0}</sup>`,v.addEventListener("click",()=>{l!==a&&(a=l,r(n),i&&i(l))}),e.appendChild(v)}}return{render:r,close(){},get active(){return a},setActive(n){a=n}}}const ft={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class re{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const vt=new De(-1,1,1,-1,0,1);class gt extends Ce{constructor(){super(),this.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new fe([0,2,0,0,2,0],2))}}const mt=new gt;class yt{constructor(e){this._mesh=new xe(mt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Me extends re{constructor(e,a){super(),this.textureID=a!==void 0?a:"tDiffuse",e instanceof ve?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_e.clone(e.uniforms),this.material=new ve({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new yt(this.material)}render(e,a,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ye extends re{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,r){const n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let l,v;this.inverse?(l=0,v=1):(l=1,v=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,l,4294967295),s.buffers.stencil.setClear(v),s.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class bt extends re{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class wt{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const r=e.getSize(new ge);this._width=r.width,this._height=r.height,a=new Fe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:He}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Me(ft),this.copyPass.material.blending=je,this.clock=new Ae}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let r=!1;for(let n=0,s=this.passes.length;n<s;n++){const l=this.passes[n];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),l.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),l.needsSwap){if(r){const v=this.renderer.getContext(),T=this.renderer.state.buffers.stencil;T.setFunc(v.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),T.setFunc(v.EQUAL,1,4294967295)}this.swapBuffers()}ye!==void 0&&(l instanceof ye?r=!0:l instanceof bt&&(r=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const r=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(r,n),this.renderTarget2.setSize(r,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(r,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class kt extends re{constructor(e,a,r=null,n=null,s=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=r,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ce}render(e,a,r){const n=e.autoClear;e.autoClear=!1;let s,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),e.autoClear=n}}const be=328969,Et=16758531,oe=4.6,le=2.42,St=3.4,we=-10.5,xt=.09,Ct={uniforms:{tDiffuse:{value:null},amount:{value:.0016}},vertexShader:`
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
  `};function At(i,e){return(i%e+e)%e}function Pt(){const i=document.createElement("canvas");i.width=64,i.height=64;const e=i.getContext("2d"),a=e.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.4,"rgba(255,255,255,0.5)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,0,64,64);const r=new Ze(i);return r.colorSpace=se,r}function Lt({canvas:i,onFrame:e}){let a=e||null,r=null,n=null,s=null,l=null,v=new Ae,T=!0;try{r=new ze({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch{T=!1}if(r&&(r.getContext()||(T=!1)),!T||!r)return{webglOK:!1,setProjects(){},setScrollProgress(){},show(){},hide(){},setBackground(){},destroy(){}};const h=window.innerWidth<768;r.setPixelRatio(Math.min(window.devicePixelRatio||1,h?1.5:2)),r.setSize(window.innerWidth,window.innerHeight),r.outputColorSpace=se,s=new Oe,s.background=new ce(be),s.fog=new Ue(be,14,30),l=new We(38,window.innerWidth/window.innerHeight,.1,100),l.position.set(0,0,0),l.lookAt(0,0,-1);const y=new Ve(16777215,1.15);s.add(y);const M=new Ge(16777215,.9);M.position.set(4,6,4),s.add(M);const S=260,B=new Ce,D=new Float32Array(S*3),_=new Float32Array(S);for(let f=0;f<S;f++)D[f*3]=(Math.random()-.5)*24,D[f*3+1]=(Math.random()-.5)*13,D[f*3+2]=8-Math.random()*38,_[f]=Math.random()*Math.PI*2;B.setAttribute("position",new Ne(D.slice(),3));const d=new Je({color:Et,size:.14,map:Pt(),transparent:!0,opacity:.55,depthWrite:!1,blending:Ke,sizeAttenuation:!0}),u=new Xe(B,d);s.add(u);let C=!0;try{n=new wt(r),n.addPass(new kt(s,l));const f=new Me(Ct);n.addPass(f)}catch{C=!1,n=null}const $=new Qe;$.setCrossOrigin("anonymous");let b=[],P=[],g=0,w=0,m=0,F=!0,O=!1;const t=new et;function o(f){return new Promise(L=>{$.load(f,E=>{E.colorSpace=se,E.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy()),L(E)},void 0,()=>L(null))})}function c(f){f.traverse(L=>{if(L.isMesh){L.geometry&&L.geometry.dispose();const E=Array.isArray(L.material)?L.material:[L.material];for(const j of E){if(j.map&&j.map.isVideoTexture){const H=j.map.image;H&&H.pause&&H.pause()}j.map&&j.map.dispose(),j.dispose()}}}),s.remove(f)}async function p(f){const L=new tt;L.userData.project=f;const E=new st(oe,le),j=f.videos&&f.videos.length?f.videos[0]:null;let H=null;if(j){H=await o(j.poster||f.images[0]&&f.images[0].image);const U=document.createElement("video");U.muted=!0,U.loop=!0,U.playsInline=!0,U.preload="metadata",U.src=j.src,U.addEventListener("canplay",()=>{if(O)return;const J=new it(U);J.colorSpace=se;const K=L.children[0];K&&(K.material.map&&K.material.map.dispose(),K.material.map=J,K.material.needsUpdate=!0),L.userData.videoEl=U}),U.load()}else f.images&&f.images[0]&&(H=await o(f.images[0].image));const W=new at({color:16777215,transparent:!0,fog:!0});H&&(W.map=H);const N=new xe(E,W);return N.userData.isCard=!0,L.add(N),L.position.z=we,s.add(L),L}async function k(f){for(const E of P)c(E);P=[],b=f.slice(),g=0,w=0;const L=await Promise.all(b.map(E=>p(E)));O||(P=L.filter(Boolean))}function z(f){g=Math.max(0,Math.min(1,f))*Math.max(b.length,1)}function x(f,L,E){return t.set(f,L,E).project(l),{x:(t.x*.5+.5)*window.innerWidth,y:(-t.y*.5+.5)*window.innerHeight,behind:t.z>1}}function A(){if(O||!F)return;Math.min(v.getDelta(),.05);const f=v.elapsedTime;m=g-w,w+=m*xt;const L=B.attributes.position;for(let H=0;H<S;H++){const W=_[H];L.array[H*3]=D[H*3]+Math.sin(f*.12+W)*.6,L.array[H*3+1]=D[H*3+1]+Math.sin(f*.09+W*1.7)*.45}L.needsUpdate=!0;const E=Math.max(P.length,1),j=[];for(let H=0;H<P.length;H++){const W=P[H],N=At(H-w,E),U=we-N*St;W.position.z=U,W.position.y=Math.sin(f*.5+H*1.3)*.08,W.rotation.y=Ye.clamp(m*.02,-.08,.08),W.visible=U>-30;const J=W.userData.videoEl;J&&(N<1.2&&J.paused&&J.play().catch(()=>{}),N>2.5&&!J.paused&&J.pause());const K=x(0,0,U),pe=x(0,-le/2,U),Ie=x(0,le/2,U),qe=Math.abs(x(oe/2,0,U).x-x(-oe/2,0,U).x),he=N<.6?1:N<1.6?.9:N<2.6?.4:0;j.push({project:W.userData.project,depth:N,x:K.x,y:pe.y,height:Math.abs(pe.y-Ie.y),width:qe,opacity:he,visible:W.visible&&!K.behind&&he>0})}C&&n?n.render():r.render(s,l),a&&a(j)}R.ticker.add(A);function I(){l.aspect=window.innerWidth/window.innerHeight,l.updateProjectionMatrix(),r.setSize(window.innerWidth,window.innerHeight),n&&n.setSize(window.innerWidth,window.innerHeight)}window.addEventListener("resize",I);function G(f,L=!0){const E=new ce(f);if(!L){s.background=E,s.fog.color.copy(E);return}R.to(s.background,{r:E.r,g:E.g,b:E.b,duration:1.1,ease:"expo.out"}),R.to(s.fog.color,{r:E.r,g:E.g,b:E.b,duration:1.1,ease:"expo.out"})}return{webglOK:!0,setProjects:k,setScrollProgress:z,setFrameHandler(f){a=f},show(){F=!0,i.style.display=""},hide(){F=!1,i.style.display="none"},setBackground:G,destroy(){O=!0,R.ticker.remove(A),window.removeEventListener("resize",I);for(const f of P)c(f);B.dispose(),d.dispose(),n&&n.dispose(),r.dispose()}}}R.registerPlugin(V);const ke="power3.inOut";function Mt({app:i,stream:e,filters:a,lenis:r,menu:n,loadProjects:s,renderListing:l,renderCaseStudy:v,renderHome:T,onView:h}){let y=null,M=!1,S=[];function B(){const b=document.querySelectorAll(".page-wipe-panel");return R.set(b,{transformOrigin:"bottom",scaleY:0}),R.to(b,{scaleY:1,duration:.65,stagger:.08,ease:ke})}function D(){const b=document.querySelectorAll(".page-wipe-panel");return R.set(b,{transformOrigin:"top",scaleY:1}),R.to(b,{scaleY:0,duration:.65,stagger:.08,ease:ke})}function _(b){const P=b.replace(/\/+$/,"")||"/";if(P==="/")return{name:"home"};if(P==="/projects")return{name:"listing"};const g=P.match(/^\/projects\/([a-z0-9-]+)$/);return g?{name:"case-study",slug:g[1]}:{name:"home"}}async function d(b,P){const g=_(b),w=await s();if(S=w,y&&y.destroy&&y.destroy(),y=null,g.name==="home"){document.body.setAttribute("data-route","home");const m=T(i,{projects:w,stream:e,router:$,lenis:r});y=m,h&&h("home",m)}else if(g.name==="listing"){document.body.setAttribute("data-route","projects");const m=l(i,{projects:w,stream:e,router:$,filters:a,lenis:r});y=m,h&&h("listing",m)}else{const m=nt(w,g.slug);if(!m){$.go("/projects",{replace:!0});return}document.body.setAttribute("data-route","case-study");const F=rt(w,g.slug),O=v(i,{project:m,next:F,router:$,stream:e});y=O,h&&h("case-study",O)}n&&n.markCurrent(g.name==="home"?"/":g.name==="listing"?"/projects":"/projects/"+g.slug),V.refresh(),P&&requestAnimationFrame(()=>{const m=document.getElementById(P);m&&(r?r.scrollTo(m,{offset:-80}):m.scrollIntoView({behavior:"smooth"}))})}async function u(b,{replace:P=!1,anchor:g=""}={}){if(M)return;const w=new URL(b,window.location.origin),m=w.pathname,F=g||w.hash.replace("#","");m===window.location.pathname&&!F||(M=!0,r&&r.stop(),n&&n.closeMenu(),a&&a.close(),await B(),P?window.history.replaceState({},"",m+(F?"#"+F:"")):window.history.pushState({},"",m+(F?"#"+F:"")),window.scrollTo(0,0),await d(m,F),await D(),r&&r.start(),M=!1)}function C(){const b=window.location.pathname;d(b,window.location.hash.replace("#",""))}window.addEventListener("popstate",C);const $={go:u,async start(){await d(window.location.pathname,window.location.hash.replace("#",""))},get projects(){return S},destroy(){window.removeEventListener("popstate",C),y&&y.destroy&&y.destroy()}};return $}R.registerPlugin(V);const Tt="expo.out",Z=6,$t=65,It=95,qt=22,Ee=.12;function Rt(){return`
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
  </footer>`}function X(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Bt(i,{projects:e,stream:a,router:r,filters:n,lenis:s}){document.body.setAttribute("data-route","projects"),document.body.classList.remove("dark-ui"),document.body.style.backgroundColor="",document.documentElement.style.setProperty("--project-bg","#050509"),a&&a.setBackground&&a.setBackground("#050509",!1),a&&a.hide&&a.hide();const l=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let v=e.slice(),T=!1,h=0,y=null;i.innerHTML=`
    <div class="projects-page">
      <div class="grid-intro" id="gridIntro">
        <h1><span class="serif-accent">Selected</span><span>Projects</span></h1>
      </div>
      <section class="grid-list" aria-label="Projects">
        <ul class="grid" id="projectGrid"></ul>
      </section>
      ${Rt()}
    </div>`;const M=document.getElementById("gridIntro"),S=document.getElementById("projectGrid");let B=[],D=0;function _(t){const o=de(t);let c="";o.type==="video"?c=`<video src="${o.src}" poster="${o.poster||""}" muted loop playsinline preload="none" aria-label="${X(t.title)} video"></video>`:o.src&&(c=`<img src="${o.src}" alt="${X(t.title)} project visual" loading="lazy" />`);let p="";for(let k=0;k<Z;k++)p+=`<div class="fold-strip" data-strip="${k}"><div class="fold-strip-inner" style="transform: translateY(${(-k*100/Z).toFixed(3)}%)">${c}</div></div>`;return p}function d(t){return`<li class="grid-card">
      <article>
        <a href="/projects/${t.slug}" data-nav data-card-link="${t.slug}" aria-label="${X(t.title)}, ${X(t.descriptor)}">
          <div class="grid-card-media">${_(t)}</div>
          <div class="grid-card-info">
            <div class="grid-card-title">${X(t.title)}</div>
            <div class="grid-card-desc">${X(t.descriptor)}</div>
            <div class="grid-card-rule"><span>${X(t.category)}</span><span class="arrow">&searr;</span></div>
          </div>
        </a>
      </article>
    </li>`}function u(){y&&y.disconnect();const t=new Map(B.map(o=>[o.media,o]));y=new IntersectionObserver(o=>{for(const c of o){if(T)return;const p=t.get(c.target);if(p)if(l){const k=p.videos;c.isIntersecting?k.forEach(z=>z.play().catch(()=>{})):k.forEach(z=>z.pause())}else p.inView=c.isIntersecting}},{threshold:.25}),B.forEach(o=>y.observe(o.media))}function C(t){if(!t.videos||t.videos.length<2)return;const o=t.videos[0],c=()=>{if(!T)for(let p=1;p<t.videos.length;p++){const k=t.videos[p];Math.abs(k.currentTime-o.currentTime)>.12&&(k.currentTime=o.currentTime)}};o.addEventListener("timeupdate",c),t.unsync=()=>o.removeEventListener("timeupdate",c)}function $(t){S.innerHTML=t.map(d).join(""),D=Math.ceil(t.length/2),B=[...S.querySelectorAll(".grid-card")].map((o,c)=>{const p=o.querySelector(".grid-card-media"),k=o.querySelector(".grid-card-info"),z=[...o.querySelectorAll(".fold-strip")].map(I=>({el:I})),x=[...p.querySelectorAll("video")],A={el:o,media:p,info:k,strips:z,videos:x,fold:0,entry:1,inView:!1,playing:!1,row:Math.floor(c/2),frameH:p.offsetWidth*.75,infoH:k.offsetHeight,restH:0,unsync:null};return A.restH=A.frameH+A.infoH,C(A),A}),u()}function b(t,o,c){return Math.max(o,Math.min(c,t))}function P(t){return t*t*(3-2*t)}function g(t){const o=t.fold,c=2+t.entry*10,p=t.frameH/Z;let k=0;for(let I=0;I<Z;I++){const G=I/(Z-1)*.25,f=P(b((o-G)/.65,0,1)),L=f*$t+c,E=p*Math.cos(L*Math.PI/180),j=t.strips[I];j.el.style.top=(k-I).toFixed(1)+"px",j.el.style.height=p.toFixed(1)+"px";const H=I===0?Math.round(f*qt):0,W=1-f*.05;j.el.style.transform=`perspective(1100px) rotateX(${L.toFixed(2)}deg) scaleX(${W.toFixed(3)})`,j.el.style.borderRadius=H>0?`50% 50% 0 0 / ${H}px ${H}px 0 0`:"",k+=E}t.media.style.height=Math.max(0,k-(Z-1)).toFixed(1)+"px";const z=b((o-.55)/.45,0,1),x=z*It+t.entry*4,A=Math.max(0,t.infoH*Math.cos(Math.min(x,90)*Math.PI/180));t.info.style.height=A.toFixed(1)+"px",t.info.style.transform=`perspective(1100px) rotateX(${x.toFixed(2)}deg)`,t.info.style.opacity=String(1-b((z-.6)/.4,0,1)*.9)}function w(){if(T||(h=requestAnimationFrame(w),l))return;const t=window.innerHeight;M.classList.toggle("is-compact",window.scrollY>24);const o=M.getBoundingClientRect().bottom;for(const c of B){const p=c.el.getBoundingClientRect(),k=c.row>=D-2;if(!k&&(p.bottom<-80||p.top>t+400))continue;let z=0;k||(z=b((o-p.top)/(c.restH*.85),0,1));const x=b((p.top-t*.62)/(t*.38),0,1);if(c.fold+=(z-c.fold)*Ee,c.entry+=(x-c.entry)*Ee,g(c),c.videos.length){const A=c.inView&&c.fold<.5;A!==c.playing&&(c.playing=A,c.videos.forEach(I=>{A?I.play().catch(()=>{}):I.pause()}))}c.el.style.pointerEvents=c.fold>.6?"none":""}}function m(){for(const t of B)t.info.style.height="",t.frameH=t.media.offsetWidth*.75,t.infoH=t.info.offsetHeight,t.restH=t.frameH+t.infoH}window.addEventListener("resize",m),$(v),l||(h=requestAnimationFrame(w));async function F(t,o){const c=de(t),p=document.createElement("div");p.setAttribute("aria-hidden","true"),p.style.cssText="position:fixed;z-index:170;overflow:hidden;background:#000;pointer-events:none;";const k=o.getBoundingClientRect();p.style.left=k.left+"px",p.style.top=k.top+"px",p.style.width=k.width+"px",p.style.height=k.height+"px",c.type==="video"?p.innerHTML=`<video src="${c.src}" poster="${c.poster||""}" muted loop playsinline autoplay style="width:100%;height:100%;object-fit:cover;"></video>`:c.src&&(p.innerHTML=`<img src="${c.src}" alt="" style="width:100%;height:100%;object-fit:cover;" />`),document.body.appendChild(p),a&&a.webglOK&&a.setBackground&&a.setBackground(t.bg_color||"#050509"),R.to(document.body,{backgroundColor:t.bg_color||"#050509",duration:1,ease:Tt}),await R.to(p,{left:0,top:0,width:"100vw",height:"100vh",duration:1.1,ease:"power3.inOut"}),p.remove(),r.go(`/projects/${t.slug}`)}function O(t){const o=t.target.closest("[data-card-link]");if(!o)return;t.preventDefault(),t.stopPropagation();const c=o.getAttribute("data-card-link"),p=v.find(k=>k.slug===c);p&&F(p,o.querySelector(".grid-card-media"))}return S.addEventListener("click",O),{destroy(){T=!0,cancelAnimationFrame(h),y&&y.disconnect();for(const t of B)t.unsync&&t.unsync();window.removeEventListener("resize",m),S.removeEventListener("click",O),i.innerHTML=""},applyFilter(t){v=t.slice(),$(v),s?s.scrollTo(0,{immediate:!0}):window.scrollTo(0,0)}}}R.registerPlugin(V);const te="expo.out";function q(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Te(i){const e=i.aspect==="4:5"?"4 / 5":"9 / 16";return`<figure class="cs-full-frame">
    <video src="${i.src}" ${i.poster?`poster="${i.poster}"`:""} muted loop playsinline preload="none" style="aspect-ratio: ${e}; object-fit: contain" aria-label="${q((i.alt||"Project video")+", full frame")}"></video>
    <figcaption>Full frame</figcaption>
  </figure>`}function Se(i,{lazy:e=!0,includeFullFrame:a=!0}={}){if(i.type==="video"){const r=`<figure>
      <video src="${i.src}" ${i.poster?`poster="${i.poster}"`:""} muted loop playsinline preload="none" aria-label="${q(i.alt||"Project video")}"></video>
      ${i.caption?`<figcaption>${q(i.caption)}</figcaption>`:""}
    </figure>`;return i.tall&&a?r+Te(i):r}return`<figure>
    <img src="${i.src}" alt="${q(i.alt||"Project visual")}" ${e?'loading="lazy"':""} />
    ${i.caption?`<figcaption>${q(i.caption)}</figcaption>`:""}
  </figure>`}function Dt(i,e){return i.map(a=>{const r=a.images.map(n=>`<figure class="${a.layout==="feature"?"cs-concept-feature-item":"cs-concept-pair-item"}"><img src="${n.src}" alt="${q(n.alt||e.title+" concept")}" loading="lazy" draggable="false" />${n.caption?`<figcaption>${q(n.caption)}</figcaption>`:""}</figure>`).join("");return a.layout==="feature"?`<div class="cs-concept-feature">${r}</div>`:`<div class="cs-concept-pair">${r}</div>`}).join("")}function _t(i,{project:e,next:a,router:r,stream:n}){const s=e.sections||{},l=s.hero_media||null,v=l&&l.type==="video"&&l.tall&&(s.narrative||[]).length?Te({...l,alt:e.title+" hero media"}):null,T=e.tags&&e.tags.length?e.tags:[e.category],h=[],y=[],M=[];let S=!1,B=null;n&&n.hide(),document.body.setAttribute("data-route","case-study"),document.body.classList.toggle("dark-ui",!e.light_mode),document.body.style.backgroundColor=e.bg_color||"#f6f4ef",document.documentElement.style.setProperty("--project-bg",e.bg_color||"#f6f4ef");const D=l&&l.type==="video"?l.poster||e.images[0]&&e.images[0].image:l&&l.src||e.images[0]&&e.images[0].image,_=[];e.date&&_.push(["Date",e.date]),e.client&&_.push(["Client",e.client]),e.location&&_.push(["Location",e.location]);const d=e.services&&e.services.length||_.length>0;i.innerHTML=`
  <article class="case-study ${e.light_mode?"":"dark-ui"}">
    <section class="cs-section cs-hero">
      ${D?`<div class="cs-hero-visual" aria-hidden="true"><img src="${D}" alt="" /></div>`:""}
      <p class="cs-hero-kicker">${q(e.title)} and Cornelius Chiemika</p>
      <h1>
        <span class="mask-line"><span class="serif-accent">Projects/</span></span>
        <span class="mask-line"><span>${q(e.title)}</span></span>
      </h1>
      <div class="cs-hero-tags">
        ${T.map((t,o)=>`<span class="cs-hero-tag ${o%2===1?"serif-accent":""}">${q(t)}</span>`).join("")}
      </div>
    </section>

    ${s.overview||d?`
    <section class="cs-section cs-overview">
      ${s.overview?`<p>${q(s.overview)}</p>`:""}
    </section>
    ${d?`
    <section class="cs-section cs-meta">
      <div class="cs-meta-block">
        <h3>Services</h3>
        <ul>${(e.services||[]).map(t=>`<li>${q(t)}</li>`).join("")}</ul>
      </div>
      <div class="cs-meta-block">
        <dl>
          ${_.map(([t,o])=>`<div><dt>${q(t)}</dt><dd>${q(o)}</dd></div>`).join("")}
        </dl>
        ${e.link?`<a class="pill cs-view-project" href="${e.link}" target="_blank" rel="noopener"><span class="pill-label"><span>View project &searr;</span><span aria-hidden="true">View project &searr;</span></span></a>`:""}
      </div>
    </section>`:""}`:""}

    ${l?`<section class="cs-hero-media">${Se({...l,alt:e.title+" hero media"},{lazy:!1,includeFullFrame:!v})}</section>`:""}

    ${s.concept?`
    <section class="cs-section cs-concept">
      <div class="cs-concept-head">
        <p class="cs-label">${q(s.concept.label||"Concept exploration")}</p>
        ${s.concept.caption?`<p>${q(s.concept.caption)}</p>`:""}
      </div>
      ${s.concept.groups&&s.concept.groups.length?Dt(s.concept.groups,e):`
      <div class="cs-slider" data-slider>
        <div class="cs-slider-track">
          ${s.concept.images.map(t=>`<figure class="cs-slider-item"><img src="${t.src}" alt="${q(t.alt||e.title+" concept")}" loading="lazy" draggable="false" />${t.caption?`<figcaption>${q(t.caption)}</figcaption>`:""}</figure>`).join("")}
        </div>
      </div>`}
    </section>`:""}

    ${(s.narrative||[]).map((t,o)=>`
    <section class="cs-section cs-narrative" data-narrative>
      <h2>${q(t.heading)}</h2>
      <p data-words>${q(t.text)}</p>
    </section>${o===0&&v?`
    <section class="cs-section cs-stack">
      ${v}
    </section>`:""}`).join("")}

    ${s.stack&&s.stack.length?`
    <section class="cs-section cs-stack">
      ${s.stack.map(t=>Se(t)).join("")}
    </section>`:""}

    ${s.collage&&s.collage.images&&s.collage.images.length?`
    <section class="cs-section cs-collage">
      <div class="cs-collage-track" data-collage>
        ${s.collage.images.map(t=>`<figure><img src="${t}" alt="${q(e.title)} collage visual" loading="lazy" /></figure>`).join("")}
      </div>
    </section>`:""}

    ${s.brand?`
    <section class="cs-section cs-brand">
      <h2>${q(s.brand.heading)}</h2>
      ${s.brand.text?`<p>${q(s.brand.text)}</p>`:""}
      ${s.brand.images&&s.brand.images.length?`
      <div class="cs-brand-gallery">
        ${s.brand.images.map(t=>`<figure><img src="${t.src}" alt="${q(t.alt||e.title+" brand visual")}" loading="lazy" />${t.caption?`<figcaption>${q(t.caption)}</figcaption>`:""}</figure>`).join("")}
      </div>`:""}
    </section>`:""}

    ${s.delivered&&s.delivered.length?`
    <section class="cs-section cs-recognition">
      <h2>What was delivered</h2>
      <ul>
        ${s.delivered.map(t=>`<li><span class="recognition-row"><span class="recognition-arrow">&nearr;</span>${q(t)}</span></li>`).join("")}
      </ul>
    </section>`:""}

    ${s.recognition&&s.recognition.length?`
    <section class="cs-section cs-recognition">
      <h2>Awards and Recognition</h2>
      <ul>
        ${s.recognition.map(t=>t.link?`<li><a href="${t.link}" target="_blank" rel="noopener"><span class="recognition-arrow">&nearr;</span>${q(t.title)}</a></li>`:`<li><span class="recognition-row"><span class="recognition-arrow">&nearr;</span>${q(t.title)}</span></li>`).join("")}
      </ul>
    </section>`:""}

    ${a?`
    <section class="cs-section cs-next" data-next>
      <p class="cs-label">Next</p>
      <h2>
        <span class="mask-line"><span class="serif-accent">Projects/</span></span>
        <span class="mask-line"><span>${q(a.title)}</span></span>
      </h2>
      <p class="cs-next-keep">(Keep scrolling)</p>
      <svg class="cs-next-ring" viewBox="0 0 92 92" aria-hidden="true">
        <circle class="ring-bg" cx="46" cy="46" r="42"></circle>
        <circle class="ring-fill" id="nextRingFill" cx="46" cy="46" r="42"></circle>
      </svg>
      <a class="cs-next-link" href="/projects/${a.slug}" data-nav>Open the next project, ${q(a.title)}</a>
    </section>`:""}

    <footer class="cs-footer">
      <p><a href="/projects" data-nav>&larr; All projects</a> &nbsp;.&nbsp; <a href="mailto:cornechrys@gmail.com">Say hello</a></p>
    </footer>
  </article>`;const u=i.querySelectorAll(".cs-hero .mask-line > span");R.fromTo(u,{yPercent:110},{yPercent:0,duration:1.1,stagger:.08,ease:te,delay:.15}),i.querySelectorAll(".cs-hero-media figure, .cs-stack figure, .cs-brand-gallery figure, .cs-concept-pair figure, .cs-concept-feature figure").forEach(t=>{const o=V.create({trigger:t,start:"top 88%",once:!0,onEnter:()=>R.fromTo(t,{clipPath:"inset(12% 4% 12% 4%)",scale:1.04},{clipPath:"inset(0% 0% 0% 0%)",scale:1,duration:1.1,ease:te})});h.push(o)}),i.querySelectorAll("[data-words]").forEach(t=>{const o=new Re(t,{types:"words"});M.push(o),R.set(o.words,{opacity:.18});const c=V.create({trigger:t,start:"top 82%",end:"bottom 45%",scrub:.6,onUpdate:p=>{const k=o.words.length,z=Math.floor(p.progress*k);o.words.forEach((x,A)=>{x.style.opacity=A<z?"1":"0.18"})}});h.push(c)});const b=i.querySelector("[data-slider]");if(b){let I=function(){return{min:Math.min(0,b.clientWidth-t.scrollWidth-24),max:0}},G=function(){t.style.transform=`translateX(${o}px)`},f=function(){if(p)return;c*=.94,o+=c;const E=I();o<E.min&&(o=E.min,c=0),o>E.max&&(o=E.max,c=0),G(),Math.abs(c)>.2&&(A=requestAnimationFrame(f))},L=function(){p&&(p=!1,A=requestAnimationFrame(f))};const t=b.querySelector(".cs-slider-track");let o=0,c=0,p=!1,k=0,z=0,x=0,A=0;b.addEventListener("pointerdown",E=>{p=!0,k=E.clientX,x=E.clientX,z=o,c=0,cancelAnimationFrame(A),b.setPointerCapture(E.pointerId)}),b.addEventListener("pointermove",E=>{if(!p)return;c=E.clientX-x,x=E.clientX,o=z+(E.clientX-k);const j=I();o<j.min-60&&(o=j.min-60),o>j.max+60&&(o=j.max+60),G()}),b.addEventListener("pointerup",L),b.addEventListener("pointercancel",L)}const P=i.querySelector("[data-collage]");if(P){const t=V.create({trigger:P,start:"top bottom",end:"bottom top",scrub:.8,onUpdate:o=>{R.set(P,{x:-140+o.progress*280})}});h.push(t)}const g=i.querySelectorAll("video"),w=new IntersectionObserver(t=>{for(const o of t){const c=o.target;if(S)return;o.isIntersecting?c.play().catch(()=>{}):c.pause()}},{threshold:.35});g.forEach(t=>w.observe(t)),y.push(w),g.forEach(t=>{t.addEventListener("click",()=>{t.paused?t.play().catch(()=>{}):t.pause()})});const m=i.querySelectorAll(".cs-recognition li");if(m.length){R.set(m,{y:28,opacity:0});const t=V.create({trigger:m[0].closest(".cs-recognition"),start:"top 85%",once:!0,onEnter:()=>R.to(m,{y:0,opacity:1,duration:.8,stagger:.07,ease:te})});h.push(t)}const F=i.querySelector("[data-next]");if(F&&a){const t=document.getElementById("nextRingFill"),o=264,c=V.create({trigger:F,start:"top 75%",end:"bottom 55%",scrub:.4,onUpdate:p=>{if(S)return;const k=p.progress;t&&(t.style.strokeDashoffset=String(o-o*k)),k>=.995?B||(B=setTimeout(()=>{S||(R.to(document.body,{backgroundColor:a.bg_color||"#f6f4ef",duration:.9,ease:te}),r.go(`/projects/${a.slug}`))},650)):B&&(clearTimeout(B),B=null)}});h.push(c)}return i.querySelectorAll("img").forEach(t=>{t.complete||t.addEventListener("load",()=>V.refresh(),{once:!0})}),requestAnimationFrame(()=>V.refresh()),window.scrollTo(0,0),{destroy(){S=!0,B&&clearTimeout(B),h.forEach(t=>t.kill()),y.forEach(t=>t.disconnect()),M.forEach(t=>{try{t.revert()}catch{}}),i.innerHTML=""}}}const Ft=`<section class="hero" id="hero">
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
</footer>`,Ht=["koordi","crocs","linea-nova","calle-villalar"],jt=["SaaS and AI","Health and Wellness","E-commerce and DTC","Real Estate","Hospitality","Fashion","Education","Fitness"];function Q(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function zt(i){return`
  <section id="work">
    <div class="wrap">
      <div class="eyebrow reveal">Selected Work</div>
      <h2 class="section-head reveal"><span class="serif-accent">Selected</span> Projects</h2>
      <p class="work-intro reveal">A few favourites from the full list, brand identity, social media branding, AI video and video editing.</p>
      <div class="projects-grid" id="projectsGrid">${Ht.map(r=>i.find(n=>n.slug===r)).filter(Boolean).map(r=>{const n=de(r);let s="";return n.type==="video"?s=`<video src="${n.src}" poster="${n.poster||""}" muted loop playsinline autoplay preload="metadata" aria-label="${Q(r.title)} video"></video>`:n.src&&(s=`<img src="${n.src}" alt="${Q(r.title)} project visual" loading="lazy" />`),`<article class="project-card reveal" data-category="${Q(r.category)}">
      <a class="project-card-link" href="/projects/${r.slug}" data-nav aria-label="${Q(r.title)}, ${Q(r.descriptor)}, view case study">
        <div class="project-media">${s}</div>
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
  </section>`}function Ot(i,{projects:e,stream:a}){document.body.setAttribute("data-route","home"),document.body.classList.remove("dark-ui"),document.body.style.backgroundColor="",document.documentElement.style.setProperty("--project-bg","#050509"),a&&a.hide&&a.hide();const r=[];let n=!1;i.innerHTML=`<div class="home-page">${Ft.replace("<!--__TEASER__-->",zt(e))}</div>`;const s=i.querySelector(".home-page"),l=s.querySelectorAll(".reveal");if("IntersectionObserver"in window){const d=new IntersectionObserver(u=>{u.forEach(C=>{C.isIntersecting&&(C.target.classList.add("in"),d.unobserve(C.target))})},{threshold:.12});l.forEach(u=>d.observe(u)),r.push(()=>d.disconnect())}else l.forEach(d=>d.classList.add("in"));const v=s.querySelector("#statRow");if(v&&"IntersectionObserver"in window){const d=Array.from(v.querySelectorAll(".count"));let u=!1;const C=new IntersectionObserver($=>{$.forEach(b=>{!b.isIntersecting||u||(u=!0,C.disconnect(),d.forEach(P=>{const g=parseInt(P.getAttribute("data-target")||"0",10),w=performance.now(),m=1200,F=O=>{const t=Math.min(1,(O-w)/m),o=1-Math.pow(1-t,3);P.textContent=String(Math.round(g*o)),t<1&&!n&&requestAnimationFrame(F)};requestAnimationFrame(F)}))})},{threshold:.4});C.observe(v),r.push(()=>C.disconnect())}const T=s.querySelector("#marqueeTrack");if(T){const d=jt.map(u=>`<span class="chip">${u}</span>`).join("");T.innerHTML=d+d}const h=s.querySelector("#introLocalVideo"),y=s.querySelector("#vframePlay");if(h&&y){const d=()=>{y.hidden=!0},u=()=>{y.hidden=!1},C=()=>{h.muted=!1;const $=h.play();$&&$.catch&&$.catch(()=>{h.muted=!0,h.play().catch(()=>{})})};h.addEventListener("play",d),h.addEventListener("pause",u),h.addEventListener("ended",u),y.addEventListener("click",C),r.push(()=>{h.removeEventListener("play",d),h.removeEventListener("pause",u),h.removeEventListener("ended",u),y.removeEventListener("click",C)})}const M=Array.from(s.querySelectorAll(".project-media video"));if(h&&M.push(h),M.length&&"IntersectionObserver"in window){const d=new IntersectionObserver(u=>{u.forEach(C=>{const $=C.target;C.isIntersecting?$.play().catch(()=>{}):$.pause()})},{threshold:.25});M.forEach(u=>d.observe(u)),r.push(()=>d.disconnect())}s.querySelectorAll(".rev-card").forEach(d=>{const u=d.querySelector(".rev-quote"),C=d.querySelector(".rev-more");if(!u||!C)return;requestAnimationFrame(()=>{u.scrollHeight>u.clientHeight+4&&(C.hidden=!1)});const $=()=>{const b=d.classList.toggle("open");C.textContent=b?"Show less":"Read full review"};C.addEventListener("click",$),r.push(()=>C.removeEventListener("click",$))});const S=s.querySelector("#revStage"),B=s.querySelector("#revTrack"),D=s.querySelector("#revDots");if(S&&B){let b=function(){const x=S.clientWidth;return x<620?Math.min(x-34,400):x<1e3?400:380},P=function(){const x=b();B.style.setProperty("--cardw",x+"px");const A=S.clientWidth/2-(u*(x+$)+x/2);B.style.transform="translateX("+A+"px)",d.forEach((I,G)=>I.classList.toggle("is-active",G===u)),D&&D.querySelectorAll(".rev-dot").forEach((I,G)=>{I.classList.toggle("active",G===u),I.setAttribute("aria-current",G===u?"true":"false")})},g=function(x){u=(x+d.length)%d.length,P()},w=function(){clearInterval(C),C=setInterval(()=>g(u+1),6500)};const d=Array.from(B.querySelectorAll(".rev-card"));let u=Math.floor(d.length/2),C=null;const $=24;D&&d.forEach((x,A)=>{const I=document.createElement("button");I.className="rev-dot",I.type="button",I.setAttribute("aria-label","Go to review "+(A+1)),I.addEventListener("click",()=>{g(A),w()}),D.appendChild(I)}),d.forEach((x,A)=>{x.addEventListener("click",I=>{I.target.closest(".rev-more")||A!==u&&(g(A),w())})});const m=s.querySelector("#revPrev"),F=s.querySelector("#revNext");m&&m.addEventListener("click",()=>{g(u-1),w()}),F&&F.addEventListener("click",()=>{g(u+1),w()});const O=()=>clearInterval(C),t=()=>w();S.addEventListener("mouseenter",O),S.addEventListener("mouseleave",t),S.addEventListener("focusin",O);const o=x=>{const A=S.getBoundingClientRect();A.top>window.innerHeight||A.bottom<0||(x.key==="ArrowLeft"&&(g(u-1),w()),x.key==="ArrowRight"&&(g(u+1),w()))};document.addEventListener("keydown",o);let c=null;const p=x=>{c=x.touches[0].clientX},k=x=>{if(c===null)return;const A=x.changedTouches[0].clientX-c;Math.abs(A)>45&&(g(u+(A<0?1:-1)),w()),c=null};S.addEventListener("touchstart",p,{passive:!0}),S.addEventListener("touchend",k,{passive:!0});const z=()=>P();window.addEventListener("resize",z),P(),w(),r.push(()=>{clearInterval(C),S.removeEventListener("mouseenter",O),S.removeEventListener("mouseleave",t),S.removeEventListener("focusin",O),document.removeEventListener("keydown",o),S.removeEventListener("touchstart",p),S.removeEventListener("touchend",k),window.removeEventListener("resize",z)})}const _=s.querySelector("#ctaArc");if(_){const d=[];if(s.querySelectorAll("#projectsGrid .project-media img").forEach(u=>{d.indexOf(u.src)===-1&&d.push(u.src)}),s.querySelectorAll("#projectsGrid .project-media video[poster]").forEach(u=>{d.indexOf(u.poster)===-1&&d.push(u.poster)}),!d.length)_.style.display="none";else{const u=[-69,-46,-23,0,23,46,69],C=[0,.5,.82,1,.82,.5,0],$=u.length,b=[];for(let g=0;g<$;g++){const w=document.createElement("div");w.className="arc-tile no-anim";const m=document.createElement("img");m.alt="",m.loading="lazy",m.src=d[g%d.length],w.appendChild(m),w.style.setProperty("--a",u[g]+"deg"),w.style.opacity=C[g],_.appendChild(w),b.push({el:w,img:m,slot:g,src:g%d.length})}requestAnimationFrame(()=>{b.forEach(g=>g.el.classList.remove("no-anim"))});let P=null;if(d.length>=2){let g=$%d.length,w=!1;const m=()=>{w=!0},F=()=>{w=!1};_.addEventListener("mouseenter",m),_.addEventListener("mouseleave",F),r.push(()=>{_.removeEventListener("mouseenter",m),_.removeEventListener("mouseleave",F)}),window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||(P=setInterval(()=>{w||document.hidden||n||b.forEach(t=>{t.slot-=1,t.slot>=0?(t.el.style.setProperty("--a",u[t.slot]+"deg"),t.el.style.opacity=C[t.slot]):(t.el.style.setProperty("--a",u[0]-23+"deg"),t.el.style.opacity=0,setTimeout(()=>{n||(t.el.classList.add("no-anim"),t.slot=$-1,t.img.src=d[g],g=(g+1)%d.length,t.el.style.setProperty("--a",u[t.slot]+"deg"),t.el.style.opacity=C[t.slot],requestAnimationFrame(()=>{requestAnimationFrame(()=>t.el.classList.remove("no-anim"))}))},800))})},2600))}P&&r.push(()=>clearInterval(P))}}return{destroy(){n=!0,r.forEach(d=>{try{d()}catch{}}),s.querySelectorAll("video").forEach(d=>d.pause()),i.innerHTML=""}}}R.registerPlugin(V);const Ut=document.getElementById("app"),Wt=document.getElementById("gl"),Vt=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let ie=null;Vt||(ie=new Be({lerp:.09,smoothWheel:!0}),ie.on("scroll",V.update),R.ticker.add(i=>ie.raf(i*1e3)),R.ticker.lagSmoothing(0));const Gt=Lt({canvas:Wt});ut();let ae=null,ne=[];const $e=ht({onSelect:i=>{ae&&ae.applyFilter&&ae.applyFilter(ot(ne,i))}}),Nt=pt({onNavigate:(i,e)=>ue.go(i,{anchor:e})}),ue=Mt({app:Ut,stream:Gt,filters:$e,lenis:ie,menu:Nt,loadProjects:Pe,renderListing:Bt,renderCaseStudy:_t,renderHome:Ot,onView:(i,e)=>{ae=e}});document.addEventListener("click",i=>{const e=i.target.closest("a[data-nav]");if(!e)return;i.preventDefault();const a=e.getAttribute("href");ue.go(a)});function Jt(i){const e=i.slice(0,6).map(a=>{const r=a.videos&&a.videos.length?a.videos[0]:null,n=r&&r.poster||a.images[0]&&a.images[0].image;return n?new Promise(s=>{const l=new Image;l.onload=s,l.onerror=s,l.src=n,setTimeout(s,4e3)}):Promise.resolve()});return Promise.allSettled(e)}async function Kt(){const i=dt({onEnter:()=>{}});i.setProgress(10);try{ne=await Pe(),i.setProgress(35),$e.render(ne),await Jt(ne),i.setProgress(85),await ue.start(),i.setProgress(100)}catch{const a=document.querySelector(".loader-line");a&&(a.textContent="Sorry, the projects could not be loaded. Please reload the page.")}}Kt();
