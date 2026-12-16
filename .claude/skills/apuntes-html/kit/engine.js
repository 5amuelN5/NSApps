{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const strip=h=>h.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&[a-z#0-9]+;/g,' ').replace(/\s+/g,' ').trim();
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmt=n=>(Math.round(n*100)/100).toLocaleString('es-ES');
const L='ABCD';
const SECMAP=Object.fromEntries(SEC.map(s=>[s.id,s]));
const TM=Object.fromEntries(TEMAS.map(t=>[t.id,t]));
const col=t=>TMETA[t].c;
const secsOf=t=>SEC.filter(s=>s.tema===t);
const secNum=id=>{const s=SECMAP[id];return TM[s.tema].n.replace('Tema ','')+'.'+(secsOf(s.tema).indexOf(s)+1)};
const P=COURSE.prefix+'-';
/*@@WIDGETS@@*/
(typeof CUSTOM_PLACE!=='undefined'?CUSTOM_PLACE:[]).forEach(([w,t,res])=>{let id=null;for(const re of res){const s=SEC.find(s=>s.tema===t&&re.test(s.id+' '+s.t));if(s){id=s.id;break}}id=id||(SEC.find(s=>s.tema===t)||SEC[0]).id;(EXTRA[id]=EXTRA[id]||[]).push({k:'widget',w})});

/* ---------- pool ---------- */
const POOL=[];
const mk=(id,r,src)=>({id,sec:r[0],tema:SECMAP[r[0]].tema,q:r[1],o:r[2],a:r[3],e:r[4],src});
BANCO_RAW.forEach((r,i)=>POOL.push(mk('b'+i,r,'Banco')));
OFICIAL.forEach((r,i)=>POOL.push(mk('of'+i,r,'Oficial')));
const bySec=id=>POOL.filter(p=>p.sec===id);
const byTema=id=>POOL.filter(p=>p.tema===id);
const NSLIDES=Object.values(EXTRA).flat().filter(b=>b.k==='slide').length;
const NWID=Object.values(EXTRA).flat().filter(b=>b.k==='widget').length;

/* ---------- simulacros fijos (misma selección siempre, sin repetir preguntas entre ellos) ---------- */
const W_EXAM=COURSE.pesos||Object.fromEntries(TEMAS.map(t=>[t.id,1/TEMAS.length]));
const rng=seed=>()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296};
const sShuffle=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SIM_N=COURSE.simN||30;
const SIMBASE={};TEMAS.forEach((t,k)=>SIMBASE[t.id]=sShuffle(POOL.filter(p=>p.tema===t.id&&p.src==='Banco'),rng(97+k*31)));
function buildSim(k){const out=[];TEMAS.forEach(t=>{const g=SIMBASE[t.id],take=Math.round(SIM_N*W_EXAM[t.id]);for(let i=0;i<take&&i<g.length;i++)out.push(g[(k*take+i)%g.length])});return sShuffle(out,rng(500+k)).slice(0,SIM_N)}
const EXAMENES=[];
if(OFICIAL.length)EXAMENES.push({id:'of',titulo:'Preguntas de ejemplo del profesor',sub:COURSE.oficialSub||'Las preguntas de ejemplo de examen que trae el material del profesor.',oficial:true,qs:POOL.filter(p=>p.src==='Oficial')});
Array.from({length:COURSE.nSim||4},(_,i)=>i+1).forEach(k=>EXAMENES.push({id:'s'+k,titulo:'Simulacro '+k,sub:`${SIM_N} preguntas repartidas como en «Como el examen»: ${TEMAS.slice().sort((a,b)=>W_EXAM[b.id]-W_EXAM[a.id]).map(t=>`${t.corto} ${Math.round(W_EXAM[t.id]*100)} %`).join(', ')}.`,qs:buildSim(k-1)}));

/* ---------- estado persistente ---------- */
let stats=store.get(P+'stats',{});
let read=new Set(store.get(P+'read',[]));
const saveRead=()=>store.set(P+'read',[...read]);
const record=(id,ok)=>{const s=stats[id]||{ok:0,ko:0};ok?s.ok++:s.ko++;s.last=ok?1:0;stats[id]=s;store.set(P+'stats',stats);gstat()};
function temaAcc(t){let ok=0,tot=0,seen=0;byTema(t).forEach(p=>{const s=stats[p.id];if(s){seen++;ok+=s.ok;tot+=s.ok+s.ko}});return {pc:tot?Math.round(ok/tot*100):null,seen,n:byTema(t).length}}
function gstat(){const v=Object.values(stats);const ok=v.reduce((a,s)=>a+s.ok,0),t=v.reduce((a,s)=>a+s.ok+s.ko,0);const el=$('#gstat');if(el)el.textContent=t?`${t} respuesta${t===1?'':'s'} registrada${t===1?'':'s'} · ${Math.round(ok/t*100)} % de acierto global · ${POOL.length} preguntas en el banco`:`${POOL.length} preguntas con explicación y ayuda del temario en cada una.`}
const PENS=[[0,'Sin penalización'],[.25,'Fallo −¼'],[1/3,'Fallo −⅓']];
const penTxt=p=>p===0?'los fallos no restan':p===.25?'cada fallo resta ¼ de acierto':'cada fallo resta ⅓ de acierto';

/* ---------- tema claro/oscuro ---------- */
const root=document.documentElement;
function setTheme(t){root.dataset.theme=t;$('#themebtn').textContent=t==='dark'?'☀️':'🌙';store.set(P+'theme',t)}
setTheme(store.get(P+'theme',matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('#themebtn').onclick=()=>setTheme(root.dataset.theme==='dark'?'light':'dark');

/* ---------- toast y confeti ---------- */
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=$('#confetti'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=PAL.confeti;const Pp=Array.from({length:150},()=>({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*13-4,s:Math.random()*7+4,c:cols[Math.random()*cols.length|0],r:Math.random()*6,vr:(Math.random()-.5)*.3}));let f=0;(function loop(){x.clearRect(0,0,c.width,c.height);Pp.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(++f<170)requestAnimationFrame(loop);else x.clearRect(0,0,c.width,c.height)})()}

/* ---------- capas (drawer, modal, lightbox, paleta) ---------- */
const layers=[];
function layer(html,cls,onClose){const scrim=document.createElement('div');scrim.className='scrim';const el=document.createElement('div');el.className=cls;el.innerHTML=html;$('#overlay').append(scrim,el);const Ly={el,scrim,onClose};layers.push(Ly);scrim.onclick=()=>closeTop();document.body.style.overflow='hidden';return el}
function closeTop(){const Ly=layers.pop();if(!Ly)return;Ly.el.remove();Ly.scrim.remove();Ly.onClose&&Ly.onClose();if(!layers.length)document.body.style.overflow=''}
function closeAll(){while(layers.length)closeTop()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&layers.length){e.preventDefault();closeTop()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPal()}});
function openModal(title,body,buttons){const el=layer(`<div class="mbox" role="dialog" aria-modal="true"><button class="xbtn" data-x aria-label="Cerrar">✕</button><h3>${title}</h3><div>${body}</div><div class="row" style="justify-content:flex-end;margin-top:1rem">${buttons||'<button class="btn pri" data-x>Entendido</button>'}</div></div>`,'modal');el.addEventListener('click',e=>{if(e.target===el||e.target.closest('[data-x]'))closeTop()});$('.btn.pri',el)?.focus();return el}
function ask(title,text,okText,cb){const el=openModal(title,`<p>${text}</p>`,`<button class="btn" data-x>Cancelar</button><button class="btn pri" data-ok>${okText}</button>`);$('[data-ok]',el).onclick=()=>{closeTop();cb()}}
function openLB(k,cap){const el=layer(`<button class="xbtn" data-x aria-label="Cerrar">✕</button><img src="${IMG[k]}" alt="${esc(cap)}"><p>${cap}</p>`,'lb');el.onclick=e=>{if(e.target.tagName!=='IMG')closeTop()}}
function openDrawer(secId){const s=SECMAP[secId],t=s.tema;const el=layer(`<div class="dh" style="--c:${col(t)}"><button class="xbtn" data-x aria-label="Cerrar">✕</button><span class="tag" style="--c:${col(t)}">${TMETA[t].ico} ${TM[t].n} · ${secNum(secId)}</span><h3>${s.t}</h3></div><div class="db2" style="--c:${col(t)}">${secBody(s,true)}</div><div class="df"><button class="btn" data-goto>Abrir en el temario</button><button class="btn pri" data-x>Volver</button></div>`,'drawer');el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');initBlocks(el);linkGlossary($('.db2 .prose',el));el.addEventListener('click',e=>{if(e.target.closest('[data-x]'))closeTop();if(e.target.closest('[data-goto]')){closeAll();location.hash=`#/temario/${t}/${secId}`}});$('[data-x]',el).focus()}

/* ayuda en panel lateral: el test se desplaza a la izquierda y el temario aparece a la derecha */
function openHelp(secId){if(innerWidth<900){openDrawer(secId);return}
 let el=$('#helpside');if(el&&el.dataset.sec===secId){closeHelp();return}
 if(!el){el=document.createElement('aside');el.id='helpside';el.className='helpside';el.setAttribute('aria-label','Temario de ayuda');document.body.append(el)}
 const s=SECMAP[secId],t=s.tema;el.dataset.sec=secId;el.style.setProperty('--c',col(t));
 el.innerHTML=`<div class="dh"><button class="xbtn" data-hx aria-label="Cerrar el temario">✕</button><span class="tag" style="--c:${col(t)}">${TMETA[t].ico} ${TM[t].n} · ${secNum(secId)}</span><h3>${s.t}</h3></div><div class="db2">${secBody(s,true)}</div><div class="df"><span class="hint">Puedes seguir respondiendo</span><button class="btn sm" data-goto>Abrir en el temario</button><button class="btn sm pri" data-hx>Cerrar</button></div>`;
 initBlocks(el);linkGlossary($('.db2 .prose',el));
 el.onclick=e=>{if(e.target.closest('[data-hx]'))closeHelp();if(e.target.closest('[data-goto]')){closeHelp();location.hash=`#/temario/${t}/${secId}`}};
 document.body.classList.add('split');syncHelpBtns()}
function closeHelp(){$('#helpside')?.remove();document.body.classList.remove('split');syncHelpBtns()}
function syncHelpBtns(){const cur=$('#helpside')?.dataset.sec;$$('[data-help]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.help===cur))}
addEventListener('resize',()=>{if(innerWidth<900&&$('#helpside'))closeHelp()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!layers.length&&$('#helpside'))closeHelp()});

/* ---------- bloques ---------- */
const slideCap=k=>{const m=k.match(/t(\d)_p0*(\d+)/);return m?`Tema ${m[1]} · diap. ${m[2]}`:'Diapositiva'};
function blk(b){
 switch(b.k){
 case'slide':return IMG[b.img]?`<figure class="slide" data-lb="${b.img}" data-cap="${esc(b.cap)}" tabindex="0"><img src="${IMG[b.img]}" loading="lazy" alt="${esc(b.cap)}"><span class="zoom">⤢</span><figcaption><span class="tag">📽 ${slideCap(b.img)}</span><span>${b.cap}</span></figcaption></figure>`:'';
 case'clave':return `<div class="callout"><span class="ch">🔑 Idea clave</span>${b.h}</div>`;
 case'trampa':return `<div class="callout trampa"><span class="ch">⚠️ Ojo en el examen</span>${b.h}</div>`;
 case'ejemplo':return `<div class="ejemplo"><div class="eh">💡 <span>${b.t}</span><i style="margin-left:auto">Ejemplo</i></div><div class="eb">${b.h}</div></div>`;
 case'cards':return `<div class="bcards">${b.items.map(([i,t,h])=>`<div class="bcard"><div class="bi">${i}</div><b>${t}</b><div>${h}</div></div>`).join('')}</div>`;
 case'compare':return `<div class="cmp">${b.cols.map(([t,h])=>`<div><b class="ct">${t}</b><div>${h}</div></div>`).join('')}</div>`;
 case'steps':return `<div class="flow">${b.items.map(([t,h])=>`<div><b>${t}</b>${h}</div>`).join('')}</div>`;
 case'timeline':return `<div class="tline">${b.items.map(([f,t,h])=>`<div><span class="f">${f}</span><b>${t}</b><div>${h}</div></div>`).join('')}</div>`;
 case'flip':return `<div class="flips">${b.items.map(([a,z])=>`<button class="flipc" aria-label="Tarjeta: ${esc(strip(a))}. Pulsa para girar"><div class="in"><div class="fa">${a}<small>↻ Pulsa para girar</small></div><div class="fb">${z}</div></div></button>`).join('')}</div>`;
 case'quiz':return `<div class="iq" data-a="${b.a}"><div class="qh">✍️ Ponte a prueba</div><div class="qq">${b.q}</div>${b.o.map((o,i)=>`<button class="o" data-i="${i}">${L[i]}. ${o}</button>`).join('')}<div class="fe" hidden>${b.e}</div></div>`;
 case'mnemo':return `<div class="mnemo">${b.w.map(([l,r,h])=>`<button><div class="L">${l}</div><div class="R">${l}${r}</div><div class="H">${h}</div></button>`).join('')}</div>`;
 case'widget':return `<div class="wdg" data-w="${b.w}"></div>`;
 }return ''}
function secBody(s,inDrawer){return `<div class="prose">${s.h}</div>${(EXTRA[s.id]||[]).filter(b=>!(inDrawer&&b.k==='quiz')).map(blk).join('')}`}
function initBlocks(r){
 $$('.wdg[data-w]',r).forEach(el=>{if(!el.dataset.init){el.dataset.init=1;const w=el.dataset.w;if(w.startsWith('scen')){const x=SCEN[+w.slice(4)];x&&scen(el,'🧩 '+x.title,x.desc,x.opts,x.cases)}else WIDGETS[w]&&WIDGETS[w](el)}});
}
document.addEventListener('click',e=>{
 const f=e.target.closest('.flipc');if(f){f.classList.toggle('on');return}
 const sl=e.target.closest('.slide[data-lb]');if(sl){openLB(sl.dataset.lb,sl.dataset.cap);return}
 const o=e.target.closest('.iq .o');if(o){const q=o.closest('.iq'),a=+q.dataset.a,i=+o.dataset.i;$$('.o',q).forEach((b,k)=>{b.disabled=true;if(k===a)b.classList.add('ok')});if(i!==a)o.classList.add('ko');const fe=$('.fe',q);fe.hidden=false;fe.innerHTML=(i===a?'<b class="ok">¡Correcto!</b> ':'<b class="ko">No.</b> ')+fe.innerHTML;return}
 const m=e.target.closest('.mnemo button');if(m){m.classList.toggle('on');return}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.slide[data-lb]'))openLB(e.target.dataset.lb,e.target.dataset.cap)});

/* glosario enlazado en el texto */
const GLX=GLOS.map(([t,d])=>{const k=t.split(' / ')[0].replace(/\s*\(.*\)\s*$/,'');return {k,d,re:new RegExp('(^|[^\\wÁÉÍÓÚáéíóúñÑ])('+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![\\wÁÉÍÓÚáéíóúñÑ])')}}).filter(g=>g.k.length>=2&&(g.k.length<=6||/^[A-Z]/.test(g.k)&&g.k.split(' ').length<=3));
function linkGlossary(el){if(!el)return;const used=new Set();const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.gl,code,table th,h4')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(nd=>{for(const g of GLX){if(used.has(g.k))continue;const m=nd.data.match(g.re);if(!m)continue;const i=m.index+m[1].length;const r=document.createRange();r.setStart(nd,i);r.setEnd(nd,i+g.k.length);const sp=document.createElement('span');sp.className='gl';sp.tabIndex=0;sp.dataset.tip=g.d;try{r.surroundContents(sp);used.add(g.k)}catch(e){}break}})}

/* ---------- WIDGETS ---------- */
const head=(t,d,sc)=>`<div class="wh"><b>${t}</b>${sc?`<span class="score">${sc}</span>`:''}</div><p class="wd">${d}</p>`;
const WIDGETS={
 ...(typeof CUSTOM_WIDGETS!=="undefined"?CUSTOM_WIDGETS:{})
};
function scen(el,title,desc,opts,cases){
 let i=0,res=[],order=shuffle(cases.map((_,k)=>k));
 const draw=()=>{if(i>=order.length){const ok=res.filter(Boolean).length;el.innerHTML=head(title,desc,`${ok} / ${cases.length}`)+`<div class="verdict ${ok>=cases.length-1?'g':ok>=cases.length/2?'y':'r'}"><span class="vb">${ok}/${cases.length}</span><span>${ok===cases.length?'¡Perfecto!':ok>=cases.length/2?'Bien, repasa los fallos.':'Vuelve a la teoría y repite.'}</span></div><div class="row" style="margin-top:.8rem"><button class="btn sm pri" data-rs>↺ Otra ronda</button></div>`;if(ok===cases.length)confetti();return}
  const c=cases[order[i]];el.innerHTML=head(title,desc,`${i+1} / ${cases.length}`)+`<div class="scen"><div class="sq">${c[0]}</div><div class="so">${opts.map((o,k)=>`<button data-k="${k}">${o}</button>`).join('')}</div><div class="sf"></div><div class="sdots">${order.map((_,k)=>`<i class="${k<i?(res[k]?'ok':'ko'):k===i?'cur':''}"></i>`).join('')}</div></div>`};
 el.addEventListener('click',e=>{if(e.target.closest('[data-rs]')){i=0;res=[];order=shuffle(order);draw();return}if(e.target.closest('[data-nx]')){i++;draw();return}const b=e.target.closest('.so button');if(!b||b.disabled)return;const c=cases[order[i]],k=+b.dataset.k,ok=k===c[1];res[i]=ok;$$('.so button',el).forEach(x=>{x.disabled=true;if(+x.dataset.k===c[1])x.classList.add('ok')});if(!ok)b.classList.add('ko');$('.sf',el).innerHTML=`${ok?'<b class="ok">Correcto.</b>':'<b class="ko">No.</b> Era «'+opts[c[1]]+'».'} ${c[2]} <button class="btn sm" data-nx style="margin-left:.4rem">${i<order.length-1?'Siguiente →':'Ver resultado'}</button>`});
 draw()}

/* ---------- anillos ---------- */
function ring(pc,c,size=52,label){const r=size/2-5,C=2*Math.PI*r;return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--line2)" stroke-width="5"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pc/100)}" transform="rotate(-90 ${size/2} ${size/2})"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" ${label&&!/\d/.test(label)?'style="font-size:16px"':''}>${label??Math.round(pc)+'%'}</text></svg>`}
const readPc=t=>{const ss=secsOf(t);return ss.filter(s=>read.has(s.id)).length/ss.length*100};

/* =================== INICIO =================== */
let calc=store.get(P+'calc',{n:30,ok:20,ko:6,pen:1/3});if(calc.cas===undefined)calc.cas=5;
const START=TEMAS.find(t=>t.prio)||TEMAS[0];
function renderHome(){
 const v=$('#v-inicio');const NT=TEMAS.length;const pts=TEMAS.map((t,i)=>{const a=-Math.PI/2+i*2*Math.PI/NT;return {t,x:200+150*Math.cos(a),y:200+150*Math.sin(a)}});
 const nOf=OFICIAL.length;
 v.innerHTML=`<div class="hero"><div class="hero-in"><div>
 <span class="eyebrow"><span class="dot"></span>${COURSE.codigo} · ${COURSE.uni} · Preparador del examen final</span>
 <h1>${COURSE.tituloHtml}</h1>
 <p class="lead">${COURSE.lead||`Los ${TEMAS.length} temas con diapositivas de clase, ejemplos, ideas clave y simuladores; ${POOL.length} preguntas tipo test con ayuda del temario${nOf?`, ${nOf} de ellas sacadas de los ejemplos de examen del profesor,`:''} y simulacros cronometrados.`}</p>
 <div class="hcta"><a class="btn pri lg" href="#/temario/${START.id}">${TMETA[START.id].ico} Empezar por ${START.corto}</a><a class="btn lg" href="#/simulacros">📝 Hacer un simulacro</a></div>
 <div class="hstats"><div><b>${POOL.length}</b>preguntas</div><div><b>${EXAMENES.length}</b>simulacros</div><div><b>${NSLIDES}</b>diapositivas</div><div><b>${SEC.length}</b>apartados</div></div>
 </div><div class="orbitwrap"><svg viewBox="0 0 400 400" role="img" aria-label="Los temas de la asignatura"><defs><linearGradient id="og" x1="0" x2="1"><stop offset="0" style="stop-color:var(--g1)"/><stop offset=".5" style="stop-color:var(--g2)"/><stop offset="1" style="stop-color:var(--g3)"/></linearGradient><radialGradient id="cg"><stop offset="0" style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--h2)"/></radialGradient></defs>
 <circle class="orb-ring" cx="200" cy="200" r="150"/><circle class="orb-ring" cx="200" cy="200" r="98" stroke-dasharray="3 7"/><circle class="orb-flow" cx="200" cy="200" r="150"/>
 <g class="orb-core"><circle cx="200" cy="200" r="66" fill="url(#cg)" style="stroke:var(--g1);stroke-opacity:.5"/><path d="M232 184a34 34 0 1 0 2 26" fill="none" style="stroke:var(--g1)" stroke-width="2.5" opacity=".55"/><path d="M236 172v14h-14" fill="none" style="stroke:var(--g1)" stroke-width="2.5" opacity=".55"/><text class="big" x="200" y="205" text-anchor="middle">${COURSE.nucleo}</text><text x="200" y="224" text-anchor="middle">${TEMAS.length} TEMAS</text></g>
 <g class="orb-planets">${pts.map(p=>`<g class="planet" data-t="${p.t.id}" tabindex="0" role="link" aria-label="${p.t.n}: ${p.t.t}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><g class="counter"><circle class="bod" r="25" fill="${col(p.t.id)}" stroke="rgba(255,255,255,.55)" stroke-width="2"/><text text-anchor="middle" dy="7">${TMETA[p.t.id].ico}</text></g></g>`).join('')}</g></svg><div class="orb-label" id="orbl">Elige un tema: cada planeta abre el suyo</div></div></div></div>
 <div class="wrap">
 <div class="sechead"><h2>Cómo es el examen</h2><span>${COURSE.examen.fuente}</span></div>
 <div class="card fmt"><b style="font-family:var(--fd);font-size:1.05rem">${COURSE.examen.titulo}</b>${COURSE.examen.partes?`<div class="fbar">${COURSE.examen.partes.map(([l,p,h],i)=>`<a href="${h}" style="flex:${p};display:flex;flex-direction:column;justify-content:center;padding:0 .9rem;color:#fff;text-decoration:none;background:linear-gradient(135deg,${PAL.nav[i===0?1:3]},color-mix(in srgb,${PAL.nav[i===0?1:3]} 60%,var(--h1)))"><b>${p} %</b><span>${l}</span></a>`).join('')}</div><div class="note" style="margin-top:-.2rem">${COURSE.examen.temasLabel||'Reparto de las preguntas tipo test por temas:'}</div>`:''}<div class="fbar">${TEMAS.map(t=>`<div style="flex:${W_EXAM[t.id]*100};background:linear-gradient(135deg,${col(t.id)},color-mix(in srgb,${col(t.id)} 60%,var(--h1)))"><b>${TMETA[t.id].ico} ${Math.round(W_EXAM[t.id]*100)} %</b><span>${t.t}</span></div>`).join('')}</div>
 <div class="row note"><span>${COURSE.examen.reparto}</span></div>
 <div class="fnotes">${COURSE.examen.notas.map(([h,x])=>`<div><b>${h}</b>${typeof x==='function'?x(nOf):x}</div>`).join('')}</div></div>
 <div class="grid g2" style="margin-top:1rem">
  <div class="card calc"><div><b style="font-family:var(--fd);font-size:1.1rem">🧮 Calculadora de nota</b>
   <div class="rng"><label>Preguntas del test <b data-o="n"></b></label><input type="range" min="10" max="60" data-c="n"></div>
   <div class="rng"><label>Aciertos <b data-o="ok"></b></label><input type="range" min="0" max="60" data-c="ok"></div>
   <div class="rng"><label>Fallos <b data-o="ko"></b></label><input type="range" min="0" max="60" data-c="ko"></div>${COURSE.examen&&COURSE.examen.partes?`<div class="rng"><label>Nota de los casos <b data-o="cas"></b></label><input type="range" min="0" max="10" step="0.5" data-c="cas"></div>`:''}
   <div class="field"><label>Penalización por fallo</label><div class="seg" id="cpen">${PENS.map(([p,l])=>`<button data-cp="${p}" aria-pressed="${Math.abs(calc.pen-p)<1e-6}">${l}</button>`).join('')}</div></div></div>
   <div class="gauge" id="gauge"></div></div>
  <div style="display:grid;gap:1rem;align-content:start">
   <div class="card cd" id="cd"></div>
   <div class="card" style="padding:1.2rem 1.3rem"><b style="font-family:var(--fd);font-size:1.05rem">🗺️ Plan sugerido</b><ol style="margin:.5rem 0 0;padding-left:1.2rem;font-size:.9rem">${COURSE.plan.map(x=>`<li>${x}</li>`).join('')}</ol></div>
  </div></div>
 <div class="sechead"><h2>Tu progreso</h2><span>Lectura de apartados y acierto en test</span></div>
 <div class="grid">${TEMAS.map(t=>{const a=temaAcc(t.id),rp=readPc(t.id);return `<a class="prow" style="--c:${col(t.id)};text-decoration:none;color:inherit" href="#/temario/${t.id}">${ring(rp,col(t.id))}<div><h4>${TMETA[t.id].ico} ${t.n} · ${t.t} ${t.prio?'<span class="tag hot">El más extenso</span>':''}</h4><div class="pb"><i style="width:${a.pc??0}%"></i></div><small>${secsOf(t.id).filter(s=>read.has(s.id)).length}/${secsOf(t.id).length} apartados leídos · ${a.pc===null?'sin respuestas aún':a.pc+' % de acierto en '+a.seen+' preguntas'}</small></div><span class="btn sm">Abrir →</span></a>`}).join('')}</div>
 <div class="sechead"><h2>Explora</h2></div>
 <div class="grid g3">${[['#/temario','📚','Temario',`${TEMAS.length} temas y ${SEC.length} apartados con diapositivas, ejemplos, ideas clave y trampas de examen.`,PAL.nav[0]],['#/tests','🎯','Tests','Elige temas y apartados, con ayuda del temario en cada pregunta.',PAL.nav[1]],['#/simulacros','📝','Simulacros',`${EXAMENES.length} simulacros fijos + examen aleatorio, con cronómetro.`,PAL.nav[2]],...(CASOS.length?[['#/casos','💼','Casos prácticos',`${CASOS.length} casos resueltos como los del examen, con examen de casos cronometrado y autocorrección.`,PAL.nav[3]]]:[]),['#/lab','🧪','Laboratorio',`${Object.keys(WIDGETS).length+SCEN.length} simuladores interactivos${COURSE.labCorto?': '+COURSE.labCorto:''}, clasificadores y flashcards.`,PAL.nav[3]],['#/glosario','🔤','Glosario',GLOS.length+' términos enlazados con el temario.',PAL.nav[4]]].map(([h,i,t,p,c])=>`<a class="navcard" href="${h}" style="--c:${c}"><span class="nic">${i}</span><h3>${t}</h3><p>${p}</p><span class="go">Abrir →</span></a>`).join('')}</div>
 </div><div class="foot">${COURSE.pie}</div>`;
 drawCalc();drawCD();
 $$('.planet',v).forEach(p=>{const t=TM[p.dataset.t];p.onmouseenter=p.onfocus=()=>$('#orbl').textContent=`${TMETA[t.id].ico} ${t.n} · ${t.t}`;p.onclick=()=>location.hash='#/temario/'+t.id;p.onkeydown=e=>{if(e.key==='Enter')location.hash='#/temario/'+t.id}});
 v.oninput=e=>{const k=e.target.dataset.c;if(!k)return;calc[k]=+e.target.value;drawCalc()};
 $('#cpen').onclick=e=>{const b=e.target.closest('[data-cp]');if(!b)return;calc.pen=+b.dataset.cp;$$('#cpen button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawCalc()};
}
function drawCalc(){const c=calc;c.ok=Math.min(c.ok,c.n);c.ko=Math.min(c.ko,c.n-c.ok);store.set(P+'calc',c);$$('[data-c]').forEach(i=>{if(i.dataset.c==='ok'||i.dataset.c==='ko')i.max=c.n;i.value=c[i.dataset.c]});$$('[data-o]').forEach(o=>o.textContent=fmt(c[o.dataset.o]));const net=Math.max(0,c.ok-c.ko*c.pen),notaT=net/c.n*10;const PT=COURSE.examen&&COURSE.examen.partes;const nota=PT?notaT*PT[0][1]/100+(c.cas??5)*PT[1][1]/100:notaT;const needOk=Math.ceil(c.n/2+c.ko*c.pen);
 $('#gauge').innerHTML=`<div style="position:relative;width:150px;margin:0 auto">${ring(nota*10,nota>=5?'var(--ok)':'var(--bad)',150,'')}<div class="big" style="position:absolute;inset:0;display:grid;place-items:center;font-size:2.7rem;color:${nota>=5?'var(--ok)':'var(--bad)'}">${fmt(nota)}</div></div>${PT?`<div class="msg">Test <b>${fmt(notaT)}</b> × ${PT[0][1]} % + casos <b>${fmt(c.cas??5)}</b> × ${PT[1][1]} % = nota final</div><div class="msg">${fmt(net)} aciertos netos de ${c.n} en el test · ${c.n-c.ok-c.ko} en blanco</div>`:`<div class="msg">${fmt(net)} aciertos netos de ${c.n} · ${c.n-c.ok-c.ko} en blanco</div><div class="msg">Con ${c.ko} fallos necesitas <b>${needOk>c.n-c.ko?'más preguntas de las que quedan':needOk+' aciertos'}</b> para el 5.</div>`}`}
function drawCD(){const d=store.get(P+'date','');const el=$('#cd');let txt='<span class="note">Elige la fecha del examen para ver la cuenta atrás.</span>';if(d){const days=Math.ceil((new Date(d+'T09:00')-new Date())/864e5);txt=days>0?`<span class="num">${days}</span><span><b>día${days===1?'':'s'}</b> para el examen<br><span class="note">${new Date(d+'T12:00').toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})}</span></span>`:days===0?'<span class="num">¡Hoy!</span><span>Mucha suerte 🍀</span>':'<span class="note">La fecha ya ha pasado.</span>'}el.innerHTML=`<b style="font-family:var(--fd);font-size:1.05rem;width:100%">⏳ Cuenta atrás</b>${txt}<input type="date" value="${d}" aria-label="Fecha del examen" style="margin-left:auto">`;$('input',el).onchange=e=>{store.set(P+'date',e.target.value);drawCD()}}

/* =================== TEMARIO =================== */
let curT=null,spy=null;
const temaNote=Object.fromEntries(TEMAS.map(t=>[t.id,TMETA[t.id].nota||'']));
function renderTemario(t,sid){
 if(!TM[t])t=TEMAS[0].id;
 const v=$('#v-temario');const c=col(t),m=TMETA[t],tm=TM[t],ss=secsOf(t),i=TEMAS.findIndex(x=>x.id===t);
 if(curT!==t){
 curT=t;
 const nOfT=byTema(t).filter(p=>p.src==='Oficial').length;
 v.innerHTML=`<div class="wrap"><div class="tlayout"><aside class="side"><button class="tsearch" data-pal>🔎 Buscar en el temario… <kbd style="margin-left:auto;font-size:.68rem;font-family:var(--fm)">Ctrl K</kbd></button><nav class="tlist">${TEMAS.map(x=>`<a class="titem ${x.id===t?'on':''}" style="--c:${col(x.id)}" href="#/temario/${x.id}">${ring(readPc(x.id),col(x.id),40,TMETA[x.id].ico)}<span class="tx"><b>${x.n}</b><small>${x.t}</small></span></a>`).join('')}</nav>
 <div class="toc"><h5>En este tema</h5>${ss.map(s=>`<a href="#/temario/${t}/${s.id}" data-sec="${s.id}" class="${read.has(s.id)?'read':''}"><span class="ck">✓</span><span>${secNum(s.id)} ${s.t}</span></a>`).join('')}</div></aside>
 <div class="tmain" style="--c:${c}">
 <div class="thead view-enter" style="--c:${c}"><span class="big">${m.ico}</span><span class="tg">${tm.n} · ${ss.length} apartados</span><h1>${tm.t}</h1><p>${m.sub}. ${temaNote[t]}</p><div class="pills">${tm.prio?'<span class="hot">🔥 El tema más extenso</span>':''}${nOfT?`<span>⭐ ${nOfT} preguntas del profesor</span>`:''}<span>🎯 ${byTema(t).length} preguntas</span>${(n=>n?`<span>📽 ${n} diapositivas</span>`:'')(ss.reduce((a,s)=>a+(EXTRA[s.id]||[]).filter(b=>b.k==='slide').length,0))}<span>🧪 ${ss.reduce((a,s)=>a+(EXTRA[s.id]||[]).filter(b=>b.k==='widget'||b.k==='quiz').length,0)} interactivos</span></div></div>
 <div class="cae"><h3>🎯 Lo que más cae</h3><ul>${m.cae.map(x=>`<li>${x}</li>`).join('')}</ul><div class="row" style="margin-top:.8rem"><button class="btn sm pri" data-ptema="${t}">Test de este tema (${byTema(t).length})</button></div></div>
 ${ss.map(s=>`<article class="tsec" id="sec-${s.id}"><header><span class="num">${secNum(s.id)}</span><h2>${s.t}</h2><div class="acts"><button class="btn sm markbtn" data-mark="${s.id}" aria-pressed="${read.has(s.id)}">${read.has(s.id)?'✓ Leído':'Marcar leído'}</button><button class="btn sm" data-psec="${s.id}">🎯 Practicar (${bySec(s.id).length})</button></div></header><div class="body">${secBody(s)}</div></article>`).join('')}
 <div class="row" style="justify-content:space-between;margin-top:2rem">${i>0?`<a class="btn" href="#/temario/${TEMAS[i-1].id}">← ${TEMAS[i-1].n} · ${TEMAS[i-1].t}</a>`:'<span></span>'}${i<TEMAS.length-1?`<a class="btn pri" href="#/temario/${TEMAS[i+1].id}">${TEMAS[i+1].n} · ${TEMAS[i+1].t} →</a>`:`<a class="btn pri" href="#/simulacros">Ir a los simulacros →</a>`}</div>
 </div></div></div>`;
 initBlocks(v);$$('.tsec .prose',v).forEach(linkGlossary);
 spy&&spy.disconnect();spy=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const id=e.target.id.slice(4);$$('.toc a',v).forEach(a=>a.classList.toggle('cur',a.dataset.sec===id))}})},{rootMargin:'-20% 0px -70% 0px'});$$('.tsec',v).forEach(s=>spy.observe(s));
 if(!sid)window.scrollTo(0,0);
 }
 if(sid)setTimeout(()=>{const el=document.getElementById('sec-'+sid);if(el){el.scrollIntoView({block:'start'});el.animate([{boxShadow:`0 0 0 3px ${c}`},{boxShadow:'0 0 0 0 transparent'}],{duration:1400})}},40);
}
$('#v-temario').addEventListener('click',e=>{
 const mk2=e.target.closest('[data-mark]');if(mk2){const id=mk2.dataset.mark;read.has(id)?read.delete(id):read.add(id);saveRead();const on=read.has(id);mk2.setAttribute('aria-pressed',on);mk2.textContent=on?'✓ Leído':'Marcar leído';$(`.toc a[data-sec="${id}"]`)?.classList.toggle('read',on);const t=SECMAP[id].tema;const ti=$(`.titem[href="#/temario/${t}"] svg`);if(ti)ti.outerHTML=ring(readPc(t),col(t),40,TMETA[t].ico);if(on){toast('✓ Apartado marcado como leído');if(readPc(t)===100){toast(`🎉 ¡${TM[t].n} completo!`);confetti()}}return}
 const ps=e.target.closest('[data-psec]');if(ps){startQuick({secs:[ps.dataset.psec]});return}
 const pt=e.target.closest('[data-ptema]');if(pt){startQuick({temas:[pt.dataset.ptema]});return}
 if(e.target.closest('[data-pal]')){openPal();return}
 const a=e.target.closest('.toc a[data-sec]');if(a&&location.hash===a.getAttribute('href')){e.preventDefault();renderTemario(curT,a.dataset.sec)}
});

/* =================== TESTS =================== */
let cfg=Object.assign({preset:'examen',secs:SEC.map(s=>s.id),n:20,mode:'inm',pen:1/3},store.get(P+'cfg',{}));
let quiz=null;const openT=new Set();
const tv=()=>$('#tview');
const PRESETS=[['examen','🎯 Como el examen'],...(OFICIAL.length?[['oficial','⭐ Preguntas del profesor']]:[]),...TEMAS.slice().sort((a,b)=>(b.prio?1:0)-(a.prio?1:0)).map(t=>[t.id,TMETA[t.id].ico+' Solo '+t.corto]),['todo','📚 Todo por igual'],['fallos','🔁 Mis fallos']];
function renderConfig(){
 const sel=new Set(cfg.secs);
 tv().innerHTML=`<div class="card panel view-enter"><div class="cfg"><div>
  <h3>¿Qué quieres practicar?</h3>
  <div class="presets">${PRESETS.map(([k,l])=>`<button class="chip" data-pre="${k}" aria-pressed="${cfg.preset===k}">${l}</button>`).join('')}</div>
  ${TEMAS.map(t=>{const ss=secsOf(t.id);const on=ss.filter(s=>sel.has(s.id)).length;return `<details class="tema" style="--c:${col(t.id)}" data-dt="${t.id}" ${openT.has(t.id)?'open':''}><summary><input type="checkbox" data-tck="${t.id}" ${on===ss.length?'checked':''} aria-label="${t.n}"><span class="dot"></span><b>${t.n} · ${t.t}</b>${t.prio?'<span class="tag hot">Más extenso</span>':''}<span class="cnt">${byTema(t.id).length} preguntas · ${on}/${ss.length} apartados</span></summary><div class="subs">${ss.map(s=>`<label><input type="checkbox" data-sck="${s.id}" ${sel.has(s.id)?'checked':''}>${s.t} <span class="note">(${bySec(s.id).length})</span></label>`).join('')}</div></details>`}).join('')}
 </div><div>
  <h3>Formato</h3>
  <div class="field"><label for="nq">Número de preguntas</label><select id="nq">${[10,20,30,40,60,999].map(n=>`<option value="${n}" ${cfg.n==n?'selected':''}>${n===999?'Todas las disponibles':n}</option>`).join('')}</select></div>
  <div class="field"><label>Corrección</label><div class="seg" id="mode"><button data-m="inm" aria-pressed="${cfg.mode==='inm'}">Al responder</button><button data-m="fin" aria-pressed="${cfg.mode==='fin'}">Al terminar</button></div></div>
  <div class="field"><label>Penalización en la nota</label><div class="seg" id="pen">${PENS.map(([p,l])=>`<button data-pn="${p}" aria-pressed="${Math.abs(cfg.pen-p)<1e-6}">${l.replace('Sin penalización','Sin')}</button>`).join('')}</div></div>
  <p class="avail" id="avail"></p>
  <p class="note">Cada pregunta tiene un botón <b>💡 Ayuda</b> que abre el apartado del temario (con sus diapositivas) sin desvelar la respuesta. Las opciones se barajan en cada intento. Las preguntas marcadas con ⭐ son las de ejemplo del profesor.</p>
  <button class="btn pri lg" id="start" style="width:100%">Empezar test →</button>
 </div></div></div>
 <div class="sechead"><h2>Tu acierto por tema</h2><span>Todas tus respuestas en tests y simulacros desde este navegador</span></div><div class="card panel"><div class="bars">${TEMAS.map(t=>{const a=temaAcc(t.id);return `<div class="bar" style="--c:${col(t.id)}"><span>${TMETA[t.id].ico} ${t.n} · ${t.t}</span><span class="tr"><i class="${a.pc!==null&&a.pc<60?'low':''}" style="width:${a.pc??0}%"></i></span><span>${a.pc===null?'—':a.pc+' %'}</span></div>`}).join('')}</div><div class="row" style="margin-top:1rem"><button class="btn sm" id="reset">Borrar mi progreso</button></div></div>`;
 updAvail();
}
function candidates(){if(cfg.preset==='fallos')return POOL.filter(p=>stats[p.id]&&stats[p.id].last===0);if(cfg.preset==='oficial')return POOL.filter(p=>p.src==='Oficial');const s=new Set(cfg.secs);return POOL.filter(p=>s.has(p.sec))}
function updAvail(){const c=candidates().length;$('#avail').textContent=cfg.preset==='fallos'?(c?`${c} preguntas que fallaste la última vez.`:'Aún no tienes fallos guardados: haz algún test primero.'):`${c} preguntas disponibles con esta selección.`;$('#start').disabled=!c}
const saveCfg=()=>store.set(P+'cfg',cfg);
$('#tview').addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.dt)d.open?openT.add(d.dataset.dt):openT.delete(d.dataset.dt)},true);
$('#tview').addEventListener('change',e=>{
 if(quiz)return;const t=e.target.dataset.tck,s=e.target.dataset.sck;
 if(e.target.id==='nq'){cfg.n=+e.target.value;saveCfg();return}
 if(!t&&!s)return;const set=new Set(cfg.secs);
 if(t)secsOf(t).forEach(x=>e.target.checked?set.add(x.id):set.delete(x.id));
 if(s)e.target.checked?set.add(s):set.delete(s);
 cfg.secs=[...set];cfg.preset='custom';saveCfg();renderConfig();
});
function pickWeighted(c,n){const g={};c.forEach(p=>(g[p.tema]=g[p.tema]||[]).push(p));const out=[];Object.keys(g).forEach(k=>g[k]=shuffle(g[k]));const keys=Object.keys(g);const tw=keys.reduce((a,k)=>a+(W_EXAM[k]||0),0)||1;keys.forEach(k=>{const take=Math.round(n*(W_EXAM[k]||0)/tw);out.push(...g[k].splice(0,take))});const rest=shuffle(keys.flatMap(k=>g[k]));while(out.length<n&&rest.length)out.push(rest.pop());return shuffle(out.slice(0,n))}
function startQuick(o){const c=o.secs?POOL.filter(p=>o.secs.includes(p.sec)):POOL.filter(p=>o.temas.includes(p.tema));location.hash='#/tests';startQuiz(c,o.secs?999:20,'inm',false)}
function startQuiz(c,n,mode,weighted){const sel=weighted&&n<c.length?pickWeighted(c,n):shuffle(c).slice(0,n);quiz={mode,i:0,qs:sel.map(p=>{const ord=shuffle([0,1,2,3]);return {...p,opts:ord.map(k=>p.o[k]),ans:ord.indexOf(p.a),r:null,done:false}})};renderQ();window.scrollTo(0,0)}
function renderQ(){setTimeout(syncHelpBtns);
 const q=quiz.qs[quiz.i],n=quiz.qs.length,s=SECMAP[q.sec],t=TM[q.tema];const show=q.done;
 const cls=k=>show?(k===q.ans?'ok':(k===q.r?'ko':'')):(k===q.r?'sel':'');
 tv().innerHTML=`<div class="qwrap"><div class="card qcard" style="--c:${col(q.tema)}">
 <div class="qmeta"><span class="tag" style="--c:${col(q.tema)}">${TMETA[q.tema].ico} ${t.n} · ${s.t}</span><span>${q.src==='Oficial'?'⭐ Ejemplo del profesor · ':''}Pregunta ${quiz.i+1} de ${n}</span></div>
 <div class="prog"><i style="width:${quiz.qs.filter(x=>x.r!==null||x.done).length/n*100}%"></i></div>
 <div class="qtext">${q.q}</div>
 <div class="opts">${q.opts.map((o,k)=>`<button class="opt ${cls(k)}" data-o="${k}" ${show?'disabled':''}><span class="l">${L[k]}</span><span>${o}</span></button>`).join('')}</div>
 ${show?`<div class="expl">${q.r===null?'<b class="ko">En blanco.</b>':q.r===q.ans?'<b class="ok">✓ Correcto.</b>':`<b class="ko">✗ Incorrecto.</b> La respuesta era la ${L[q.ans]}.`} ${q.e} <div style="margin-top:8px"><button class="btn sm help" data-help="${q.sec}">📖 Repasar en el temario</button></div></div>`:''}
 <div class="qnav"><div class="row"><button class="btn help" data-help="${q.sec}">💡 Ayuda: ver temario</button>${!show&&quiz.mode==='inm'?'<button class="btn" id="blank">No lo sé</button>':''}</div>
 <div class="row"><button class="btn" id="prev" ${quiz.i===0?'disabled':''}>←</button>${quiz.i<n-1?'<button class="btn pri" id="next">Siguiente →</button>':'<button class="btn pri" id="finish">Terminar y corregir</button>'}</div></div>
 <div class="dots">${quiz.qs.map((x,k)=>`<button data-j="${k}" class="${k===quiz.i?'cur ':''}${x.done?(x.r===x.ans?'ok':'ko'):(x.r!==null?'a':'')}" aria-label="Ir a la pregunta ${k+1}">${k+1}</button>`).join('')}</div>
 </div><div class="row" style="margin-top:1rem"><button class="btn sm" id="quit">Salir del test</button><span class="note">Atajos: teclas A-D para responder, ← → para moverte</span></div></div>`;
}
$('#tview').addEventListener('click',e=>{
 if(!quiz){const pre=e.target.closest('[data-pre]');
  if(pre){cfg.preset=pre.dataset.pre;if(TM[cfg.preset])cfg.secs=secsOf(cfg.preset).map(s=>s.id);else if(cfg.preset!=='fallos'&&cfg.preset!=='oficial')cfg.secs=SEC.map(s=>s.id);saveCfg();renderConfig();return}
  const m=e.target.closest('[data-m]');if(m){cfg.mode=m.dataset.m;saveCfg();$$('#mode button').forEach(b=>b.setAttribute('aria-pressed',b===m));return}
  const pn=e.target.closest('[data-pn]');if(pn){cfg.pen=+pn.dataset.pn;saveCfg();$$('#pen button').forEach(b=>b.setAttribute('aria-pressed',b===pn));return}
  if(e.target.closest('#start')){startQuiz(candidates(),cfg.n,cfg.mode,cfg.preset==='examen');return}
  if(e.target.id==='reset'){ask('Borrar progreso','Se borrarán tus estadísticas de acierto y la lista de fallos guardada en este navegador.','Borrar',()=>{stats={};store.set(P+'stats',stats);gstat();renderConfig()});return}
  const h=e.target.closest('[data-help]');if(h)openHelp(h.dataset.help);
  return}
 const q=quiz.qs[quiz.i];
 const o=e.target.closest('[data-o]');if(o&&!q.done){answer(+o.dataset.o);return}
 const h=e.target.closest('[data-help]');if(h){openHelp(h.dataset.help);return}
 const j=e.target.closest('[data-j]');if(j){quiz.i=+j.dataset.j;renderQ();return}
 if(e.target.id==='blank'){q.r=null;q.done=true;record(q.id,false);renderQ();return}
 if(e.target.id==='prev'){quiz.i--;renderQ();return}
 if(e.target.id==='next'){quiz.i++;renderQ();return}
 if(e.target.id==='finish'){const left=quiz.qs.filter(x=>x.r===null&&!x.done).length;left?ask('Terminar el test',`Te quedan ${left} preguntas sin responder; contarán como en blanco.`,'Corregir',finishQuiz):finishQuiz();return}
 if(e.target.id==='quit'){ask('Salir del test','Perderás este intento (lo ya corregido sí queda en tus estadísticas).','Salir',()=>{quiz=null;renderConfig()});return}
});
function answer(k){const q=quiz.qs[quiz.i];q.r=k;if(quiz.mode==='inm'){q.done=true;record(q.id,q.r===q.ans)}renderQ()}
document.addEventListener('keydown',e=>{if(!quiz||$('#v-tests').hidden||layers.length||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const q=quiz.qs[quiz.i];const k='abcd'.indexOf(e.key.toLowerCase());if(k>=0&&!q.done){answer(k);return}if(e.key==='ArrowRight'&&quiz.i<quiz.qs.length-1){quiz.i++;renderQ()}if(e.key==='ArrowLeft'&&quiz.i>0){quiz.i--;renderQ()}});
function finishQuiz(){
 quiz.qs.forEach(q=>{if(!q.done){q.done=true;if(q.r!==null)record(q.id,q.r===q.ans)}});
 const ok=quiz.qs.filter(q=>q.r===q.ans).length,bl=quiz.qs.filter(q=>q.r===null).length,ko=quiz.qs.length-ok-bl,n=quiz.qs.length;
 const nota=Math.max(0,(ok-ko*cfg.pen)/n*10);
 const perT={};quiz.qs.forEach(q=>{const p=perT[q.tema]=perT[q.tema]||{ok:0,n:0};p.n++;if(q.r===q.ans)p.ok++});
 const wrong=quiz.qs.filter(q=>q.r!==q.ans);
 tv().innerHTML=`<div class="qwrap view-enter"><div class="score"><div class="big"><b>${fmt(nota)}</b><small>nota sobre 10 (${penTxt(cfg.pen)})</small></div><div><b class="ok">${ok}</b><small>aciertos</small></div><div><b class="ko">${ko}</b><small>fallos</small></div><div><b>${bl}</b><small>en blanco</small></div></div>
 <div class="card panel"><div class="bars">${Object.entries(perT).map(([k,p])=>{const pc=Math.round(p.ok/p.n*100);return `<div class="bar" style="--c:${col(k)}"><span>${TMETA[k].ico} ${TM[k].n} · ${TM[k].t}</span><span class="tr"><i class="${pc<60?'low':''}" style="width:${pc}%"></i></span><span>${p.ok}/${p.n}</span></div>`}).join('')}</div></div>
 <div class="row" style="margin-top:1rem"><button class="btn pri" id="again">Nuevo test</button>${wrong.length?`<button class="btn" id="redo">🔁 Repetir los ${wrong.length} fallos</button>`:''}</div>
 <div class="sechead"><h2>${wrong.length?'Preguntas a repasar':'¡Sin fallos! 🎉'}</h2></div>
 ${wrong.map(q=>`<div class="review"><div class="q"><span class="rtag ${q.r===null?'bl':''}">${q.r===null?'En blanco':'Fallo'}</span>${q.q}</div>${q.r!==null?`<div class="note">Tu respuesta: ${q.opts[q.r]}</div>`:''}<div><b class="ok">Correcta:</b> ${q.opts[q.ans]}</div><div class="note" style="margin-top:4px">${q.e}</div><button class="btn sm help" data-rhelp="${q.sec}" style="margin-top:8px">📖 ${TM[q.tema].n} · ${SECMAP[q.sec].t}</button></div>`).join('')}</div>`;
 const wq=wrong;quiz=null;
 $('#again').onclick=()=>{renderConfig();window.scrollTo(0,0)};
 if($('#redo'))$('#redo').onclick=()=>startQuiz(POOL.filter(p=>wq.some(w=>w.id===p.id)),999,'inm',false);
 $$('[data-rhelp]',tv()).forEach(b=>b.onclick=()=>openHelp(b.dataset.rhelp));
 window.scrollTo(0,0);if(nota>=8)confetti();
}

/* =================== SIMULACROS =================== */
let att=store.get(P+'exams',[]);let exam=null,timerId=null;
const sv=()=>$('#sview');
const minsFor=n=>Math.max(10,n);
function best(id){const a=att.filter(x=>x.id===id);return a.length?Math.max(...a.map(x=>x.nota)):null}
function renderExams(){
 clearInterval(timerId);exam=null;
 sv().innerHTML=`<div class="pagehead"><span class="eyebrow"><span class="dot"></span>Tipo test · 1 minuto por pregunta</span><h1>Simulacros de <span class="shine">examen</span></h1><p>Cuestionarios cronometrados con preguntas de 4 opciones. Cada simulacro tiene siempre las mismas preguntas (y no se repiten entre ellos), así puedes medir tu progreso. La nota usa la penalización que elijas: ahora mismo, ${penTxt(cfg.pen)}.</p></div>
 <div class="row" style="margin-bottom:1rem"><span class="note">Penalización:</span><div class="seg" id="spen" style="min-width:320px">${PENS.map(([p,l])=>`<button data-sp="${p}" aria-pressed="${Math.abs(cfg.pen-p)<1e-6}">${l.replace('Sin penalización','Sin')}</button>`).join('')}</div></div>
 <div class="egrid">${EXAMENES.map(ex=>{const b=best(ex.id);return `<div class="ecard ${ex.oficial?'of':''}">${ex.oficial?'<span class="tag hot" style="align-self:flex-start">⭐ Del profesor</span>':'<span class="tag" style="align-self:flex-start">Simulacro</span>'}<h3>${ex.titulo}</h3><p>${ex.sub}</p><p>📋 ${ex.qs.length} preguntas · ⏱️ ${minsFor(ex.qs.length)} min</p><div class="best">${b===null?'Sin intentos':'Tu mejor nota: '+fmt(b)+' / 10'}</div><div class="row"><button class="btn pri" data-ex="${ex.id}">Empezar</button><button class="btn" data-sol="${ex.id}">Solucionario</button></div></div>`}).join('')}
 <div class="ecard"><span class="tag" style="align-self:flex-start;--c:var(--accent2)">🎲 Nuevo cada vez</span><h3>Examen aleatorio</h3><p>${SIM_N} preguntas al azar de todo el banco (incluidas las del profesor) con el mismo reparto por temas.</p><p>📋 ${SIM_N} preguntas · ⏱️ ${minsFor(SIM_N)} min</p><div class="best"></div><div class="row"><button class="btn pri" data-ex="rand">Generar y empezar</button></div></div></div>
 ${att.length?`<div class="sechead"><h2>Tus intentos</h2></div><div class="card panel"><div class="bars">${att.slice(-8).reverse().map(a=>`<div class="bar"><span>${a.t} <span class="note">· ${a.f}</span></span><span class="tr"><i class="${a.nota<5?'low':''}" style="width:${a.nota*10}%"></i></span><span>${fmt(a.nota)}</span></div>`).join('')}</div></div>`:''}
 <div class="sechead"><h2>Preguntas para pensar y explicar</h2><span>Para entender de verdad la teoría (y por si cae alguna abierta)</span></div>
 ${DESARROLLOS.map((d,i)=>`<details class="dev"><summary><span class="tag" style="--c:${col(SECMAP[d.sec].tema)}">${TM[SECMAP[d.sec].tema].n}</span> ${d.q}</summary><textarea id="dv${i}" placeholder="Tu respuesta…" aria-label="Tu respuesta">${esc(store.get(P+'dv'+i,''))}</textarea><div class="row" style="margin-top:8px"><button class="btn sm" data-dvm="${i}">Ver respuesta modelo</button><button class="btn sm help" data-help="${d.sec}">📖 Temario</button></div><div id="dvm${i}"></div></details>`).join('')}`;
}
$('#sview').addEventListener('input',e=>{if(e.target.id&&/^dv\d+$/.test(e.target.id))store.set(P+e.target.id,e.target.value)});
function randExam(){return {id:'rand',titulo:'Examen aleatorio',sub:'',qs:pickWeighted(POOL,SIM_N)}}
function startExam(id,sol=false){const ex=id==='rand'?randExam():EXAMENES.find(x=>x.id===id);exam={ex,ans:ex.qs.map(()=>null),end:Date.now()+minsFor(ex.qs.length)*60000,done:false,helpOn:false,pen:cfg.pen};if(sol){exam.done=true;exam.sol=true}renderExam();window.scrollTo(0,0);if(!sol){clearInterval(timerId);timerId=setInterval(tick,1000);tick()}}
function tick(){if(!exam||exam.done){clearInterval(timerId);return}const left=Math.max(0,exam.end-Date.now());const el=$('#timer');if(el){const m=Math.floor(left/60000),s=Math.floor(left%60000/1000);el.textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;el.classList.toggle('low',left<3*60000)}if(!left){exam.done=true;clearInterval(timerId);gradeExam(true)}}
function renderExam(){setTimeout(syncHelpBtns);
 const {ex}=exam,n=ex.qs.length,done=exam.done;
 sv().innerHTML=`<div class="ebar">${done?`<b style="font-family:var(--fd)">${exam.sol?'📗 Solucionario':'✅ Corrección'} · ${ex.titulo}</b>`:`<span class="timer" id="timer">${minsFor(n)}:00</span><span class="note">${ex.titulo}</span>`}<span style="margin-left:auto" class="row">${done?'':`<label class="chip"><input type="checkbox" id="helpon" ${exam.helpOn?'checked':''}> Permitir ayuda</label><button class="btn pri" id="submit">Entregar</button>`}<button class="btn" id="back">Salir</button></span></div>
 <div class="einfo"><b>${ex.titulo}.</b> ${n} preguntas con 4 opciones · ${minsFor(n)} minutos · ${penTxt(exam.pen)}. En el examen real no hay apuntes: activa la ayuda solo si estás practicando.</div>
 <div id="eresult"></div>
 ${ex.qs.map((q,i)=>`<div class="eq"><div class="qt"><span class="n">${i+1}</span>${q.src==='Oficial'?'⭐ ':''}${q.q}</div>${q.o.map((o,k)=>{const c=done?(k===q.a?'ok':(exam.ans[i]===k?'ko':'')):'';return `<label class="eo ${c}"><input type="radio" name="q${i}" value="${k}" ${exam.ans[i]===k?'checked':''} ${done?'disabled':''}><span class="l">${L[k]}.</span><span>${o}</span></label>`}).join('')}
 <div class="row">${done?`<div class="expl" style="width:100%">${exam.sol?'':exam.ans[i]===null?'<b class="ko">En blanco.</b> ':exam.ans[i]===q.a?'<b class="ok">Correcta.</b> ':'<b class="ko">Incorrecta.</b> '}<b>Respuesta ${L[q.a]}.</b> ${q.e}</div>`:`<button class="eclear" data-clr="${i}">Dejar en blanco</button>`}${done||exam.helpOn?`<button class="btn sm help" data-help="${q.sec}">📖 ${TM[q.tema].n} · ${SECMAP[q.sec].t}</button>`:''}</div></div>`).join('')}
 <div class="row" style="margin:24px 0">${done?'<button class="btn" id="back2">Volver a los simulacros</button>':'<button class="btn pri lg" id="submit2">Entregar examen</button>'}</div>`;
 if(done&&!exam.sol)showScore();if(!done)tick();
}
function testScore(){const {ex}=exam,n=ex.qs.length;let ok=0,ko=0;ex.qs.forEach((q,i)=>{if(exam.ans[i]===null)return;exam.ans[i]===q.a?ok++:ko++});const nota=Math.max(0,(ok-ko*exam.pen)/n*10);return {ok,ko,bl:n-ok-ko,nota}}
function showScore(){const t=testScore();const perT={};exam.ex.qs.forEach((q,i)=>{const p=perT[q.tema]=perT[q.tema]||{ok:0,n:0};p.n++;if(exam.ans[i]===q.a)p.ok++});
 $('#eresult').innerHTML=`<div class="score"><div class="big"><b>${fmt(t.nota)}</b><small>nota sobre 10 (${penTxt(exam.pen)})</small></div><div><b class="ok">${t.ok}</b><small>aciertos</small></div><div><b class="ko">${t.ko}</b><small>fallos</small></div><div><b>${t.bl}</b><small>en blanco</small></div></div><div class="card panel"><div class="bars">${Object.entries(perT).map(([k,p])=>{const pc=Math.round(p.ok/p.n*100);return `<div class="bar" style="--c:${col(k)}"><span>${TMETA[k].ico} ${TM[k].n} · ${TM[k].t}</span><span class="tr"><i class="${pc<60?'low':''}" style="width:${pc}%"></i></span><span>${p.ok}/${p.n}</span></div>`}).join('')}</div></div><div class="row" style="margin-top:1rem"><button class="btn sm" id="savea">💾 Guardar este intento</button></div>`}
function gradeExam(auto){exam.done=true;clearInterval(timerId);exam.ex.qs.forEach((q,i)=>{if(exam.ans[i]!==null)record(q.id,exam.ans[i]===q.a)});renderExam();window.scrollTo(0,0);if(testScore().nota>=8)confetti();if(auto)openModal('⏰ Tiempo agotado','<p>Se ha acabado el tiempo y el examen se ha entregado automáticamente.</p>','<button class="btn pri" data-x>Ver corrección</button>')}
$('#sview').addEventListener('change',e=>{if(!exam)return;if(e.target.name&&/^q\d+$/.test(e.target.name)&&!exam.done){exam.ans[+e.target.name.slice(1)]=+e.target.value;return}if(e.target.id==='helpon'){exam.helpOn=e.target.checked;const y=scrollY;renderExam();scrollTo(0,y)}});
$('#sview').addEventListener('click',e=>{
 const h=e.target.closest('[data-help]');if(h){openHelp(h.dataset.help);return}
 if(!exam){const sp=e.target.closest('[data-sp]');if(sp){cfg.pen=+sp.dataset.sp;saveCfg();renderExams();return}const s=e.target.closest('[data-ex]');if(s){startExam(s.dataset.ex);return}const so=e.target.closest('[data-sol]');if(so){startExam(so.dataset.sol,true);return}const m=e.target.closest('[data-dvm]');if(m){const d=DESARROLLOS[+m.dataset.dvm];$('#dvm'+m.dataset.dvm).innerHTML=`<div class="model"><b>Respuesta modelo:</b> ${d.m}</div>`}return}
 const c=e.target.closest('[data-clr]');if(c){const i=+c.dataset.clr;exam.ans[i]=null;$$(`input[name=q${i}]`).forEach(r=>r.checked=false);return}
 if(e.target.id==='submit'||e.target.id==='submit2'){const bl=exam.ans.filter(a=>a===null).length;ask('Entregar el examen',bl?`Tienes ${bl} preguntas en blanco.`:'Has respondido todas las preguntas.','Entregar',()=>gradeExam(false));return}
 if(e.target.id==='back'||e.target.id==='back2'){if(!exam.done)ask('Salir del examen','Perderás las respuestas de este intento.','Salir',()=>{renderExams();scrollTo(0,0)});else{renderExams();scrollTo(0,0)}return}
 if(e.target.id==='savea'){const t=testScore();const d=new Date();att.push({id:exam.ex.id,t:exam.ex.titulo,f:d.toLocaleDateString('es-ES')+' '+d.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'}),nota:Math.round(t.nota*100)/100});store.set(P+'exams',att);e.target.textContent='✓ Guardado';e.target.disabled=true;toast('Intento guardado')}
});

/* =================== CASOS PRÁCTICOS =================== */
const CT=COURSE.casosTipos||{};
const tipoOf=t=>CT[t]||['🧩',t];
const caseById=id=>CASOS.find(c=>c.id===id);
let cgr=store.get(P+'casos',{});
const saveCgr=()=>store.set(P+'casos',cgr);
const caseScore=c=>{const g=cgr[c.id]||{};const v=c.partes.map((_,k)=>g[k]).filter(x=>x!==undefined);return v.length===c.partes.length?v.reduce((a,b)=>a+b,0)/v.length:null};
let cf=store.get(P+'cf','all'),cx=null,cxTimer=null;
const cv=()=>$('#v-casos');
function renderCasosList(){clearInterval(cxTimer);cx=null;
 const tipos=[...new Set(CASOS.map(c=>c.tipo))];const done=CASOS.filter(c=>caseScore(c)!==null);const avg=done.length?done.reduce((a,c)=>a+caseScore(c),0)/done.length*10:null;
 const list=CASOS.filter(c=>cf==='all'||(cf==='of'?c.oficial:c.tipo===cf));
 cv().innerHTML=`<div class="wrap"><div class="pagehead"><span class="eyebrow"><span class="dot"></span>${COURSE.casosEyebrow||'Parte práctica del examen'}</span><h1>Casos <span class="shine">prácticos</span></h1><p>${COURSE.casosDesc||`${CASOS.length} casos resueltos para practicar. Escribe tu respuesta, compárala con la solución y puntúate.`}</p></div>
 <div class="grid g2"><div class="card panel"><b style="font-family:var(--fd);font-size:1.1rem">🎯 Examen de casos</b><p class="note" style="margin:.4rem 0 .8rem">${COURSE.casosExamenDesc||'Un caso al azar de cada tipo, con cronómetro y sin soluciones hasta que entregues. Después te corriges parte a parte.'}</p><div class="row"><button class="btn pri" data-cx="exam">Empezar examen de casos →</button><button class="btn" data-cx="rand">🎲 Un caso al azar</button></div></div>
 <div class="card panel"><b style="font-family:var(--fd);font-size:1.1rem">📈 Tu progreso</b><div class="pb" style="margin:.7rem 0 .4rem"><i style="width:${done.length/CASOS.length*100}%"></i></div><p class="note" style="margin:0">${done.length} de ${CASOS.length} casos corregidos${avg!==null?` · nota media <b>${fmt(avg)}</b> / 10`:''}. Cómo puntuar: ✅ bien = 1, 🟡 a medias = ½, ❌ mal = 0 en cada apartado.</p></div></div>
 <div class="row" style="margin:1.4rem 0 .8rem">${[['all','Todos'],...(CASOS.some(c=>c.oficial)?[['of','⭐ De clase']]:[]),...tipos.map(t=>[t,tipoOf(t).join(' ')])].map(([k,l])=>`<button class="chip" data-cf="${k}" aria-pressed="${cf===k}">${l} <span class="note">${k==='all'?CASOS.length:k==='of'?CASOS.filter(c=>c.oficial).length:CASOS.filter(c=>c.tipo===k).length}</span></button>`).join('')}</div>
 <div class="egrid">${list.map(c=>{const s=caseScore(c);return `<a class="ecard ${c.oficial?'of':''}" href="#/casos/${c.id}" style="text-decoration:none;color:inherit"><div class="row" style="gap:.35rem">${c.oficial?'<span class="tag hot">⭐ De clase</span>':''}<span class="tag">${tipoOf(c.tipo).join(' ')}</span></div><h3>${c.titulo}</h3><p>${c.empresa?c.empresa+' · ':''}${c.partes.length} apartados</p><p>${s===null?'Sin corregir':`Tu nota: <b style="color:${s>=.5?'var(--ok)':'var(--bad)'}">${fmt(s*10)}</b> / 10`}</p><span class="go" style="margin-top:auto;font-weight:600;color:var(--accent)">Resolver →</span></a>`}).join('')}</div></div>`;
}
function partHTML(c,k,mode){const p=c.partes[k],key=`${P}cs-${c.id}-${k}`,g=(cgr[c.id]||{})[k];const showSol=mode==='review'||(mode==='free'&&cx&&cx.open[c.id+'-'+k]);
 return `<div class="eq cso"><div class="qt">${p.q}</div><textarea data-ans="${key}" placeholder="Tu respuesta…" aria-label="Tu respuesta">${esc(store.get(key,''))}</textarea>
 <div class="row" style="margin-top:.6rem">${mode!=='exam'?`<button class="btn sm help" data-help="${c.sec}">💡 Ayuda</button>`:''}${mode==='free'&&!showSol?`<button class="btn sm pri" data-sol="${c.id}-${k}">Ver solución</button>`:''}</div>
 ${showSol?`<div class="expl"><b>Solución</b>${p.sol}<div class="row" style="margin-top:.7rem"><span class="note">¿Cómo te ha salido?</span>${[[1,'✅ Bien'],[.5,'🟡 A medias'],[0,'❌ Mal']].map(([v,l])=>`<button class="chip" data-gr="${c.id}|${k}|${v}" aria-pressed="${g===v}">${l}</button>`).join('')}</div></div>`:''}</div>`}
function caseHTML(c,mode,n){return `<div class="card panel" style="margin-top:1rem"><div class="row" style="gap:.35rem;margin-bottom:.4rem">${n?`<span class="tag">Caso ${n}</span>`:''}${c.oficial?'<span class="tag hot">⭐ De clase</span>':''}<span class="tag">${tipoOf(c.tipo).join(' ')}</span>${c.empresa?`<span class="note">${c.empresa}</span>`:''}</div><h2 style="font-family:var(--fd);margin:.2rem 0 .6rem">${c.titulo}</h2><div class="prose">${c.enunciado}</div>${c.pista&&mode!=='review'?`<details class="dev" style="margin-top:.6rem"><summary>💡 Pista</summary><p>${c.pista}</p></details>`:''}</div>
 ${c.partes.map((_,k)=>partHTML(c,k,mode)).join('')}${mode!=='exam'&&c.idea&&(mode==='review'||c.partes.every((_,k)=>cx.open[c.id+'-'+k]))?`<div class="key" style="margin:1rem 0"><b>Idea clave.</b> ${c.idea}</div>`:''}`}
function renderCase(id){const c=caseById(id);if(!c){renderCasosList();return}clearInterval(cxTimer);cx={mode:'free',id,open:(cx&&cx.id===id)?cx.open:{}};
 const i=CASOS.indexOf(c),nx=CASOS[(i+1)%CASOS.length];const s=caseScore(c);
 cv().innerHTML=`<div class="wrap"><div class="ebar"><a class="btn sm" href="#/casos">← Todos los casos</a><span class="note">${tipoOf(c.tipo).join(' ')} · ${i+1} de ${CASOS.length}</span><span style="margin-left:auto" class="note">${s===null?'':'Tu nota: <b>'+fmt(s*10)+'</b> / 10'}</span><button class="btn sm" data-allsol>Ver todas las soluciones</button><a class="btn sm pri" href="#/casos/${nx.id}">Siguiente →</a></div>${caseHTML(c,'free')}</div>`;setTimeout(syncHelpBtns);$$('.prose,.expl',cv()).forEach(linkGlossary)}
function startCaseExam(){const tipos=[...new Set(CASOS.filter(c=>c.tipo!=='mixto').map(c=>c.tipo))];const sel=tipos.map(t=>shuffle(CASOS.filter(c=>c.tipo===t))[0]);
 const mins=(COURSE.casosMin||12)*sel.length;cx={mode:'exam',cases:sel,end:Date.now()+mins*60000,open:{}};drawCaseExam();window.scrollTo(0,0)}
function drawCaseExam(){const done=cx.mode==='review';const mins=Math.round((cx.end-Date.now())/60000);
 cv().innerHTML=`<div class="wrap"><div class="ebar">${done?'<b style="font-family:var(--fd)">✅ Corrección del examen de casos</b>':`<span class="timer" id="ctimer">${mins}:00</span><span class="note">Examen de casos · ${cx.cases.length} casos · tiempo orientativo</span>`}<span style="margin-left:auto"></span>${done?'<a class="btn sm" href="#/casos">Volver a los casos</a>':'<button class="btn sm" data-cxq>Salir</button><button class="btn sm pri" data-cxe>Entregar</button>'}</div>
 ${done?`<div class="card panel" id="cxres" style="margin-top:1rem"></div>`:`<div class="einfo">Responde por escrito cada apartado como en el examen. Las soluciones aparecen al entregar; entonces te puntúas cada apartado y verás tu nota de casos${COURSE.examen&&COURSE.examen.partes?' y la nota final combinada con tu último test':''}.</div>`}
 ${cx.cases.map((c,i)=>caseHTML(c,done?'review':'exam',i+1)).join('')}
 ${done?'':'<div class="row" style="margin:24px 0"><button class="btn pri lg" data-cxe>Entregar examen de casos</button></div>'}</div>`;
 if(done)drawCxRes();else{clearInterval(cxTimer);const t=()=>{const el=$('#ctimer');if(!el||!cx||cx.mode!=='exam'){clearInterval(cxTimer);return}const left=Math.max(0,cx.end-Date.now());el.textContent=`${String(Math.floor(left/60000)).padStart(2,'0')}:${String(Math.floor(left%60000/1000)).padStart(2,'0')}`;el.classList.toggle('low',left<120000);if(!left){clearInterval(cxTimer);cx.mode='review';cx.cases.forEach(c=>{delete cgr[c.id]});drawCaseExam();window.scrollTo(0,0);toast('⏰ Tiempo agotado')}};t();cxTimer=setInterval(t,1000)}}
function drawCxRes(){const el=$('#cxres');if(!el)return;const parts=cx.cases.flatMap(c=>c.partes.map((_,k)=>(cgr[c.id]||{})[k]));const g=parts.filter(x=>x!==undefined);const nota=g.length?g.reduce((a,b)=>a+b,0)/parts.length*10:null;
 const PT=COURSE.examen&&COURSE.examen.partes;const last=att.length?att[att.length-1].nota:null;let comb='';
 if(PT&&nota!==null&&g.length===parts.length){const pt=PT[0][1]/100,pc=PT[1][1]/100;comb=last!==null?`<p style="margin:.6rem 0 0">Con tu último simulacro tipo test (<b>${fmt(last)}</b>): nota final ≈ ${fmt(last)} × ${PT[0][1]} % + ${fmt(nota)} × ${PT[1][1]} % = <b style="font-size:1.2rem">${fmt(last*pt+nota*pc)}</b> / 10</p>`:`<p class="note" style="margin:.6rem 0 0">Haz un simulacro tipo test para ver tu nota final combinada (${PT[0][1]} % test + ${PT[1][1]} % casos).</p>`}
 el.innerHTML=`<b style="font-family:var(--fd);font-size:1.1rem">Tu nota de casos</b>${g.length<parts.length?`<p class="note" style="margin:.4rem 0 0">Puntúa los ${parts.length} apartados (✅ / 🟡 / ❌) comparando con la solución: llevas ${g.length}.</p>`:`<div style="font-family:var(--fd);font-size:2.4rem;font-weight:800;color:${nota>=5?'var(--ok)':'var(--bad)'}">${fmt(nota)} <span class="note" style="font-size:1rem">/ 10</span></div>`}${comb}`;if(nota>=8&&g.length===parts.length)confetti()}
$('#v-casos').addEventListener('click',e=>{
 const h=e.target.closest('[data-help]');if(h){openHelp(h.dataset.help);return}
 const f=e.target.closest('[data-cf]');if(f){cf=f.dataset.cf;store.set(P+'cf',cf);renderCasosList();return}
 const x=e.target.closest('[data-cx]');if(x){if(x.dataset.cx==='exam')startCaseExam();else location.hash='#/casos/'+shuffle(CASOS)[0].id;return}
 const s=e.target.closest('[data-sol]');if(s){cx.open[s.dataset.sol]=true;const y=scrollY;renderCase(cx.id);scrollTo(0,y);return}
 if(e.target.closest('[data-allsol]')){const c=caseById(cx.id);c.partes.forEach((_,k)=>cx.open[c.id+'-'+k]=true);const y=scrollY;renderCase(cx.id);scrollTo(0,y);return}
 const gr=e.target.closest('[data-gr]');if(gr){const [id,k,v]=gr.dataset.gr.split('|');(cgr[id]=cgr[id]||{})[k]=+v;saveCgr();$$(`[data-gr^="${id}|${k}|"]`,cv()).forEach(b=>b.setAttribute('aria-pressed',b===gr));if(cx&&cx.mode==='review')drawCxRes();return}
 if(e.target.closest('[data-cxe]')){ask('Entregar el examen de casos','Verás las soluciones y podrás puntuarte cada apartado.','Entregar',()=>{clearInterval(cxTimer);cx.mode='review';cx.cases.forEach(c=>{delete cgr[c.id]});saveCgr();drawCaseExam();window.scrollTo(0,0)});return}
 if(e.target.closest('[data-cxq]')){ask('Salir del examen de casos','Tus respuestas escritas se quedan guardadas en cada caso.','Salir',()=>{renderCasosList();scrollTo(0,0)});return}
});
$('#v-casos').addEventListener('input',e=>{const k=e.target.dataset.ans;if(k)store.set(k,e.target.value)});
if(!CASOS.length){const t=$('#tabs a[data-v="casos"]');if(t)t.remove()}

/* =================== LABORATORIO =================== */
const DECK=[...Object.entries(EXTRA).flatMap(([sid,bs])=>bs.filter(b=>b.k==='flip').flatMap(b=>b.items.map(([a,z])=>({t:SECMAP[sid].tema,a,z,sid})))),...GLOS.map(([a,z,sid])=>({t:'G',a,z,sid}))];
let deck={f:'all',i:0,list:DECK};
function renderLab(){
 const v=$('#v-lab');
 v.innerHTML=`<div class="wrap"><div class="pagehead"><span class="eyebrow"><span class="dot"></span>Aprender haciendo</span><h1>Laboratorio <span class="shine">interactivo</span></h1><p>${COURSE.labDesc||'Simuladores para entender con casos lo que más cae y clasificadores de cada tema. También aparecen dentro de su apartado del temario.'}</p></div>
 <div class="labgrid">${Object.keys(typeof CUSTOM_WIDGETS!=="undefined"?CUSTOM_WIDGETS:{}).map(w=>`<div class="wdg${(typeof CUSTOM_WIDE!=="undefined"&&CUSTOM_WIDE.includes(w))?" wide":""}" data-w="${w}"></div>`).join("")}${SCEN.map((x,i)=>`<div class="wdg" data-w="scen${i}" style="--accent2:${col(SECMAP[x.sec].tema)}"></div>`).join('')}
 <div class="wdg wide" id="deck"></div></div></div>`;
 initBlocks(v);drawDeck();
}
function drawDeck(){const el=$('#deck');const L2=deck.list,c=L2[deck.i]||L2[0];el.innerHTML=head('🃏 Flashcards de repaso',`${DECK.length} tarjetas: las de cada apartado más el glosario. Pulsa la tarjeta para girarla.`,`${deck.i+1} / ${L2.length}`)+`<div class="row">${[['all','Todas'],...TEMAS.map(t=>[t.id,TMETA[t.id].ico+' '+t.n]),['G','🔤 Glosario']].map(([k,l])=>`<button class="chip" data-df="${k}" aria-pressed="${deck.f===k}" style="--c:${k==='all'||k==='G'?'var(--accent)':col(k)}">${l}</button>`).join('')}</div><div class="deck"><button class="flipc" style="--c:${c.t==='G'?'var(--accent)':col(c.t)}"><div class="in"><div class="fa">${c.a}<small>↻ Pulsa para girar</small></div><div class="fb"><div>${c.z}</div></div></div></button><div class="row"><button class="btn" data-dk="-1">← Anterior</button><button class="btn" data-dk="sh">🔀 Barajar</button><button class="btn sm help" data-dgo="${c.sid}">📖 Ver en el temario</button><button class="btn pri" data-dk="1">Siguiente →</button></div></div>`}
$('#v-lab').addEventListener('click',e=>{const f=e.target.closest('[data-df]');if(f){deck.f=f.dataset.df;deck.list=deck.f==='all'?DECK:DECK.filter(c=>c.t===deck.f);deck.i=0;drawDeck();return}const k=e.target.closest('[data-dk]');if(k){const n=deck.list.length;if(k.dataset.dk==='sh'){deck.list=shuffle(deck.list);deck.i=0}else deck.i=(deck.i+ +k.dataset.dk+n)%n;drawDeck();return}const g=e.target.closest('[data-dgo]');if(g)openDrawer(g.dataset.dgo)});

/* =================== GLOSARIO =================== */
function renderGlos(){const v=$('#v-glosario');v.innerHTML=`<div class="wrap"><div class="pagehead"><span class="eyebrow"><span class="dot"></span>${GLOS.length} términos</span><h1>Glosario</h1><p>Conceptos y siglas del curso. Pulsa una tarjeta para abrir su apartado. En el temario, los términos subrayados con puntos muestran su definición al pasar el ratón.</p></div><input class="gsearch" placeholder="Filtra: WIP, Sprint Goal, MoSCoW…" aria-label="Filtrar el glosario"><div class="ggrid">${GLOS.slice().sort((a,b)=>a[0].localeCompare(b[0],'es')).map(([t,d,s])=>{const tm=SECMAP[s].tema;return `<button class="gcard" data-g="${s}" data-n="${esc(norm(t+' '+d))}" style="--c:${col(tm)}"><b>${t}</b><div>${d}</div><span class="tag" style="--c:${col(tm)}">${TMETA[tm].ico} ${TM[tm].n} · ${secNum(s)}</span></button>`}).join('')}</div></div>`;
 $('.gsearch',v).oninput=e=>{const n=norm(e.target.value.trim());$$('.gcard',v).forEach(c=>c.hidden=n&&!c.dataset.n.includes(n))};}
$('#v-glosario').addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(g)openDrawer(g.dataset.g)});

/* =================== PALETA DE BÚSQUEDA =================== */
const IDX=[...SEC.map(s=>({ic:TMETA[s.tema].ico,t:`${secNum(s.id)} ${s.t}`,sub:TM[s.tema].n+' · '+TM[s.tema].t,txt:strip(s.h+' '+(EXTRA[s.id]||[]).filter(b=>b.k!=='slide'&&b.k!=='widget').map(blk).join(' ')),go:`#/temario/${s.tema}/${s.id}`})),...GLOS.map(([t,d,s])=>({ic:'🔤',t,sub:d,txt:'',go:'drawer:'+s})),...[['🏠','Inicio','#/inicio'],['🎯','Tests','#/tests'],['📝','Simulacros','#/simulacros'],['🧪','Laboratorio','#/lab'],['🔤','Glosario','#/glosario']].map(([ic,t,go])=>({ic,t,sub:'Sección',txt:'',go}))];
IDX.forEach(x=>{x.nt=norm(x.t);x.nx=norm(x.txt);x.ns=norm(x.sub)});
function openPal(){if($('.pal'))return;const el=layer(`<div class="pbox" role="dialog" aria-modal="true" aria-label="Buscar"><input placeholder="Busca un concepto: WIP, Daily, Product Owner, INVEST…" aria-label="Buscar"><div class="res"></div></div>`,'pal');const inp=$('input',el),res=$('.res',el);let items=[],sel=0;
 const run=()=>{const q=norm(inp.value.trim());if(!q){items=IDX.filter(x=>x.sub==='Sección'||x.go.startsWith('#/temario/'+START.id)).slice(0,12)}else{items=IDX.map(x=>({x,s:(x.nt.includes(q)?10:0)+(x.ns.includes(q)?3:0)+(x.nx.includes(q)?1:0)})).filter(o=>o.s).sort((a,b)=>b.s-a.s).slice(0,14).map(o=>{const x=o.x;let sn=x.sub;if(!x.nt.includes(q)&&x.nx.includes(q)){const i=x.nx.indexOf(q);sn='…'+x.txt.slice(Math.max(0,i-50),i+70)+'…'}return {...x,sn}})}sel=0;res.innerHTML=items.length?items.map((x,i)=>`<button class="ri ${i===0?'on':''}" data-i="${i}"><span class="ic">${x.ic}</span><span><b>${esc(x.t)}</b><small>${esc(x.sn||x.sub)}</small></span></button>`).join(''):'<div class="empty">Sin resultados</div>'};
 const go=i=>{const x=items[i];if(!x)return;closeAll();if(x.go.startsWith('drawer:'))openDrawer(x.go.slice(7));else location.hash=x.go};
 inp.oninput=run;inp.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!items.length)return;sel=(sel+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;$$('.ri',res).forEach((b,i)=>b.classList.toggle('on',i===sel));$$('.ri',res)[sel]?.scrollIntoView({block:'nearest'})}if(e.key==='Enter')go(sel)};
 res.onclick=e=>{const b=e.target.closest('.ri');if(b)go(+b.dataset.i)};el.onclick=e=>{if(e.target===el)closeTop()};run();inp.focus()}
$('#palbtn').onclick=openPal;

/* =================== ROUTER =================== */
const VIEWS=['inicio','temario','tests','simulacros','casos','lab','glosario'];
let labDone=false,glosDone=false;
function route(){
 const h=location.hash.replace(/^#\/?/,'');
 const [v0,a,b]=h.split('/');const v=VIEWS.includes(v0)?v0:'inicio';
 closeAll();closeHelp();
 VIEWS.forEach(x=>$('#v-'+x).hidden=x!==v);
 $$('#tabs a').forEach(x=>x.classList.toggle('on',x.dataset.v===v));
 if(v==='inicio'){renderHome();scrollTo(0,0)}
 if(v==='temario')renderTemario(a||curT||TEMAS[0].id,b);
 if(v==='tests'){gstat();if(!quiz)renderConfig();scrollTo(0,0)}
 if(v==='simulacros'){if(!exam)renderExams();scrollTo(0,0)}
 if(v==='casos'){if(a)renderCase(a);else if(!cx||cx.mode!=='exam'&&cx.mode!=='review'||!b)renderCasosList();scrollTo(0,0)}
 if(v==='lab'&&!labDone){labDone=true;renderLab()}
 if(v==='glosario'&&!glosDone){glosDone=true;renderGlos()}
 const el=$('#v-'+v);el.classList.remove('view-enter');void el.offsetWidth;el.classList.add('view-enter');
}
$$('#tabs a').forEach(a=>a.addEventListener('click',()=>{if(a.dataset.v==='simulacros'&&exam&&exam.done)renderExams()}));
addEventListener('hashchange',route);
renderExams();
if(!location.hash)history.replaceState(null,'','#/inicio');
route();
}
