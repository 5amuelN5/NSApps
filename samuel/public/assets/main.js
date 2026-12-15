import{F as ie,G as se,I as ue,O as ne,a as X,ca as ce,e as Y,f as $,k as L,ka as le,m as J,ma as ve,n as ee,q as te,qa as fe,r as oe,s as E,u as U,v as ae,w as re}from"./chunks/chunk-6Z6AK7BP.js";var be="out vec2 vUv; void main(){ vUv = position.xy*0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",me=new se;me.setAttribute("position",new ie([-1,-1,0,3,-1,0,-1,3,0],3));var Se=new le(-1,1,1,-1,0,1),T=class{constructor(f,i,l={}){this.mat=new ce({glslVersion:te,vertexShader:`precision highp float;
in vec3 position;
`+be,fragmentShader:`precision highp float;
precision highp sampler2D;
in vec2 vUv;
layout(location=0) out vec4 o;
`+f,uniforms:i,depthTest:!1,depthWrite:!1,...l}),this.u=this.mat.uniforms,this.mesh=new ue(me,this.mat),this.mesh.frustumCulled=!1}render(f,i){f.setRenderTarget(i),f.render(this.mesh,Se)}},S=(g,f,i={})=>new re(Math.max(1,g|0),Math.max(1,f|0),{type:ee,minFilter:L,magFilter:L,depthBuffer:!1,generateMipmaps:!1,...i}),he=`
uniform sampler2D tDepth; uniform vec4 uProj;   // tanX, tanY, near, far
float linZ(float d){ return uProj.z*uProj.w / (uProj.w - d*(uProj.w - uProj.z)); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
uniform float uEdge;
float edgeCoc(vec2 uv){ vec2 p = uv*2.0 - 1.0; return uEdge * smoothstep(0.30, 1.25, p.x*p.x + p.y*p.y*0.35); }
`,Ae=he+`
uniform vec2 uRes; uniform vec2 uAO;   // radio (m), intensidad
vec3 posAt(vec2 uv){ float z = linZ(texture(tDepth, uv).r); return vec3((uv*2.0 - 1.0)*uProj.xy*z, z); }
void main(){
  float d0 = texture(tDepth, vUv).r;
  if (d0 >= 0.999999 || uAO.y <= 0.0) { o = vec4(1.0, 1e4, 0.0, 1.0); return; }
  vec3 P = posAt(vUv); vec2 px = 1.0/uRes;
  vec3 pr = posAt(vUv + vec2(px.x, 0.0)), pl = posAt(vUv - vec2(px.x, 0.0));
  vec3 pu = posAt(vUv + vec2(0.0, px.y)), pd = posAt(vUv - vec2(0.0, px.y));
  vec3 dx = abs(pr.z - P.z) < abs(P.z - pl.z) ? pr - P : P - pl;
  vec3 dy = abs(pu.z - P.z) < abs(P.z - pd.z) ? pu - P : P - pd;
  vec3 N = normalize(cross(dy, dx));
  float R = uAO.x;
  float rU = min(R / (P.z*uProj.x) * 0.5, 0.06), asp = uRes.x/uRes.y;
  float ang = ign(gl_FragCoord.xy) * 6.2831853, sum = 0.0;
  for(int i=0;i<12;i++){
    float fi = (float(i) + 0.5)/12.0, a = ang + float(i)*2.39996;
    vec3 v = posAt(vUv + vec2(cos(a), sin(a)*asp) * rU * sqrt(fi)) - P;
    float vv = dot(v, v), vn = dot(v, N);
    float f = max(R*R - vv, 0.0);
    sum += f*f*f * max((vn - 0.004*P.z - 0.005) / (vv + 0.01*R*R), 0.0);
  }
  float R2 = R*R, R6 = R2*R2*R2;
  float A = max(0.0, 1.0 - sum * (5.0 / (R6 * 12.0)) * uAO.y);
  A = mix(1.0, A, smoothstep(0.9, 1.2, P.z));   // nada de AO en lo que est\xE1 pegado a la c\xE1mara (el cart\xF3n en la mano)
  o = vec4(A, P.z, 0.0, 1.0);
}`,ze=`
uniform sampler2D tAO; uniform vec2 uDir;
void main(){
  vec2 c = texture(tAO, vUv).rg; float s = c.r, w = 1.0;
  for(int i=-3;i<=3;i++){ if (i == 0) continue;
    vec2 t = texture(tAO, vUv + uDir*float(i)).rg;
    float k = exp(-float(i*i)*0.18) * exp(-abs(t.g - c.g) / (0.04*c.g + 0.05));
    s += t.r*k; w += k; }
  o = vec4(s/w, c.g, 0.0, 1.0);
}`,He=`
uniform sampler2D tColor, tAO; uniform float uAOMix;
void main(){
  vec3 c = texture(tColor, vUv).rgb;
  float a = mix(1.0, texture(tAO, vUv).r, uAOMix);
  c *= a;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  if (l > 14.0) c *= 14.0/l;
  o = vec4(max(c, 0.0), 1.0);
}`,De=he+`
uniform sampler2D tColor; uniform vec2 uRes; uniform vec3 uDof; uniform int uN;
float coc(float z, vec2 uv){ return min(uDof.x*abs(1.0/z - 1.0/uDof.y) + edgeCoc(uv), uDof.z); }
void main(){
  vec3 col = texture(tColor, vUv).rgb;
  float z0 = linZ(texture(tDepth, vUv).r), c0 = coc(z0, vUv);
  float tot = 1.0, radius = 0.75;
  float stepK = max(1.35, uDof.z*uDof.z/(float(uN)*2.0));
  float rot = ign(gl_FragCoord.xy)*6.2831853;
  for(int i=0;i<48;i++){
    if (i >= uN || radius >= uDof.z) break;
    float a = rot + float(i)*2.39996323;
    vec2 tc = vUv + vec2(cos(a)*0.60, sin(a)) * radius / uRes;
    float zs = linZ(texture(tDepth, tc).r), cs = coc(zs, tc);
    if (zs > z0) cs = min(cs, c0*2.0);
    float m = smoothstep(radius - 0.5, radius + 0.5, cs);
    col += mix(col/tot, texture(tColor, tc).rgb, m); tot += 1.0;
    radius += stepK/radius;
  }
  o = vec4(col/tot, 1.0);
}`,Me=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uFirst; uniform vec2 uThr;
vec3 S(vec2 d){ return texture(tSrc, vUv + d*uTexel).rgb; }
void main(){
  vec3 a = S(vec2(-2,2)), b = S(vec2(0,2)), c = S(vec2(2,2)), d = S(vec2(-2,0)), e = S(vec2(0,0)), f = S(vec2(2,0));
  vec3 g = S(vec2(-2,-2)), h = S(vec2(0,-2)), i = S(vec2(2,-2)), j = S(vec2(-1,1)), k = S(vec2(1,1)), l = S(vec2(-1,-1)), m = S(vec2(1,-1));
  vec3 c0 = e*0.125 + (a+c+g+i)*0.03125 + (b+d+f+h)*0.0625 + (j+k+l+m)*0.125;
  if (uFirst > 0.5) {
    float br = max(c0.r, max(c0.g, c0.b));
    float soft = clamp(br - uThr.x + uThr.y, 0.0, 2.0*uThr.y); soft = soft*soft/(4.0*uThr.y + 1e-4);
    c0 *= max(soft, br - uThr.x) / max(br, 1e-4);
  }
  o = vec4(c0, 1.0);
}`,Pe=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uW;
vec3 S(vec2 d){ return texture(tSrc, vUv + d*uTexel).rgb; }
void main(){
  vec3 c = (S(vec2(-1,1)) + S(vec2(1,1)) + S(vec2(-1,-1)) + S(vec2(1,-1)))*0.0625
         + (S(vec2(0,1)) + S(vec2(-1,0)) + S(vec2(1,0)) + S(vec2(0,-1)))*0.125 + S(vec2(0))*0.25;
  o = vec4(c*uW, 1.0);
}`,Ce=`
uniform sampler2D tColor, tBloom; uniform vec2 uRes; uniform float uTime, uExposure, uBloom, uVig, uGrain, uLift;
uniform vec3 uTint; uniform vec2 uFx;   // distorsi\xF3n, aberraci\xF3n
uniform float uSoft, uSharp;           // velo suave del bloom, nitidez
float h1(vec2 p){ vec3 q = fract(vec3(p.xyx)*0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x+q.y)*q.z); }
float gn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
vec3 hable(vec3 x){ return ((x*(0.15*x + 0.05) + 0.004) / (x*(0.15*x + 0.50) + 0.06)) - 0.0667; }
vec2 lens(vec2 p, float k){ float r2 = p.x*p.x + p.y*p.y*0.26; return p * (1.0 + k*r2) / (1.0 + k*1.26); }
void main(){
  vec2 p = vUv*2.0 - 1.0; float r2 = p.x*p.x + p.y*p.y*0.26;
  float k = uFx.x, ca = uFx.y;
  vec2 uvG = lens(p, k)*0.5 + 0.5, uvR = lens(p*(1.0 + ca*r2), k)*0.5 + 0.5, uvB = lens(p*(1.0 - ca*r2), k)*0.5 + 0.5;
  vec3 col = vec3(texture(tColor, uvR).r, texture(tColor, uvG).g, texture(tColor, uvB).b);
  vec3 bloom = texture(tBloom, uvG).rgb;
  if (uSharp > 0.0) {   // m\xE1scara de enfoque suave
    vec2 px = 1.0/uRes;
    vec3 nb = texture(tColor, uvG + vec2(px.x, 0.0)).rgb + texture(tColor, uvG - vec2(px.x, 0.0)).rgb + texture(tColor, uvG + vec2(0.0, px.y)).rgb + texture(tColor, uvG - vec2(0.0, px.y)).rgb;
    col = max(col + (col - nb*0.25)*uSharp, 0.0);
  }
  col = mix(col, bloom, (0.03 + 0.06*smoothstep(0.35, 1.2, r2))*uSoft);
  col += bloom * uBloom;
  float bl = max(bloom.r, max(bloom.g, bloom.b));
  col += vec3(1.0, 0.33, 0.12) * max(bl - 1.0, 0.0) * 0.085;
  col *= uExposure;
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col, vec3(l), smoothstep(1.2, 9.0, l)*0.55);
  col = hable(col*1.9) / hable(vec3(11.2));
  l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col *= mix(vec3(0.98, 1.0, 1.03), vec3(1.045, 1.0, 0.91), smoothstep(0.12, 0.70, l));
  col = mix(col, col*vec3(0.90, 0.985, 1.10), (1.0 - smoothstep(0.0, 0.38, l))*0.65);
  col = col*(1.0 - 0.012) + vec3(0.009, 0.010, 0.012)*uLift;
  col = pow(max(col, 0.0), vec3(0.97));
  col = mix(col, col*col*(3.0 - 2.0*col), 0.50);
  { float ls = dot(col, vec3(0.2126, 0.7152, 0.0722)); col = max(mix(vec3(ls), col, 1.10), 0.0); }
  col *= uTint;
  col *= 1.0 - uVig*smoothstep(0.20, 1.30, r2);
  col = mix(col*12.92, 1.055*pow(max(col, 0.0), vec3(1.0/2.4)) - 0.055, step(0.0031308, col));
  float f24 = floor(uTime*24.0);
  vec2 gp = gl_FragCoord.xy * (1080.0/uRes.y) / 1.35 + vec2(h1(vec2(f24, 2.3)), h1(vec2(f24, 7.9)))*977.0;
  float a = gn(gp) + gn(gp*1.93 + 17.0)*0.62 + gn(gp*3.71 + 51.0)*0.38;
  float g = (a - 1.0)*1.35;
  float lg = clamp(dot(col, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
  float resp = mix(0.35, 1.0, 4.0*lg*(1.0 - lg));
  col += vec3(g) * uGrain * resp;
  col += (h1(gl_FragCoord.xy + f24) - 0.5)/255.0;
  o = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,j={exposure:1,bloom:.05,thr:[1.6,.8],vig:.18,grain:.045,lift:1,tint:[1,1,1],ao:[.6,1],aoMix:1,dof:[6,10,9],edge:6,fx:[.06,.0025]},P=class{constructor(f,{mobile:i}){this.r=f,this.mobile=i,this.look={...j};let l=new ne(1,1);l.type=J,this.main=S(1,1,{samples:i?2:4,depthBuffer:!0,depthTexture:l}),this.proj={value:new ae},this.edge={value:6};let r={value:l};this.ao=new T(Ae,{tDepth:r,uProj:this.proj,uEdge:this.edge,uRes:{value:new E},uAO:{value:new E}}),this.aoB=new T(ze,{tAO:{value:null},uDir:{value:new E}}),this.comp=new T(He,{tColor:{value:this.main.texture},tAO:{value:null},uAOMix:{value:1}}),this.dof=new T(De,{tDepth:r,uProj:this.proj,uEdge:this.edge,tColor:{value:null},uRes:{value:new E},uDof:{value:new U},uN:{value:i?20:40}}),this.down=new T(Me,{tSrc:{value:null},uTexel:{value:new E},uFirst:{value:0},uThr:{value:new E}}),this.up=new T(Pe,{tSrc:{value:null},uTexel:{value:new E},uW:{value:1}},{blending:Y,transparent:!0}),this.fin=new T(Ce,{tColor:{value:null},tBloom:{value:null},uRes:{value:new E},uTime:{value:0},uExposure:{value:1},uBloom:{value:.05},uVig:{value:.18},uGrain:{value:.045},uLift:{value:1},uTint:{value:new U(1,1,1)},uFx:{value:new E},uSoft:{value:1},uSharp:{value:0}}),this.targets=[]}setSize(f,i,l){let r=Math.round(f*l),o=Math.round(i*l);this.W=r,this.H=o,this.targets.forEach(d=>d.dispose()),this.main.setSize(r,o),this.aoA=S(r/2,o/2),this.aoC=S(r/2,o/2),this.compRT=S(r,o),this.dofRT=S(r,o),this.mips=[];let p=r/2,w=o/2;for(let d=0;d<6&&(this.mips.push(S(p,w)),p/=2,w/=2,!(p<4||w<4));d++);this.targets=[this.aoA,this.aoC,this.compRT,this.dofRT,...this.mips]}render(f,i,l){let r=this.r,o=this.look,p=this.H/1080,w=Math.tan(oe.degToRad(i.fov)/2);this.proj.value.set(w*i.aspect,w,i.near,i.far),this.edge.value=o.edge*p,r.setRenderTarget(this.main),r.render(f,i);let d=o.aoMix>0&&o.ao[1]>0;d&&(this.ao.u.uRes.value.set(this.aoA.width,this.aoA.height),this.ao.u.uAO.value.set(o.ao[0],o.ao[1]),this.ao.render(r,this.aoA),this.aoB.u.tAO.value=this.aoA.texture,this.aoB.u.uDir.value.set(1/this.aoA.width,0),this.aoB.render(r,this.aoC),this.aoB.u.tAO.value=this.aoC.texture,this.aoB.u.uDir.value.set(0,1/this.aoA.height),this.aoB.render(r,this.aoA)),d&&(this.comp.u.tAO.value=this.aoA.texture,this.comp.u.uAOMix.value=o.aoMix,this.comp.render(r,this.compRT));let R=d?this.compRT:this.main,a=o.dof[0]>0||o.edge>0;a&&(this.dof.u.tColor.value=R.texture,this.dof.u.uRes.value.set(this.W,this.H),this.dof.u.uDof.value.set(o.dof[0]*p,o.dof[1],o.dof[2]*p),this.dof.render(r,this.dofRT));let x=a?this.dofRT:R,v=x;this.mips.forEach((m,h)=>{this.down.u.tSrc.value=v.texture,this.down.u.uTexel.value.set(1/v.width,1/v.height),this.down.u.uFirst.value=h===0?1:0,this.down.u.uThr.value.set(o.thr[0],o.thr[1]),this.down.render(r,m),v=m});for(let m=this.mips.length-2;m>=0;m--){let h=this.mips[m+1];this.up.u.tSrc.value=h.texture,this.up.u.uTexel.value.set(1/h.width,1/h.height),this.up.u.uW.value=.85,r.autoClear=!1,this.up.render(r,this.mips[m]),r.autoClear=!0}let s=this.fin.u;s.tColor.value=x.texture,s.tBloom.value=this.mips[0].texture,s.uRes.value.set(this.W,this.H),s.uTime.value=l,s.uExposure.value=o.exposure,s.uBloom.value=o.bloom,s.uVig.value=o.vig,s.uGrain.value=o.grain,s.uLift.value=o.lift,s.uTint.value.set(...o.tint),s.uFx.value.set(o.fx[0],o.fx[1]),s.uSoft.value=o.soft??1,s.uSharp.value=o.sharp??0,this.fin.render(r,null)}};var A={inicio:{title:"Samuel N\xFA\xF1ez Souto",load:()=>import("./chunks/inicio-IBKVAB6J.js")},"sobre-mi":{title:"Sobre m\xED \xB7 Samuel N\xFA\xF1ez Souto",load:()=>import("./chunks/sobre-mi-YGXD6E45.js")},inversion:{title:"Inversi\xF3n \xB7 Samuel N\xFA\xF1ez Souto",load:()=>import("./chunks/inversion-X3TGJTWG.js")},deporte:{title:"Deporte \xB7 Samuel N\xFA\xF1ez Souto",load:()=>import("./chunks/deporte-M6E3MPK5.js")}},de=g=>document.querySelector(g),pe=matchMedia("(max-width: 760px), (pointer: coarse)").matches,B=de("#gl"),u;try{u=new fe({canvas:B,antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("nogl")}if(u){let H=function(){let e=location.hash.replace(/^#\/?/,"");return A[e]?e:"inicio"},G=function(e){return w[e]||(w[e]=ge(e))},we=function(e){A[e]&&e!==R&&G(e).catch(()=>{delete w[e]})},Ee=function(e){document.querySelectorAll("[data-ui]").forEach(t=>{t.hidden=t.dataset.ui!==e}),document.body.dataset.page=e,document.title=A[e].title},Re=function(){let e=()=>Object.keys(A).forEach(t=>{t!==R&&A[t].load().catch(()=>0)});"requestIdleCallback"in window?requestIdleCallback(e,{timeout:3e3}):setTimeout(e,1500)},O=function(e){location.hash=e==="inicio"?"/":"/"+e},_=function(){v=innerWidth,s=innerHeight,u.setSize(v,s),r.setSize(v,s,i),Object.values(p).forEach(e=>{e.camera.aspect=v/s,e.camera.updateProjectionMatrix(),e.resize&&e.resize(v,s)}),h=3},K=function(e){l>=1&&(e.look.ao=[0,0],e.look.aoMix=0),l>=2&&e.lowQuality&&!e._low&&(e.lowQuality(),e._low=!0)},Te=function(e){if(x||document.hidden){Z=0,D=0,z=0;return}if((Z+=e)<2||(D+=e,z++,z<90))return;let t=D/z*1e3;if(D=0,z=0,t<22)return;if(l++,l<=2){Object.values(p).forEach(K),h=3;return}let n=l>=6?.8:f;i>n&&(i=Math.max(n,i-.25),r.setSize(v,s,i))},F=function(){u.shadowMap.needsUpdate=h>0||!a.staticShadows||!!(a.shadowsDirty&&a.shadowsDirty(V)),h>0&&h--,r.render(a.scene,a.camera,m),a.overlay&&(u.autoClear=!1,u.clearDepth(),u.render(a.overlay,a.ocam),u.autoClear=!0)},g=Math.min(devicePixelRatio,2),f=Math.min(1,g),i=g,l=0;u.setPixelRatio(g),u.toneMapping=$,u.shadowMap.enabled=!0,u.shadowMap.type=X,u.shadowMap.autoUpdate=!1;let r=new P(u,{mobile:pe}),o={renderer:u,mobile:pe,go:O,preload:we},p={},w={},d={},R=null,a=null,x=!1,v=0,s=0,m=0,h=0,V=0,xe=()=>new Promise(e=>requestAnimationFrame(()=>e()));async function q(e){let t=new Set;e.traverse(y=>{y.material&&[].concat(y.material).forEach(c=>{for(let M in c){let b=c[M];b&&b.isTexture&&t.add(b)}})});let n=0;for(let y of t)u.initTexture(y),++n%4===0&&await xe()}async function ge(e){let t=performance.now(),n=await A[e].load(),y=performance.now(),c=await n.create(o),M=performance.now();c.look=Object.assign({},j,c.look),K(c),c.camera.aspect=v/s,c.camera.updateProjectionMatrix(),c.resize&&c.resize(v,s);try{await u.compileAsync(c.scene,c.camera),c.overlay&&await u.compileAsync(c.overlay,c.ocam)}catch{}let b=performance.now();return await q(c.scene),c.overlay&&await q(c.overlay),d[e]={carga:Math.round(y-t),crear:Math.round(M-y),shaders:Math.round(b-M),texturas:Math.round(performance.now()-b)},p[e]=c,c}let N=de("#fade"),W=e=>new Promise(t=>setTimeout(t,e));async function C(e,t=!1){if(x||e===R)return;x=!0,t||(N.classList.add("on"),await W(450));let n=await G(e);a&&a.leave&&a.leave(),R=e,a=n,n.camera.aspect=v/s,n.camera.updateProjectionMatrix(),n.resize&&n.resize(v,s),n.enter&&n.enter(),r.look=n.look,Ee(e),h=3,a.update(0,m),F(),N.classList.remove("on"),document.body.classList.add("ready"),await W(450),x=!1,t&&Re(),H()!==R&&C(H())}addEventListener("hashchange",()=>C(H())),document.addEventListener("click",e=>{let t=e.target.closest("[data-go]");t&&(e.preventDefault(),O(t.dataset.go))});let k=(e,t)=>{a&&a.pointer&&!x&&a.pointer(e,t)};B.addEventListener("pointerdown",e=>k("down",e)),addEventListener("pointermove",e=>k("move",e)),B.addEventListener("pointerup",e=>k("up",e)),addEventListener("keydown",e=>{a&&a.key&&!x&&a.key(e)}),addEventListener("wheel",e=>{a&&a.wheel&&!x&&a.wheel(e)},{passive:!0});let I=0;addEventListener("resize",()=>{cancelAnimationFrame(I),I=requestAnimationFrame(_)}),_();let D=0,z=0,Z=0,Q=new ve;u.setAnimationLoop(e=>{Q.update(e);let t=Q.getDelta();if(t=Number.isFinite(t)?Math.max(t,0):0,!a)return;let n=Math.min(t,.05);m+=n,V++,a.update(n,m),F(),Te(Math.min(t,.25))}),C(H(),!0),window.__proto={get cur(){return R},get busy(){return x},room:()=>a,go:O,timings:d,info:()=>({calls:u.info.render.calls,sceneDPR:i,level:l}),frameStats(e=!1){u.info.autoReset=!1,u.info.reset(),e&&(h=1),F();let t=u.info,n={calls:t.render.calls,tris:t.render.triangles,programs:t.programs.length,textures:t.memory.textures,geometries:t.memory.geometries};return u.info.autoReset=!0,n},sim(e){for(let t=0;t<e/.05;t++)m+=.05,a.update(.05,m)}}}
