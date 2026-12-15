import{F as X,G as Y,I as $,O as J,a as G,ba as ee,e as q,f as W,ja as te,k as H,la as oe,m as N,n as _,pa as ae,q as K,r as Z,s as d,u as P,v as Q,w as I}from"./chunks/chunk-CUKULZST.js";var ne="out vec2 vUv; void main(){ vUv = position.xy*0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",ie=new Y;ie.setAttribute("position",new X([-1,-1,0,3,-1,0,-1,3,0],3));var ve=new te(-1,1,1,-1,0,1),g=class{constructor(u,r,n={}){this.mat=new ee({glslVersion:K,vertexShader:`precision highp float;
in vec3 position;
`+ne,fragmentShader:`precision highp float;
precision highp sampler2D;
in vec2 vUv;
layout(location=0) out vec4 o;
`+u,uniforms:r,depthTest:!1,depthWrite:!1,...n}),this.u=this.mat.uniforms,this.mesh=new $(ie,this.mat),this.mesh.frustumCulled=!1}render(u,r){u.setRenderTarget(r),u.render(this.mesh,ve)}},T=(E,u,r={})=>new I(Math.max(1,E|0),Math.max(1,u|0),{type:_,minFilter:H,magFilter:H,depthBuffer:!1,generateMipmaps:!1,...r}),re=`
uniform sampler2D tDepth; uniform vec4 uProj;   // tanX, tanY, near, far
float linZ(float d){ return uProj.z*uProj.w / (uProj.w - d*(uProj.w - uProj.z)); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
uniform float uEdge;
float edgeCoc(vec2 uv){ vec2 p = uv*2.0 - 1.0; return uEdge * smoothstep(0.30, 1.25, p.x*p.x + p.y*p.y*0.35); }
`,fe=re+`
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
}`,he=`
uniform sampler2D tAO; uniform vec2 uDir;
void main(){
  vec2 c = texture(tAO, vUv).rg; float s = c.r, w = 1.0;
  for(int i=-3;i<=3;i++){ if (i == 0) continue;
    vec2 t = texture(tAO, vUv + uDir*float(i)).rg;
    float k = exp(-float(i*i)*0.18) * exp(-abs(t.g - c.g) / (0.04*c.g + 0.05));
    s += t.r*k; w += k; }
  o = vec4(s/w, c.g, 0.0, 1.0);
}`,me=`
uniform sampler2D tColor, tAO; uniform float uAOMix;
void main(){
  vec3 c = texture(tColor, vUv).rgb;
  float a = mix(1.0, texture(tAO, vUv).r, uAOMix);
  c *= a;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  if (l > 14.0) c *= 14.0/l;
  o = vec4(max(c, 0.0), 1.0);
}`,pe=re+`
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
}`,de=`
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
}`,xe=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uW;
vec3 S(vec2 d){ return texture(tSrc, vUv + d*uTexel).rgb; }
void main(){
  vec3 c = (S(vec2(-1,1)) + S(vec2(1,1)) + S(vec2(-1,-1)) + S(vec2(1,-1)))*0.0625
         + (S(vec2(0,1)) + S(vec2(-1,0)) + S(vec2(1,0)) + S(vec2(0,-1)))*0.125 + S(vec2(0))*0.25;
  o = vec4(c*uW, 1.0);
}`,ge=`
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
}`,C={exposure:1,bloom:.05,thr:[1.6,.8],vig:.18,grain:.045,lift:1,tint:[1,1,1],ao:[.6,1],aoMix:1,dof:[6,10,9],edge:6,fx:[.06,.0025]},b=class{constructor(u,{mobile:r}){this.r=u,this.mobile=r,this.look={...C};let n=new J(1,1);n.type=N,this.main=T(1,1,{samples:r?2:4,depthBuffer:!0,depthTexture:n}),this.proj={value:new Q},this.edge={value:6};let a={value:n};this.ao=new g(fe,{tDepth:a,uProj:this.proj,uEdge:this.edge,uRes:{value:new d},uAO:{value:new d}}),this.aoB=new g(he,{tAO:{value:null},uDir:{value:new d}}),this.comp=new g(me,{tColor:{value:this.main.texture},tAO:{value:null},uAOMix:{value:1}}),this.dof=new g(pe,{tDepth:a,uProj:this.proj,uEdge:this.edge,tColor:{value:null},uRes:{value:new d},uDof:{value:new P},uN:{value:r?20:40}}),this.down=new g(de,{tSrc:{value:null},uTexel:{value:new d},uFirst:{value:0},uThr:{value:new d}}),this.up=new g(xe,{tSrc:{value:null},uTexel:{value:new d},uW:{value:1}},{blending:q,transparent:!0}),this.fin=new g(ge,{tColor:{value:null},tBloom:{value:null},uRes:{value:new d},uTime:{value:0},uExposure:{value:1},uBloom:{value:.05},uVig:{value:.18},uGrain:{value:.045},uLift:{value:1},uTint:{value:new P(1,1,1)},uFx:{value:new d},uSoft:{value:1},uSharp:{value:0}}),this.targets=[]}setSize(u,r,n){let a=Math.round(u*n),t=Math.round(r*n);this.W=a,this.H=t,this.targets.forEach(l=>l.dispose()),this.main.setSize(a,t),this.aoA=T(a/2,t/2),this.aoC=T(a/2,t/2),this.compRT=T(a,t),this.dofRT=T(a,t),this.mips=[];let f=a/2,o=t/2;for(let l=0;l<6&&(this.mips.push(T(f,o)),f/=2,o/=2,!(f<4||o<4));l++);this.targets=[this.aoA,this.aoC,this.compRT,this.dofRT,...this.mips]}render(u,r,n){let a=this.r,t=this.look,f=this.H/1080,o=Math.tan(Z.degToRad(r.fov)/2);this.proj.value.set(o*r.aspect,o,r.near,r.far),this.edge.value=t.edge*f,a.setRenderTarget(this.main),a.render(u,r);let l=t.aoMix>0&&t.ao[1]>0;l&&(this.ao.u.uRes.value.set(this.aoA.width,this.aoA.height),this.ao.u.uAO.value.set(t.ao[0],t.ao[1]),this.ao.render(a,this.aoA),this.aoB.u.tAO.value=this.aoA.texture,this.aoB.u.uDir.value.set(1/this.aoA.width,0),this.aoB.render(a,this.aoC),this.aoB.u.tAO.value=this.aoC.texture,this.aoB.u.uDir.value.set(0,1/this.aoA.height),this.aoB.render(a,this.aoA)),this.comp.u.tAO.value=this.aoA.texture,this.comp.u.uAOMix.value=l?t.aoMix:0,this.comp.render(a,this.compRT);let h=t.dof[0]>0||t.edge>0;h&&(this.dof.u.tColor.value=this.compRT.texture,this.dof.u.uRes.value.set(this.W,this.H),this.dof.u.uDof.value.set(t.dof[0]*f,t.dof[1],t.dof[2]*f),this.dof.render(a,this.dofRT));let m=h?this.dofRT:this.compRT,p=m;this.mips.forEach((x,R)=>{this.down.u.tSrc.value=p.texture,this.down.u.uTexel.value.set(1/p.width,1/p.height),this.down.u.uFirst.value=R===0?1:0,this.down.u.uThr.value.set(t.thr[0],t.thr[1]),this.down.render(a,x),p=x});for(let x=this.mips.length-2;x>=0;x--){let R=this.mips[x+1];this.up.u.tSrc.value=R.texture,this.up.u.uTexel.value.set(1/R.width,1/R.height),this.up.u.uW.value=.85,a.autoClear=!1,this.up.render(a,this.mips[x]),a.autoClear=!0}let s=this.fin.u;s.tColor.value=m.texture,s.tBloom.value=this.mips[0].texture,s.uRes.value.set(this.W,this.H),s.uTime.value=n,s.uExposure.value=t.exposure,s.uBloom.value=t.bloom,s.uVig.value=t.vig,s.uGrain.value=t.grain,s.uLift.value=t.lift,s.uTint.value.set(...t.tint),s.uFx.value.set(t.fx[0],t.fx[1]),s.uSoft.value=t.soft??1,s.uSharp.value=t.sharp??0,this.fin.render(a,null)}};var D={inicio:{title:"Samuel N\xFA\xF1ez Souto",load:()=>import("./chunks/inicio-EMXITGZ7.js")},"sobre-mi":{title:"Sobre m\xED \xB7 Samuel N\xFA\xF1ez Souto",load:()=>import("./chunks/sobre-mi-GM3WD4F3.js")}},ue=E=>document.querySelector(E),O=matchMedia("(max-width: 760px), (pointer: coarse)").matches,M=ue("#gl"),v;try{v=new ae({canvas:M,antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("nogl")}if(v){let s=function(){let e=location.hash.replace(/^#\/?/,"");return D[e]?e:"inicio"},R=function(e){document.querySelectorAll("[data-ui]").forEach(i=>{i.hidden=i.dataset.ui!==e}),document.body.dataset.page=e,document.title=D[e].title},S=function(e){location.hash=e==="inicio"?"/":"/"+e},U=function(){h=innerWidth,m=innerHeight,v.setSize(h,m),n.setSize(h,m,u),Object.values(t).forEach(e=>{e.camera.aspect=h/m,e.camera.updateProjectionMatrix(),e.resize&&e.resize(h,m)})},B=function(e){e.look.ao=[0,0],e.look.aoMix=0,e.lowQuality&&e.lowQuality()},le=function(e){if(l||(se+=e)<2.5||document.hidden||(z+=e,w++,w<90))return;let i=z/w*1e3;z=0,w=0,!(i<24)&&(u>.75?(u=Math.max(.75,u-.25),n.setSize(h,m,u)):r||(r=!0,Object.values(t).forEach(B)))},V=function(){n.render(o.scene,o.camera,p),o.overlay&&(v.autoClear=!1,v.clearDepth(),v.render(o.overlay,o.ocam),v.autoClear=!0)},E=Math.min(devicePixelRatio,2),u=Math.min(devicePixelRatio,O?1.5:2),r=!1;v.setPixelRatio(E),v.toneMapping=W,v.shadowMap.enabled=!0,v.shadowMap.type=G;let n=new b(v,{mobile:O}),a={renderer:v,mobile:O,go:S},t={},f=null,o=null,l=!1,h=0,m=0,p=0;async function x(e){if(!t[e]){let c=await(await D[e].load()).create(a);c.look=Object.assign({},C,c.look),r&&B(c),t[e]=c}return t[e]}let L=ue("#fade"),F=e=>new Promise(i=>setTimeout(i,e));async function y(e,i=!1){if(l||e===f)return;l=!0,i||(L.classList.add("on"),await F(450));let c=await x(e);o&&o.leave&&o.leave(),f=e,o=c,c.camera.aspect=h/m,c.camera.updateProjectionMatrix(),c.resize&&c.resize(h,m),c.enter&&c.enter(),n.look=c.look,R(e),o.update(0,p),V(),L.classList.remove("on"),document.body.classList.add("ready"),await F(450),l=!1,s()!==f&&y(s())}addEventListener("hashchange",()=>y(s())),document.addEventListener("click",e=>{let i=e.target.closest("[data-go]");i&&(e.preventDefault(),S(i.dataset.go))});let A=(e,i)=>{o&&o.pointer&&!l&&o.pointer(e,i)};M.addEventListener("pointerdown",e=>A("down",e)),addEventListener("pointermove",e=>A("move",e)),M.addEventListener("pointerup",e=>A("up",e)),addEventListener("keydown",e=>{o&&o.key&&!l&&o.key(e)}),addEventListener("wheel",e=>{o&&o.wheel&&!l&&o.wheel(e)},{passive:!0});let k=0;addEventListener("resize",()=>{cancelAnimationFrame(k),k=requestAnimationFrame(U)}),U();let z=0,w=0,se=0,j=new oe;v.setAnimationLoop(e=>{j.update(e);let i=j.getDelta();if(i=Number.isFinite(i)?Math.max(i,0):0,!o)return;let c=Math.min(i,.05);p+=c,o.update(c,p),V(),le(Math.min(i,.25))}),y(s(),!0),window.__proto={get cur(){return f},get busy(){return l},room:()=>o,go:S,info:()=>({calls:v.info.render.calls,sceneDPR:u,lowQ:r}),sim(e){for(let i=0;i<e/.05;i++)p+=.05,o.update(.05,p)}}}
