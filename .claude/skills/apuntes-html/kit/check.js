// Prueba la web en Chromium: recorre todas las vistas, hace un test con ayuda, entrega un simulacro y cuenta errores.
// Uso: node check.js /ruta/curso/index.html [carpeta_capturas]
const {chromium}=require('playwright');const path=require('path');
const html=path.resolve(process.argv[2]);const out=process.argv[3]||path.dirname(html)+'/.capturas';require('fs').mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts\.g/.test(m.text()))errs.push('CONSOLE '+m.text())});
await p.goto('file://'+html+'#/inicio');await p.waitForTimeout(900);await p.screenshot({path:out+'/inicio.png'});
const temas=await p.evaluate(()=>TEMAS.map(t=>t.id));
let empty=0;
for(const h of [...temas.map(t=>'#/temario/'+t),'#/tests','#/simulacros','#/casos','#/lab','#/glosario']){await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(450);
 empty+=await p.evaluate(()=>[...document.querySelectorAll('.wdg')].filter(w=>!w.innerHTML.trim()).length);
 if(h.startsWith('#/temario/'))await p.screenshot({path:out+'/'+h.split('/').pop()+'.png'})}
await p.screenshot({path:out+'/lab.png'});
await p.evaluate(()=>location.hash='#/tests');await p.waitForTimeout(300);await p.click('#start');await p.waitForTimeout(300);await p.click('[data-o="0"]');await p.click('[data-help]');await p.waitForTimeout(400);
await p.screenshot({path:out+'/test.png'});
await p.keyboard.press('Escape');await p.evaluate(()=>location.hash='#/simulacros');await p.waitForTimeout(300);await p.click('[data-ex="s1"]');await p.waitForTimeout(300);await p.click('#submit');await p.click('[data-ok]');await p.waitForTimeout(300);
await p.screenshot({path:out+'/simulacro.png'});
await p.evaluate(()=>{document.documentElement.dataset.theme='dark';location.hash='#/inicio'});await p.waitForTimeout(600);await p.screenshot({path:out+'/inicio-oscuro.png'});
const info=await p.evaluate(()=>({portada:[...document.querySelectorAll('.hstats div')].map(d=>d.textContent.trim()).join(' · '),glosario:GLOS.length,enlacesGlosario:document.querySelectorAll('.gl').length}));
console.log(JSON.stringify({...info,widgetsVacios:empty}));console.log(errs.join('\n')||'SIN ERRORES');console.log('Capturas en '+out);await b.close();process.exit(errs.length?1:0)})();
