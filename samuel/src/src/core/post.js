// Cadena de postproceso cinematográfica: escena HDR con MSAA -> oclusión ambiental (SAO) -> profundidad de campo
// con bokeh ovalado -> bloom en cadena de mips -> pase de película (distorsión, aberración, halación, curva Hable,
// etalonaje, viñeta y grano). Técnicas adaptadas de "threejs-cinematic-skill-for-agents" (MIT, Michael Heina).
import * as THREE from 'three';

const VERT = `out vec2 vUv; void main(){ vUv = position.xy*0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const GEO = new THREE.BufferGeometry();
GEO.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const CAM = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

class FS {
  constructor(frag, uniforms, opts = {}) {
    this.mat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3, vertexShader: 'precision highp float;\nin vec3 position;\n' + VERT,
      fragmentShader: 'precision highp float;\nprecision highp sampler2D;\nin vec2 vUv;\nlayout(location=0) out vec4 o;\n' + frag,
      uniforms, depthTest: false, depthWrite: false, ...opts,
    });
    this.u = this.mat.uniforms; this.mesh = new THREE.Mesh(GEO, this.mat); this.mesh.frustumCulled = false;
  }
  render(r, target) { r.setRenderTarget(target); r.render(this.mesh, CAM); }
}
const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), {
  type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, generateMipmaps: false, ...o,
});

const DEPTH = `
uniform sampler2D tDepth; uniform vec4 uProj;   // tanX, tanY, near, far
float linZ(float d){ return uProj.z*uProj.w / (uProj.w - d*(uProj.w - uProj.z)); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
uniform float uEdge;
float edgeCoc(vec2 uv){ vec2 p = uv*2.0 - 1.0; return uEdge * smoothstep(0.30, 1.25, p.x*p.x + p.y*p.y*0.35); }
`;

/* oclusión ambiental a media resolución, ruido fijo (no parpadea) */
const AO = DEPTH + `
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
  A = mix(1.0, A, smoothstep(0.9, 1.2, P.z));   // nada de AO en lo que está pegado a la cámara (el cartón en la mano)
  o = vec4(A, P.z, 0.0, 1.0);
}`;
const AO_BLUR = `
uniform sampler2D tAO; uniform vec2 uDir;
void main(){
  vec2 c = texture(tAO, vUv).rg; float s = c.r, w = 1.0;
  for(int i=-3;i<=3;i++){ if (i == 0) continue;
    vec2 t = texture(tAO, vUv + uDir*float(i)).rg;
    float k = exp(-float(i*i)*0.18) * exp(-abs(t.g - c.g) / (0.04*c.g + 0.05));
    s += t.r*k; w += k; }
  o = vec4(s/w, c.g, 0.0, 1.0);
}`;
/* compone escena + AO y limita la luminancia (evita luciérnagas en el bloom) */
const COMP = `
uniform sampler2D tColor, tAO; uniform float uAOMix;
void main(){
  vec3 c = texture(tColor, vUv).rgb;
  float a = mix(1.0, texture(tAO, vUv).r, uAOMix);
  c *= a;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  if (l > 14.0) c *= 14.0/l;
  o = vec4(max(c, 0.0), 1.0);
}`;
/* profundidad de campo: CoC = min(K*|1/z - 1/foco| + borde, max), recogida en ángulo áureo, bokeh ovalado */
const DOF = DEPTH + `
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
}`;
/* bloom: umbral suave + cadena de mips (13 tomas abajo, tienda arriba) */
const DOWN = `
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
}`;
const UP = `
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uW;
vec3 S(vec2 d){ return texture(tSrc, vUv + d*uTexel).rgb; }
void main(){
  vec3 c = (S(vec2(-1,1)) + S(vec2(1,1)) + S(vec2(-1,-1)) + S(vec2(1,-1)))*0.0625
         + (S(vec2(0,1)) + S(vec2(-1,0)) + S(vec2(1,0)) + S(vec2(0,-1)))*0.125 + S(vec2(0))*0.25;
  o = vec4(c*uW, 1.0);
}`;
/* pase final: lente, halación, curva fílmica, etalonaje, viñeta y grano */
const FINAL = `
uniform sampler2D tColor, tBloom; uniform vec2 uRes; uniform float uTime, uExposure, uBloom, uVig, uGrain, uLift;
uniform vec3 uTint; uniform vec2 uFx;   // distorsión, aberración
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
  if (uSharp > 0.0) {   // máscara de enfoque suave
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
}`;

export const LOOK = {   // valores por defecto; cada sala sobreescribe lo que necesite
  exposure: 1, bloom: .05, thr: [1.6, .8], vig: .18, grain: .045, lift: 1, tint: [1, 1, 1],
  ao: [.6, 1], aoMix: 1, dof: [6, 10, 9], edge: 6, fx: [.06, .0025],
};

export class Post {
  constructor(renderer, { mobile }) {
    this.r = renderer; this.mobile = mobile; this.look = { ...LOOK };
    const depthTexture = new THREE.DepthTexture(1, 1); depthTexture.type = THREE.FloatType;
    this.main = rt(1, 1, { samples: mobile ? 2 : 4, depthBuffer: true, depthTexture });
    this.proj = { value: new THREE.Vector4() }; this.edge = { value: 6 };
    const tDepth = { value: depthTexture };
    this.ao = new FS(AO, { tDepth, uProj: this.proj, uEdge: this.edge, uRes: { value: new THREE.Vector2() }, uAO: { value: new THREE.Vector2() } });
    this.aoB = new FS(AO_BLUR, { tAO: { value: null }, uDir: { value: new THREE.Vector2() } });
    this.comp = new FS(COMP, { tColor: { value: this.main.texture }, tAO: { value: null }, uAOMix: { value: 1 } });
    this.dof = new FS(DOF, { tDepth, uProj: this.proj, uEdge: this.edge, tColor: { value: null }, uRes: { value: new THREE.Vector2() }, uDof: { value: new THREE.Vector3() }, uN: { value: mobile ? 20 : 40 } });
    this.down = new FS(DOWN, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uFirst: { value: 0 }, uThr: { value: new THREE.Vector2() } });
    this.up = new FS(UP, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uW: { value: 1 } }, { blending: THREE.AdditiveBlending, transparent: true });
    this.fin = new FS(FINAL, {
      tColor: { value: null }, tBloom: { value: null }, uRes: { value: new THREE.Vector2() }, uTime: { value: 0 }, uExposure: { value: 1 }, uBloom: { value: .05 },
      uVig: { value: .18 }, uGrain: { value: .045 }, uLift: { value: 1 }, uTint: { value: new THREE.Vector3(1, 1, 1) }, uFx: { value: new THREE.Vector2() }, uSoft: { value: 1 }, uSharp: { value: 0 },
    });
    this.targets = [];
  }
  setSize(w, h, dpr) {
    const W = Math.round(w * dpr), H = Math.round(h * dpr); this.W = W; this.H = H;
    this.targets.forEach(t => t.dispose());
    this.main.setSize(W, H);
    this.aoA = rt(W / 2, H / 2); this.aoC = rt(W / 2, H / 2);
    this.compRT = rt(W, H); this.dofRT = rt(W, H);
    this.mips = []; let mw = W / 2, mh = H / 2;
    for (let i = 0; i < 6; i++) { this.mips.push(rt(mw, mh)); mw /= 2; mh /= 2; if (mw < 4 || mh < 4) break; }
    this.targets = [this.aoA, this.aoC, this.compRT, this.dofRT, ...this.mips];
  }
  render(scene, camera, t) {
    const r = this.r, L = this.look, s = this.H / 1080;
    const ty = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
    this.proj.value.set(ty * camera.aspect, ty, camera.near, camera.far);
    this.edge.value = L.edge * s;
    r.setRenderTarget(this.main); r.render(scene, camera);
    // AO
    const aoOn = L.aoMix > 0 && L.ao[1] > 0;
    if (aoOn) {
      this.ao.u.uRes.value.set(this.aoA.width, this.aoA.height); this.ao.u.uAO.value.set(L.ao[0], L.ao[1]); this.ao.render(r, this.aoA);
      this.aoB.u.tAO.value = this.aoA.texture; this.aoB.u.uDir.value.set(1 / this.aoA.width, 0); this.aoB.render(r, this.aoC);
      this.aoB.u.tAO.value = this.aoC.texture; this.aoB.u.uDir.value.set(0, 1 / this.aoA.height); this.aoB.render(r, this.aoA);
    }
    // sin AO no hace falta el pase de composición: se lee la escena directamente (un pase a pantalla completa menos)
    if (aoOn) { this.comp.u.tAO.value = this.aoA.texture; this.comp.u.uAOMix.value = L.aoMix; this.comp.render(r, this.compRT); }
    const base = aoOn ? this.compRT : this.main;
    // DOF
    const dofOn = L.dof[0] > 0 || L.edge > 0;   // sin desenfoque: se salta el pase entero
    if (dofOn) {
      this.dof.u.tColor.value = base.texture; this.dof.u.uRes.value.set(this.W, this.H);
      this.dof.u.uDof.value.set(L.dof[0] * s, L.dof[1], L.dof[2] * s); this.dof.render(r, this.dofRT);
    }
    const img = dofOn ? this.dofRT : base;
    // bloom
    let src = img;
    this.mips.forEach((m, i) => {
      this.down.u.tSrc.value = src.texture; this.down.u.uTexel.value.set(1 / src.width, 1 / src.height);
      this.down.u.uFirst.value = i === 0 ? 1 : 0; this.down.u.uThr.value.set(L.thr[0], L.thr[1]); this.down.render(r, m); src = m;
    });
    for (let i = this.mips.length - 2; i >= 0; i--) {
      const s2 = this.mips[i + 1]; this.up.u.tSrc.value = s2.texture; this.up.u.uTexel.value.set(1 / s2.width, 1 / s2.height); this.up.u.uW.value = .85;
      r.autoClear = false; this.up.render(r, this.mips[i]); r.autoClear = true;
    }
    // final
    const f = this.fin.u;
    f.tColor.value = img.texture; f.tBloom.value = this.mips[0].texture; f.uRes.value.set(this.W, this.H); f.uTime.value = t;
    f.uExposure.value = L.exposure; f.uBloom.value = L.bloom; f.uVig.value = L.vig; f.uGrain.value = L.grain; f.uLift.value = L.lift;
    f.uTint.value.set(...L.tint); f.uFx.value.set(L.fx[0], L.fx[1]); f.uSoft.value = L.soft ?? 1; f.uSharp.value = L.sharp ?? 0;
    this.fin.render(r, null);
  }
}
