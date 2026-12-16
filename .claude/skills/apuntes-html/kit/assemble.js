/* ===== ensamblado de los datos de todos los temas (genérico) ===== */
const TEMAS=COURSE.temas;
const TMETA={},SEC=[],EXTRA={},BANCO_RAW=[],OFICIAL=[],GLOS=[],DESARROLLOS=[],SCEN=[];
TEMAS.forEach((t,k)=>{const d=DATA[t.id];TMETA[t.id]=Object.assign({},d.meta,{c:PAL.temas[k%PAL.temas.length]});
 d.sec.forEach(s=>{SEC.push({id:s.id,tema:t.id,t:s.t,h:s.h});EXTRA[s.id]=(d.extra[s.id]||[]).slice()});
 BANCO_RAW.push(...d.banco);OFICIAL.push(...(d.oficial||[]));GLOS.push(...d.glos);DESARROLLOS.push(...(d.des||[]));
 (d.scen||[]).forEach(x=>{const i=SCEN.length;SCEN.push(x);(EXTRA[x.sec]=EXTRA[x.sec]||[]).push({k:'widget',w:'scen'+i})});
});
