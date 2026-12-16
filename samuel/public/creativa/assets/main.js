import{F as ge,G as ye,I as we,O as Ee,b as le,ca as Re,f as ue,g as ve,l as I,la as Te,n as fe,na as be,o as me,r as pe,ra as ze,s as O,t as b,u as he,v as F,w as de,x as xe}from"/creativa/assets/chunks/chunk-JPEU2TP5.js";var Ge="out vec2 vUv; void main(){ vUv = position.xy*0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",Se=new ye;Se.setAttribute("position",new ge([-1,-1,0,3,-1,0,-1,3,0],3));var We=new Te(-1,1,1,-1,0,1),M=class{constructor(p,c,f={}){this.mat=new Re({glslVersion:pe,vertexShader:`precision highp float;
in vec3 position;
`+Ge,fragmentShader:`precision highp float;
precision highp sampler2D;
in vec2 vUv;
layout(location=0) out vec4 o;
`+p,uniforms:c,depthTest:!1,depthWrite:!1,...f}),this.u=this.mat.uniforms,this.mesh=new we(Se,this.mat),this.mesh.frustumCulled=!1}render(p,c){p.setRenderTarget(c),p.render(this.mesh,We)}},C=(R,p,c={})=>new xe(Math.max(1,R|0),Math.max(1,p|0),{type:me,minFilter:I,magFilter:I,depthBuffer:!1,generateMipmaps:!1,...c}),Me=`
uniform sampler2D tDepth; uniform vec4 uProj;   // tanX, tanY, near, far
float linZ(float d){ return uProj.z*uProj.w / (uProj.w - d*(uProj.w - uProj.z)); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
uniform float uEdge;
float edgeCoc(vec2 uv){ vec2 p = uv*2.0 - 1.0; return uEdge * smoothstep(0.30, 1.25, p.x*p.x + p.y*p.y*0.35); }
`,Ne=Me+`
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
}`,_e=`
uniform sampler2D tAO; uniform vec2 uDir;
void main(){
  vec2 c = texture(tAO, vUv).rg; float s = c.r, w = 1.0;
  for(int i=-3;i<=3;i++){ if (i == 0) continue;
    vec2 t = texture(tAO, vUv + uDir*float(i)).rg;
    float k = exp(-float(i*i)*0.18) * exp(-abs(t.g - c.g) / (0.04*c.g + 0.05));
    s += t.r*k; w += k; }
  o = vec4(s/w, c.g, 0.0, 1.0);
}`,Ie=`
uniform sampler2D tColor, tAO; uniform float uAOMix;
void main(){
  vec3 c = texture(tColor, vUv).rgb;
  float a = mix(1.0, texture(tAO, vUv).r, uAOMix);
  c *= a;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  if (l > 14.0) c *= 14.0/l;
  o = vec4(max(c, 0.0), 1.0);
}`,Ye=Me+`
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
}`,Xe=`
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
}`,Ke=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uW;
vec3 S(vec2 d){ return texture(tSrc, vUv + d*uTexel).rgb; }
void main(){
  vec3 c = (S(vec2(-1,1)) + S(vec2(1,1)) + S(vec2(-1,-1)) + S(vec2(1,-1)))*0.0625
         + (S(vec2(0,1)) + S(vec2(-1,0)) + S(vec2(1,0)) + S(vec2(0,-1)))*0.125 + S(vec2(0))*0.25;
  o = vec4(c*uW, 1.0);
}`,Ze=`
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
}`,Y={exposure:1,bloom:.05,thr:[1.6,.8],vig:.18,grain:.045,lift:1,tint:[1,1,1],ao:[.6,1],aoMix:1,dof:[6,10,9],edge:6,fx:[.06,.0025]},q=class{constructor(p,{mobile:c}){this.r=p,this.mobile=c,this.look={...Y};let f=new Ee(1,1);f.type=fe,this.main=C(1,1,{samples:c?2:4,depthBuffer:!0,depthTexture:f}),this.proj={value:new de},this.edge={value:6};let r={value:f};this.ao=new M(Ne,{tDepth:r,uProj:this.proj,uEdge:this.edge,uRes:{value:new b},uAO:{value:new b}}),this.aoB=new M(_e,{tAO:{value:null},uDir:{value:new b}}),this.comp=new M(Ie,{tColor:{value:this.main.texture},tAO:{value:null},uAOMix:{value:1}}),this.dof=new M(Ye,{tDepth:r,uProj:this.proj,uEdge:this.edge,tColor:{value:null},uRes:{value:new b},uDof:{value:new F},uN:{value:c?20:40}}),this.down=new M(Xe,{tSrc:{value:null},uTexel:{value:new b},uFirst:{value:0},uThr:{value:new b}}),this.up=new M(Ke,{tSrc:{value:null},uTexel:{value:new b},uW:{value:1}},{blending:ue,transparent:!0}),this.fin=new M(Ze,{tColor:{value:null},tBloom:{value:null},uRes:{value:new b},uTime:{value:0},uExposure:{value:1},uBloom:{value:.05},uVig:{value:.18},uGrain:{value:.045},uLift:{value:1},uTint:{value:new F(1,1,1)},uFx:{value:new b},uSoft:{value:1},uSharp:{value:0}}),this.targets=[]}setSize(p,c,f){let r=Math.round(p*f),i=Math.round(c*f);this.W=r,this.H=i,this.targets.forEach(w=>w.dispose()),this.main.setSize(r,i),this.aoA=C(r/2,i/2),this.aoC=C(r/2,i/2),this.compRT=C(r,i),this.dofRT=C(r,i),this.mips=[];let y=r/2,T=i/2;for(let w=0;w<6&&(this.mips.push(C(y,T)),y/=2,T/=2,!(y<4||T<4));w++);this.targets=[this.aoA,this.aoC,this.compRT,this.dofRT,...this.mips]}render(p,c,f){let r=this.r,i=this.look,y=this.H/1080,T=Math.tan(O.degToRad(c.fov)/2);this.proj.value.set(T*c.aspect,T,c.near,c.far),this.edge.value=i.edge*y,r.setRenderTarget(this.main),r.render(p,c);let w=i.aoMix>0&&i.ao[1]>0;w&&(this.ao.u.uRes.value.set(this.aoA.width,this.aoA.height),this.ao.u.uAO.value.set(i.ao[0],i.ao[1]),this.ao.render(r,this.aoA),this.aoB.u.tAO.value=this.aoA.texture,this.aoB.u.uDir.value.set(1/this.aoA.width,0),this.aoB.render(r,this.aoC),this.aoB.u.tAO.value=this.aoC.texture,this.aoB.u.uDir.value.set(0,1/this.aoA.height),this.aoB.render(r,this.aoA)),w&&(this.comp.u.tAO.value=this.aoA.texture,this.comp.u.uAOMix.value=i.aoMix,this.comp.render(r,this.compRT));let d=w?this.compRT:this.main,o=i.dof[0]>0||i.edge>0;o&&(this.dof.u.tColor.value=d.texture,this.dof.u.uRes.value.set(this.W,this.H),this.dof.u.uDof.value.set(i.dof[0]*y,i.dof[1],i.dof[2]*y),this.dof.render(r,this.dofRT));let E=o?this.dofRT:d,m=E;this.mips.forEach((h,x)=>{this.down.u.tSrc.value=m.texture,this.down.u.uTexel.value.set(1/m.width,1/m.height),this.down.u.uFirst.value=x===0?1:0,this.down.u.uThr.value.set(i.thr[0],i.thr[1]),this.down.render(r,h),m=h});for(let h=this.mips.length-2;h>=0;h--){let x=this.mips[h+1];this.up.u.tSrc.value=x.texture,this.up.u.uTexel.value.set(1/x.width,1/x.height),this.up.u.uW.value=.85,r.autoClear=!1,this.up.render(r,this.mips[h]),r.autoClear=!0}let n=this.fin.u;n.tColor.value=E.texture,n.tBloom.value=this.mips[0].texture,n.uRes.value.set(this.W,this.H),n.uTime.value=f,n.uExposure.value=i.exposure,n.uBloom.value=i.bloom,n.uVig.value=i.vig,n.uGrain.value=i.grain,n.uLift.value=i.lift,n.uTint.value.set(...i.tint),n.uFx.value.set(i.fx[0],i.fx[1]),n.uSoft.value=i.soft??1,n.uSharp.value=i.sharp??0,this.fin.render(r,null)}};var k={inicio:{title:"Samuel N\xFA\xF1ez Souto",load:()=>import("/creativa/assets/chunks/inicio-OIASL26R.js")},"sobre-mi":{title:"Sobre m\xED \xB7 Samuel N\xFA\xF1ez Souto",load:()=>import("/creativa/assets/chunks/sobre-mi-FDDBAR6V.js")},proyectos:{title:"Proyectos \xB7 Samuel N\xFA\xF1ez Souto",load:()=>import("/creativa/assets/chunks/proyectos-I2QBH64A.js")}},He=R=>document.querySelector(R),Ae=matchMedia("(max-width: 760px), (pointer: coarse)").matches,A=He("#gl"),u;try{u=new ze({canvas:A,antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("nogl")}if(u){let j=function(){let e=location.hash.replace(/^#\/?/,"");return k[e]?e:"inicio"},Z=function(e){return T[e]||(T[e]=De(e))},Oe=function(e){k[e]&&e!==d&&Z(e).catch(()=>{delete T[e]})},Ce=function(e){document.querySelectorAll("[data-ui]").forEach(t=>{t.hidden=t.dataset.ui!==e}),document.body.dataset.page=e,document.title=k[e].title},ke=function(){let e=()=>Object.keys(k).forEach(t=>{t!==d&&k[t].load().catch(()=>0)});"requestIdleCallback"in window?requestIdleCallback(e,{timeout:3e3}):setTimeout(e,1500)},G=function(e){location.hash=e==="inicio"?"/":"/"+e},Fe=function(e){let t=o.section===void 0?d:d+o.section;t!==te&&(te=t,N());let a=1-Math.exp(-10*e);s.yaw+=(s.ty-s.yaw)*a,s.pitch+=(s.tp-s.pitch)*a,s.zoom+=(s.tz-s.zoom)*a;let l=o.camera;P=null,!(Math.abs(s.yaw)<1e-4&&Math.abs(s.pitch)<1e-4&&Math.abs(s.zoom-1)<1e-4)&&(P={q:l.quaternion.clone(),fov:l.fov},l.rotateOnWorldAxis(Ue,s.yaw),l.rotateX(s.pitch),l.fov=l.fov/s.zoom,l.updateProjectionMatrix(),l.updateMatrixWorld())},je=function(){if(!P)return;let e=o.camera;e.quaternion.copy(P.q),e.fov=P.fov,e.updateProjectionMatrix(),e.updateMatrixWorld(),P=null},ie=function(){m=innerWidth,n=innerHeight,u.setSize(m,n),r.setSize(m,n,c),Object.values(y).forEach(e=>{e.camera.aspect=m/n,e.camera.updateProjectionMatrix(),e.resize&&e.resize(m,n)}),x=3},ne=function(e){f>=1&&(e.look.ao=[0,0],e.look.aoMix=0),f>=2&&e.lowQuality&&!e._low&&(e.lowQuality(),e._low=!0)},Be=function(e){if(E||document.hidden){se=0,B=0,U=0;return}if((se+=e)<2||(B+=e,U++,U<90))return;let t=B/U*1e3;if(B=0,U=0,t<22)return;if(f++,f<=2){Object.values(y).forEach(ne),x=3;return}let a=f>=6?.8:p;c>a&&(c=Math.max(a,c-.25),r.setSize(m,n,c))},_=function(){u.shadowMap.needsUpdate=x>0||!o.staticShadows||!!(o.shadowsDirty&&o.shadowsDirty(X)),x>0&&x--,r.render(o.scene,o.camera,h),o.overlay&&(u.autoClear=!1,u.clearDepth(),u.render(o.overlay,o.ocam),u.autoClear=!0)},R=Math.min(devicePixelRatio,2),p=Math.min(1,R),c=R,f=0;u.setPixelRatio(R),u.toneMapping=ve,u.shadowMap.enabled=!0,u.shadowMap.type=le,u.shadowMap.autoUpdate=!1;let r=new q(u,{mobile:Ae}),i={renderer:u,mobile:Ae,go:G,preload:Oe},y={},T={},w={},d=null,o=null,E=!1,m=0,n=0,h=0,x=0,X=0,Pe=()=>new Promise(e=>requestAnimationFrame(()=>e()));async function K(e){let t=new Set;e.traverse(l=>{l.material&&[].concat(l.material).forEach(v=>{for(let H in v){let D=v[H];D&&D.isTexture&&t.add(D)}})});let a=0;for(let l of t)u.initTexture(l),++a%4===0&&await Pe()}async function De(e){let t=performance.now(),a=await k[e].load(),l=performance.now(),v=await a.create(i),H=performance.now();v.look=Object.assign({},Y,v.look),ne(v),v.camera.aspect=m/n,v.camera.updateProjectionMatrix(),v.resize&&v.resize(m,n);try{await u.compileAsync(v.scene,v.camera),v.overlay&&await u.compileAsync(v.overlay,v.ocam)}catch{}let D=performance.now();return await K(v.scene),v.overlay&&await K(v.overlay),w[e]={carga:Math.round(l-t),crear:Math.round(H-l),shaders:Math.round(D-H),texturas:Math.round(performance.now()-D)},y[e]=v,v}let Q=He("#fade"),$=e=>new Promise(t=>setTimeout(t,e));async function V(e,t=!1){if(E||e===d)return;E=!0,t||(Q.classList.add("on"),await $(450));let a=await Z(e);o&&o.leave&&o.leave(),d=e,o=a,a.camera.aspect=m/n,a.camera.updateProjectionMatrix(),a.resize&&a.resize(m,n),a.enter&&a.enter(),r.look=a.look,Ce(e),x=3,o.update(0,h),_(),Q.classList.remove("on"),document.body.classList.add("ready"),await $(450),E=!1,t&&ke(),j()!==d&&V(j())}addEventListener("hashchange",()=>V(j())),document.addEventListener("click",e=>{let t=e.target.closest("[data-go]");t&&(e.preventDefault(),G(t.dataset.go))});let W=(e,t)=>{o&&o.pointer&&!E&&o.pointer(e,t)},s={yaw:0,pitch:0,zoom:1,ty:0,tp:0,tz:1},L={yaw:.17,pitch:.09,zoom:2},N=()=>{s.ty=s.tp=0,s.tz=1},J=(e,t)=>{let a=.9/(Math.min(m,n)*1.6)/s.tz;s.ty=O.clamp(s.ty+e*a,-L.yaw,L.yaw),s.tp=O.clamp(s.tp+t*a,-L.pitch,L.pitch)},ee=e=>{s.tz=O.clamp(s.tz*e,1,L.zoom)},z=new Map,g=null,S=null,te=null,oe=0,Le=()=>d==="inicio";A.addEventListener("pointerdown",e=>{if(z.set(e.pointerId,{x:e.clientX,y:e.clientY}),z.size===2){let[a,l]=[...z.values()];S={d:Math.hypot(a.x-l.x,a.y-l.y),mx:(a.x+l.x)/2,my:(a.y+l.y)/2},g=null,o&&o.pointer&&o.pointer("cancel",e);return}(e.pointerType==="mouse"?e.button===0:Le())&&(g={x:e.clientX,y:e.clientY,moved:!1});let t=performance.now();t-oe<300&&N(),oe=t,W("down",e)}),addEventListener("pointermove",e=>{if(z.has(e.pointerId)&&z.set(e.pointerId,{x:e.clientX,y:e.clientY}),S&&z.size>=2){let[t,a]=[...z.values()],l=Math.hypot(t.x-a.x,t.y-a.y),v=(t.x+a.x)/2,H=(t.y+a.y)/2;S.d>10&&ee(l/S.d),J(v-S.mx,H-S.my),S={d:l,mx:v,my:H};return}if(g&&!(o&&o.zoomed)){let t=e.clientX-g.x,a=e.clientY-g.y;if(!g.moved&&Math.hypot(t,a)>5&&(g.moved=!0),g.moved){J(t,a),g.x=e.clientX,g.y=e.clientY,e.pointerType==="mouse"&&(A.style.cursor="grabbing");return}}W("move",e)});let ae=e=>{if(z.delete(e.pointerId),S){z.size<2&&(S=null);return}let t=g&&g.moved;if(g=null,A.style.cursor="",t){o&&o.pointer&&o.pointer("cancel",e);return}e.type==="pointerup"&&W("up",e)};A.addEventListener("pointerup",ae),A.addEventListener("pointercancel",ae),A.addEventListener("dblclick",N),addEventListener("keydown",e=>{o&&o.key&&!E&&o.key(e)}),addEventListener("wheel",e=>{if(!(E||!o)){if(e.ctrlKey||e.buttons&1||d==="inicio"&&e.target===A){e.preventDefault(),ee(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)));return}o.wheel&&o.wheel(e)}},{passive:!1});let Qe=new he,Ue=new F(0,1,0),P=null,re=0;addEventListener("resize",()=>{cancelAnimationFrame(re),re=requestAnimationFrame(ie)}),ie();let B=0,U=0,se=0,ce=new be;u.setAnimationLoop(e=>{ce.update(e);let t=ce.getDelta();if(t=Number.isFinite(t)?Math.max(t,0):0,!o)return;let a=Math.min(t,.05);h+=a,X++,o.update(a,h),Fe(a),_(),je(),Be(Math.min(t,.25))}),V(j(),!0),window.__proto={get cur(){return d},get busy(){return E},room:()=>o,go:G,timings:w,info:()=>({calls:u.info.render.calls,sceneDPR:c,level:f}),frameStats(e=!1){u.info.autoReset=!1,u.info.reset(),e&&(x=1),_();let t=u.info,a={calls:t.render.calls,tris:t.render.triangles,programs:t.programs.length,textures:t.memory.textures,geometries:t.memory.geometries};return u.info.autoReset=!0,a},sim(e){for(let t=0;t<e/.05;t++)h+=.05,o.update(.05,h)}}}
