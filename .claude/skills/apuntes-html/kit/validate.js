// Valida los archivos data/Tn.js de un curso. Uso: node validate.js CARPETA_CURSO [T1 T2 …]
const fs=require('fs'),vm=require('vm'),path=require('path');const C=path.resolve(process.argv[2]);
const ctx={DATA:{}};vm.createContext(ctx);
let ids=process.argv.slice(3);if(!ids.length){vm.runInContext(fs.readFileSync(C+'/curso.js','utf8')+';this.COURSE=COURSE',ctx);ids=ctx.COURSE.temas.map(t=>t.id)}
let fail=0;const all=new Set();
for(const T of ids){const n=T.slice(1).toLowerCase();try{vm.runInContext(fs.readFileSync(`${C}/data/${T}.js`,'utf8'),ctx)}catch(e){console.log(T,'NO ES JS VÁLIDO:',e.message);fail++;continue}
 const d=ctx.DATA[T];const bad=[];if(!d){console.log(T,'no define DATA.'+T);fail++;continue}
 const sid=new Set(d.sec.map(s=>s.id));d.sec.forEach(s=>{if(all.has(s.id))bad.push('id repetido '+s.id);all.add(s.id)});
 [...d.banco,...(d.oficial||[])].forEach((r,i)=>{if(!sid.has(r[0])||!Array.isArray(r[2])||r[2].length!==4||!(r[3]>=0&&r[3]<4)||!r[4])bad.push('pregunta '+i)});
 Object.keys(d.extra||{}).forEach(k=>{if(!sid.has(k))bad.push('extra '+k)});
 (d.glos||[]).forEach(g=>{if(!sid.has(g[2]))bad.push('glos '+g[0])});
 (d.des||[]).forEach(x=>{if(!sid.has(x.sec))bad.push('des')});
 (d.scen||[]).forEach(x=>{if(!sid.has(x.sec))bad.push('scen');x.cases.forEach(c=>{if(!(c[1]>=0&&c[1]<x.opts.length))bad.push('scen caso')})});
 const sl=new Set((d.slides||[]).map(s=>`t${n}_p${s[0]}`));Object.values(d.extra||{}).flat().forEach(b=>{if(b.k==='slide'&&!sl.has(b.img))bad.push('slide '+b.img);if(b.k==='quiz'&&!(b.a>=0&&b.a<b.o.length))bad.push('quiz')});
 if(!d.meta||!d.meta.ico||!d.meta.sub||!Array.isArray(d.meta.cae))bad.push('meta');
 const dist=[0,0,0,0];d.banco.forEach(r=>dist[r[3]]++);
 console.log(T,`apartados ${d.sec.length} · banco ${d.banco.length} · oficial ${(d.oficial||[]).length} · glos ${(d.glos||[]).length} · des ${(d.des||[]).length} · scen ${(d.scen||[]).length} · slides ${(d.slides||[]).length} · reparto respuestas ${dist}`,bad.length?'ERRORES: '+bad.join(', '):'OK');
 if(bad.length)fail++}
process.exit(fail?1:0);
