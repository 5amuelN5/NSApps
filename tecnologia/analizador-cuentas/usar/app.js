'use strict';
{
/* ================= utilidades ================= */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const NF0=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:0,useGrouping:'always'});
const NF2=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:'always'});
const NFC=new Intl.NumberFormat('es-ES',{notation:'compact',maximumFractionDigits:1});
let PRIV=false;
// Modo privado: cada dígito se cambia por un asterisco y se mantiene el formato (10.629 € → **.*** €)
const star=x=>String(x).replace(/\d/g,'*');
const r0=v=>NF0.format(Math.round(v)||0), r2=v=>NF2.format(Math.round((v||0)*100)/100||0);
const eur=v=>PRIV?star(r0(v)):r0(v);
const eur2=v=>PRIV?star(r2(v)):r2(v);
const sgnR=v=>(Math.round(v)>0?'+':'')+r0(v);
const sgn=v=>PRIV?star(sgnR(v)):sgnR(v);
const pct=(v,d=1)=>v==null||!isFinite(v)?'—':(v>0?'+':'')+(v*100).toFixed(d).replace('.',',')+'\u00a0%';
const pctU=(v,d=0)=>v==null||!isFinite(v)?'—':(v*100).toFixed(d).replace('.',',')+'\u00a0%';
const axf=v=>v===0?'0':(PRIV?star(NFC.format(v)):NFC.format(v))+' €';
const sum=(a,f=x=>x)=>a.reduce((s,x)=>s+f(x),0);
const avg=a=>a.length?sum(a)/a.length:0;
const std=a=>{const m=avg(a);return Math.sqrt(avg(a.map(x=>(x-m)**2)))};
const median=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
const tc=s=>s.replace(/\b\p{L}/gu,c=>c.toUpperCase());
const pad=n=>String(n).padStart(2,'0');
const isoUTC=d=>d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate());
const dn=s=>Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))/864e5;
const fromDn=n=>isoUTC(new Date(Math.round(n)*864e5));
const now=new Date();
const TODAY=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate());
const CURM=TODAY.slice(0,7);
const ymLab=k=>MES[+k.slice(5,7)-1]+' '+k.slice(2,4);
const ymLong=k=>MESL[+k.slice(5,7)-1]+' de '+k.slice(0,4);
const fmtD=s=>s?s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4):'—';
const fmtDs=s=>s.slice(8,10)+'/'+s.slice(5,7);
const addMonths=(s,m)=>{const y=+s.slice(0,4),mo=+s.slice(5,7)-1+m;const last=new Date(Date.UTC(y,mo+1,0)).getUTCDate();return isoUTC(new Date(Date.UTC(y,mo,Math.min(+s.slice(8,10),last))))};
const addM=(k,m)=>addMonths(k+'-01',m).slice(0,7);
const mEnd=k=>k+'-'+pad(new Date(Date.UTC(+k.slice(0,4),+k.slice(5,7),0)).getUTCDate());
const monthsBetween=(a,b)=>{const out=[];let y=+a.slice(0,4),m=+a.slice(5,7);const Y=+b.slice(0,4),M=+b.slice(5,7);while((y<Y||(y===Y&&m<=M))&&out.length<600){out.push(y+'-'+pad(m));if(++m>12){m=1;y++}}return out};
function toast(t,ms=4200){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>e.hidden=true,ms)}

/* ================= clasificación ================= */
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const keyOf=c=>norm(c).replace(/\d+/g,' ').replace(/[^a-z]+/g,' ').trim().slice(0,40);
const TYPES={ingreso:'Ingreso',gasto:'Gasto',inversion:'Inversión',traspaso:'Traspaso interno',excluido:'Excluir'};
const ING=[['Nómina',/nomina|salario|sueldo|payroll|paga extra/],['Bizum',/bizum/],['Intereses',/intereses|remuneracion/],['Devoluciones',/devolucion|reembolso de compra|abono compra/],['Bonificaciones',/saveback|stockperk|cashback|bonificacion|regalo recibido/],['Transferencias',/transf/],['Otros ingresos',/./]];
const GAS=[['Vivienda',/alquiler|hipoteca|comunidad de propietarios|comunidad prop/],['Suministros',/iberdrola|endesa|naturgy|holaluz|canal de isabel|aguas|movistar|vodafone|orange|\bdigi\b|jazztel|masmovil|pepephone|fibra|\bluz\b|gas natural/],['Supermercado',/mercadona|carrefour|lidl|\bdia\b|alcampo|eroski|\baldi\b|supermerc|hipercor|consum|ahorramas/],['Restaurantes',/restaurante|\bbar\b|cafe|glovo|just eat|uber eats|burger|mcdonald|telepizza|kfc|tagliatella/],['Transporte',/uber|cabify|renfe|\bmetro\b|\bemt\b|gasolin|repsol|cepsa|galp|\bbp\b|parking|iberia|ryanair|vueling|blablacar|taxi|\balsa\b/],['Suscripciones',/netflix|spotify|hbo|disney|amazon prime|prime video|apple\.com|icloud|google|youtube|basic-fit|gimnasio|\bgym\b|altafit|dazn|filmin|adobe|chatgpt|openai/],['Salud',/farmacia|clinica|dentista|sanitas|adeslas|asisa|hospital|optica/],['Compras',/amazon|zara|el corte ingles|primark|decathlon|ikea|mediamarkt|aliexpress|shein|fnac|leroy/],['Ocio',/\bcines?\b|yelmo|teatro|concierto|ticketmaster|entradas|steam|playstation|nintendo|museo/],['Efectivo',/cajero|reintegro|retirada efectivo/],['Impuestos',/hacienda|aeat|impuesto|\bibi\b|\bdgt\b|multa/],['Comisiones',/comision|mantenimiento cuenta/],['Seguros',/seguro|mapfre|mutua|allianz|\baxa\b|linea directa/],['Otros gastos',/./]];
const INVC=['Aportación','Retirada','Rendimiento'];
const DEST=[['indexa capital','Indexa Capital'],['indexa ','Indexa Capital'],['myinvestor','MyInvestor'],['degiro','DEGIRO'],['trade republic','Trade Republic'],['interactive brokers','Interactive Brokers'],['scalable','Scalable Capital'],['xtb','XTB'],['finizens','Finizens'],['inbestme','inbestme'],['renta 4','Renta 4'],['binance','Binance'],['coinbase','Coinbase'],['kraken','Kraken'],['bitpanda','Bitpanda'],['tesoro','Letras del Tesoro'],['pensiones','Plan de pensiones'],['cripto','Cripto']];
const INV_RE=/\bindexa\b|myinvestor|degiro|trade republic|interactive brokers|scalable capital|\bxtb\b|finizens|inbestme|renta 4|binance|coinbase|kraken|bitpanda|letras del tesoro|tesoro publico|plan de pensiones|plan pensiones|broker|\bbolsa\b|compra (de )?valores|venta (de )?valores|\bacciones\b|\bfondos?\b|\betf\b|suscripcion (de )?(fondo|participaciones)|rescate|dividendo|cripto/;
const TR_RE=/traspaso (interno|entre|a cuenta|de cuenta|desde)|cuenta propia|cuentas propias|entre cuentas/;
const catsOf=type=>type==='gasto'?[...GAS.slice(0,-1).map(x=>x[0]),...S.cats.gasto,'Otros gastos']:type==='ingreso'?[...ING.slice(0,-1).map(x=>x[0]),...S.cats.ingreso,'Otros ingresos']:type==='inversion'?INVC:type==='traspaso'?['Traspaso']:['Excluido'];
function auto(t){const n=t.n??norm(t.c);
  if(TR_RE.test(n))return{type:'traspaso',cat:'Traspaso'};
  if(INV_RE.test(n))return{type:'inversion',cat:/dividendo|cupon/.test(n)&&t.a>0?'Rendimiento':t.a<0?'Aportación':'Retirada'};
  return t.a>=0?{type:'ingreso',cat:ING.find(x=>x[1].test(n))[0]}:{type:'gasto',cat:GAS.find(x=>x[1].test(n))[0]}}
function defCat(t,type){const a=auto(t);if(a.type===type)return a.cat;const n=t.n??norm(t.c);
  if(type==='gasto')return GAS.find(x=>x[1].test(n))[0];
  if(type==='ingreso')return ING.find(x=>x[1].test(n))[0];
  if(type==='inversion')return t.a<0?'Aportación':'Retirada';
  return type==='traspaso'?'Traspaso':'Excluido'}
function fix(t,r){const type=TYPES[r.type]?r.type:'gasto';let cat=r.cat;
  if(type==='inversion')cat=cat==='Rendimiento'?'Rendimiento':t.a<0?'Aportación':'Retirada';
  if(!catsOf(type).includes(cat))cat=defCat(t,type);return{type,cat}}
function destOf(t){if(t.tr&&t.tr.sym)return t.tr.cl==='BOND'?'Bono '+(t.tr.name||t.tr.sym)+' ('+t.tr.sym+')':(t.tr.name||t.tr.sym);const d=DEST.find(([k])=>(t.n+' ').includes(k));return d?d[1]:tc(t.k.split(' ').filter(w=>w.length>2&&!/^(transferencia|compra|venta|abono|cargo|aportacion|periodica|suscripcion|reembolso|traspaso|recibo)$/.test(w)).slice(0,2).join(' ')||'Otros')}

/* ================= estado ================= */
const KEY='analizador-cuentas-v1',UIK='analizador-cuentas-ui';
const blank=()=>({tx:[],vals:[],rules:{},kw:[],cats:{gasto:[],ingreso:[]},budgets:{},subIgnore:[],subCut:[],pos:[],qcfg:{proxy:''},sample:false});
let S=blank();
const lean=t=>{const o={id:t.id,d:t.d,c:t.c,a:t.a,s:t.s??null,acc:t.acc,o:t.o};if(t.tid)o.tid=t.tid;if(t.fx)o.fx=t.fx;if(t.tr)o.tr=t.tr;return o};
const serial=()=>({...S,tx:S.tx.map(lean)});
function save(){try{localStorage.setItem(KEY,JSON.stringify(serial()))}catch(e){}}
function fromJSON(j){if(!j||!Array.isArray(j.tx))return null;const b=blank();return{...b,...j,tx:j.tx.filter(t=>t&&t.d&&isFinite(t.a)).map((t,i)=>({...t,id:t.id||'r'+i,o:t.o??i})),vals:(j.vals||[]).filter(v=>v&&v.d&&isFinite(+v.v)),cats:{...b.cats,...(j.cats||{})},kw:j.kw||[],rules:j.rules||{},budgets:j.budgets||{},subIgnore:j.subIgnore||[],subCut:j.subCut||[],pos:Array.isArray(j.pos)?j.pos:[],qcfg:{proxy:'',...(j.qcfg||{})},sample:!!j.sample}}
function load(){try{return fromJSON(JSON.parse(localStorage.getItem(KEY)))}catch(e){return null}}
let UI={priv:false,rng:'1A'};
try{Object.assign(UI,JSON.parse(localStorage.getItem(UIK))||{})}catch(e){}
const saveUI=()=>{try{localStorage.setItem(UIK,JSON.stringify(UI))}catch(e){}};
const byId=new Map();
function prep(){byId.clear();const hasTR=S.tx.some(t=>t.tr);
  for(const t of S.tx){t.n=norm(t.c);t.k=keyOf(t.c);const r=S.rules[t.k]||S.kw.find(x=>x.q&&t.n.includes(x.q));let c=r?fix(t,r):t.fx?fix(t,t.fx):auto(t);
    if(!r&&hasTR&&!t.tr&&c.type==='inversion'&&/trade republic/.test(t.n))c={type:'traspaso',cat:'Traspaso'};t.type=c.type;t.cat=c.cat;t.dest=t.type==='inversion'?destOf(t):'';byId.set(t.id,t)}
  S.tx.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:(a.o||0)-(b.o||0))}

/* ================= datos de ejemplo ================= */
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function sample(){
  const r=rng(11),tx=[];let o=0;const pick=a=>a[Math.floor(r()*a.length)];
  const start=Date.UTC(now.getFullYear(),now.getMonth()-17,1)/864e5,end=dn(TODAY);
  const A1='Cuenta nómina',A2='Cuenta ahorro';
  const add=(t,c,a,acc=A1)=>tx.push({id:'ej'+o,d:fromDn(t),c,a:Math.round(a*100)/100,acc,o:o++});
  let mi=-1,lastM=-1;
  for(let t=start;t<=end;t++){const D=new Date(t*864e5),d=D.getUTCDate(),m=D.getUTCMonth(),wd=D.getUTCDay(),dim=new Date(Date.UTC(D.getUTCFullYear(),m+1,0)).getUTCDate();
    if(m!==lastM){mi++;lastM=m}
    if(d===1)add(t,'Recibo alquiler vivienda',-850);
    if(mi===0&&d===2)add(t,'Transferencia a DEGIRO compra acciones',-2000);
    if(d===3)add(t,'Recibo Movistar fibra y móvil',-48.9);
    if(d===5){add(t,'Aportación periódica Indexa Capital',-300);add(t,'Suscripción fondo indexado MyInvestor',-200)}
    if(d===7)add(t,'Recibo Iberdrola luz',-(38+r()*42));
    if(d===9)add(t,'Apple.com iCloud',-2.99);
    if(d===10){add(t,'Spotify',mi<12?-10.99:-11.99);add(t,'Netflix.com',mi<8?-12.99:-13.99)}
    if(d===11&&(mi===1||mi===13))add(t,'Amazon Prime cuota anual',-49.9);
    if(d===12)add(t,'Basic-Fit cuota mensual',-29.99);
    if(d===14)add(t,'Disney Plus',-8.99);
    if(mi===9&&d===14)add(t,'Reembolso fondo MyInvestor',1500);
    if(d===15&&m%2===0)add(t,'Canal de Isabel II agua',-(24+r()*14));
    if(mi===9&&d===16)add(t,'Iberia billetes avión',-1120);
    if(d===18&&m%3===0)add(t,'Binance compra cripto',-100);
    if(d===20&&m%3===2)add(t,'Abono dividendo DEGIRO',12+r()*14);
    if(d===21&&mi<13)add(t,'HBO Max',-9.99);
    if(d===22&&(mi===3||mi===15))add(t,'Mapfre seguro hogar',-186.4);
    if(d===28){add(t,'Nómina Empresa Ejemplo SL',2950);if(m===5||m===11)add(t,'Paga extra nómina',2950)}
    if(d===29){add(t,'Traspaso a cuenta propia ahorro',-300);add(t,'Traspaso desde cuenta propia nómina',300,A2)}
    if(wd===6)add(t,'Compra Mercadona',-(55+r()*60));
    if(r()<.22)add(t,pick(['Glovo pedido','Restaurante La Tagliatella','Bar Casa Pepe','Cafetería Central']),-(8+r()*34));
    if(r()<.18)add(t,pick(['Cabify','Renfe Cercanías','Repsol gasolinera','Metro de Madrid recarga']),-(3+r()*38));
    if(r()<.07)add(t,pick(['Amazon Marketplace','Zara','Decathlon','El Corte Inglés']),-(15+r()*85));
    if(r()<.03)add(t,'Farmacia Ldo. García',-(6+r()*24));
    if(r()<.04)add(t,pick(['Cines Yelmo','Ticketmaster entradas']),-(9+r()*45));
    if(r()<.025)add(t,'Reintegro cajero',-pick([50,100]));
    if(r()<.05)add(t,'Bizum recibido',10+r()*40);
    if(d===dim)add(t,'Intereses cuenta remunerada',4+mi*.6+r()*2,A2);
  }
  const bal={[A1]:3200,[A2]:6000};for(const t of tx){bal[t.acc]+=t.a;t.s=Math.round(bal[t.acc]*100)/100}
  const P={'Indexa Capital':[.006,.025],'MyInvestor':[.007,.035],'DEGIRO':[.004,.045],'Binance':[.012,.14]},port={},vals=[];
  for(const t of tx){t.n=norm(t.c);t.k=keyOf(t.c)}
  for(const k of monthsBetween(tx[0].d,TODAY)){
    let d=mEnd(k);if(d>TODAY)d=TODAY;
    for(const ds in P){const fl=sum(tx.filter(t=>t.d.startsWith(k)&&auto(t).type==='inversion'&&destOf(t)===ds),t=>-t.a);
      if(port[ds]==null&&!fl)continue;port[ds]=(port[ds]||0)*(1+P[ds][0]+(r()-.5)*3.4*P[ds][1])+fl;
      vals.push({d,v:Math.round(port[ds]*100)/100,dest:ds})}}
  for(const t of tx){delete t.n;delete t.k}
  return{...blank(),tx,vals,sample:true}}

/* ================= gráficas ================= */
const DK={grid:'#262626',zero:'#4A4A4A',mut:'#9A9A9A',tx:'#F2F2F2',up:'#00D37F',dn:'#FF4D4D',acc:'#FFA028',gray:'#5A5A5A',sel:'#161616',warn:'#FFD23F',fs:12.5,font:'IBM Plex Mono,Menlo,monospace',dash:true};
const LT={grid:'#e3e7ec',zero:'#9aa5b1',mut:'#5b6673',tx:'#111418',up:'#0a9f62',dn:'#d92d3a',acc:'#2457d6',gray:'#b4bcc6',sel:'#eef2f7',warn:'#c98a0b',fs:13,font:'Helvetica,Arial,sans-serif'};
const PAL=['#FFA028','#3D8BFF','#00D37F','#FF4D4D','#B07CFF','#2EC5D3','#FFD23F','#9A9A9A'];
const col=(P,c)=>P[c]||c;
function ticks(mn,mx,n=4){if(!isFinite(mn)||!isFinite(mx))return[0,1];if(mn===mx){mx=mn+1}const s0=(mx-mn)/n,p=10**Math.floor(Math.log10(s0)),st=[1,2,2.5,5,10].find(m=>m*p>=s0)*p;const a=Math.floor(mn/st)*st,b=Math.ceil(mx/st)*st,t=[];for(let v=a;v<=b+st/2;v+=st)t.push(+v.toFixed(8));return t}
const txt=(P,x,y,s,a='start',ex='')=>`<text x="${x}" y="${y}" fill="${P.mut}" font-size="${P.fs}" font-family="${P.font}" text-anchor="${a}"${ex}>${s}</text>`;
const svgW=(w,h,g,aria)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(aria||'')}">${g}</svg>`;
const sw=c=>`<i style="background:${c}"></i>`;
function bars(o){return(w,H,P)=>{const L=62,R=6,T=12,B=28,n=o.labels.length;if(!n)return{svg:`<p class="empty">${o.empty||'Sin datos todavía'}</p>`};
  const ns=o.series.length,all=o.series.flatMap(s=>s.vals).concat(0);const tk=ticks(Math.min(...all),Math.max(...all)),mn=tk[0],mx=tk.at(-1);
  const y=v=>T+(H-T-B)*(1-(v-mn)/(mx-mn||1)),bw=(w-L-R)/n,gw=bw*(ns>1?.78:.6),sw2=gw/ns;let g='';
  const sel=new Set([].concat(o.sel??[]));
  for(const i of sel)if(i>=0&&i<n)g+=`<rect x="${(L+bw*i).toFixed(1)}" y="${T-6}" width="${bw.toFixed(1)}" height="${H-T-B+6}" fill="${P.sel}"/>`;
  for(const t of tk)g+=`<line x1="${L}" x2="${w-R}" y1="${y(t).toFixed(1)}" y2="${y(t).toFixed(1)}" stroke="${t===0?P.zero:P.grid}"${P.dash&&t!==0?' stroke-dasharray="2 4"':''}/>`+txt(P,L-8,(y(t)+4).toFixed(1),axf(t),'end');
  const step=Math.ceil(n/Math.max(1,Math.floor((w-L)/52)));const tips=[];
  for(let i=0;i<n;i++){o.series.forEach((s,j)=>{const v=s.vals[i]||0;if(!v)return;const x=L+bw*i+(bw-gw)/2+sw2*j,c=col(P,typeof s.color==='function'?s.color(v):s.color);
      g+=`<rect x="${x.toFixed(1)}" y="${Math.min(y(v),y(0)).toFixed(1)}" width="${Math.max(1,sw2-(ns>1?1.5:0)).toFixed(1)}" height="${Math.max(1,Math.abs(y(v)-y(0))).toFixed(1)}" rx="${Math.min(3,sw2/4).toFixed(1)}" fill="${c}"${o.dim&&sel.size&&!sel.has(i)?' opacity=".55"':''}/>`});
    if(i%step===0)g+=txt(P,(L+bw*(i+.5)).toFixed(1),H-8,esc(o.labels[i]),'middle',sel.has(i)?` style="font-weight:600" fill-opacity="1"`:'');
    tips.push({i,x:L+bw*(i+.5),html:`<b>${esc(o.long?o.long[i]:o.labels[i])}</b>`+o.series.map(s=>`<br>${sw(col(DK,typeof s.color==='function'?s.color(s.vals[i]||0):s.color))}${esc(s.name)}: ${eur(s.vals[i]||0)}`).join('')+(o.extra?o.extra(i):'')})}
  return{svg:svgW(w,H,g,o.aria),tips,click:o.click}}}
function lines(o){return(w,H,P)=>{const L=62,R=10,T=12,B=28;const pts=o.series.flatMap(s=>s.pts);if(!pts.length)return{svg:`<p class="empty">${o.empty||'Sin datos todavía'}</p>`};
  let x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0]));if(x1===x0){x0-=15;x1+=15}
  const vs=pts.map(p=>p[1]);const tk=ticks(o.zero===false?Math.min(...vs):Math.min(0,...vs),Math.max(...vs)),mn=tk[0],mx=tk.at(-1);
  const X=t=>L+(w-L-R)*(t-x0)/(x1-x0),Y=v=>T+(H-T-B)*(1-(v-mn)/(mx-mn||1));let g='';
  for(const t of tk)g+=`<line x1="${L}" x2="${w-R}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" stroke="${t===0?P.zero:P.grid}"${P.dash&&t!==0?' stroke-dasharray="2 4"':''}/>`+txt(P,L-8,(Y(t)+4).toFixed(1),axf(t),'end');
  const ms=monthsBetween(fromDn(x0),fromDn(x1)),stp=Math.max(1,Math.ceil(ms.length/Math.max(1,Math.floor((w-L)/66))));
  ms.forEach((k,i)=>{const t=dn(k+'-01');if(t<x0||i%stp)return;g+=`<line x1="${X(t).toFixed(1)}" x2="${X(t).toFixed(1)}" y1="${H-B}" y2="${H-B+5}" stroke="${P.zero}"/>`+txt(P,(X(t)+3).toFixed(1),H-8,ymLab(k))});
  for(const s of o.series){if(!s.pts.length||s.hide)continue;const c=col(P,s.color);let d='';s.pts.forEach((p,i)=>{d+=i?(s.step?`H${X(p[0]).toFixed(1)}V${Y(p[1]).toFixed(1)}`:`L${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`):`M${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`});
    if(s.area==='solid')g+=`<path d="${d}L${X(s.pts.at(-1)[0]).toFixed(1)},${Y(Math.max(mn,0)).toFixed(1)}L${X(s.pts[0][0]).toFixed(1)},${Y(Math.max(mn,0)).toFixed(1)}Z" fill="${c}" fill-opacity=".5"/>`;
    else if(s.area){const id='g'+Math.random().toString(36).slice(2,8);g+=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".32"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${X(s.pts.at(-1)[0]).toFixed(1)},${Y(Math.max(mn,0)).toFixed(1)}L${X(s.pts[0][0]).toFixed(1)},${Y(Math.max(mn,0)).toFixed(1)}Z" fill="url(#${id})"/>`}
    if(s.noline)continue;g+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="${s.w||2.5}" stroke-linejoin="round"${s.dash?' stroke-dasharray="5 4"':''}/>`;
    if(s.dots&&s.pts.length<50)for(const p of s.pts)g+=`<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3" fill="${c}"/>`}
  const at=(s,t)=>{let v=null;for(const p of s.pts){if(p[0]<=t+1e-9)v=p[1];else break}return v};
  const base=o.series.find(s=>s.pts.length);
  const tips=base.pts.map(p=>({x:X(p[0]),html:`<b>${fmtD(fromDn(p[0]))}</b>`+o.series.map(s=>{const v=at(s,p[0]);return v==null?'':`<br>${sw(col(DK,s.color))}${esc(s.name)}: ${eur(v)}`}).join('')+(o.extra?o.extra(p[0]):'')}));
  return{svg:svgW(w,H,g,o.aria),tips}}}
function donutSVG(items,P,size=220){const tot=sum(items,x=>x.v);if(!tot)return'';const R=size/2,r=R*.64;let a=-Math.PI/2,g='';
  for(const it of items){const f=it.v/tot;if(f<=0)continue;const b=a+f*2*Math.PI-(f<1?.012:0);const big=b-a>Math.PI?1:0;
    if(f>=.999){g+=`<circle cx="${R}" cy="${R}" r="${(R+r)/2}" fill="none" stroke="${it.c}" stroke-width="${R-r}"/>`}
    else{const p=(ang,rad)=>`${(R+rad*Math.cos(ang)).toFixed(2)},${(R+rad*Math.sin(ang)).toFixed(2)}`;g+=`<path d="M${p(a,R)}A${R},${R} 0 ${big} 1 ${p(b,R)}L${p(b,r)}A${r},${r} 0 ${big} 0 ${p(a,r)}Z" fill="${it.c}"/>`}
    a+=f*2*Math.PI}
  return svgW(size,size,g+`<text x="${R}" y="${R-4}" text-anchor="middle" fill="${P.mut}" font-size="13" font-family="${P.font}">${items.length} ${items.length===1?'grupo':'grupos'}</text><text x="${R}" y="${R+18}" text-anchor="middle" fill="${P.tx}" font-size="18" font-weight="700" font-family="${P.font}">${esc(eur(tot))}</text>`,'Reparto de la cartera')}
const RO=new ResizeObserver(es=>{for(const e of es){const h=e.target;if(h._draw&&h.clientWidth&&h.clientWidth!==h._w)h._draw()}});
function mount(h,fn){h._fn=fn;
  h._draw=()=>{h._w=h.clientWidth;const W=h._w||760,H=h.clientHeight||(h.classList.contains('tall')?330:260);const o=fn(W,H,DK);h.innerHTML=o.svg+'<div class="tip" hidden></div>';h._tips=o.tips||[];h._click=o.click;h._hi=null};
  if(!h._on){h._on=1;RO.observe(h);
    const show=e=>{const tp=h.querySelector('.tip');if(!tp||!h._tips.length)return;const r=h.getBoundingClientRect(),x=e.clientX-r.left;let b=null,bd=1e9;for(const t of h._tips){const d=Math.abs(t.x-x);if(d<bd){bd=d;b=t}}h._hi=b;tp.hidden=false;tp.innerHTML=b.html;const w=tp.offsetWidth;tp.style.left=Math.max(0,Math.min(r.width-w,b.x-w/2))+'px'};
    h.addEventListener('pointermove',show);h.addEventListener('pointerdown',show);
    h.addEventListener('pointerleave',()=>{const tp=h.querySelector('.tip');if(tp)tp.hidden=true});
    h.addEventListener('click',e=>{show(e);if(h._click&&h._hi)h._click(h._hi.i)})}
  h._draw()}
const hbars=(rows,empty)=>{if(!rows.length)return`<p class="empty">${empty}</p>`;const mx=Math.max(1,...rows.map(r=>Math.max(r.v,r.m||0)));
  return rows.map(r=>`<div class="hb"><span>${esc(r.l)}</span><span class="ht"><i style="width:${Math.max(1,r.v/mx*100).toFixed(1)}%;background:${r.c}"></i>${r.m!=null&&r.m>0?`<b style="left:${(r.m/mx*100).toFixed(1)}%"></b>`:''}</span><span class="hv">${r.t}</span></div>`).join('')};

/* ================= posiciones del bróker ================= */
const CLS={STOCK:'Acciones',FUND:'ETF',MUTUAL_FUND:'Fondos de inversión',CRYPTO:'Criptomonedas',BOND:'Bonos',DERIVATIVE:'Derivados',OTRO:'Otras inversiones'};
const CLORD=['STOCK','FUND','MUTUAL_FUND','CRYPTO','BOND','DERIVATIVE','OTRO'];
const CLCOL={STOCK:'#3D8BFF',FUND:'#FFA028',MUTUAL_FUND:'#B07CFF',CRYPTO:'#00D37F',BOND:'#2EC5D3',DERIVATIVE:'#FF4D4D',OTRO:'#9A9A9A'};
// Grupos de la cartera: cada posición va por separado dentro de su grupo
const GRP={VAL:'Valores',CRYPTO:'Criptomonedas',BOND:'Bonos',CASH:'Efectivo',OTRO:'Otros'},GORD=['VAL','CRYPTO','BOND','CASH','OTRO'];
const GCOL={VAL:'#3D8BFF',CRYPTO:'#00D37F',BOND:'#2EC5D3',CASH:'#F2F2F2',OTRO:'#9A9A9A'};
const grpOf=cl=>['STOCK','FUND','MUTUAL_FUND'].includes(cl)?'VAL':cl==='CRYPTO'||cl==='BOND'?cl:'OTRO';
const lastLE=(arr,day)=>{let lo=0,hi=arr.length-1,r=-1;while(lo<=hi){const m=(lo+hi)>>1;if(arr[m][0]<=day){r=m;lo=m+1}else hi=m-1}return r};
function holdings(){const H={};
  for(const t of S.tx){const r=t.tr;if(!r||!r.sym||t.type!=='inversion')continue;
    const h=H[r.sym]||(H[r.sym]={sym:r.sym,cl:CLS[r.cl]?r.cl:'OTRO',name:r.name||r.sym,dest:t.dest,ev:[],pxs:[],first:t.d});
    if(r.sh){h.ev.push([dn(t.d),r.sh])}if(r.px&&['BUY','SELL','FREE_RECEIPT','MIGRATION'].includes(r.ty))h.pxs.push([dn(t.d),r.px])}
  for(const k in H){const h=H[k];h.ev.sort((a,b)=>a[0]-b[0]);h.pxs.sort((a,b)=>a[0]-b[0]);let c=0;h.cum=h.ev.map(([d,v])=>[d,c+=v]);h.sh=Math.abs(c)<1e-9?0:c;
    h.scale=1;h.q=h.cl==='CRYPTO'?h.sym+'-EUR':h.cl==='DERIVATIVE'?null:(QC['map:'+h.sym]&&QC['map:'+h.sym].s)||null;checkQ(h)}
  return H}
// La cotización encontrada solo vale si cuadra con el precio al que operaste (otra bolsa o divisa la descarta; bonos en % se escalan)
function checkQ(h){if(!h.q||!h.pxs.length||!QC[h.q]||!QC[h.q].h)return;let ok=0,bad=0,k100=0;
  const lim=h.cl==='CRYPTO'?[.5,2]:[.8,1.25],test=r=>{if(r>lim[0]&&r<lim[1])ok++;else if(h.cl==='BOND'&&r>80&&r<125)k100++;else bad++};
  for(const[d,px]of h.pxs.slice(-6)){const c=closeEUR(h.q,d);const ch=QC[h.q].h;if(c==null||!px||ch[0][0]>d)continue;test(c/px)}
  if(!ok&&!bad&&!k100){const c=closeEUR(h.q,dn(TODAY)),px=h.pxs.at(-1)[1];if(c!=null&&px)test(c/px)}
  if(k100&&!ok&&!bad)h.scale=.01;else if(!ok||bad>=ok)h.q=null}
const sharesAt=(h,day)=>{const i=lastLE(h.cum,day);const v=i<0?0:h.cum[i][1];return Math.abs(v)<1e-9?0:v};
function hPriceAt(h,day){if(h.q){const c=closeEUR(h.q,day);if(c!=null)return{p:c*h.scale,src:h.cl==='CRYPTO'?'Coinbase':'Yahoo Finance'}}const i=lastLE(h.pxs,day);return i<0?null:{p:h.pxs[i][1]*h.scale,src:'último precio operado'}}
function hPriceNow(h){if(h.q&&QC[h.q]&&QC[h.q].p){const pe=priceEUR({sym:h.q});if(pe)return{p:pe.p*h.scale,prev:pe.prev!=null?pe.prev*h.scale:null,src:pe.src}}const x=hPriceAt(h,dn(TODAY));return x?{p:x.p,prev:null,src:x.src}:null}
function autoVals(H){const out=[],today=dn(TODAY);
  for(const k in H){const h=H[k];if(!h.ev.length)continue;const t0=h.ev[0][0],last=h.sh?today:h.ev.at(-1)[0];
    const ts=new Set([t0,...h.ev.map(e=>e[0])]);for(const m of monthsBetween(fromDn(t0),fromDn(Math.min(today,last+40))))ts.add(Math.min(dn(mEnd(m)),today));
    if(h.sh)for(let d=today-45;d<=today;d++)if(d>=t0)ts.add(d);
    for(const d of [...ts].sort((a,b)=>a-b)){if(d>today)continue;const sh=sharesAt(h,d);const px=sh?hPriceAt(h,d):{p:0};if(!px)continue;out.push({t:d,d:fromDn(d),v:sh*px.p,dest:h.dest,auto:true})}
    if(!h.sh)out.push({t:last+1,d:fromDn(last+1),v:0,dest:h.dest,auto:true})}
  return out}

/* ================= motor de inversión ================= */
function invEngine(){
  const T=S.tx.filter(t=>t.type==='inversion');
  const F=T.map(t=>({t:dn(t.d),v:-t.a,cat:t.cat,dest:t.dest,d:t.d}));
  const HOLD=holdings(),byDest={};for(const k in HOLD)byDest[HOLD[k].dest]=HOLD[k];
  const V=[...S.vals.map(v=>({t:dn(v.d),d:v.d,v:+v.v,dest:v.dest||''})),...autoVals(HOLD)].filter(v=>isFinite(v.v)&&v.t<=dn(TODAY)).sort((a,b)=>a.t-b.t);
  const dests=[...new Set([...F.map(f=>f.dest),...V.filter(v=>v.dest).map(v=>v.dest)])];
  const fsum=(fl,a,b)=>{let s=0;for(const f of fl)if(f.t>a&&f.t<=b)s+=f.v;return s};
  const cap=(fl,t)=>{let s=0;for(const f of fl)if(f.t<=t&&f.cat!=='Rendimiento')s+=f.v;return s};
  const mk=(vl,fl)=>t=>{let s=null,nx=null;for(const v of vl){if(v.t<=t)s=v;else{nx=v;break}}
    if(s&&nx){const m=nx.v-s.v-fsum(fl,s.t,nx.t);return{v:s.v+fsum(fl,s.t,t)+m*(t-s.t)/(nx.t-s.t)}}
    if(s)return{v:s.v+fsum(fl,s.t,t),ap:t-s.t>5};
    return fl.some(f=>f.t<=t)?{v:cap(fl,t),ap:true}:{v:0}};
  const per={};for(const d of dests){const fl=F.filter(f=>f.dest===d),vl=V.filter(v=>v.dest===d);per[d]={d,fl,vl,val:mk(vl,fl)}}
  const anyDest=V.some(v=>v.dest),tot=V.filter(v=>!v.dest);
  let valueAt=null,vdates=[],mode='none';
  if(anyDest){mode='dest';valueAt=t=>{let v=0,ap=false;for(const d of dests){const x=per[d].val(t);v+=x.v;ap=ap||!!x.ap}return{v,ap}};vdates=[...new Set(V.filter(v=>v.dest).map(v=>v.t))].sort((a,b)=>a-b)}
  else if(tot.length){mode='total';valueAt=mk(tot,F);vdates=tot.map(v=>v.t)}
  const E=vdates.length?vdates.at(-1):null;
  const first=Math.min(F[0]?.t??Infinity,V[0]?.t??Infinity);
  const dietz=(s0,e,fl=F,va=valueAt)=>{const n=e-s0;if(!va||n<=0)return null;const a=va(s0),b=va(e);let Fs=0,W=0;for(const f of fl)if(f.t>s0&&f.t<=e){Fs+=f.v;W+=f.v*(e-f.t)/n}const den=a.v+W,g=b.v-a.v-Fs;return{r:den>0?g/den:null,g,ap:!!(a.ap||b.ap),T:n,vs:a.v,ve:b.v}};
  const aport=sum(F.filter(f=>f.cat==='Aportación'),f=>f.v),retir=-sum(F.filter(f=>f.cat==='Retirada'),f=>f.v),divs=-sum(F.filter(f=>f.cat==='Rendimiento'),f=>f.v);
  const Ve=E!=null?valueAt(E):null;
  const PER=[['1M',1,'Último mes'],['3M',3,'3 meses'],['6M',6,'6 meses'],['1A',12,'1 año'],['MAX',0,'Histórico']];
  const ret=E==null?[]:PER.map(([id,m,l])=>{const s0=m?dn(addMonths(fromDn(E),-m)):first-1;const x=dietz(s0,E)||{r:null,g:0};x.id=id;x.l=l;x.m=m;x.s0=s0;
    if(m&&s0<first)x.note='desde el inicio';else if(x.ap)x.note='aprox.';
    if(!m&&x.r!=null&&x.T>365)x.tae=(1+x.r)**(365/x.T)-1;return x});
  // riesgo
  let risk=null;
  if(E!=null&&vdates.length>1){const pts=[vdates[0]];for(const k of monthsBetween(fromDn(vdates[0]),fromDn(E))){const t=dn(mEnd(k));if(t>pts.at(-1)&&t<E)pts.push(t)}if(pts.at(-1)!==E)pts.push(E);
    const rs=[];for(let i=1;i<pts.length;i++){const x=dietz(pts[i-1],pts[i]);if(x&&x.r!=null&&pts[i]-pts[i-1]>=20)rs.push({r:x.r,t:pts[i]})}
    if(rs.length>=3){let idx=1,peak=1,mdd=0,mddT=null;for(const x of rs){idx*=1+x.r;if(idx>peak)peak=idx;const dd=idx/peak-1;if(dd<mdd){mdd=dd;mddT=x.t}}
      const best=rs.reduce((a,b)=>b.r>a.r?b:a),worst=rs.reduce((a,b)=>b.r<a.r?b:a);
      risk={n:rs.length,mdd,mddT,vol:std(rs.map(x=>x.r))*Math.sqrt(12),best,worst,pos:rs.filter(x=>x.r>0).length/rs.length,twr:idx**(12/rs.length)-1,rs}}}
  // posiciones
  const pos=dests.map((d,i)=>{const p=per[d],capital=cap(p.fl,Infinity),c=PAL[i%PAL.length];
    if(!p.vl.length)return{d,c,capital,value:null,gain:null,r:null,n:p.fl.length};
    const lt=Math.max(p.vl.at(-1).t,p.fl.length?p.fl.at(-1).t:0),value=p.val(lt).v,gain=value-sum(p.fl.filter(f=>f.t<=lt),f=>f.v);
    const f0=Math.min(p.fl[0]?.t??Infinity,p.vl[0].t)-1,x=dietz(f0,p.vl.at(-1).t,p.fl,p.val);
    return{d,c,capital,value,gain,r:x?.r??null,tae:x&&x.r!=null&&x.T>365?(1+x.r)**(365/x.T)-1:null,asof:p.vl.at(-1).d,n:p.fl.length}}).sort((a,b)=>(b.value??b.capital)-(a.value??a.capital));
  for(const p of pos){const h=byDest[p.d];p.cl=h?h.cl:'OTRO';p.g=grpOf(p.cl);p.c=GCOL[p.g];if(h){p.h=h;p.closed=!h.sh;p.now=hPriceNow(h);if(p.closed)p.value=0;const bought=sum(per[p.d].fl.filter(f=>f.v>0&&f.cat!=='Rendimiento'),f=>f.v);p.r=bought>0&&p.gain!=null?p.gain/bought:null;p.tae=null}}
  const posTot=sum(pos.filter(p=>!p.closed),p=>Math.max(0,p.value??p.capital));
  return{HOLD,T,F,V,dests,per,mode,valueAt,vdates,E,first,dietz,cap,fsum,aport,retir,divs,capital:aport-retir,Ve,ret,risk,pos,posTot,
    totalGain:Ve?Ve.v-sum(F.filter(f=>f.t<=E),f=>f.v):null}}

/* ================= efectivo ================= */
const CASHT=new Set(['ingreso','gasto','inversion']);
function agg(list,from,to){const a={ing:0,gas:0,aout:0,ain:0,gc:{},ic:{},inv:[]};
  for(const t of list){if(t.d<from||t.d>to)continue;
    if(t.type==='ingreso'){a.ing+=t.a;a.ic[t.cat]=(a.ic[t.cat]||0)+t.a}
    else if(t.type==='gasto'){a.gas-=t.a;a.gc[t.cat]=(a.gc[t.cat]||0)-t.a}
    else if(t.type==='inversion'){if(t.a<0)a.aout-=t.a;else a.ain+=t.a;a.inv.push(t)}}
  a.net=a.aout-a.ain;a.aho=a.ing-a.gas;a.flujo=a.aho-a.net;return a}
function scaleAgg(a,k){const b={...a};for(const f of ['ing','gas','aout','ain','net','aho','flujo'])b[f]=a[f]*k;b.gc={};b.ic={};for(const c in a.gc)b.gc[c]=a.gc[c]*k;for(const c in a.ic)b.ic[c]=a.ic[c]*k;return b}
const EP={mode:'mes',anchor:null,from:'',to:'',acc:'*',cmp:'prev'};
function period(mode=EP.mode,k=EP.anchor){
  if(mode==='mes')return{from:k+'-01',to:mEnd(k),lab:cap1(ymLong(k)),ph:(k===CURM?'En lo que va de ':'En ')+ymLong(k).replace(' de '+k.slice(0,4),'')+(k.slice(0,4)!==CURM.slice(0,4)?' de '+k.slice(0,4):''),n:1};
  if(mode==='tri'){const y=k.slice(0,4),q=Math.floor((+k.slice(5,7)-1)/3);return{from:y+'-'+pad(q*3+1)+'-01',to:mEnd(y+'-'+pad(q*3+3)),lab:`T${q+1} ${y}`,ph:`En el ${q+1}.º trimestre de ${y}`,n:3}}
  if(mode==='ano'){const y=k.slice(0,4);return{from:y+'-01-01',to:y+'-12-31',lab:y,ph:(y===CURM.slice(0,4)?'En lo que va de ':'En ')+y,n:12}}
  if(mode==='12m'){const a=addM(k,-11);return{from:a+'-01',to:mEnd(k),lab:`${ymLab(a)} – ${ymLab(k)}`,ph:'En los últimos 12 meses',n:12}}
  let f=EP.from||CURM+'-01',t=EP.to||TODAY;if(f>t)[f,t]=[t,f];
  return{from:f,to:t,lab:fmtD(f)+' – '+fmtD(t),ph:`Entre el ${fmtD(f)} y el ${fmtD(t)}`,n:Math.max(1,(dn(t)-dn(f)+1)/30.44)}}
const STEP={mes:1,tri:3,ano:12,'12m':1};
function cmpPeriod(p){
  if(EP.cmp==='yoy')return{from:addMonths(p.from,-12),to:addMonths(p.to,-12),lab:'mismo periodo de '+(+p.to.slice(0,4)-1)};
  if(EP.mode==='cus'){const span=dn(p.to)-dn(p.from)+1;return{from:fromDn(dn(p.from)-span),to:fromDn(dn(p.from)-1),lab:'periodo anterior'}}
  const q=period(EP.mode,addM(EP.anchor,-(EP.mode==='12m'?12:STEP[EP.mode])));return{from:q.from,to:q.to,lab:EP.mode==='mes'?MESL[+q.from.slice(5,7)-1]:'periodo anterior'}}

function catMedian(cash,from,to,n){const k0=from.slice(0,7),first=cash.length?cash[0].d.slice(0,7):k0,prev=[];
  for(let i=1;i<=6;i++){const k=addM(k0,-i);if(k>=first)prev.push(k)}
  const per=prev.map(k=>agg(cash,k+'-01',mEnd(k)).gc),a=agg(cash,from,to).gc,cs=new Set([...Object.keys(a),...per.flatMap(o=>Object.keys(o))]);
  return{n:prev.length,rows:[...cs].map(c=>({c,v:Math.max(0,a[c]||0),ref:prev.length?median(per.map(o=>o[c]||0))*n:null})).filter(r=>r.v>0||(r.ref||0)>0).sort((x,y)=>y.v-x.v||(y.ref||0)-(x.ref||0))}}
/* ================= suscripciones ================= */
const FREQ=[{l:'Semanal',d:7,t:2,m:0},{l:'Mensual',d:30.44,t:4,m:1},{l:'Bimestral',d:60.9,t:7,m:2},{l:'Trimestral',d:91.3,t:9,m:3},{l:'Semestral',d:182.6,t:14,m:6},{l:'Anual',d:365.25,t:20,m:12}];
const SUBKW=/netflix|spotify|hbo|\bmax\b|disney|prime|apple|icloud|google|youtube|basic-fit|gimnasio|\bgym\b|altafit|dazn|filmin|movistar plus|skyshowtime|dropbox|adobe|microsoft|office 365|chatgpt|openai|claude|patreon|twitch|xbox|playstation plus|nintendo|audible|kindle|tidal|deezer|crunchyroll|duolingo|canva|notion|nordvpn|expressvpn/;
const FIXCAT=['Vivienda','Suministros','Seguros','Impuestos','Comisiones'];
const VARCAT=['Supermercado','Restaurantes','Transporte','Compras','Ocio','Efectivo','Salud'];
const GROUPS=[['plataformas de vídeo',/netflix|hbo|\bmax\b|disney|prime video|amazon prime|movistar plus|filmin|skyshowtime|dazn|apple tv/],['servicios de música',/spotify|apple music|youtube music|tidal|deezer/],['servicios de almacenamiento en la nube',/icloud|google one|dropbox|onedrive/],['gimnasios',/\bgym\b|gimnasio|basic-fit|altafit|mcfit|holmes/]];
const BRAND=[['netflix','Netflix'],['spotify','Spotify'],['hbo','HBO Max'],['disney','Disney+'],['amazon prime','Amazon Prime'],['prime video','Prime Video'],['icloud','iCloud'],['apple','Apple'],['youtube','YouTube Premium'],['basic-fit','Basic-Fit'],['dazn','DAZN'],['filmin','Filmin'],['movistar','Movistar'],['vodafone','Vodafone'],['orange','Orange'],['iberdrola','Iberdrola'],['endesa','Endesa'],['naturgy','Naturgy'],['mapfre','Mapfre'],['canal de isabel','Canal de Isabel II'],['alquiler','Alquiler'],['hipoteca','Hipoteca'],['adobe','Adobe'],['microsoft','Microsoft'],['google','Google'],['chatgpt','ChatGPT'],['openai','OpenAI']];
const nameOf=t=>{const b=BRAND.find(([k])=>t.n.includes(k));return b?b[1]:tc(t.k.split(' ').filter(w=>w.length>2&&!/^(recibo|cargo|pago|compra|cuota|mensual|anual|domiciliacion|adeudo)$/.test(w)).slice(0,3).join(' ')||t.c.slice(0,30))};
function detectSubs(){
  const g={};for(const t of S.tx)if(t.type==='gasto'&&t.a<0)(g[t.k]||(g[t.k]=[])).push(t);
  const subs=[],bills=[],today=dn(TODAY);
  for(const k in g){const l=g[k];if(l.length<2||S.subIgnore.includes(k))continue;
    const iv=[];for(let i=1;i<l.length;i++)iv.push(dn(l[i].d)-dn(l[i-1].d));
    const med=median(iv),f=FREQ.find(x=>Math.abs(med-x.d)<=x.t);if(!f)continue;
    if(iv.filter(x=>Math.abs(x-f.d)<=f.t*1.6).length/iv.length<.7)continue;
    if(f.m<=1&&l.length<3)continue;if(f.m===0&&l.length<6)continue;
    const am=l.map(t=>-t.a),mean=avg(am),cv=std(am)/mean,cat=l.at(-1).cat,known=SUBKW.test(l.at(-1).n);
    let kind=FIXCAT.includes(cat)?'bill':(known||cat==='Suscripciones'||cv<=.06)?'sub':null;
    if(kind==='sub'&&VARCAT.includes(cat)&&!known&&cv>.02)kind=null;
    if(!kind){if(VARCAT.includes(cat)||cv>.35)continue;kind='bill'}
    const last=l.at(-1),nxt=f.m?addMonths(last.d,f.m):fromDn(dn(last.d)+7),late=today-dn(nxt);
    const status=late>Math.max(6,f.d*.5)?'cancelada':late>0?'pendiente':'activa';
    let change=null;if(kind==='sub')for(let i=l.length-1;i>0;i--){const a=-l[i].a,b=-l[i-1].a;if(Math.abs(a-b)/b>.01){change={from:b,to:a,d:l[i].d};break}}
    const cur=kind==='sub'?-last.a:avg(am.slice(-3)),annualFull=cur*365.25/f.d;
    (kind==='sub'?subs:bills).push({k,kind,name:nameOf(last),cat,f,last,cur,mean,monthly:status==='cancelada'?0:annualFull/12,annual:status==='cancelada'?0:annualFull,annualFull,next:nxt,status,change,first:l[0].d,count:l.length,total:sum(am),list:l,n:last.n})}
  const srt=(a,b)=>(a.status==='cancelada')-(b.status==='cancelada')||b.annualFull-a.annualFull;
  subs.sort(srt);bills.sort(srt);return{subs,bills}}

/* ================= renta ================= */
const TRAMOS=[[6000,.19],[50000,.21],[200000,.23],[300000,.27],[Infinity,.30]];
function cuota(base){let rest=Math.max(0,base),prev=0,c=0;const parts=[];for(const[lim,r]of TRAMOS){const x=Math.min(rest,lim-prev);if(x>0){c+=x*r;parts.push({from:prev,to:lim,r,x,c:x*r})}else parts.push({from:prev,to:lim,r,x:0,c:0});rest-=Math.max(0,x);prev=lim}return{c,parts}}
function gainsAll(I){const out=[];
  for(const d of I.dests){const p=I.per[d];let cost=0;
    for(const f of p.fl){if(f.cat==='Aportación')cost+=f.v;else if(f.cat==='Retirada'){const amt=-f.v;let val,ap=false,unk=false;
      if(p.vl.length){const x=p.val(f.t);val=x.v+amt;ap=!!x.ap}
      else if(I.mode==='total'){const x=I.valueAt(f.t),c=I.cap(I.F,f.t);val=c+amt>0?cost*(x.v+amt)/(c+amt):cost;ap=true}
      else{val=cost;unk=true}
      const fr=val>0?Math.min(1,amt/val):1,co=cost*fr;cost-=co;out.push({d:f.d,dest:d,amt,cost:co,g:amt-co,ap,unk})}}}
  return out.sort((a,b)=>a.d<b.d?-1:1)}

/* ================= patrimonio ================= */
function patEngine(E){
  const byAcc={},open={};for(const t of S.tx)if(t.s!=null&&isFinite(t.s)){if(!byAcc[t.acc]){byAcc[t.acc]=[];open[t.acc]=t.s-t.a}byAcc[t.acc].push([dn(t.d),t.s])}
  const accs=Object.keys(byAcc);
  const last=(l,t)=>{let lo=0,hi=l.length-1,r=-1;while(lo<=hi){const m=(lo+hi)>>1;if(l[m][0]<=t){r=m;lo=m+1}else hi=m-1}return r};
  const cashAt=t=>{let v=0;for(const a of accs){const l=byAcc[a],r=last(l,t);v+=r>=0?l[r][1]:open[a]}return v};
  const invAt=t=>E.valueAt?E.valueAt(t).v:(E.F.length?E.cap(E.F,t):0);
  const first=S.tx.length?dn(S.tx[0].d):dn(TODAY),now=dn(TODAY);
  const ts=[...new Set([first,...monthsBetween(fromDn(first),CURM).map(k=>Math.min(dn(mEnd(k)),now)),now])].filter(t=>t>=first).sort((a,b)=>a-b);
  const pt=t=>{const c=cashAt(t),i=invAt(t);return{t,c,i,tot:c+i}};
  return{accs,byAcc,last,cashAt,invAt,first,now,ts,pt,hasCash:accs.length>0}}
let PAT=null;
const PRNG=[['6M',6],['1A',12],['3A',36],['MAX',0]];
function renderPatrimonio(){
  const P=patEngine(I);PAT=P;
  if(!UI.prng)UI.prng='1A';
  $('p-rng').innerHTML=PRNG.map(([l])=>`<button type="button" data-prng="${l}" aria-pressed="${UI.prng===l}">${l}</button>`).join('');
  const m=(PRNG.find(x=>x[0]===UI.prng)||PRNG[1])[1],s0=Math.max(P.first,m?dn(addMonths(TODAY,-m)):P.first);
  const now=P.pt(P.now),a=P.pt(s0),d=now.tot-a.tot,lab=m?{6:'6 meses',12:'1 año',36:'3 años'}[m]:'desde el inicio';
  $('p-val').textContent=eur(now.tot);
  $('p-chg').innerHTML=`<span class="${d>=0?'up':'dn'}">${sgn(d)}${a.tot>=Math.max(100,Math.abs(d)/10)?` (${pct(d/a.tot)})`:''}</span> <span class="mu" style="font-size:14px;font-weight:500">${m?'en '+lab:lab}</span>`;
  $('p-asof').textContent=(P.hasCash?'Dinero en cuentas según el último saldo de cada extracto':'Tus extractos no traen columna de saldo: solo se cuentan las inversiones')+(I.E!=null?`. Inversiones según tu valoración del ${fmtD(fromDn(I.E))}.`:I.F.length?'. Inversiones a precio de coste: añade una valoración en Cartera.':'.');
  const pts=P.ts.filter(t=>t>=s0);if(pts[0]!==s0)pts.unshift(s0);const rows=pts.map(P.pt);
  mount($('p-chart'),lines({aria:'Evolución del patrimonio',empty:'Sin datos todavía',series:[
    {name:'Patrimonio total',color:'acc',area:'solid',noline:true,pts:rows.map(r=>[r.t,r.tot])},
    {name:'Dinero en cuentas',color:'#3D8BFF',area:'solid',noline:true,pts:P.hasCash?rows.map(r=>[r.t,r.c]):[]},
    {name:'Inversiones',color:'acc',hide:true,pts:rows.map(r=>[r.t,r.i])},
    {name:'Total',color:'tx',w:2,pts:rows.map(r=>[r.t,r.tot])}]}));
  $('p-kpis').innerHTML=kpis([
    ['Dinero en cuentas',P.hasCash?eur(now.c):'—',P.hasCash?`${P.accs.length} ${P.accs.length===1?'cuenta':'cuentas'}`:'sin columna de saldo'],
    ['Inversiones',eur(now.i),I.E!=null?'valor de mercado':'a precio de coste'],
    ['Parte invertida',now.tot>0?pctU(now.i/now.tot):'—','del patrimonio total'],
    ['Variación '+(m?'en '+lab:'total'),sgn(d),a.tot>=Math.max(100,Math.abs(d)/10)?pct(d/a.tot):'desde casi 0',d>=0?'up':'dn']]);
  // por qué ha cambiado
  const cash=S.tx.filter(t=>CASHT.has(t.type)),ag=agg(cash,fromDn(s0+1),TODAY),dz=I.valueAt?I.dietz(s0,P.now):null,rend=dz?dz.g:0;
  const items=P.hasCash?[['Lo que ahorraste (ingresos menos gastos)',ag.aho],['Rendimiento de tus inversiones',rend],['Otros ajustes',d-ag.aho-rend]]:[['Aportaciones netas a inversión',ag.net],['Rendimiento de tus inversiones',rend],['Otros ajustes',d-ag.net-rend]];
  const mx=Math.max(1,...items.map(x=>Math.abs(x[1])));
  $('p-var-sub').textContent=`Desde el ${fmtD(fromDn(s0))} tu patrimonio ha ${d>=0?'subido':'bajado'} ${eur(Math.abs(d))}.`+(P.hasCash?' «Otros ajustes» recoge movimientos excluidos o de cuentas sin saldo y diferencias entre extractos.':'');
  $('p-var').innerHTML=items.filter(x=>Math.round(x[1])||x[0]!=='Otros ajustes').map(([l,v])=>`<div class="cm"><div class="cm1"><span>${esc(l)}</span><b class="${v>=0?'up':'dn'}">${sgn(v)}</b></div><div class="ht"><i style="width:${Math.max(v?1:0,Math.abs(v)/mx*100).toFixed(1)}%;background:${v>=0?'#00D37F':'#FF4D4D'}"></i></div></div>`).join('')+`<div class="cm"><div class="cm1"><span><b>Variación total</b></span><b class="${d>=0?'up':'dn'}">${sgn(d)}</b></div></div>`;
  // dónde está
  const dist=[...P.accs.map(acc=>{const l=P.byAcc[acc],r=P.last(l,P.now);return{l:acc,v:r>=0?l[r][1]:0,c:'#3D8BFF',k:'Cuenta'}}),
    ...(I.mode==='total'?[{l:'Inversiones',v:now.i,c:'#FFA028',k:'Inversión'}]:GORD.filter(k=>k!=='CASH').map(gk=>{const g=I.pos.filter(p=>!p.closed&&p.g===gk);return{l:GRP[gk],v:sum(g,p=>p.value??p.capital),c:GCOL[gk],k:g.length+(g.length===1?' posición':' posiciones')}}))].filter(x=>Math.round(x.v)).sort((x,y)=>y.v-x.v);
  const tp=sum(dist,x=>Math.max(0,x.v)),dm=Math.max(1,...dist.map(x=>Math.abs(x.v)));
  $('p-dist').innerHTML=dist.length?dist.map(x=>`<div class="cm"><div class="cm1"><span>${esc(x.l)}<small style="display:inline;margin-left:8px">${x.k}</small></span><b>${eur(x.v)}</b></div><div class="ht"><i style="width:${Math.max(1,Math.abs(x.v)/dm*100).toFixed(1)}%;background:${x.c}"></i></div><small>${tp&&x.v>0?pctU(x.v/tp,1)+' del total':''}</small></div>`).join(''):'<p class="empty">Sin datos todavía</p>';
  // tabla mensual
  const mk=monthsBetween(fromDn(P.first),CURM).slice(-24).reverse(),mr=mk.map(k=>({k,...P.pt(Math.min(dn(mEnd(k)),P.now))}));
  $('p-tab').tBodies[0].innerHTML=mr.map((r,i)=>{const pv=mr[i+1],dv=pv?r.tot-pv.tot:null;return`<tr><td>${cap1(ymLong(r.k))}${r.k===CURM?' (en curso)':''}</td><td class="n">${P.hasCash?eur(r.c):'—'}</td><td class="n">${eur(r.i)}</td><td class="n"><b>${eur(r.tot)}</b></td><td class="n ${dv==null?'':dv>=0?'up':'dn'}">${dv==null?'—':sgn(dv)}</td></tr>`}).join('');
}

/* ================= cotizaciones ================= */
const QK='analizador-cuentas-quotes';
let QC={};try{QC=JSON.parse(localStorage.getItem(QK))||{}}catch(e){}
const saveQC=()=>{try{localStorage.setItem(QK,JSON.stringify(QC))}catch(e){}};
// Tras borrar datos: quita de la caché las cotizaciones e ISIN que ya no corresponden a ninguna posición
function pruneQC(){const keep=new Set();for(const p of S.pos)keep.add(p.sym);
  for(const h of Object.values(holdings())){keep.add('map:'+h.sym);const m=QC['map:'+h.sym];if(m&&m.s)keep.add(m.s);if(h.cl==='CRYPTO')keep.add(h.sym+'-EUR')}
  for(const k of [...keep]){const c=QC[k];const f=c&&c.cur&&fxSym(c.cur);if(f)keep.add(f)}
  for(const k of Object.keys(QC))if(!keep.has(k))delete QC[k];
  if(Object.keys(QC).length)saveQC();else try{localStorage.removeItem(QK)}catch(e){}}
// Borra todo lo que la herramienta guarda en este navegador
function wipeAll(){S=blank();QC={};I=null;BATCH=null;BI=-1;imp=null;FLASH='';EP.anchor=null;
  for(const k of [KEY,UIK,QK])try{localStorage.removeItem(k)}catch(e){}
  for(const id of ['f-file','l-file'])if($(id))$(id).value='';openCryptoWS()}
const isCrypto=s=>/^[A-Z0-9]{2,10}-(EUR|USD)$/.test(s);
// Cotizaciones de bolsa: intermediario de nunezsouto.com (en la versión de Claude no hay conexión externa)
const QAPI='api';
const proxyURL=()=>QAPI;
const QSTAT={err:null,live:false,when:null};
async function yq(path){const u=proxyURL();if(!u)throw new Error('sin servidor');const r=await fetch(u+path);if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}
async function yChart(sym,range){const j=await yq(`/chart?symbol=${encodeURIComponent(sym)}&range=${range}&interval=1d`);const res=j&&j.chart&&j.chart.result&&j.chart.result[0];if(!res)throw new Error('sin datos');
  const m=res.meta,ts=res.timestamp||[],cl=(res.indicators&&res.indicators.quote&&res.indicators.quote[0].close)||[],h=[];ts.forEach((t,i)=>{if(cl[i]!=null&&isFinite(cl[i]))h.push([Math.floor((t+(m.gmtoffset||0))/86400),+cl[i]])});
  // «Hoy» se compara con el cierre de la sesión anterior (chartPreviousClose es el de antes del rango pedido)
  const lastDay=Math.floor(((m.regularMarketTime||0)+(m.gmtoffset||0))/86400),prior=h.filter(x=>x[0]<lastDay);
  return{p:+m.regularMarketPrice,prev:prior.length?prior.at(-1)[1]:+(m.previousClose??m.chartPreviousClose),cur:m.currency||'EUR',ts:m.regularMarketTime,name:m.longName||m.shortName||'',h}}
function mergeHist(a=[],b=[]){const m=new Map(a);for(const[d,v]of b)m.set(d,v);return[...m.entries()].sort((x,y)=>x[0]-y[0])}
function fxSym(cur){return cur==='EUR'?null:'EUR'+(cur==='GBp'||cur==='GBX'?'GBP':cur)+'=X'}
async function refreshYahoo(){const syms=[...new Set(S.pos.map(p=>p.sym).filter(s=>!isCrypto(s)))];if(!syms.length||!proxyURL())return;
  const todo=[...syms];for(const s of syms){const c=QC[s];if(c&&c.cur){const f=fxSym(c.cur);if(f&&!todo.includes(f))todo.push(f)}}
  for(const s of todo){const c=QC[s],stale=!c||!c.h||!c.h.length||c.h.at(-1)[0]<dn(TODAY)-6;
    try{const r=await yChart(s,stale?'10y':'5d');QC[s]={...(c||{}),...r,h:mergeHist(stale?[]:c.h,r.h),at:Date.now()};QSTAT.err=null;
      const f=fxSym(r.cur);if(f&&!todo.includes(f))todo.push(f)}catch(e){QSTAT.err=e.message}}
  QSTAT.when=new Date();saveQC()}
async function refreshCryptoHist(){for(const s of cryptoSyms()){const c=QC[s];if(c&&c.h&&c.h.length&&c.h.at(-1)[0]>=dn(TODAY)-1)continue;
  try{let h=[],end=Date.now();for(let pg=0;pg<4;pg++){const st=end-300*864e5;const r=await fetch(`https://api.exchange.coinbase.com/products/${s}/candles?granularity=86400&start=${new Date(st).toISOString()}&end=${new Date(end).toISOString()}`);if(!r.ok)throw new Error('HTTP '+r.status);
      const k=await r.json();if(!k.length)break;h=h.concat(k.map(x=>[Math.floor(x[0]/86400),+x[4]]));end=st}
    h.sort((x,y)=>x[0]-y[0]);h=[...new Map(h).entries()];if(!h.length)throw new Error('sin datos');QC[s]={...(c||{}),h,p:c&&c.live?c.p:h.at(-1)[1],prev:c&&c.live?c.prev:h.at(-2)?.[1],cur:s.endsWith('EUR')?'EUR':'USD',at:Date.now()};QSTAT.err=null}catch(e){QSTAT.err=QSTAT.err||e.message}}saveQC()}
let WS=null,WSK='';
function openCryptoWS(){const syms=cryptoSyms(),key=syms.join(',');if(key===WSK&&WS)return;try{WS&&WS.close()}catch(e){}WS=null;WSK=key;QSTAT.live=false;if(!syms.length)return;
  try{WS=new WebSocket('wss://ws-feed.exchange.coinbase.com');
    WS.onopen=()=>{WS.send(JSON.stringify({type:'subscribe',product_ids:syms,channels:['ticker']}));QSTAT.live=true};
    WS.onclose=()=>{QSTAT.live=false;WS=null;WSK='';setTimeout(()=>{if(!WS&&cryptoSyms().length)openCryptoWS()},15000)};
    WS.onmessage=ev=>{try{const d=JSON.parse(ev.data);if(d.type!=='ticker'||!syms.includes(d.product_id))return;const c=QC[d.product_id]||(QC[d.product_id]={cur:d.product_id.endsWith('EUR')?'EUR':'USD',h:[]});c.p=+d.price;c.prev=+d.open_24h;c.ts=Math.floor(Date.parse(d.time)/1000);c.live=true;liveTick()}catch(e){}}}catch(e){}}
let tickT=null,lastAll=0;const liveTick=()=>{if(tickT)return;tickT=setTimeout(()=>{tickT=null;if($('app').hidden)return;if(S.tx.some(t=>t.tr&&t.tr.cl==='CRYPTO')&&Date.now()-lastAll>15000&&(VIEW==='cartera'||VIEW==='patrimonio')){lastAll=Date.now();renderAll()}else if(VIEW==='cartera')renderQuotes()},1500)};
function fxAt(cur,day){const f=fxSym(cur);if(!f)return cur==='GBp'||cur==='GBX'?100:1;const c=QC[f];if(!c)return null;const k=cur==='GBp'||cur==='GBX'?100:1;
  if(day==null)return c.p?c.p*k:null;const h=c.h||[];let lo=0,hi=h.length-1,r=-1;while(lo<=hi){const m=(lo+hi)>>1;if(h[m][0]<=day){r=m;lo=m+1}else hi=m-1}return r>=0?h[r][1]*k:(c.p?c.p*k:null)}
function priceEUR(pos){const c=QC[pos.sym];if(c&&c.p){const fx=c.cur==='USD'&&isCrypto(pos.sym)?fxAt('USD'):fxAt(c.cur);if(fx)return{p:c.p/fx,prev:c.prev?c.prev/fx:null,src:isCrypto(pos.sym)?(c.live?'Coinbase, en directo':'Coinbase'):'Yahoo Finance',ts:c.ts}}
  return pos.man!=null?{p:pos.man,prev:null,src:'precio manual'}:null}
function closeEUR(sym,day){const c=QC[sym];if(!c||!c.h||!c.h.length)return null;const h=c.h;let lo=0,hi=h.length-1,r=-1;while(lo<=hi){const m=(lo+hi)>>1;if(h[m][0]<=day){r=m;lo=m+1}else hi=m-1}if(r<0)return null;const fx=fxAt(c.cur,day);return fx?h[r][1]/fx:null}
const QARM={id:null,until:0};
const QRNG=[['1M',1],['3M',3],['6M',6],['1A',12],['MAX',0]];
function renderQuotes(){
  const P=S.pos;$('q-date').value=$('q-date').value||TODAY;
  if(!UI.qrng)UI.qrng='1A';$('q-rng').innerHTML=QRNG.map(([l])=>`<button type="button" data-qrng="${l}" aria-pressed="${UI.qrng===l}">${l}</button>`).join('');
  const rows=P.map(p=>{const q=priceEUR(p),v=q?q.p*p.qty:null,dv=q&&q.prev?(q.p-q.prev)*p.qty:null,g=q&&p.buy!=null?(q.p-p.buy)*p.qty:null;return{p,q,v,dv,g}});
  const tot=sum(rows.filter(r=>r.v!=null),r=>r.v),dtot=sum(rows.filter(r=>r.dv!=null),r=>r.dv),base=tot-dtot;
  $('q-val').textContent=P.length?eur(tot):'—';
  $('q-chg').innerHTML=P.length&&rows.some(r=>r.dv!=null)?`<span class="${dtot>=0?'up':'dn'}">${sgn(dtot)}${base>0?` (${pct(dtot/base,2)})`:''}</span> <span class="mu" style="font-size:14px;font-weight:500">hoy</span>`:'';
  const anyY=P.some(p=>!isCrypto(p.sym)),anyC=P.some(p=>isCrypto(p.sym));
  $('q-src').innerHTML=!P.length?'':QSTAT.err&&!rows.some(r=>r.q&&r.q.src!=='precio manual')?`<span class="wr">Sin conexión con las cotizaciones</span>`:`${QSTAT.live&&anyC?'<span class="live" aria-hidden="true"></span>Cripto en directo':''}${anyY&&proxyURL()&&QSTAT.when?`${QSTAT.live&&anyC?'. ':''}Actualizado a las ${pad(QSTAT.when.getHours())}:${pad(QSTAT.when.getMinutes())}`:anyY&&!proxyURL()?`${QSTAT.live&&anyC?'. ':''}Cotizaciones de bolsa disponibles en nunezsouto.com`:''}`;
  $('q-tab').tBodies[0].innerHTML=rows.length?rows.map(r=>{const c=QC[r.p.sym]||{},chg=r.q&&r.q.prev?r.q.p/r.q.prev-1:null;
    return`<tr><td><b>${esc(r.p.sym)}</b><small>${esc((c.name||r.p.name||'').replace(/\.$/,''))}${c.name||r.p.name?'. ':''}Desde ${fmtD(r.p.date)}</small></td><td class="n">${esc((PRIV?star:String)(r.p.qty.toLocaleString('es-ES',{maximumFractionDigits:6})))}</td>
    <td class="n">${r.q?eur2(r.q.p):'—'}<small>${r.q?(r.q.src==='Coinbase, en directo'?'<span class="live" aria-hidden="true"></span>':'')+esc(r.q.src):'sin cotización'}</small></td>
    <td class="n ${chg==null?'':chg>=0?'up':'dn'}">${chg==null?'—':pct(chg,2)}</td><td class="n"><b>${r.v!=null?eur(r.v):'—'}</b></td><td class="n ${r.g==null?'':r.g>=0?'up':'dn'}">${r.g==null?'—':sgn(r.g)}</td>
    <td class="noexp"><span class="inl"><button class="sm" type="button" data-tv="${esc(r.p.sym)}">Gráfica en directo</button>${QARM.id===r.p.id&&Date.now()<QARM.until?`<button class="sm arm" type="button" data-qdel="${esc(r.p.id)}" data-arm="1">¿Seguro?</button>`:`<button class="sm" type="button" data-qdel="${esc(r.p.id)}">Borrar</button>`}</span></td></tr>`}).join(''):'<tr><td colspan="7" class="empty">Aún no has añadido posiciones.</td></tr>';
  // gráfica diaria
  const m=(QRNG.find(x=>x[0]===UI.qrng)||QRNG[3])[1],d0=P.length?Math.min(...P.map(p=>dn(p.date))):dn(TODAY),from=Math.max(d0,m?dn(addMonths(TODAY,-m)):d0);
  const days=[...new Set(P.flatMap(p=>(QC[p.sym]&&QC[p.sym].h||[]).map(x=>x[0])))].filter(d=>d>=from&&d<=dn(TODAY)).sort((a,b)=>a-b);
  const pts=days.map(d=>{let v=0,ok=false;for(const p of P){if(dn(p.date)>d)continue;const c=closeEUR(p.sym,d);if(c!=null){v+=c*p.qty;ok=true}else if(p.man!=null){v+=p.man*p.qty}}return ok?[d,v]:null}).filter(Boolean);
  if(pts.length&&tot)pts.push([dn(TODAY),tot]);
  mount($('q-chart'),lines({aria:'Valor diario de las posiciones',zero:false,empty:P.length?(proxyURL()||anyC?'Cargando el histórico de cotizaciones…':'El histórico diario de bolsa está disponible en la versión de nunezsouto.com. Aquí se usa el precio manual.'):'Añade una posición para ver su valor día a día.',series:[{name:'Valor de las posiciones',color:'acc',area:true,pts}]}));
}
async function resolveISIN(isin){const k='map:'+isin,c=QC[k];if(c&&Date.now()-c.at<30*864e5)return c.s;
  let s0='';try{const j=await yq(`/search?q=${encodeURIComponent(isin)}`);const qs=(j.quotes||[]).filter(q=>q.symbol&&!/OPTION|FUTURE|INDEX|CURRENCY/.test(q.quoteType||''));
    const pref=['.DE','.F','.AS','.PA','.MI','.MC','.BR','.VI','.L','.SW',''],sc=q=>{const m=q.symbol.match(/\.[A-Z]+$/),i=pref.indexOf(m?m[0]:'');return i<0?50:i};qs.sort((a,b)=>sc(a)-sc(b));s0=qs[0]?qs[0].symbol:''}catch(e){return null}
  QC[k]={s:s0,at:Date.now()};saveQC();return s0}
async function refreshHoldings(){const H=holdings(),list=Object.values(H).filter(h=>h.cl!=='DERIVATIVE'&&h.cl!=='CRYPTO');if(!list.length||!proxyURL())return false;let changed=false;
  const todo=[];for(const h of list){if(!h.q){const s0=await resolveISIN(h.sym);if(s0){h.q=s0;changed=true}}if(h.q)todo.push(h.q)}
  const fx=new Set();for(const sym of todo){const c=QC[sym],stale=!c||!c.h||!c.h.length||c.h.at(-1)[0]<dn(TODAY)-6,fresh=c&&c.at&&Date.now()-c.at<55000;if(fresh)continue;
    try{const r=await yChart(sym,stale?'10y':'5d');QC[sym]={...(c||{}),...r,h:mergeHist(stale?[]:c.h,r.h),at:Date.now()};changed=true;const f=fxSym(r.cur);if(f)fx.add(f)}catch(e){QSTAT.err=e.message}}
  for(const f of fx){const c=QC[f];if(c&&c.at&&Date.now()-c.at<55000)continue;try{const r=await yChart(f,!c||!c.h||c.h.at(-1)[0]<dn(TODAY)-6?'10y':'5d');QC[f]={...(c||{}),...r,h:mergeHist(c&&c.h||[],r.h),at:Date.now()}}catch(e){}}
  QSTAT.when=new Date();saveQC();return changed}
const cryptoSyms=()=>[...new Set([...S.pos.map(p=>p.sym).filter(isCrypto),...Object.values(holdings()).filter(h=>h.cl==='CRYPTO').map(h=>h.q)])];
let qTimer=null,allT=null;const renderAllSoon=()=>{if(allT)return;allT=setTimeout(()=>{allT=null;if(!$('app').hidden)renderAll()},800)};
async function refreshQuotes(force){const hasH=S.tx.some(t=>t.tr&&t.tr.sym);if(!S.pos.length&&!hasH)return;if(document.hidden&&!force)return;openCryptoWS();
  const[ch]=await Promise.all([refreshHoldings(),refreshYahoo(),refreshCryptoHist()]);if($('app').hidden)return;if(hasH)renderAllSoon();else renderQuotes()}
function startQuotes(){if(qTimer)clearInterval(qTimer);qTimer=setInterval(()=>refreshQuotes(),60000);refreshQuotes(true)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshQuotes()});
const TVX={MC:'BME',AS:'EURONEXT',PA:'EURONEXT',BR:'EURONEXT',LS:'EURONEXT',DE:'XETR',F:'FWB',MI:'MIL',L:'LSE',SW:'SIX',VI:'VIE',CO:'OMXCOP',ST:'OMXSTO',HE:'OMXHEX',OL:'OSL',TO:'TSX'};
function tvSymbol(sym){if(isCrypto(sym)){const[b,q]=sym.split('-');return 'COINBASE:'+b+q}const m=sym.match(/^(.+)\.([A-Z]{1,2})$/);if(m&&TVX[m[2]])return TVX[m[2]]+':'+m[1].replace(/-/g,'_');return sym}
function openTV(sym){const box=$('tv-box');$('tv-h').textContent='Gráfica en directo de '+sym;$('tv-info').textContent='Datos y gráfica de TradingView. Si no aparece el valor, puede que TradingView lo llame de otra forma o que no lo tenga.';
  box.innerHTML='<div class="xpload">Cargando la gráfica…</div>';try{$('tvd').showModal()}catch(e){$('tvd').setAttribute('open','')}
  const wrap=document.createElement('div');wrap.className='tradingview-widget-container';const w=document.createElement('div');w.className='tradingview-widget-container__widget';w.style.height='100%';wrap.append(w);
  const sc=document.createElement('script');sc.src='https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';sc.async=true;
  sc.textContent=JSON.stringify({symbol:tvSymbol(sym),interval:'D',timezone:'Europe/Madrid',theme:'dark',style:'1',locale:'es',autosize:true,allow_symbol_change:true,backgroundColor:'#000000',hide_side_toolbar:false,support_host:'https://www.tradingview.com'});
  let done=false;sc.onload=()=>{done=true};sc.onerror=()=>{box.innerHTML='<div class="xpload">No se pudo cargar TradingView. Esta función necesita la versión de la herramienta publicada en nunezsouto.com.</div>'};
  setTimeout(()=>{if(!done&&box.querySelector('.xpload'))box.innerHTML='<div class="xpload">No se pudo cargar TradingView. Esta función necesita la versión de la herramienta publicada en nunezsouto.com.</div>'},8000);
  box.innerHTML='';wrap.append(sc);box.append(wrap)}

/* ================= render: cartera ================= */
let I=null,invLimit=15,valAll=false,invRows=[];
const RNG=[['1M',1],['3M',3],['6M',6],['1A',12],['MAX',0]];
function renderCartera(){
  $('c-rng').innerHTML=RNG.map(([l])=>`<button type="button" data-rng="${l}" aria-pressed="${UI.rng===l}">${l}</button>`).join('');
  const has=I.T.length||I.V.length;
  if(I.E==null){$('c-val').textContent=has?eur(I.capital):'—';$('c-chg').innerHTML='';$('c-asof').textContent=has?'Capital aportado neto. Añade una valoración para ver el valor de mercado y la rentabilidad.':'Aún no hay movimientos de inversión. Importa un extracto o cambia un movimiento a «Inversión».'}
  else{$('c-val').textContent=eur(I.Ve.v);const r=I.ret.find(x=>x.id===UI.rng)||I.ret.at(-1);
    $('c-chg').innerHTML=r&&r.r!=null?`<span class="${r.g>=0?'up':'dn'}">${sgn(r.g)} (${pct(r.r)})</span> <span class="mu" style="font-size:14px;font-weight:500">${r.l.toLowerCase()}</span>`:'';
    $('c-asof').textContent=`Última valoración: ${fmtD(fromDn(I.E))}${I.Ve.ap?'. Las posiciones sin valorar cuentan a precio de coste':''}`}
  // gráfica
  const m=(RNG.find(x=>x[0]===UI.rng)||RNG[4])[1],endT=Math.max(I.E??0,dn(TODAY));
  const s0=m&&I.E!=null?dn(addMonths(fromDn(I.E),-m)):(isFinite(I.first)?I.first-1:endT-30);
  const vpts=I.valueAt?[...new Set([s0,...I.vdates.filter(t=>t>s0)])].filter(t=>t>=I.first-1).map(t=>[t,I.valueAt(t).v]):[];
  const cpts=[];if(I.F.length){cpts.push([Math.max(s0,I.F[0].t-1),I.cap(I.F,Math.max(s0,I.F[0].t-1))]);for(const f of I.F)if(f.t>s0&&f.cat!=='Rendimiento')cpts.push([f.t,I.cap(I.F,f.t)]);cpts.push([I.E??endT,I.cap(I.F,endT)])}
  mount($('c-chart'),lines({aria:'Valor de la cartera y capital aportado',empty:'Sin movimientos de inversión todavía',series:[{name:'Valor',color:'acc',area:true,dots:true,pts:vpts},{name:'Aportado neto',color:'mut',step:true,w:1.8,dash:true,pts:cpts}],
    extra:t=>{if(!I.valueAt)return'';const g=I.valueAt(t).v-I.cap(I.F,t);return`<br>Diferencia: <b style="color:${g>=0?DK.up:DK.dn}">${sgn(g)}</b>`}}));
  // kpis
  const tg=I.totalGain,hist=I.ret.find(x=>x.id==='MAX');
  $('c-kpis').innerHTML=kpis([
    ['Capital aportado neto',eur(I.capital),`aportado ${eur(I.aport)}, retirado ${eur(I.retir)}`],
    ['Ganancia total',tg==null?'—':sgn(tg),tg==null?'necesita una valoración':(I.aport?pct(tg/I.aport)+' sobre lo aportado':''),tg==null?'':tg>=0?'up':'dn'],
    ['Rentabilidad anual (TAE)',hist?.tae!=null?pct(hist.tae):hist?.r!=null?pct(hist.r):'—',hist?.tae!=null?'desde tu primera aportación':'histórico'],
    ['Dividendos cobrados',eur(I.divs),'cupones y dividendos en cuenta']]);
  // rentabilidad
  if(I.E==null)$('c-ret').innerHTML='<p class="empty">Añade al menos una valoración para ver la rentabilidad.</p>';
  else{const rm=Math.max(.005,...I.ret.filter(x=>x.r!=null).map(x=>Math.abs(x.r)));
    $('c-ret').innerHTML=I.ret.map(x=>`<div class="rb"><span>${x.l}${x.note?`<small>${x.note}</small>`:x.tae!=null?`<small>TAE ${pct(x.tae)}</small>`:''}</span><span class="rt">${x.r!=null?`<i style="${x.r>=0?'left':'right'}:50%;width:${(Math.abs(x.r)/rm*50).toFixed(1)}%;background:var(${x.r>=0?'--up':'--dn'})"></i>`:''}</span><span class="rv">${x.r!=null?`<b class="${x.r>=0?'up':'dn'}">${pct(x.r)}</b><span>${sgn(x.g)}</span>`:'<span>Sin datos</span>'}</span></div>`).join('');}
  $('c-ret-sub').textContent=I.E!=null?`Hasta la última valoración (${fmtD(fromDn(I.E))}). Debajo, la ganancia en euros.`:'';
  // riesgo
  const R=I.risk;
  $('c-risk').innerHTML=!R?'<p class="empty">Necesita al menos 4 valoraciones mensuales de tu cartera.</p>':`<div class="risk">
    <div><span>Máxima caída</span><b class="dn">${pct(R.mdd)}</b><small>${R.mddT?'hasta '+ymLab(fromDn(R.mddT).slice(0,7)):''}</small></div>
    <div><span>Volatilidad anual</span><b>${pctU(R.vol,1)}</b><small>${R.vol<.08?'baja':R.vol<.16?'media':'alta'}</small></div>
    <div><span>Mejor mes</span><b class="up">${pct(R.best.r)}</b><small>${ymLab(fromDn(R.best.t-3).slice(0,7))}</small></div>
    <div><span>Peor mes</span><b class="${R.worst.r<0?'dn':'up'}">${pct(R.worst.r)}</b><small>${ymLab(fromDn(R.worst.t-3).slice(0,7))}</small></div>
    <div><span>Meses en positivo</span><b>${pctU(R.pos)}</b><small>${Math.round(R.pos*R.n)} de ${R.n}</small></div>
    <div><span>Rentabilidad anualizada</span><b class="${R.twr>=0?'up':'dn'}">${pct(R.twr)}</b><small>ponderada por tiempo</small></div></div>`;
  // posiciones
  const open=I.pos.filter(p=>!p.closed&&(p.value??p.capital)>0.005),closed=I.pos.filter(p=>p.closed);
  // efectivo: saldo de las cuentas del bróker (las que tienen posiciones)
  const brk=new Set(S.tx.filter(t=>t.tr).map(t=>t.acc)),PE=brk.size?patEngine(I):null;
  const cash=PE?PE.accs.filter(a=>brk.has(a)).map(a=>{const l=PE.byAcc[a],r=PE.last(l,PE.now);return{d:a,value:r>=0?l[r][1]:0,cash:true,g:'CASH',c:GCOL.CASH}}).filter(x=>Math.abs(x.value)>0.005):[];
  const W=I.posTot+sum(cash,x=>Math.max(0,x.value));
  {const by={};for(const p of [...open,...cash])by[p.g]=(by[p.g]||0)+Math.max(0,p.value??p.capital);$('c-donut').innerHTML=Object.keys(by).length?donutSVG(GORD.filter(c=>by[c]>0).map(c=>({v:by[c],c:GCOL[c]})),DK):''}
  const prow=(p,i)=>{const h=p.h,q=p.now,chg=q&&q.prev?q.p/q.prev-1:null;return`<tr><td><span class="dot" style="background:${p.c}"></span>${esc(p.d)}<small>${h?[p.g==='VAL'?CLS[h.cl]:'',p.d.includes(h.sym)?'':h.sym,'desde '+fmtD(h.first)].filter(Boolean).map(esc).join(', '):p.n+' movimientos'+(p.asof?', valorada el '+fmtD(p.asof):'')}</small></td>
    <td class="n">${h?esc((PRIV?star:String)(h.sh.toLocaleString('es-ES',{maximumFractionDigits:6}))):'—'}</td><td class="n">${q?(h&&h.cl==='BOND'?(PRIV?star:String)((q.p*100).toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2}))+' %':eur2(q.p)):'—'}${q?`<small>${esc(q.src)}${chg!=null?`, <span class="${chg>=0?'up':'dn'}">${pct(chg,2)} hoy</span>`:''}</small>`:''}</td>
    <td class="n"><b>${p.value!=null?eur(p.value):'<span class="tag">Sin valorar</span>'}</b></td><td class="n">${eur(p.capital)}</td>
    <td class="n ${p.gain==null?'':p.gain>=0?'up':'dn'}">${p.gain==null?'—':sgn(p.gain)}</td><td class="n ${p.r==null?'':p.r>=0?'up':'dn'}">${p.r==null?'—':pct(p.r)}${p.tae!=null?`<small>TAE ${pct(p.tae)}</small>`:''}</td>
    <td class="n">${W?pctU(Math.max(0,p.value??p.capital)/W,1):'—'}</td>
    <td class="n noexp">${h?'<span class="mu" style="font-size:13px">Automático</span>':`<span class="inl"><input type="text" inputmode="decimal" autocomplete="off" id="pos-${i}" aria-label="Valor actual de ${esc(p.d)}" placeholder="${p.value!=null&&!PRIV?esc(r2(p.value)):'Valor hoy'}"><button class="sm" type="button" data-posave="${i}">Guardar</button></span>`}</td></tr>`};
  const crow=x=>`<tr><td><span class="dot" style="background:${x.c}"></span>${esc(x.d)}<small>Saldo en cuenta, sin invertir</small></td><td class="n"></td><td class="n"></td><td class="n"><b>${eur(x.value)}</b></td><td class="n"></td><td class="n"></td><td class="n"></td><td class="n">${W?pctU(Math.max(0,x.value)/W,1):'—'}</td><td class="n noexp"><span class="mu" style="font-size:13px">Automático</span></td></tr>`;
  const all=[...open,...cash];
  $('c-pos').tBodies[0].innerHTML=all.length?GORD.map(gk=>{const g=all.filter(p=>p.g===gk);if(!g.length)return'';const v=sum(g,p=>Math.max(0,p.value??p.capital)),gn=sum(g,p=>p.gain||0);
    return`<tr class="grp"><td colspan="3"><span class="dot" style="background:${GCOL[gk]}"></span><b>${GRP[gk]}</b> <span class="mu">(${g.length})</span></td><td class="n"><b>${eur(v)}</b></td><td></td><td class="n ${gk==='CASH'?'':gn>=0?'up':'dn'}">${gk==='CASH'?'':sgn(gn)}</td><td></td><td class="n">${W?pctU(v/W,1):''}</td><td class="noexp"></td></tr>`+g.map(p=>p.cash?crow(p):prow(p,I.pos.indexOf(p))).join('')}).join(''):'<tr><td colspan="9" class="empty">Sin posiciones detectadas.</td></tr>';
  $('c-closed').hidden=!closed.length;$('c-closed-n').textContent=closed.length;
  $('c-closed-t').tBodies[0].innerHTML=closed.map(p=>`<tr><td><span class="dot" style="background:${p.c}"></span>${esc(p.d)}<small>${esc(CLS[p.cl])}, ${esc(p.h.sym)}</small></td><td>${fmtD(p.h.first)} – ${fmtD(fromDn(p.h.ev.at(-1)[0]))}</td><td class="n ${p.gain>=0?'up':'dn'}">${sgn(p.gain)}</td></tr>`).join('');
  // flujos mensuales
  const ms=I.T.length?monthsBetween(I.T[0].d,TODAY).slice(-30):[];
  const ag=ms.map(k=>{const l=I.T.filter(t=>t.d.startsWith(k));return[sum(l.filter(t=>t.cat==='Aportación'),t=>-t.a),-sum(l.filter(t=>t.cat==='Retirada'),t=>t.a),sum(l.filter(t=>t.cat==='Rendimiento'),t=>t.a)]});
  mount($('c-flow'),bars({aria:'Aportaciones y retiradas por mes',labels:ms.map(ymLab),long:ms.map(ymLong),empty:'Sin movimientos de inversión',series:[{name:'Aportaciones',color:'acc',vals:ag.map(a=>a[0])},{name:'Retiradas',color:'dn',vals:ag.map(a=>a[1])},{name:'Dividendos',color:'up',vals:ag.map(a=>a[2])}]}));
  // valoraciones
  const opts=[['','Cartera completa'],...I.dests.map(d=>[d,d])],cur=$('v-dest').value;
  $('v-dest').innerHTML=opts.map(([v,l])=>opt(v,l,v===cur)).join('');
  if(!cur&&I.dests.length&&I.mode!=='total')$('v-dest').value=I.dests[0];
  const vl=[...S.vals].map((v,i)=>({...v,i})).sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:(a.dest||'').localeCompare(b.dest||''));
  $('v-list').innerHTML=vl.length?vl.slice(0,valAll?1e9:8).map(v=>`<tr><td>${fmtD(v.d)}</td><td>${esc(v.dest||'Cartera completa')}</td><td class="n">${eur2(+v.v)}</td><td class="n noexp"><button class="sm" type="button" data-vdel="${v.i}" aria-label="Borrar valoración">Borrar</button></td></tr>`).join(''):'<tr><td colspan="4" class="empty">Todavía no hay valoraciones.</td></tr>';
  $('v-more').hidden=valAll||vl.length<=8;
  invRows=[...I.T].reverse();
  $('c-mov').tBodies[0].innerHTML=invRows.length?movRows(invRows.slice(0,invLimit)):'<tr><td colspan="5" class="empty">Sin movimientos de inversión.</td></tr>';
  $('c-more').hidden=invRows.length<=invLimit;
  renderQuotes();
}
const kpis=a=>a.map(([l,v,s,c])=>`<div class="kpi"><span>${l}</span><b class="${c||''}">${v}</b>${s&&s.startsWith('<')?s:`<small>${s||''}</small>`}</div>`).join('');
const opt=(v,l,sel)=>`<option value="${esc(v)}"${sel?' selected':''}>${esc(l)}</option>`;
const movRows=list=>list.map(t=>`<tr data-id="${esc(t.id)}"><td>${fmtD(t.d)}</td><td>${esc(t.c)}<small>${esc(t.acc)}${t.dest?', '+esc(t.dest):''}</small></td><td><select class="st" aria-label="Tipo">${Object.entries(TYPES).map(([k,l])=>opt(k,l,k===t.type)).join('')}</select></td><td><select class="sc" aria-label="Categoría">${catsOf(t.type).map(c=>opt(c,c,c===t.cat)).join('')}</select></td><td class="n ${t.a>0?'up':''}">${eur2(t.a)}</td></tr>`).join('');
const staticRows=list=>list.map(t=>`<tr><td>${fmtD(t.d)}</td><td>${esc(t.c)}<small>${esc(t.acc)}${t.dest?', '+esc(t.dest):''}</small></td><td>${esc(TYPES[t.type])}</td><td>${esc(t.cat)}</td><td class="n ${t.a>0?'up':''}">${r2(t.a)}</td></tr>`).join('');

/* ================= render: efectivo ================= */
let cashLimit=100,curRows=[],cashList=[],MM={};
function cashMonths(){const l=cashList;if(!l.length)return[];return monthsBetween(l[0].d,l.at(-1).d>TODAY?l.at(-1).d:TODAY)}
function renderEfectivo(){
  const accs=[...new Set(S.tx.map(t=>t.acc))];if(EP.acc!=='*'&&!accs.includes(EP.acc))EP.acc='*';
  $('e-acc').innerHTML=opt('*','Todas las cuentas',EP.acc==='*')+accs.map(a=>opt(a,a,a===EP.acc)).join('');$('e-accl').hidden=accs.length<2;
  const all=S.tx.filter(t=>EP.acc==='*'||t.acc===EP.acc);cashList=all.filter(t=>CASHT.has(t.type));
  const months=cashMonths();MM={};for(const k of months)MM[k]=agg(cashList,k+'-01',mEnd(k));
  if(!EP.anchor||(!months.includes(EP.anchor)&&EP.mode!=='cus'))EP.anchor=months.length>1&&months.at(-1)===CURM?months.at(-2):months.at(-1)||CURM;
  $('e-mode').value=EP.mode;
  const cus=EP.mode==='cus';$('e-cus1').hidden=$('e-cus2').hidden=!cus;$('e-nav').hidden=cus;
  if(cus){if(!EP.from)EP.from=addM(EP.anchor,-2)+'-01';if(!EP.to)EP.to=mEnd(EP.anchor);$('e-from').value=EP.from;$('e-to').value=EP.to}
  const p=period();$('e-plabel').textContent=p.lab+(p.from<=TODAY&&p.to>=TODAY&&EP.mode!=='12m'?' (en curso)':'');
  if(EP.mode!=='cus'){const f0=months[0]||CURM,st=STEP[EP.mode],pp=period(EP.mode,addM(EP.anchor,-st)),pn=period(EP.mode,addM(EP.anchor,st));$('e-prev').disabled=pp.to.slice(0,7)<f0;$('e-next').disabled=pn.from.slice(0,7)>CURM}
  if(!months.length){$('e-ins').textContent='Importa un extracto para empezar.';$('e-kpis').innerHTML='';for(const id of ['e-chart','e-flow','e-bal','e-yoyc'])mount($(id),bars({labels:[],series:[]}));$('e-gas').innerHTML=$('e-ing').innerHTML=$('e-inv').innerHTML='';renderTable(all,p);return}
  const a=agg(cashList,p.from,p.to);let c,clab;
  if(EP.cmp==='avg'){const to=fromDn(dn(p.from)-1),from=addMonths(p.from,-12);c=scaleAgg(agg(cashList,from,to),p.n/12);clab='la media'}
  else{const q=cmpPeriod(p);c=agg(cashList,q.from,q.to);clab=q.lab+(cashList.length&&cashList[0].d>q.from&&cashList[0].d<=q.to?' (datos parciales)':'')}
  const hasC=cashList.some(t=>t.d<p.from);
  const rate=a.ing>0?a.aho/a.ing:null;
  $('e-ins').textContent=a.ing<=0&&a.gas<=0?`${p.ph} no hay movimientos.`:a.ing<=0?`${p.ph} no hubo ingresos y gastaste ${eur(a.gas)}.`:
    rate>=0?`${p.ph} ahorraste el ${Math.round(rate*100)}\u00a0% de tus ingresos`+(a.net>0?` e invertiste ${eur(a.net)}.`:a.net<0?` y retiraste ${eur(-a.net)} de tus inversiones.`:'.'):`${p.ph} gastaste ${eur(-a.aho)} más de lo que ingresaste.`;
  const dl=(v,cv,good)=>{if(!hasC)return'<small>sin periodo previo</small>';const d=v-cv;if(Math.round(d)===0)return`<small>igual que ${esc(clab)}</small>`;return`<small class="${(d>0)===good?'up':'dn'}">${sgn(d)}${cv?` (${pct(d/Math.abs(cv),0)})`:''} vs ${esc(clab)}</small>`};
  // colchón
  const bal=balanceSeries(all),saldo=bal.pts.length?bal.pts.at(-1)[1]:null;
  const g12=monthsBetween(addM(CURM,-12),addM(CURM,-1)).map(k=>MM[k]?.gas).filter(x=>x!=null),gm=avg(g12.length?g12:Object.values(MM).map(x=>x.gas));
  const col=saldo!=null&&gm>0?saldo/gm:null;
  $('e-kpis').innerHTML=kpis([
    ['Ingresos',eur(a.ing),dl(a.ing,c.ing,true)],
    ['Gastos',eur(a.gas),dl(a.gas,c.gas,false)],
    ['Inversión neta',eur(a.net),`<small>aportado ${eur(a.aout)}, recibido ${eur(a.ain)}</small>`],
    ['Flujo de caja',sgn(a.flujo),dl(a.flujo,c.flujo,true),a.flujo>=0?'up':'dn'],
    ['Tasa de ahorro',rate==null?'—':pctU(rate),rate==null?'<small>sin ingresos</small>':hasC&&c.ing>0?`<small class="${rate>=c.aho/c.ing?'up':'dn'}">${pct(rate-c.aho/c.ing,0).replace('%','p.p.').replace('\u00a0p.p.',' p.p.')} vs ${esc(clab)}</small>`:'<small>de tus ingresos</small>',rate==null?'':rate>=0?'up':'dn'],
    ['Colchón de emergencia',col==null?'—':col.toFixed(1).replace('.',',')+' meses',col==null?'<small>sin columna de saldo</small>':`<small class="${col>=6?'up':col>=3?'':'dn'}">${eur(saldo)} cubren tu gasto medio (${eur(gm)}/mes)${col>=6?'':'. Objetivo: 6 meses'}</small>`]]);
  // gráfica mensual
  let show=months.slice(-30);const pend=p.to.slice(0,7);if(!show.includes(pend)&&months.includes(pend)){const i=months.indexOf(pend);show=months.slice(Math.max(0,i-29),i+1)}
  const sel=show.map((k,i)=>k>=p.from.slice(0,7)&&k<=p.to.slice(0,7)?i:-1).filter(i=>i>=0);
  const pick=j=>{EP.mode='mes';EP.anchor=show[j];cashLimit=100;renderEfectivo()};
  mount($('e-chart'),bars({aria:'Ingresos, gastos e inversión por mes',labels:show.map(ymLab),long:show.map(ymLong),sel,click:pick,series:[
    {name:'Ingresos',color:'up',vals:show.map(k=>MM[k].ing)},{name:'Gastos',color:'dn',vals:show.map(k=>MM[k].gas)},{name:'Inversión neta',color:'acc',vals:show.map(k=>MM[k].net)}],
    extra:j=>`<br>Flujo de caja: <b>${sgn(MM[show[j]].flujo)}</b>`}));
  mount($('e-flow'),bars({aria:'Flujo de caja por mes',labels:show.map(ymLab),long:show.map(ymLong),sel,click:pick,series:[{name:'Flujo de caja',color:v=>v>=0?'up':'dn',vals:show.map(k=>MM[k].flujo)}]}));
  // categorías
  const cats=(f,colr)=>{const ks=new Set([...Object.keys(a[f]),...Object.keys(c[f])]);return[...ks].map(k=>{const v=Math.max(0,a[f][k]||0),m=c[f][k]||0;return{l:k,v,m:hasC?m:null,c:colr,t:`${eur(v)}<small>${hasC?(m>0?`${pct((v-m)/m,0)} vs ${esc(clab)}`:'nuevo'):''}</small>`}}).filter(r=>r.v>0||r.m>0).sort((x,y)=>y.v-x.v||y.m-x.m)};
  const gsub=hasC?`La marca blanca es ${clab==='la media'?'tu media de los 12 meses anteriores':'lo que ingresaste en el '+clab}.`:'';
  $('e-ing-sub').textContent=gsub;
  const CM=catMedian(cashList,p.from,p.to,p.n),enCurso=p.to>=TODAY&&p.from<=TODAY;
  $('e-gas-sub').textContent=CM.n?`Lo que llevas gastado${enCurso?' (periodo en curso)':''} frente a la mediana de tus ${CM.n} meses anteriores${p.n>1?`, multiplicada por ${Math.round(p.n)} meses`:''}. Verde: no la superas. Rojo: la superas. La marca blanca es la mediana.`:'Lo que llevas gastado. Aún no hay meses anteriores para calcular tu mediana.';
  const gmx=Math.max(1,...CM.rows.map(r=>Math.max(r.v,r.ref||0)));
  $('e-gas').innerHTML=CM.rows.length?CM.rows.map(r=>{const over=r.ref!=null&&r.v>r.ref+.005,clr=r.ref==null?'#9A9A9A':over?'#FF4D4D':'#00D37F',d=r.ref!=null?r.v-r.ref:null;
    const note=r.ref==null?'Sin meses anteriores para comparar':!Math.round(d)?`Igual que tu mediana (${eur(r.ref)})`:`Mediana ${eur(r.ref)}: ${eur(Math.abs(d))} ${d>0?'por encima':'por debajo'}`;
    return`<div class="cm"><div class="cm1"><span>${esc(r.c)}</span><b class="${r.ref==null?'':over?'dn':'up'}">${eur(r.v)}</b></div><div class="ht"><i style="width:${Math.max(r.v?1:0,r.v/gmx*100).toFixed(1)}%;background:${clr}"></i>${r.ref?`<b style="left:${Math.min(99.6,r.ref/gmx*100).toFixed(1)}%"></b>`:''}</div><small>${note}</small></div>`}).join(''):'<p class="empty">Sin gastos en este periodo</p>';
  $('e-ing').innerHTML=hbars(cats('ic','#00D37F'),'Sin ingresos en este periodo');
  const il=a.inv;$('e-inv').innerHTML=il.length?il.slice(-10).reverse().map(t=>`<li><span>${esc(t.dest)}<small>${fmtD(t.d)}, ${esc(t.cat.toLowerCase())}</small></span><span class="${t.a>0?'up':''}">${eur2(t.a)}</span></li>`).join('')+(il.length>10?`<li><span class="mu">y ${il.length-10} movimientos más</span><span></span></li>`:'')+`<li class="tot"><span>Inversión neta</span><span>${eur2(a.net)}</span></li>`:'<li><span class="mu">Ningún movimiento de inversión en este periodo.</span><span></span></li>';
  // año contra año
  const Y=+p.to.slice(0,4),met=$('e-yoy').value,mv=k=>{const x=MM[k];return x?{gas:x.gas,ing:x.ing,aho:x.aho,net:x.net}[met]:0};
  const ks=MESL.map((_,i)=>Y+'-'+pad(i+1)),kp=MESL.map((_,i)=>(Y-1)+'-'+pad(i+1));
  const mc={gas:'dn',ing:'up',aho:'acc',net:'acc'}[met],ml={gas:'Gastos',ing:'Ingresos',aho:'Ahorro',net:'Inversión neta'}[met];
  $('e-yoy-key').innerHTML=`<span>${sw(DK[mc])}${Y}</span><span>${sw(DK.gray)}${Y-1}</span>`;
  const lastK=Y===+CURM.slice(0,4)?CURM:Y+'-12',idxs=ks.filter(k=>k<=lastK),ytd=sum(idxs,mv),ytdp=sum(idxs.map(k=>(Y-1)+k.slice(4)),mv);
  $('e-yoy-sub').textContent=kp.some(k=>MM[k])?`${ml} hasta ${MESL[+lastK.slice(5)-1]}: ${eur(ytd)} en ${Y} frente a ${eur(ytdp)} en ${Y-1}${ytdp?` (${pct((ytd-ytdp)/Math.abs(ytdp),0)})`:''}.`:`Aún no hay datos de ${Y-1} para comparar.`;
  mount($('e-yoyc'),bars({aria:'Año contra año',labels:MES,long:MESL.map(cap1),series:[{name:String(Y-1),color:'gray',vals:kp.map(mv)},{name:String(Y),color:mc,vals:ks.map(mv)}]}));
  // saldo
  $('e-bal-sub').textContent=bal.n?(bal.n>1?`Suma de ${bal.n} cuentas, según la columna de saldo de cada extracto.`:'Según la columna de saldo del extracto.'):'Tu extracto no incluye columna de saldo: asígnala al importar para ver esta gráfica.';
  mount($('e-bal'),lines({aria:'Saldo',empty:'Sin datos de saldo',series:[{name:'Saldo',color:'acc',area:true,w:2,pts:bal.pts}]}));
  renderTable(all,p);
}
function balanceSeries(all){const accs=[...new Set(all.filter(t=>t.s!=null&&isFinite(t.s)).map(t=>t.acc))];if(!accs.length)return{pts:[],n:0};
  const byD={};for(const t of all)if(t.s!=null&&isFinite(t.s)&&accs.includes(t.acc))(byD[t.d]||(byD[t.d]={}))[t.acc]=t.s;
  const last={},pts=[];for(const d of Object.keys(byD).sort()){Object.assign(last,byD[d]);pts.push([dn(d),sum(Object.values(last))])}return{pts,n:accs.length}}
function renderTable(all,p){
  const q=norm($('m-q').value.trim()),ty=$('m-type').value,per=$('m-per').value==='sel';
  curRows=all.filter(t=>(!ty||t.type===ty)&&(!per||(t.d>=p.from&&t.d<=p.to))&&(!q||t.n.includes(q))).reverse();
  $('e-mov').tBodies[0].innerHTML=curRows.length?movRows(curRows.slice(0,cashLimit)):'<tr><td colspan="5" class="empty">Ningún movimiento coincide.</td></tr>';
  $('e-more').hidden=curRows.length<=cashLimit}

/* ================= render: suscripciones ================= */
let SUB={subs:[],bills:[]};
const ic=(n,c)=>`<svg aria-hidden="true" style="color:var(--${c})"><use href="#i-${n}"/></svg>`;
function renderSubs(){
  SUB=detectSubs();const{subs,bills}=SUB,act=subs.filter(s=>s.status!=='cancelada');
  const mo=sum(act,s=>s.monthly),an=mo*12;
  const g12=sum(S.tx.filter(t=>t.type==='gasto'&&t.d>addMonths(TODAY,-12)),t=>-t.a);
  const yAgo=addMonths(TODAY,-12),rises=subs.filter(s=>s.change&&s.change.to>s.change.from&&s.change.d>=yAgo&&s.status!=='cancelada');
  const cut=act.filter(s=>S.subCut.includes(s.k)),cutY=sum(cut,s=>s.annual);
  $('s-kpis').innerHTML=kpis([
    ['Al mes en suscripciones',eur(mo),`${act.length} activas`],
    ['Al año',eur(an),g12?`el ${pctU(an/g12,1)} de tus gastos`:''],
    ['Recibos fijos al año',eur(sum(bills.filter(b=>b.status!=='cancelada'),b=>b.annual)),`${bills.filter(b=>b.status!=='cancelada').length} recibos`],
    ['Subidas de precio',String(rises.length),rises.length?`+${eur(sum(rises,s=>(s.change.to-s.change.from)*365.25/s.f.d))} al año`:'en los últimos 12 meses',rises.length?'wr':''],
    ['Ahorro si quitas las marcadas',eur(cutY),cut.length?`${cut.length} marcadas, ${eur(cutY*5)} en 5 años`:'marca alguna en la tabla',cut.length?'up':'']]);
  // avisos
  const ins=[];
  if(!subs.length&&!bills.length)ins.push(['info','acc','No hemos detectado cargos recurrentes. Hacen falta al menos 3 cobros mensuales (o 2 anuales) con un importe parecido.']);
  if(act.length)ins.push(['info','acc',`Pagas <b>${eur(mo)}</b> al mes en ${act.length} suscripciones: <b>${eur(an)}</b> al año${g12?`, el ${pctU(an/g12,1)} de todo lo que gastas`:''}.`]);
  for(const s of rises)ins.push(['up','warn',`<b>${esc(s.name)}</b> subió de ${eur2(s.change.from)} a ${eur2(s.change.to)} el ${fmtD(s.change.d)} (${pct((s.change.to-s.change.from)/s.change.from)}): ${eur((s.change.to-s.change.from)*365.25/s.f.d)} más al año.`]);
  for(const[g,re]of GROUPS){const l=act.filter(s=>re.test(s.n));if(l.length>=2)ins.push(['warn','warn',`Tienes ${l.length} ${g} a la vez (${l.map(s=>esc(s.name)).join(', ')}): ${eur(sum(l,s=>s.annual))} al año. ¿Usas todas?`])}
  const small=act.filter(s=>s.monthly<5);if(small.length>=2)ins.push(['info','acc',`${small.length} suscripciones pequeñas (menos de 5 € al mes) suman ${eur(sum(small,s=>s.annual))} al año.`]);
  for(const s of [...subs,...bills].filter(s=>s.status==='activa'&&s.f.m>=6&&dn(s.next)-dn(TODAY)<=45))ins.push(['warn','warn',`En ${dn(s.next)-dn(TODAY)} días se renueva <b>${esc(s.name)}</b> (${s.f.l.toLowerCase()}): ${eur2(s.cur)}. Si no la usas, es el momento de darla de baja.`]);
  for(const s of subs.filter(s=>s.status==='cancelada'&&s.last.d>=addMonths(TODAY,-6)))ins.push(['info','up',`<b>${esc(s.name)}</b> no se cobra desde el ${fmtD(s.last.d)}: parece cancelada. Ahorras ${eur(s.annualFull)} al año.`]);
  if(cut.length)ins.push(['info','up',`Si quitas ${cut.map(s=>esc(s.name)).join(', ')} ahorrarías <b>${eur(cutY)}</b> al año.`]);
  $('s-ins').innerHTML=ins.map(([i,c,h])=>`<div>${ic(i,c)}<span>${h}</span></div>`).join('');
  // próximos cobros
  const lim=dn(TODAY)+30,up=[...subs,...bills].filter(s=>s.status!=='cancelada'&&dn(s.next)<=lim).sort((a,b)=>a.next<b.next?-1:1);
  $('s-next').innerHTML=up.length?up.map(s=>`<li><span>${esc(s.name)}<small>${s.status==='pendiente'?'pendiente desde el '+fmtD(s.next):fmtD(s.next)}, ${s.f.l.toLowerCase()}</small></span><span>${eur2(s.cur)}</span></li>`).join('')+`<li class="tot"><span>Total próximos 30 días</span><span>${eur2(sum(up,s=>s.cur))}</span></li>`:'<li><span class="mu">Ningún cobro previsto en los próximos 30 días.</span><span></span></li>';
  // gráfica
  const ms=S.tx.length?monthsBetween(S.tx[0].d,TODAY).slice(-24):[],keys=new Set(subs.map(s=>s.k));
  const mv=ms.map(k=>sum(S.tx.filter(t=>keys.has(t.k)&&t.type==='gasto'&&t.d.startsWith(k)),t=>-t.a));
  mount($('s-chart'),bars({aria:'Gasto mensual en suscripciones',labels:ms.map(ymLab),long:ms.map(ymLong),empty:'Sin suscripciones detectadas',series:[{name:'Suscripciones',color:'acc',vals:subs.length?mv:[]}]}));
  const st=s=>s.status==='cancelada'?'<span class="pill">Posiblemente cancelada</span>':s.status==='pendiente'?'<span class="pill wr">Cobro pendiente</span>':'<span class="pill up">Activa</span>';
  $('s-tab').tBodies[0].innerHTML=subs.length?subs.map(s=>`<tr><td><b>${esc(s.name)}</b><small>${esc(s.cat)}. Desde ${fmtD(s.first)}, ${s.count} cobros, ${eur(s.total)} en total</small></td><td>${s.f.l}</td><td class="n">${eur2(s.cur)}${s.change?`<small class="${s.change.to>s.change.from?'wr':'up'}">antes ${eur2(s.change.from)}</small>`:''}</td><td class="n">${eur(s.annualFull)}</td><td>${s.status==='cancelada'?'—':fmtD(s.next)}</td><td>${st(s)}</td>
    <td class="noexp">${s.status==='cancelada'?'':`<label class="ck"><input type="checkbox" data-cut="${esc(s.k)}" aria-label="Me quitaría ${esc(s.name)}"${S.subCut.includes(s.k)?' checked':''}></label>`}</td><td class="noexp"><button class="sm" type="button" data-ign="${esc(s.k)}">No es suscripción</button></td></tr>`).join(''):'<tr><td colspan="8" class="empty">No hay suscripciones detectadas.</td></tr>';
  $('s-bills').tBodies[0].innerHTML=bills.length?bills.map(s=>`<tr><td><b>${esc(s.name)}</b><small>${esc(s.cat)}, ${s.count} cobros${s.status==='cancelada'?'. Ya no se cobra':''}</small></td><td>${s.f.l}</td><td class="n">${eur2(-s.last.a)}</td><td class="n">${eur2(s.mean)}</td><td class="n">${eur(s.annualFull)}</td><td>${s.status==='cancelada'?'—':fmtD(s.next)}</td><td class="noexp"><button class="sm" type="button" data-ign="${esc(s.k)}">Descartar</button></td></tr>`).join(''):'<tr><td colspan="7" class="empty">No hay recibos fijos detectados.</td></tr>';
}

function renderAlerts(){
  const v=VIEW,out=[];
  if(S.sample)out.push(['','Estás viendo datos de ejemplo de dos cuentas ficticias. Importa tu extracto para analizar las tuyas.','<button class="sm pri" type="button" data-act="imp">Importar mi extracto</button>']);
  if(FLASH)out.push(['',esc(FLASH),'<button class="sm" type="button" data-act="flash">Cerrar</button>']);
  $('alerts').innerHTML=out.map(([c,h,b])=>`<div class="alert ${c} noexp"><span>${h}</span>${b}</div>`).join('')}

/* ================= render: renta ================= */
function renderRenta(){
  const G=gainsAll(I),years=[...new Set([...S.tx.filter(t=>(t.type==='inversion'&&t.cat==='Rendimiento')||(t.type==='ingreso'&&t.cat==='Intereses')).map(t=>t.d.slice(0,4)),...G.map(g=>g.d.slice(0,4))])].sort().reverse();
  const cur=$('r-year').value;const Y=years.includes(cur)?cur:years[0];
  $('r-year').innerHTML=years.length?years.map(y=>opt(y,y,y===Y)).join(''):'<option>—</option>';
  if(!Y){$('r-ins').textContent='No hay dividendos, intereses ni ventas de inversiones en tus extractos.';$('r-kpis').innerHTML='';$('r-rcm').tBodies[0].innerHTML='';$('r-gp').tBodies[0].innerHTML='';$('r-tramos').innerHTML='';return}
  const R=rentaYear(Y,G);
  $('r-ins').textContent=`En ${Y} tu base del ahorro estimada es de ${eur(R.base)}: unos ${eur(R.cu.c)} de cuota, de los que el banco ya habría retenido ${eur(R.ret)}.`;
  const res=R.cu.c-R.ret;
  $('r-kpis').innerHTML=kpis([['Base del ahorro estimada',eur(R.base),`rendimientos ${eur(R.rcmB)}, ganancias ${sgn(R.gp)}`],['Cuota estimada',eur(R.cu.c),R.base>0?`tipo medio ${pctU(R.cu.c/R.base,1)}`:''],['Retenciones estimadas',eur(R.ret),'19 % sobre dividendos e intereses'],
    ['Resultado estimado',eur(Math.abs(res)),res>0?'a pagar por estas rentas':'a devolver por estas rentas',res>0?'dn':'up']]);
  $('r-rcm').tBodies[0].innerHTML=R.rows.map(r=>`<tr><td>${esc(r.l)}</td><td class="n">${eur2(r.n)}</td><td class="n">${eur2(r.n/.81)}</td><td class="n">${eur2(r.n/.81-r.n)}</td></tr>`).join('')+`<tr><td><b>Total</b></td><td class="n"><b>${eur2(R.rcmN)}</b></td><td class="n"><b>${eur2(R.rcmB)}</b></td><td class="n"><b>${eur2(R.ret)}</b></td></tr>`;
  $('r-gp').tBodies[0].innerHTML=R.gl.length?R.gl.map(g=>`<tr><td>${fmtD(g.d)}</td><td>${esc(g.dest)}${g.unk?'<small>sin valoraciones: coste igual al importe</small>':g.ap?'<small>coste aproximado</small>':''}</td><td class="n">${eur2(g.amt)}</td><td class="n">${eur2(g.cost)}</td><td class="n ${g.g>=0?'up':'dn'}">${sgn(g.g)}</td></tr>`).join(''):'<tr><td colspan="5" class="empty">Sin ventas ni reembolsos este año.</td></tr>';
  const mx=Math.max(1,...R.cu.parts.map(p=>p.x));
  $('r-tramos').innerHTML=R.cu.parts.map(p=>`<div class="hb"><span>${p.to===Infinity?'Más de '+r0(p.from):r0(p.from)+' – '+r0(p.to)}<small class="mu" style="display:block;font-size:13px">al ${Math.round(p.r*100)} %</small></span><span class="ht"><i style="width:${(p.x/mx*100).toFixed(1)}%;background:var(--acc)"></i></span><span class="hv">${eur(p.x)}<small>cuota ${eur(p.c)}</small></span></div>`).join('')+(R.base<=0&&R.gp<0?'<p class="meth">Tus pérdidas superan tus ganancias: en la declaración puedes compensarlas con los rendimientos (hasta un 25 %) o en los 4 años siguientes.</p>':'');
}
function rentaYear(Y,G){const ty=S.tx.filter(t=>t.d.startsWith(Y));
  const dv={};for(const t of ty)if(t.type==='inversion'&&t.cat==='Rendimiento'&&t.a>0)dv[t.dest]=(dv[t.dest]||0)+t.a;
  const ints=sum(ty.filter(t=>t.type==='ingreso'&&t.cat==='Intereses'),t=>t.a);
  const rows=[...Object.entries(dv).map(([d,n])=>({l:'Dividendos y cupones de '+d,n})),...(ints?[{l:'Intereses de cuentas',n:ints}]:[])];
  const rcmN=sum(rows,r=>r.n),rcmB=rcmN/.81,ret=rcmB-rcmN,gl=G.filter(g=>g.d.startsWith(Y)),gp=sum(gl,g=>g.g),base=Math.max(0,rcmB+gp);
  return{rows,rcmN,rcmB,ret,gl,gp,base,cu:cuota(base)}}

/* ================= render: ajustes ================= */
function renderReglas(){
  const kt=$('k-type').value||'gasto';$('k-type').innerHTML=Object.entries(TYPES).map(([k,l])=>opt(k,l,k===kt)).join('');
  const kc=$('k-cat').value;$('k-cat').innerHTML=catsOf(kt).map(c=>opt(c,c,c===kc)).join('');
  $('k-list').innerHTML=S.kw.length?S.kw.map((r,i)=>`<li><span>«${esc(r.q)}» → ${esc(TYPES[r.type])}, ${esc(r.cat)}<small>${S.tx.filter(t=>t.n.includes(r.q)).length} movimientos</small></span><button class="sm" type="button" data-delkw="${i}">Borrar</button></li>`).join(''):'<li><span class="mu">Sin reglas todavía.</span><span></span></li>';
  const cl=[...S.cats.gasto.map(c=>['gasto',c]),...S.cats.ingreso.map(c=>['ingreso',c])];
  $('cat-list').innerHTML=cl.length?cl.map(([t,c])=>`<li><span>${esc(c)}<small>${t==='gasto'?'gastos':'ingresos'}</small></span><button class="sm" type="button" data-delcat="${t}" data-n="${esc(c)}">Borrar</button></li>`).join(''):'<li><span class="mu">Sin categorías propias.</span><span></span></li>';
  const accs=[...new Set(S.tx.map(t=>t.acc))];
  $('acc-list').innerHTML=accs.length?accs.map((a,i)=>{const l=S.tx.filter(t=>t.acc===a);return`<li><span><input type="text" autocomplete="off" id="acc-${i}" value="${esc(a)}" aria-label="Nombre de la cuenta"><small>${l.length} movimientos, del ${fmtD(l[0].d)} al ${fmtD(l.at(-1).d)}</small></span><span class="inl"><button class="sm" type="button" data-renacc="${i}">Renombrar</button><button class="sm" type="button" data-delacc="${i}">Borrar</button></span></li>`}).join(''):'<li><span class="mu">Sin cuentas.</span><span></span></li>';
  const ru=Object.entries(S.rules);
  $('ru-list').innerHTML=ru.length?ru.map(([k,r])=>`<li><span>${esc(k)}<small>${esc(TYPES[r.type]||r.type)}, ${esc(r.cat)}</small></span><button class="sm" type="button" data-delru="${esc(k)}">Borrar</button></li>`).join(''):'<li><span class="mu">Aún no has cambiado ningún movimiento.</span><span></span></li>';
  $('ig-list').innerHTML=S.subIgnore.length?S.subIgnore.map(k=>`<li><span>${esc(k)}</span><button class="sm" type="button" data-unign="${esc(k)}">Recuperar</button></li>`).join(''):'<li><span class="mu">Ninguna.</span><span></span></li>';
}

/* ================= navegación ================= */
const VIEWS=[['patrimonio','Patrimonio'],['cartera','Cartera'],['efectivo','Movimientos'],['suscripciones','Suscripciones'],['renta','Renta'],['reglas','Ajustes']];
let VIEW='patrimonio',FLASH='',LASTR='';
const SHORT={patrimonio:'Patrim.',suscripciones:'Suscrip.',efectivo:'Movim.'};
const navHTML=sh=>VIEWS.map(([k,l])=>`<a href="#${k}" data-v="${k}"${sh&&SHORT[k]?` aria-label="${l}"`:''}><svg aria-hidden="true"><use href="#i-${k}"/></svg><span>${sh&&SHORT[k]||l}</span></a>`).join('');
$('nav').innerHTML=navHTML(false);$('tabbar').innerHTML=navHTML(true);
$('fk').innerHTML=VIEWS.map(([k,l],i)=>`<a href="#${k}" data-v="${k}"><kbd>${i+1}</kbd>${l}</a>`).join('');
function renderTape(){const it=[];
  if(PAT&&S.tx.length){const a=PAT.pt(Math.max(PAT.first,dn(addMonths(TODAY,-12)))),n=PAT.pt(PAT.now);it.push(['Patrimonio',eur(n.tot),a.tot>=Math.max(100,Math.abs(n.tot-a.tot)/10)?(n.tot-a.tot)/a.tot:null])}
  if(I.Ve){const y=I.ret.find(r=>r.id==='1A');it.push(['Cartera',eur(I.Ve.v),y&&y.r!=null?y.r:null])}else if(I.T.length)it.push(['Cartera',eur(I.capital),null]);
  for(const p of I.pos.filter(p=>!p.closed&&(p.value??p.capital)>0.5).slice(0,8))it.push([p.d,eur(p.value??p.capital),p.r]);
  const lm=addM(CURM,-1),a=agg(S.tx.filter(t=>CASHT.has(t.type)),lm+'-01',mEnd(lm));
  if(a.ing>0)it.push(['Ahorro en '+MES[+lm.slice(5)-1],pctU(a.aho/a.ing),null]);
  const sb=SUB.subs.filter(x=>x.status!=='cancelada');if(sb.length)it.push(['Suscripciones',eur(sum(sb,x=>x.monthly))+'/mes',null]);
  $('tape').innerHTML=it.map(([n,v,r])=>`<span><em>${esc(n)}</em><b>${v}</b>${r!=null?`<i class="${r>=0?'up':'dn'}">${r>=0?'▲':'▼'} ${pct(r)}</i>`:''}</span>`).join('');$('tape').hidden=!it.length}
function renderStat(){const accs=[...new Set(S.tx.map(t=>t.acc))];
  $('st-l').textContent=S.sample?'Datos de ejemplo':'Datos guardados solo en este navegador';
  $('st-c').textContent=S.tx.length?`${S.tx.length} movimientos en ${accs.length} ${accs.length===1?'cuenta':'cuentas'}, del ${fmtD(S.tx[0].d)} al ${fmtD(S.tx.at(-1).d)}`:'Sin datos';}
const tick=()=>{const d=new Date();$('st-r').textContent=`${fmtD(TODAY)} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`};tick();setInterval(tick,1000);
$('cmd-f').addEventListener('submit',e=>{e.preventDefault();const q=$('cmd').value.trim(),n=norm(q);if(!q)return;
  const i=+q,v=VIEWS.find(([k,l])=>norm(l).startsWith(n)||k.startsWith(n));
  if(i>=1&&i<=VIEWS.length)go(VIEWS[i-1][0]);else if(v&&n.length>=3)go(v[0]);
  else{$('m-q').value=q;$('m-type').value='';$('m-per').value='';cashLimit=100;$('mov-fold').open=true;go('efectivo');renderTable(S.tx.filter(t=>EP.acc==='*'||t.acc===EP.acc),period());setTimeout(()=>$('e-mov').scrollIntoView({block:'start'}),60);toast(`${curRows.length} movimientos con «${q}».`)}
  $('cmd').value='';$('cmd').blur()});
function renderAll(){prep();I=invEngine();renderPatrimonio();renderCartera();renderEfectivo();renderSubs();renderRenta();renderReglas();renderTape();renderStat();renderAlerts();document.body.classList.toggle('modo-privado',PRIV);$('b-priv').setAttribute('aria-pressed',PRIV);$('b-priv').setAttribute('aria-label',PRIV?'Mostrar cifras':'Ocultar cifras');$('b-priv').title=PRIV?'Mostrar cifras (P)':'Ocultar cifras (P)'}
function route(){const h=location.hash.slice(1)==='presupuesto'?'efectivo':location.hash.slice(1);
  LASTR=h;
  if(h==='inicio'||!S.tx.length){showLanding();return}
  $('landing').hidden=true;$('app').hidden=false;VIEW=VIEWS.some(v=>v[0]===h)?h:'patrimonio';
  for(const[k,l]of VIEWS){$('v-'+k).hidden=k!==VIEW;if(k===VIEW){$('pg-title').textContent=l;document.title=l+' · Analizador de cuentas'}}
  document.querySelectorAll('[data-v]').forEach(a=>a.toggleAttribute('aria-current',a.dataset.v===VIEW));
  renderAlerts();
  document.querySelectorAll('#v-'+VIEW+' .chart').forEach(c=>c._draw&&c.clientWidth!==c._w&&c._draw())}
addEventListener('hashchange',()=>{route();scrollTo(0,0)});
const go=v=>{if(location.hash==='#'+v)route();else location.hash=v};

/* ================= inicio ================= */
function showLanding(){$('app').hidden=true;$('landing').hidden=false;document.title='Analizador de cuentas';$('l-cont').hidden=!S.tx.length;$('l-cont').textContent=S.sample?'Seguir viendo el ejemplo':'Ir a mis datos';renderMock()}
function renderMock(){const keep=S;S=sample();prep();const E=invEngine();const r=E.ret.find(x=>x.id==='1A');const ms=E.vdates;
  const vpts=ms.map(t=>[t,E.valueAt(t).v]),cpts=[[E.F[0].t-1,0],...E.F.filter(f=>f.cat!=='Rendimiento').map(f=>[f.t,E.cap(E.F,f.t)]),[E.E,E.capital]];
  const lm=monthsBetween(addM(CURM,-1),addM(CURM,-1))[0],am=agg(S.tx,lm+'-01',mEnd(lm)),subs=detectSubs().subs.filter(s=>s.status!=='cancelada');
  const wasP=PRIV;PRIV=false;
  $('l-mock').innerHTML=`<span class="mu" style="font-size:14px">Valor de la cartera</span><div class="mv">${r0(E.Ve.v)}</div><span class="pill up">${sgnR(r.g)} (${pct(r.r)}) en 1 año</span>
   <div class="mr"><span>1M</span><span>3M</span><span>6M</span><span class="on">1A</span><span>MAX</span></div><div class="chart" id="l-chart" style="height:190px"></div>
   <div class="mrow"><div>Ahorro en ${MES[+lm.slice(5)-1]}<b>${pctU(am.aho/am.ing)}</b></div><div>Gastos en ${MES[+lm.slice(5)-1]}<b>${r0(am.gas)}</b></div><div>Suscripciones<b>${r0(sum(subs,s=>s.monthly))}/mes</b></div></div>
   <p class="mu" style="font-size:13px;margin-top:12px">Datos de ejemplo</p>`;
  mount($('l-chart'),lines({aria:'Ejemplo de evolución de la cartera',series:[{name:'Valor',color:'acc',area:true,pts:vpts},{name:'Aportado neto',color:'mut',step:true,dash:true,w:1.6,pts:cpts}]}));
  PRIV=wasP;S=keep;prep()}

/* ================= animación de carga ================= */
async function loader(title,steps,work){
  $('ld-title').textContent=title;$('ld-steps').innerHTML=steps.map(s=>`<li>${esc(s)}</li>`).join('');$('ld-bar').style.width='0';$('loader').hidden=false;
  const lis=[...$('ld-steps').children];let i=-1;
  const next=async label=>{if(i>=0&&lis[i])lis[i].className='ok';i++;if(lis[i]){if(label)lis[i].textContent=label;lis[i].className='on'}$('ld-bar').style.width=Math.min(100,i/steps.length*100)+'%';await sleep(RM?40:430)};
  try{await work(next);while(i<lis.length)await next();$('ld-bar').style.width='100%';await sleep(RM?40:300)}finally{$('loader').hidden=true}}

/* ================= importación ================= */
function num(v){if(typeof v==='number')return v;let s=String(v??'').replace(/[€\s\u00a0]|eur/gi,'').replace(/−/g,'-');if(!s)return NaN;let neg=false;
  if(/^\(.*\)$/.test(s)){neg=true;s=s.slice(1,-1)}if(/-$/.test(s)&&!/^-/.test(s)){neg=true;s=s.slice(0,-1)}
  const c=s.lastIndexOf(','),p=s.lastIndexOf('.');
  if(c>-1&&p>-1)s=c>p?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');
  else if(c>-1)s=(s.match(/,/g).length>1)?s.replace(/,/g,''):s.replace(',','.');
  else if(p>-1&&/^[-+]?\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
  const n=Number(s);return neg?-n:n}
const okD=(y,m,d)=>m>=1&&m<=12&&d>=1&&d<=31&&y>1990&&y<2100?y+'-'+pad(m)+'-'+pad(d):null;
function pdate(v){if(typeof v==='number')return v>20000&&v<80000?isoUTC(new Date(Math.round((v-25569)*864e5))):null;
  if(v instanceof Date&&!isNaN(v))return okD(v.getFullYear(),v.getMonth()+1,v.getDate());
  const s=String(v??'').trim();let m;
  if(m=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))return okD(+m[1],+m[2],+m[3]);
  if(m=s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})(?!\d)/)){let y=+m[3];if(y<100)y+=2000;return okD(y,+m[2],+m[1])}
  return null}
function parseCSV(text){text=text.replace(/^\uFEFF/,'');const head=text.split(/\r?\n/).slice(0,40).join('\n');
  const cnt=ch=>head.split(ch).length-1;const del=[';','\t',',','|'].sort((a,b)=>cnt(b)-cnt(a))[0];
  const rows=[];let row=[],f='',q=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(q){if(ch==='"'){if(text[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}
    else if(ch==='"'&&!f.trim())q=true;
    else if(ch===del){row.push(f);f=''}
    else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}
    else f+=ch}
  if(f||row.length){row.push(f);rows.push(row)}
  return rows.map(r=>r.map(x=>x.trim())).filter(r=>r.some(x=>x!==''))}
const HK=/fecha|concepto|importe|saldo|descrip|movimiento|cargo|abono|detalle|amount|date|balance|operaci|f\. ?valor|disponible/;
let imp=null;
function detect(rows){
  let h=-1;for(let i=0;i<Math.min(rows.length,30);i++){if(rows[i].filter(x=>typeof x==='string'&&HK.test(norm(x))).length>=2){h=i;break}}
  const w=Math.max(...rows.slice(0,80).map(r=>r.length));
  const head=Array.from({length:w},(_,i)=>h>=0&&rows[h][i]!==''&&rows[h][i]!=null?String(rows[h][i]):'Columna '+(i+1));
  const body=rows.slice(h+1).filter(r=>r.filter(x=>x!==''&&x!=null).length>=2);
  const n=head.map(norm),find=re=>n.findIndex(x=>re.test(x));
  const share=(i,f)=>{const s=body.slice(0,60);return s.length?s.filter(r=>f(r[i])).length/s.length:0};
  let fd=find(/fecha (de )?operaci|f\.? ?operac|f\.? ?operativ|^fecha$|^date$|completed date/);if(fd<0)fd=find(/fecha|date|^f\.? ?valor/);if(fd<0||share(fd,pdate)<.5){const g=head.findIndex((_,i)=>share(i,pdate)>.8);if(g>=0)fd=g}
  let co=find(/concepto|descrip|^movimiento|detalle|description|beneficiario/);
  let im=find(/importe|amount|cantidad/),ca=find(/cargo|debe\b|debit|reintegro/),ab=find(/abono|haber|credit|ingreso/),sa=find(/saldo|balance|disponible/);
  const numCols=head.map((_,i)=>i).filter(i=>i!==fd&&share(i,x=>x!==''&&x!=null&&isFinite(num(x))&&!pdate(x))>.8);
  if(im>=0&&share(im,x=>isFinite(num(x)))<.5)im=-1;
  if(im<0&&ca<0&&ab<0)im=numCols.find(i=>i!==sa)??-1;
  if(sa<0&&numCols.length>1&&im>=0)sa=numCols.filter(i=>i!==im).at(-1)??-1;
  if(co<0||share(co,x=>String(x??'').trim().length>2)<.5){let best=-1,bl=0;head.forEach((_,i)=>{if([fd,im,ca,ab,sa].includes(i))return;const l=sum(body.slice(0,40),r=>typeof r[i]==='string'&&!isFinite(num(r[i]))?r[i].length:0);if(l>bl){bl=l;best=i}});if(best>=0)co=best}
  return{head,body,map:{fd,co,im,ca,ab,sa}}}
function build(im=imp){const{body,map:M}=im;const out=[];let bad=0;
  for(const r of body){const d=M.fd>=0?pdate(r[M.fd]):null;let a;
    if(M.im>=0)a=num(r[M.im]);else{const c=M.ca>=0?num(r[M.ca]):NaN,b=M.ab>=0?num(r[M.ab]):NaN;a=(isFinite(b)?Math.abs(b):0)-(isFinite(c)?Math.abs(c):0);if(!isFinite(c)&&!isFinite(b))a=NaN}
    const c=M.co>=0?String(r[M.co]??'').replace(/\s+/g,' ').trim():'';
    if(!d||!isFinite(a)||a===0){bad++;continue}
    const s=M.sa>=0?num(r[M.sa]):NaN;out.push({d,c:c||'(sin concepto)',a:Math.round(a*100)/100,s:isFinite(s)?Math.round(s*100)/100:null})}
  return{out,bad}}
const confident=(out,im=imp)=>im.map.fd>=0&&im.map.co>=0&&(im.map.im>=0||im.map.ca>=0||im.map.ab>=0)&&out.length>0&&out.length>=.7*im.body.length;
const FLD=[['fd','Fecha'],['co','Concepto'],['im','Importe (con signo)'],['ca','Cargo / debe'],['ab','Abono / haber'],['sa','Saldo (opcional)']];
function showMap(target='map'){const{head,map}=imp;
  $(target).innerHTML='<h3 style="margin-top:18px">Columnas</h3><p class="msg">Revisa que cada dato está en su columna. Si tu banco separa cargos y abonos, deja «Importe» vacío.</p><div class="mapg">'+FLD.map(([k,l])=>`<label>${l}<select id="m-${k}" data-k="${k}">${opt(-1,'—',map[k]<0)}${head.map((h,i)=>opt(i,h,map[k]===i)).join('')}</select></label>`).join('')+'</div><div id="prev"></div>';preview()}
function preview(){const{out,bad}=build();
  if(BATCH&&BI>=0){const b=BATCH[BI];b.out=out;b.ok=confident(out,b.imp);const c=document.querySelector(`#f-list tbody tr:nth-child(${BI+1}) td:nth-child(2)`);if(c)c.innerHTML=batchCell(b)}
  if(!out.length){$('prev').innerHTML='<p class="msg">No se reconoce ningún movimiento con estas columnas.</p>';if(BATCH)batchGo();else $('f-go').disabled=true;return}
  const ds=out.map(r=>r.d).sort(),allPos=out.every(r=>r.a>0);
  $('prev').innerHTML=`<p class="msg">${out.length} movimientos del ${fmtD(ds[0])} al ${fmtD(ds.at(-1))}${bad?`. Se ignoran ${bad} filas sin fecha o importe`:''}.${allPos?' <b class="wr">Todos los importes son positivos: revisa que los gastos tengan signo o usa las columnas de cargo y abono.</b>':''}</p><div class="tw"><table><thead><tr><th>Fecha</th><th>Concepto</th><th class="n">Importe</th><th class="n">Saldo</th></tr></thead><tbody>${out.slice(0,5).map(r=>`<tr><td>${fmtD(r.d)}</td><td>${esc(r.c)}</td><td class="n">${eur2(r.a)}</td><td class="n">${r.s==null?'—':eur2(r.s)}</td></tr>`).join('')}</tbody></table></div>`;
  if(BATCH){batchGo();return}
  $('f-go').disabled=false;$('f-go').textContent=`Importar ${out.length} movimientos`}
const CDN='vendor/';
const scripts={};
const loadScript=src=>scripts[src]||(scripts[src]=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete scripts[src];ko(new Error('No se pudo cargar '+src))};document.head.append(s)}));
const getXLSX=()=>loadScript(CDN+'xlsx/0.18.5/xlsx.full.min.js').then(()=>window.XLSX);
const getPDFJS=()=>loadScript(CDN+'pdf.js/3.11.174/pdf.min.js').then(()=>{const L=window.pdfjsLib;L.GlobalWorkerOptions.workerSrc=CDN+'pdf.js/3.11.174/pdf.worker.min.js';return L});
const getJSPDF=()=>loadScript(CDN+'jspdf/2.5.1/jspdf.umd.min.js').then(()=>loadScript(CDN+'jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js')).then(()=>window.jspdf.jsPDF);
async function readPDF(f){const L=await getPDFJS();const doc=await L.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false}).promise;const lines=[];
  for(let p=1;p<=doc.numPages;p++){const pg=await doc.getPage(p),tcn=await pg.getTextContent(),rows={};
    for(const it of tcn.items){if(!it.str||!it.str.trim())continue;const y=Math.round(it.transform[5]/3)*3;(rows[y]||(rows[y]=[])).push({x:it.transform[4],s:it.str,w:it.width})}
    for(const y of Object.keys(rows).map(Number).sort((a,b)=>b-a)){const its=rows[y].sort((a,b)=>a.x-b.x);let s='',end=null;for(const it of its){s+=(end!=null?(it.x-end>8?'   ':it.x-end>1.5?' ':''):'')+it.s;end=it.x+it.w}lines.push(s.replace(/\s+$/,''))}}
  return pdfRows(lines)}
function pdfRows(lines){
  const D='\\d{1,2}[\\/.-]\\d{1,2}[\\/.-]\\d{2,4}|\\d{4}-\\d{2}-\\d{2}',AM='[-+−]?(?:\\d{1,3}(?:[.\\s]\\d{3})*,\\d{2}|\\d{1,3}(?:,\\d{3})*\\.\\d{2}|\\d+[.,]\\d{2})-?(?:\\s?(?:€|EUR))?';
  const RE=new RegExp(`^\\s*(${D})(?:\\s+(?:${D}))?\\s+(.+?)\\s+(${AM})(?:\\s+(${AM}))?\\s*$`);
  const out=[];let lastRow=null,cont=0;
  for(const raw of lines){const ln=raw.replace(/−/g,'-');const m=ln.match(RE);
    if(m){lastRow=[m[1],m[2].replace(/\s{2,}/g,' ').trim(),m[3],m[4]||''];out.push(lastRow);cont=0}
    else if(lastRow&&cont<2&&ln.trim().length<90&&!new RegExp(AM+'\\s*$').test(ln)&&!/p[aá]gina|saldo anterior|total|^\s*fecha/i.test(ln)&&!new RegExp('^\\s*('+D+')').test(ln)){lastRow[1]+=' '+ln.replace(/\s{2,}/g,' ').trim();cont++}
    else{lastRow=null}}
  const hasS=out.some(r=>r[3]);
  if(hasS&&out.every(r=>!/^-|-$/.test(r[2].trim()))){const S2=out.map(r=>num(r[3])),A=out.map(r=>Math.abs(num(r[2])));
    const fit=j=>{let n=0;for(let i=0;i<out.length;i++){const k=i-j;if(k<0||k>=out.length)continue;if(Math.abs(Math.abs(S2[i]-S2[k])-A[i])<.011)n++}return n};
    const dir=fit(-1)>fit(1)?-1:1;
    for(let i=0;i<out.length;i++){const k=i-dir;let sg=null;
      if(k>=0&&k<out.length&&isFinite(S2[k])){const d=S2[i]-S2[k];if(Math.abs(d-A[i])<.011)sg=1;else if(Math.abs(d+A[i])<.011)sg=-1}
      if(sg==null)sg=/nomina|abono|ingreso|transferencia recibida|bizum recibido|devolucion|intereses|dividendo|reembolso/.test(norm(out[i][1]))?1:-1;
      if(sg===-1)out[i][2]='-'+out[i][2]}}
  return out.length?[['Fecha','Concepto','Importe','Saldo'],...out]:[]}
/* ---- extractos de Trade Republic: cuenta y bróker en un solo archivo ---- */
const TRHEAD=['datetime','date','category','type','asset_class','symbol','shares','price','amount','fee','tax','transaction_id'];
const isTR=head=>Array.isArray(head)&&TRHEAD.every(k=>head.map(x=>String(x).trim()).includes(k));
const MCC=[['Supermercado',[5411,5422,5441,5451,5462,5499]],['Restaurantes',[5812,5813,5814]],['Transporte',[4011,4111,4112,4121,4131,4784,4789,5172,5541,5542,5552,7512,7523,4511,4582]],
  ['Compras',[5200,5251,5310,5311,5331,5399,5611,5621,5631,5641,5651,5655,5661,5691,5699,5712,5719,5722,5732,5734,5735,5931,5941,5942,5943,5944,5945,5946,5947,5948,5949,5977,5992,5993,5994,5995,5999,7230,7298]],
  ['Salud',[5122,5912,8011,8021,8031,8041,8042,8043,8049,8050,8062,8071,8099]],['Ocio',[4722,5815,5816,7011,7032,7832,7841,7922,7929,7932,7933,7941,7991,7992,7994,7996,7998,7999]],
  ['Suscripciones',[4899,5817,5818,5968,7997]],['Suministros',[4812,4814,4816,4900]],['Efectivo',[6010,6011]],['Impuestos',[9211,9222,9311,9399]],['Seguros',[5960,6300]],['Comisiones',[6012,6051]]];
function mccCat(code){const n=+code;if(!n)return null;if(n>=3000&&n<=3350)return'Transporte';if(n>=3501&&n<=3999)return'Ocio';const m=MCC.find(([,l])=>l.includes(n));return m?m[0]:null}
function parseTR(rows){
  const H=rows[0].map(x=>String(x).trim()),ix={};H.forEach((h,i)=>ix[h]=i);const g=(r,k)=>ix[k]==null?'':String(r[ix[k]]??'').trim(),f=x=>{const n=Number(x);return isFinite(n)?n:0};
  const R=rows.slice(1).map(r=>({dt:g(r,'datetime'),d:g(r,'date'),ty:g(r,'type'),cl:g(r,'asset_class'),name:g(r,'name'),sym:g(r,'symbol'),sh:f(g(r,'shares')),px:f(g(r,'price')),
    a:Math.round((f(g(r,'amount'))+f(g(r,'fee'))+f(g(r,'tax')))*100)/100,desc:g(r,'description'),cp:g(r,'counterparty_name'),mcc:g(r,'mcc_code'),tid:g(r,'transaction_id')}))
    .filter(x=>/^\d{4}-\d{2}-\d{2}$/.test(x.d)).sort((a,b)=>a.dt<b.dt?-1:a.dt>b.dt?1:0);
  // el titular es a quien van sus propias transferencias salientes
  const owners={};for(const x of R){const m=x.desc.match(/^Outgoing transfer for (.+)$/i);if(m){const k=norm(m[1]).replace(/\s+/g,' ').trim();owners[k]=(owners[k]||0)+1}}
  const holder=Object.entries(owners).sort((a,b)=>b[1]-a[1])[0]?.[0]||'',own=n=>!!holder&&norm(n).replace(/\s+/g,' ').trim()===holder;
  let bal=0;const out=[];
  for(const x of R){bal=Math.round((bal+x.a)*100)/100;let c,fx,tr=null;const nm=x.name||x.sym;
    switch(x.ty){
      case'BUY':c='Compra '+nm;fx={type:'inversion',cat:'Aportación'};break;
      case'SELL':c='Venta '+nm;fx={type:'inversion',cat:'Retirada'};break;
      case'FREE_RECEIPT':c='Recibido gratis: '+nm;fx={type:'inversion',cat:'Aportación'};break;
      case'MIGRATION':c='Traslado de '+nm;fx={type:'inversion',cat:'Aportación'};break;
      case'DIVIDEND':c='Dividendo '+nm;fx={type:'inversion',cat:'Rendimiento'};break;
      case'INTEREST_PAYMENT':if(x.cl==='BOND'&&x.sym){c='Cupón '+nm;fx={type:'inversion',cat:'Rendimiento'}}else{c='Intereses Trade Republic';fx={type:'ingreso',cat:'Intereses'}}break;
      case'BENEFITS_SAVEBACK':c='Saveback Trade Republic';fx={type:'ingreso',cat:'Bonificaciones'};break;
      case'STOCKPERK':c='Stockperk Trade Republic';fx={type:'ingreso',cat:'Bonificaciones'};break;
      case'GIFT':c=x.a<0?'Regalo de acciones enviado':'Regalo de acciones recibido';fx=x.a<0?{type:'gasto',cat:'Otros gastos'}:{type:'ingreso',cat:'Bonificaciones'};break;
      case'CUSTOMER_INPAYMENT':c='Ingreso con tarjeta en Trade Republic';fx={type:'traspaso',cat:'Traspaso'};break;
      case'TRANSFER_INBOUND':case'TRANSFER_INSTANT_INBOUND':c=own(x.cp)?'Transferencia propia recibida':'Transferencia de '+(x.cp||'otra cuenta');fx=own(x.cp)?{type:'traspaso',cat:'Traspaso'}:{type:'ingreso',cat:'Transferencias'};break;
      case'TRANSFER_OUTBOUND':case'TRANSFER_INSTANT_OUTBOUND':case'CUSTOMER_OUTBOUND_REQUEST':c=own(x.cp)?'Transferencia a tu otra cuenta':'Transferencia a '+(x.cp||'otra cuenta');fx=own(x.cp)?{type:'traspaso',cat:'Traspaso'}:{type:'gasto',cat:'Otros gastos'};break;
      case'CARD_TRANSACTION':case'CARD_TRANSACTION_INTERNATIONAL':{c=x.name||x.desc||'Pago con tarjeta';const mc=mccCat(x.mcc);fx=x.a<0?{type:'gasto',cat:mc||GAS.find(y=>y[1].test(norm(c)))[0]}:{type:'ingreso',cat:'Devoluciones'};break}
      default:c=x.name||x.desc||x.ty;fx=null}
    if(x.sym&&['BUY','SELL','FREE_RECEIPT','MIGRATION','DIVIDEND','INTEREST_PAYMENT'].includes(x.ty))tr={sym:x.sym,cl:x.cl||'OTRO',name:x.name||x.sym,ty:x.ty,sh:['DIVIDEND','INTEREST_PAYMENT'].includes(x.ty)?0:x.sh,px:x.px};
    if(!x.a&&!(tr&&tr.sh))continue;
    const o={d:x.d,c,a:x.a,s:bal,tid:x.tid};if(fx)o.fx=fx;if(tr)o.tr=tr;out.push(o)}
  return out}
async function readRows(f){
  if(/\.pdf$/i.test(f.name))return readPDF(f);
  if(/\.xlsx?$/i.test(f.name)){const X=await getXLSX();const wb=X.read(await f.arrayBuffer(),{type:'array',cellDates:true});
    let best=[];for(const n of wb.SheetNames){const r=X.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:''}).map(r=>r.map(x=>typeof x==='string'?x.trim():x)).filter(r=>r.some(x=>x!==''));if(r.length>best.length)best=r}return best}
  const buf=await f.arrayBuffer();let t=new TextDecoder('utf-8').decode(buf);if(t.includes('\uFFFD'))t=new TextDecoder('windows-1252').decode(buf);
  const j=tryBackup(t);if(j)return{backup:j};const rows=parseCSV(t);if(rows.length&&isTR(rows[0]))return{tr:rows};return rows}
function tryBackup(t){t=t.trim();if(!t.startsWith('{'))return null;try{return fromJSON(JSON.parse(t))}catch(e){return null}}
const BANKS=['santander','bbva','caixabank','sabadell','openbank','revolut','bankinter','unicaja','kutxabank','abanca','ibercaja','myinvestor','n26','wise','imagin','cajamar','deutsche bank','evo','ing'];
function guessAcc(fname,extra=[]){const n=norm(fname).replace(/[_\-.]+/g,' ');const b=BANKS.find(b=>new RegExp('\\b'+b+'\\b').test(n));const base=b?'Cuenta '+(b.length<=4?b.toUpperCase():tc(b)):'Cuenta';
  const accs=new Set([...(S.sample?[]:S.tx.map(t=>t.acc)),...extra]);if(!accs.has(base)&&b)return base;let i=accs.size+1;while(accs.has(base+' '+i))i++;return b?base+' '+i:'Cuenta '+i}
function finishImport(out,acc){
  if(out.length>1&&out[0].d>out.at(-1).d)out.reverse();
  if(S.sample)S={...blank(),rules:S.rules,kw:S.kw,cats:S.cats};
  const ck=t=>t.tid?'id:'+t.tid:t.d+'|'+t.a+'|'+t.c,have={};for(const t of S.tx)if(t.acc===acc){const k=ck(t);have[k]=(have[k]||0)+1}
  const seen={};let o=S.tx.reduce((m,t)=>Math.max(m,t.o||0),0)+1,add=0,dup=0;const base=Date.now().toString(36);
  for(const r of out){const k=ck(r);seen[k]=(seen[k]||0)+1;if(seen[k]<=(have[k]||0)){dup++;continue}S.tx.push({id:base+'-'+o,...r,acc,o:o++});add++}
  save();return{add,dup}}
async function runImport(out,acc){return runImportBatch([{out,acc}])}
async function runImportBatch(list){const tot=sum(list,x=>x.out.length);let add=0,dup=0;
  await loader(list.length>1?'Analizando tus extractos':'Analizando tu extracto',[`Clasificando ${tot.toLocaleString('es-ES')} movimientos`,'Buscando suscripciones y recibos','Calculando rentabilidad y patrimonio','Preparando gráficas'],async next=>{
    await next();for(const x of list){const r=finishImport(x.out,x.acc);add+=r.add;dup+=r.dup}prep();await next();detectSubs();await next();I=invEngine();await next()});
  const accs=[...new Set(list.map(x=>x.acc))];
  FLASH=`Importados ${add.toLocaleString('es-ES')} movimientos`+(list.length>1?` de ${list.length} archivos`:'')+` en ${accs.length>1?accs.length+' cuentas':'«'+accs[0]+'»'}`+(dup?` (${dup.toLocaleString('es-ES')} ya estaban y se han omitido)`:'')+'. Revisa la clasificación en Movimientos.';
  EP.anchor=null;renderAll();go('patrimonio');refreshQuotes(true)}
let BATCH=null,BI=-1;
async function readOne(f){const rows=await readRows(f);if(rows&&rows.backup)return{name:f.name,backup:rows.backup};if(rows&&rows.tr){const out=parseTR(rows.tr);return{name:f.name,tr:true,out,ok:out.length>0,empty:!out.length}}if(!rows||!rows.length)return{name:f.name,empty:true,out:[]};
  const im=detect(rows),r=build(im);return{name:f.name,imp:im,out:r.out,ok:confident(r.out,im)}}
function assignAccs(items){const used=[];for(const x of items){if(x.empty||x.backup)continue;x.acc=x.tr?'Trade Republic':guessAcc(x.name,used);used.push(x.acc)}}
const batchCell=b=>{if(b.empty)return'<span class="dn">Sin movimientos reconocibles</span>';if(!b.out.length)return'<span class="wr">Revisa las columnas</span>';const ds=b.out.map(r=>r.d).sort();return`${b.out.length.toLocaleString('es-ES')}, del ${fmtD(ds[0])} al ${fmtD(ds.at(-1))}${b.ok?'':' <span class="wr">(revisa las columnas)</span>'}`};
function batchGo(){const ok=BATCH.filter(b=>b.out&&b.out.length),n=sum(ok,b=>b.out.length);$('f-go').disabled=!n;$('f-go').textContent=n?`Importar ${n.toLocaleString('es-ES')} movimientos de ${ok.length} ${ok.length===1?'archivo':'archivos'}`:'Importar'}
function renderBatch(){
  $('map').innerHTML=`<h3 style="margin-top:18px">Archivos</h3><p class="msg">Comprueba la cuenta de cada archivo. Si varios son de la misma cuenta, ponles el mismo nombre: los movimientos repetidos no se duplican.</p><div class="tw"><table class="stack" id="f-list"><thead><tr><th>Archivo</th><th>Movimientos</th><th>Cuenta</th><th></th></tr></thead><tbody>${BATCH.map((b,i)=>`<tr><td>${esc(b.name)}</td><td>${batchCell(b)}</td><td>${b.empty?'':`<input type="text" autocomplete="off" data-bacc="${i}" value="${esc(b.acc)}" aria-label="Cuenta de ${esc(b.name)}">`}</td><td>${b.empty?'':(b.tr?'<span class="tag">Trade Republic</span>':`<button class="sm" type="button" data-bmap="${i}">${BI===i?'Ocultar columnas':'Revisar columnas'}</button>`)}</td></tr>`).join('')}</tbody></table></div><div id="bmap"></div>`;
  batchGo();if(BI>=0){imp=BATCH[BI].imp;showMap('bmap')}}
function showBatch(items){
  if(items.length===1&&!items[0].empty&&!items[0].tr){BATCH=null;BI=-1;imp=items[0].imp;$('f-accl').hidden=false;$('f-acc').value=items[0].acc;$('f-msg').textContent=items[0].ok?'':'No hemos podido reconocer todas las columnas. Revísalas antes de importar.';showMap();return}
  BATCH=items;BI=-1;$('f-accl').hidden=true;$('f-msg').textContent=items.some(b=>!b.ok&&!b.empty)?'Algún archivo necesita que revises sus columnas.':'';renderBatch()}
async function landingFiles(files){files=[...files];if(!files.length)return;let items=[];
  try{await loader('Analizando tus extractos',[files.length>1?`Leyendo ${files.length} archivos`:'Leyendo el archivo','Detectando columnas'],async next=>{await next();for(const f of files)items.push(await readOne(f));await next()})}
  catch(e){toast('No se pudo leer algún archivo. Prueba a exportarlo en CSV o Excel.');return}
  const bk=items.find(x=>x.backup);if(bk&&files.length===1){restore(bk.backup);return}
  items=items.filter(x=>!x.backup);assignAccs(items);
  if(!items.some(x=>x.out&&x.out.length)){toast('Los archivos están vacíos o no tienen movimientos reconocibles.');return}
  if(items.every(x=>x.ok||x.empty))return runImportBatch(items.filter(x=>x.ok).map(x=>({out:x.out,acc:x.acc})));
  openImp(true);$('f-name').textContent=files.length>1?`${files.length} archivos elegidos`:files[0].name;showBatch(items)}
async function dialogFiles(files){files=[...files];if(!files.length)return;$('f-name').textContent=files.length>1?`${files.length} archivos elegidos`:files[0].name;
  $('f-msg').textContent=files.length>1?`Leyendo ${files.length} archivos…`:'Leyendo '+files[0].name+'…';
  try{const items=[];for(const f of files)items.push(await readOne(f));
    const bk=items.find(x=>x.backup);if(bk&&files.length===1)return restore(bk.backup);
    const its=items.filter(x=>!x.backup);if(!its.some(x=>x.out&&x.out.length)){$('f-msg').textContent='Los archivos están vacíos o no tienen movimientos reconocibles.';return}
    assignAccs(its);if(its.length===1&&$('f-acc').value.trim())its[0].acc=$('f-acc').value.trim();showBatch(its)}
  catch(e){$('f-msg').textContent='No se pudo leer algún archivo. Prueba a exportarlo en CSV o Excel.'}}
function restore(j){S=j;S.sample=false;save();FLASH=`Copia de seguridad restaurada: ${j.tx.length} movimientos.`;closeImp();EP.anchor=null;renderAll();go('patrimonio');refreshQuotes(true)}
function openImp(keep){if(!keep){imp=null;BATCH=null;BI=-1;$('f-accl').hidden=false;$('map').innerHTML='';$('f-msg').textContent='';$('f-go').disabled=true;$('f-go').textContent='Importar';$('f-file').value='';$('f-name').textContent='Ningún archivo elegido';$('f-acc').value=''}try{$('imp').showModal()}catch(e){$('imp').setAttribute('open','')}}
function closeImp(){try{$('imp').close()}catch(e){$('imp').removeAttribute('open')}}

/* ================= exportar ================= */
let dlP=null;
const getDL=()=>dlP||(dlP=Promise.race([window.claude?.use?.('downloads')??Promise.resolve(null),sleep(5000).then(()=>null)]).catch(()=>null));
getDL();
async function saveFile(filename,data){const d=await getDL();
  if(d){try{await d.save({filename,data});toast('Archivo guardado: '+filename)}catch(e){toast(e?.code==='declined'?'Descarga cancelada.':e?.code==='host_unavailable'?'Esta app no puede guardar archivos: abre el analizador en un navegador.':'No se pudo guardar el archivo.')}return}
  const blob=data instanceof Blob?data:new Blob([data]);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('Descargando '+filename)}
const fname=ext=>`analisis-cuentas-${TODAY}.${ext}`;
const D8=s=>new Date(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10),12));
function sheetData(){prep();const E=invEngine(),{subs,bills}=detectSubs(),cash=S.tx.filter(t=>CASHT.has(t.type)),ms=cash.length?monthsBetween(cash[0].d,cash.at(-1).d):[];
  const mon=ms.map(k=>({k,...agg(cash,k+'-01',mEnd(k))})),P=patEngine(E);return{E,subs,bills,cash,ms,mon,P}}
async function buildXLSX(){const X=await getXLSX();const{E,subs,bills,cash,ms,mon,P}=sheetData();const wb=X.utils.book_new(),SH=[];
  const EUR='#,##0.00 "€"',PC='0.0%',DT='dd/mm/yyyy';
  const add=(name,aoa,cols)=>{SH.push({name,aoa,cols});const ws=X.utils.aoa_to_sheet(aoa,{cellDates:true,dateNF:DT});ws['!cols']=cols.map(c=>({wch:c[0]}));
    const rg=X.utils.decode_range(ws['!ref']||'A1');for(let R=1;R<=rg.e.r;R++)cols.forEach((c,C)=>{const cell=ws[X.utils.encode_cell({r:R,c:C})];if(cell&&c[1]&&(cell.t==='n'||cell.t==='d'))cell.z=c[1]});X.utils.book_append_sheet(wb,ws,name)};
  const accs=[...new Set(S.tx.map(t=>t.acc))],l12=mon.filter(m=>m.k<CURM).slice(-12),y1=E.ret.find(r=>r.id==='1A');
  add('Resumen',[['Concepto','Valor'],['Generado',D8(TODAY)],['Cuentas',accs.join(', ')],['Movimientos',S.tx.length],['Desde',S.tx.length?D8(S.tx[0].d):''],['Hasta',S.tx.length?D8(S.tx.at(-1).d):''],
    ['Valor de la cartera',E.Ve?E.Ve.v:''],['Capital aportado neto',E.capital],['Ganancia total',E.totalGain??''],['Rentabilidad 1 año',y1?.r??''],['Dividendos cobrados',E.divs],
    ['Ingresos últimos 12 meses',sum(l12,m=>m.ing)],['Gastos últimos 12 meses',sum(l12,m=>m.gas)],['Inversión neta últimos 12 meses',sum(l12,m=>m.net)],['Tasa de ahorro últimos 12 meses',sum(l12,m=>m.ing)?sum(l12,m=>m.aho)/sum(l12,m=>m.ing):''],
    ['Suscripciones al año',sum(subs,s=>s.annual)]],[[34],[30,null]]);
  const ws0=wb.Sheets.Resumen;for(const r of [7,8,9,11,12,13,14,16])if(ws0['B'+r])ws0['B'+r].z=EUR;if(ws0.B10)ws0.B10.z=PC;if(ws0.B15)ws0.B15.z=PC;for(const r of [2,5,6])if(ws0['B'+r])ws0['B'+r].z=DT;
  SH[0].rowz={};for(const r of [7,8,9,11,12,13,14,16])SH[0].rowz[r-1]=EUR;SH[0].rowz[9]=PC;SH[0].rowz[14]=PC;for(const r of [2,5,6])SH[0].rowz[r-1]=DT;
  {const pk=S.tx.length?monthsBetween(S.tx[0].d,CURM):[];add('Patrimonio',[['Mes','Dinero en cuentas','Inversiones','Patrimonio total'],...pk.map(k=>{const r=P.pt(Math.min(dn(mEnd(k)),P.now));return[cap1(ymLong(k))+(k===CURM?' (en curso)':''),r.c,r.i,r.tot]})],[[22],[18,EUR],[16,EUR],[18,EUR]])}
  add('Movimientos',[['Fecha','Cuenta','Concepto','Tipo','Categoría','Posición','Importe','Saldo'],...S.tx.map(t=>[D8(t.d),t.acc,t.c,TYPES[t.type],t.cat,t.dest||'',t.a,t.s??''])],[[12,DT],[18],[44],[16],[18],[18],[14,EUR],[14,EUR]]);
  add('Mensual',[['Mes','Ingresos','Gastos','Aportado a inversión','Recibido de inversión','Inversión neta','Ahorro','Flujo de caja','Tasa de ahorro'],...mon.map(m=>[cap1(ymLong(m.k)),m.ing,m.gas,m.aout,m.ain,m.net,m.aho,m.flujo,m.ing?m.aho/m.ing:''])],[[18],[13,EUR],[13,EUR],[13,EUR],[13,EUR],[13,EUR],[13,EUR],[13,EUR],[12,PC]]);
  const gc=catsOf('gasto').filter(c=>mon.some(m=>m.gc[c]));const mm=mon.slice(-24);
  add('Gastos por categoría',[['Categoría',...mm.map(m=>ymLab(m.k)),'Total','Media mensual'],...gc.map(c=>{const v=mm.map(m=>m.gc[c]||0);return[c,...v,sum(v),sum(v)/(mm.length||1)]})],[[18],...mm.map(()=>[10,EUR]),[12,EUR],[12,EUR]]);
  add('Inversiones',[['Fecha','Concepto','Posición','Tipo','Importe'],...E.T.map(t=>[D8(t.d),t.c,t.dest,t.cat,t.a])],[[12,DT],[44],[20],[14],[14,EUR]]);
  add('Posiciones',[['Posición','Valor','Aportado neto','Ganancia','Rentabilidad','Peso','Última valoración'],...E.pos.map(p=>[p.d,p.value??'',p.capital,p.gain??'',p.r??'',E.posTot?Math.max(0,p.value??p.capital)/E.posTot:'',p.asof?D8(p.asof):''])],[[22],[14,EUR],[14,EUR],[14,EUR],[12,PC],[10,PC],[14,DT]]);
  add('Rentabilidad',[['Periodo','Rentabilidad','Ganancia','TAE','Nota'],...E.ret.map(r=>[r.l,r.r??'',r.g,r.tae??'',r.note||''])],[[14],[12,PC],[14,EUR],[10,PC],[18]]);
  add('Valoraciones',[['Fecha','Posición','Valor'],...[...S.vals].sort((a,b)=>a.d<b.d?-1:1).map(v=>[D8(v.d),v.dest||'Cartera completa',+v.v])],[[12,DT],[22],[14,EUR]]);
  add('Suscripciones',[['Servicio','Tipo','Categoría','Frecuencia','Importe actual','Al año','Próximo cobro','Estado','Primer cobro','Nº cobros','Total pagado'],...[...subs,...bills].map(s=>[s.name,s.kind==='sub'?'Suscripción':'Recibo',s.cat,s.f.l,s.cur,s.annualFull,s.status==='cancelada'?'':D8(s.next),s.status==='cancelada'?'Posiblemente cancelada':s.status==='pendiente'?'Cobro pendiente':'Activa',D8(s.first),s.count,s.total])],[[22],[12],[14],[11],[13,EUR],[12,EUR],[13,DT],[20],[13,DT],[9],[13,EUR]]);
  const lmk=mon.filter(m=>m.k<CURM).at(-1)?.k||CURM,CMx=catMedian(cash,lmk+'-01',mEnd(lmk),1);
  add('Gasto vs mediana',[['Categoría','Gastado '+ymLab(lmk),'Mediana 6 meses anteriores','Diferencia'],...CMx.rows.map(r=>[r.c,r.v,r.ref??'',r.ref!=null?r.v-r.ref:''])],[[18],[16,EUR],[22,EUR],[14,EUR]]);
  const G=gainsAll(E),ys=[...new Set(S.tx.map(t=>t.d.slice(0,4)))].sort();
  add('Renta',[['Año','Rendimientos netos','Rendimientos brutos est.','Retenciones est.','Ganancias patrimoniales est.','Base del ahorro est.','Cuota est.'],...ys.map(y=>{const R=rentaYear(y,G);return[+y,R.rcmN,R.rcmB,R.ret,R.gp,R.base,R.cu.c]})],[[8],[16,EUR],[18,EUR],[14,EUR],[20,EUR],[16,EUR],[12,EUR]]);
  const buf=X.write(wb,{bookType:'xlsx',type:'array',cellDates:true});
  return{name:fname('xlsx'),data:new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),sheets:SH}}
function svgPng(svg,w,h){return new Promise((ok,ko)=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.scale(2,2);x.drawImage(img,0,0,w,h);ok(c.toDataURL('image/jpeg',.88))};img.onerror=ko;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
async function buildPDF(){const jsPDF=await getJSPDF();const{E,subs,bills,cash,mon,P:PT}=sheetData();
  const doc=new jsPDF({unit:'pt',format:'a4'}),PW=595.28,M=40,CW=PW-2*M;let y=0;
  const cl=s=>String(s).replace(/[\u00a0\u202f]/g,' ').replace(/−/g,'-');
  const R0=v=>cl(r0(v)),R2=v=>cl(r2(v)),SG=v=>cl(sgnR(v)),PC=v=>cl(pct(v)),PU=v=>cl(pctU(v,1));
  const need=h=>{if(y+h>800){doc.addPage();y=56}};
  const H1=t=>{need(60);y+=10;doc.setFont('helvetica','bold');doc.setFontSize(16);doc.setTextColor(17,20,24);doc.text(t,M,y);y+=8;doc.setDrawColor(61,123,255);doc.setLineWidth(2);doc.line(M,y,M+40,y);y+=18};
  const H2=t=>{need(40);doc.setFont('helvetica','bold');doc.setFontSize(11.5);doc.setTextColor(17,20,24);doc.text(t,M,y);y+=12};
  const P=t=>{doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.setTextColor(80,88,99);const ls=doc.splitTextToSize(cl(t),CW);need(ls.length*13);doc.text(ls,M,y);y+=ls.length*13+6};
  const KP=items=>{const n=4,w=(CW-(n-1)*8)/n,h=50;for(let i=0;i<items.length;i+=n){need(h+8);items.slice(i,i+n).forEach(([l,v,c],j)=>{const x=M+j*(w+8);doc.setFillColor(244,246,249);doc.roundedRect(x,y,w,h,5,5,'F');doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(91,102,115);doc.text(cl(l),x+9,y+15);doc.setFont('helvetica','bold');doc.setFontSize(13.5);doc.setTextColor(...(c==='up'?[10,159,98]:c==='dn'?[217,45,58]:[17,20,24]));doc.text(cl(v),x+9,y+36)});y+=h+8}y+=6};
  const TB=(head,body,num=[])=>{const cs={};num.forEach(i=>cs[i]={halign:'right'});doc.autoTable({startY:y,head:[head.map(cl)],body:body.map(r=>r.map(x=>cl(x??''))),margin:{left:M,right:M,top:50},styles:{fontSize:8.5,cellPadding:4,textColor:[30,34,40],lineColor:[227,231,236],lineWidth:.5},headStyles:{fillColor:[18,22,28],textColor:255,fontStyle:'bold'},alternateRowStyles:{fillColor:[247,249,251]},columnStyles:cs});y=doc.lastAutoTable.finalY+18};
  const CH=async(fn,h=300)=>{const w=1000;const o=fn(w,h,LT);if(!o.svg||!o.svg.startsWith('<svg'))return;const png=await svgPng(o.svg,w,h);const ih=CW*h/w;need(ih+10);doc.addImage(png,'JPEG',M,y,CW,ih);y+=ih+14};
  const wasP=PRIV;PRIV=false;
  try{
  // portada
  doc.setFillColor(11,14,17);doc.rect(0,0,PW,130,'F');doc.setFillColor(61,123,255);doc.roundedRect(M,36,26,26,6,6,'F');doc.setDrawColor(255,255,255);doc.setLineWidth(2);doc.lines([[6,-6],[4,4],[8,-9]],M+6,56);
  doc.setFont('helvetica','bold');doc.setFontSize(24);doc.setTextColor(255,255,255);doc.text('Informe de cuentas',M+38,56);
  doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(184,194,207);
  const accs=[...new Set(S.tx.map(t=>t.acc))];
  doc.text(cl(`${S.tx.length?'Datos del '+fmtD(S.tx[0].d)+' al '+fmtD(S.tx.at(-1).d):''}. ${S.tx.length} movimientos en ${accs.length} ${accs.length===1?'cuenta':'cuentas'}: ${accs.join(', ')}`).slice(0,120),M,88);
  doc.text(`Generado el ${fmtD(TODAY)}${S.sample?'. Datos de ejemplo':''}`,M,104);y=160;
  const l12=mon.filter(m=>m.k<CURM).slice(-12),i12=sum(l12,m=>m.ing),g12=sum(l12,m=>m.gas),y1=E.ret.find(r=>r.id==='1A'),act=subs.filter(s=>s.status!=='cancelada');
  const bal=balanceSeries(S.tx),gm=g12/(l12.length||1),saldo=bal.pts.length?bal.pts.at(-1)[1]:null;
  H1('Resumen');
  KP([['Valor de la cartera',E.Ve?R0(E.Ve.v):'-'],['Rentabilidad 1 año',y1&&y1.r!=null?PC(y1.r):'-',y1&&y1.r!=null?(y1.r>=0?'up':'dn'):''],['Ganancia total',E.totalGain!=null?SG(E.totalGain):'-',E.totalGain>=0?'up':'dn'],['Capital aportado neto',R0(E.capital)],
    ['Ingresos (12 meses)',R0(i12)],['Gastos (12 meses)',R0(g12)],['Tasa de ahorro (12 m)',i12?PU((i12-g12)/i12):'-',i12-g12>=0?'up':'dn'],['Inversión neta (12 m)',R0(sum(l12,m=>m.net))],
    ['Suscripciones al año',R0(sum(act,s=>s.annual))],['Recibos fijos al año',R0(sum(bills.filter(b=>b.status!=='cancelada'),b=>b.annual))],['Saldo actual',saldo!=null?R0(saldo):'-'],['Colchón de emergencia',saldo!=null&&gm>0?(saldo/gm).toFixed(1).replace('.',',')+' meses':'-']]);
  {const n=PT.pt(PT.now),a=PT.pt(Math.max(PT.first,dn(addMonths(TODAY,-12))));H1('Patrimonio total');
    KP([['Patrimonio total',R0(n.tot)],['Dinero en cuentas',PT.hasCash?R0(n.c):'-'],['Inversiones',R0(n.i)],['Variación 12 meses',SG(n.tot-a.tot),n.tot>=a.tot?'up':'dn']]);
    const pr=PT.ts.map(PT.pt);await CH(lines({series:[{name:'Total',color:'acc',area:'solid',noline:true,pts:pr.map(r=>[r.t,r.tot])},{name:'Cuentas',color:'#2457d6',area:'solid',noline:true,pts:PT.hasCash?pr.map(r=>[r.t,r.c]):[]},{name:'Total',color:'tx',w:2,pts:pr.map(r=>[r.t,r.tot])}]}),280);
    }
  // cartera
  H1('Cartera de inversión');
  if(E.E!=null){P(`Valor a ${fmtD(fromDn(E.E))}: ${R0(E.Ve.v)}. Has aportado ${R0(E.aport)}, retirado ${R0(E.retir)} y cobrado ${R0(E.divs)} en dividendos.`);
    const vpts=E.vdates.map(t=>[t,E.valueAt(t).v]),cpts=E.F.length?[[E.F[0].t-1,0],...E.F.filter(f=>f.cat!=='Rendimiento').map(f=>[f.t,E.cap(E.F,f.t)]),[E.E,E.capital]]:[];
    H2('Valor de la cartera frente al capital aportado');await CH(lines({series:[{name:'Valor',color:'acc',area:true,pts:vpts},{name:'Aportado',color:'mut',step:true,dash:true,w:1.8,pts:cpts}]}),300);
    H2('Rentabilidad por periodo');TB(['Periodo','Rentabilidad','Ganancia','Nota'],E.ret.map(r=>[r.l,r.r!=null?PC(r.r):'-',SG(r.g),r.tae!=null?'TAE '+PC(r.tae):r.note||'']),[1,2])}
  else P('No hay valoraciones de la cartera: la rentabilidad no se puede calcular. Capital aportado neto: '+R0(E.capital)+'.');
  if(E.pos.length){H2('Posiciones');TB(['Posición','Valor','Aportado neto','Ganancia','Rentab.','Peso'],E.pos.map(p=>[p.d,p.value!=null?R0(p.value):'sin valorar',R0(p.capital),p.gain!=null?SG(p.gain):'-',p.r!=null?PC(p.r):'-',E.posTot?PU(Math.max(0,p.value??p.capital)/E.posTot):'-']),[1,2,3,4,5])}
  if(E.risk){const r=E.risk;H2('Riesgo');TB(['Máxima caída','Volatilidad anual','Mejor mes','Peor mes','Meses en positivo','Rentab. anualizada'],[[PC(r.mdd),PU(r.vol),PC(r.best.r)+' ('+ymLab(fromDn(r.best.t-3).slice(0,7))+')',PC(r.worst.r)+' ('+ymLab(fromDn(r.worst.t-3).slice(0,7))+')',PU(r.pos),PC(r.twr)]])}
  // efectivo
  doc.addPage();y=56;H1('Movimientos');
  P('Las inversiones no cuentan como gasto: aparecen aparte, como movimiento de caja. Los traspasos entre tus cuentas no se cuentan.');
  const m24=mon.slice(-24);
  H2('Ingresos, gastos e inversión neta por mes');await CH(bars({labels:m24.map(m=>ymLab(m.k)),series:[{name:'Ingresos',color:'up',vals:m24.map(m=>m.ing)},{name:'Gastos',color:'dn',vals:m24.map(m=>m.gas)},{name:'Inversión neta',color:'acc',vals:m24.map(m=>m.net)}]}),300);
  H2('Resumen de los últimos 12 meses');TB(['Mes','Ingresos','Gastos','Inversión neta','Flujo de caja','Ahorro'],[...l12.map(m=>[cap1(ymLong(m.k)),R0(m.ing),R0(m.gas),R0(m.net),SG(m.flujo),m.ing?PU(m.aho/m.ing):'-']),['Total',R0(i12),R0(g12),R0(sum(l12,m=>m.net)),SG(sum(l12,m=>m.flujo)),i12?PU((i12-g12)/i12):'-']],[1,2,3,4,5]);
  const gc=catsOf('gasto').map(c=>[c,sum(l12,m=>m.gc[c]||0)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
  H2('Gastos por categoría (12 meses)');TB(['Categoría','Total','Media mensual','% del gasto'],gc.map(([c,v])=>[c,R0(v),R0(v/(l12.length||1)),PU(v/(g12||1))]),[1,2,3]);
  // suscripciones
  H1('Suscripciones y recibos');
  P(`Pagas ${R0(sum(act,s=>s.monthly))} al mes en ${act.length} suscripciones activas (${R0(sum(act,s=>s.annual))} al año).`);
  if(subs.length)TB(['Servicio','Frecuencia','Importe','Al año','Próximo cobro','Estado'],subs.map(s=>[s.name+(s.change?` (antes ${R2(s.change.from)})`:''),s.f.l,R2(s.cur),R0(s.annualFull),s.status==='cancelada'?'-':fmtD(s.next),s.status==='cancelada'?'Posiblemente cancelada':s.status==='pendiente'?'Pendiente':'Activa']),[2,3]);
  if(bills.length){H2('Recibos y pagos fijos');TB(['Concepto','Frecuencia','Último','Media','Al año'],bills.map(s=>[s.name,s.f.l,R2(-s.last.a),R2(s.mean),R0(s.annualFull)]),[2,3,4])}
  {const lmk=l12.at(-1)?.k;if(lmk){const CMp=catMedian(cash,lmk+'-01',mEnd(lmk),1);H2('Gasto por categoría en '+ymLong(lmk)+' frente a la mediana de los 6 meses anteriores');
    TB(['Categoría','Gastado','Mediana 6 meses','Diferencia'],CMp.rows.map(r=>[r.c,R0(r.v),r.ref!=null?R0(r.ref):'-',r.ref!=null?SG(r.v-r.ref):'-']),[1,2,3])}}
  // renta
  const G=gainsAll(E),ys=[...new Set([...S.tx.filter(t=>(t.type==='inversion'&&t.cat==='Rendimiento')||(t.type==='ingreso'&&t.cat==='Intereses')).map(t=>t.d.slice(0,4)),...G.map(g=>g.d.slice(0,4))])].sort();
  if(ys.length){H1('Renta: base del ahorro (orientativo)');
    TB(['Año','Rendim. netos','Brutos est.','Retenciones','Ganancias patrim.','Base est.','Cuota est.'],ys.map(yy=>{const R=rentaYear(yy,G);return[yy,R0(R.rcmN),R0(R.rcmB),R0(R.ret),SG(R.gp),R0(R.base),R0(R.cu.c)]}),[1,2,3,4,5,6]);
    P('Estimación a partir de los extractos, con los tipos de la base del ahorro vigentes desde 2025 (19 % hasta 6.000 €, 21 % hasta 50.000 €, 23 % hasta 200.000 €, 27 % hasta 300.000 € y 30 % a partir de ahí). No sustituye a los datos fiscales ni a un asesor.')}
  // pie
  const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(140,152,168);doc.text('Analizador de cuentas. Informe orientativo, no es asesoramiento financiero ni fiscal',M,822);doc.text(`Página ${i} de ${n}`,PW-M,822,{align:'right'})}
  }finally{PRIV=wasP}
  return{name:fname('pdf'),data:doc.output('blob')}}
function buildHTML(){const wasP=PRIV;if(PRIV){PRIV=false;renderAll()}
  try{const app=$('app').cloneNode(true);
    for(const h of document.querySelectorAll('#app .chart')){if(!h._fn)continue;const c=app.querySelector('#'+h.id);if(!c)continue;const H=h.classList.contains('tall')?330:260;c.innerHTML=h._fn(1000,H,DK).svg}
    app.querySelector('#e-mov tbody').innerHTML=staticRows(curRows);app.querySelector('#c-mov tbody').innerHTML=staticRows(invRows);
    app.querySelectorAll('.noexp,.tip,[data-v="reglas"],#alerts,.more,.side .foot').forEach(e=>e.remove());
    app.querySelectorAll('select').forEach(s=>{const sp=document.createElement('span');sp.className='tag';sp.textContent=s.selectedOptions[0]?.textContent||'';s.replaceWith(sp)});
    app.querySelectorAll('input').forEach(i=>{const sp=document.createElement('span');sp.textContent=i.type==='checkbox'?(i.checked?'Sí':''):i.value;i.replaceWith(sp)});
    app.querySelectorAll('button').forEach(b=>b.remove());
    app.querySelectorAll('.chart.click').forEach(c=>c.classList.remove('click'));
    app.hidden=false;app.querySelectorAll('.view').forEach(v=>v.hidden=v.id!=='v-patrimonio');
    app.querySelectorAll('[data-v]').forEach(a=>a.toggleAttribute('aria-current',a.dataset.v==='patrimonio'));$('pg-title')&&(app.querySelector('#pg-title').textContent='Patrimonio');
    const tb=app.querySelector('.tb');tb.insertAdjacentHTML('beforeend',`<span class="pill">Solo lectura, generado el ${fmtD(TODAY)}</span>`);
    const sprite=document.querySelector('body>svg').outerHTML;
    const titles=JSON.stringify(Object.fromEntries(VIEWS)).replace(/</g,'\\u003c');
    const js=`(function(){var T=${titles};function r(){var h=location.hash.slice(1);if(!T[h]||h==='reglas')h='patrimonio';document.querySelectorAll('.view').forEach(function(v){v.hidden=v.id!=='v-'+h});document.querySelectorAll('[data-v]').forEach(function(a){a.toggleAttribute('aria-current',a.getAttribute('data-v')===h)});document.getElementById('pg-title').textContent=T[h];scrollTo(0,0)}addEventListener('hashchange',r);r();new MutationObserver(function(){}).observe(document,{childList:true});document.querySelectorAll('.stack').forEach(function(t){t.querySelectorAll('td:not([data-l])').forEach(function(c){var i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;var h=t.rows[0].cells[i];c.setAttribute('data-l',h?h.textContent:'')})})})();`;
    const html=`<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Análisis de cuentas del ${fmtD(TODAY)}</title><style>${$('css').textContent}.chart{height:auto!important}.chart svg{width:100%;height:auto}</style></head><body>${sprite}${app.outerHTML}<script>${js}<\/script></body></html>`;
    return{name:fname('html'),data:html}}
  finally{if(wasP){PRIV=true;renderAll()}}}
const XPN={xlsx:'Excel',pdf:'PDF',html:'HTML'};
let XP={kind:null,res:null,tok:0};
const fmtSize=n=>n>1048576?(n/1048576).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(n/1024))+' KB';
async function openPreview(kind){$('dd-exp').open=false;if(!S.tx.length){toast('No hay datos que exportar.');return}
  try{$('xp').showModal()}catch(e){$('xp').setAttribute('open','')}showPreview(kind)}
async function showPreview(kind){const tok=++XP.tok;XP.kind=kind;XP.res=null;
  document.querySelectorAll('#xp-tabs [data-xp]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.xp===kind));
  $('xp-dl').disabled=true;$('xp-dl').textContent='Preparando…';$('xp-sheets').innerHTML='';$('xp-info').textContent='';
  $('xp-body').innerHTML='<div class="xpload">Generando la vista previa…</div>';
  try{const res=kind==='xlsx'?await buildXLSX():kind==='pdf'?await buildPDF():buildHTML();if(tok!==XP.tok)return;XP.res=res;
    const size=res.data.size??new Blob([res.data]).size;let info='';
    if(kind==='xlsx'){info=`Libro de Excel con ${res.sheets.length} hojas. Elige una para verla.`;renderSheet(res,0)}
    else if(kind==='pdf'){const n=await renderPdfPreview(res.data,tok);if(tok!==XP.tok)return;info=`Informe de ${n} ${n===1?'página':'páginas'}.`}
    else{info='Página de solo lectura con lo mismo que ves en el analizador. Pruébala: las pestañas funcionan.';const fr=document.createElement('iframe');fr.title='Vista previa del HTML';fr.setAttribute('sandbox','allow-scripts');fr.srcdoc=res.data;$('xp-body').replaceChildren(fr)}
    $('xp-info').textContent=`${res.name}, ${fmtSize(size)}. ${info}`+(PRIV?' El modo privado no se aplica al archivo: lleva las cifras reales.':'');
    $('xp-dl').disabled=false;$('xp-dl').textContent='Descargar '+XPN[kind]}
  catch(e){console.error(e);if(tok===XP.tok){$('xp-body').innerHTML='<div class="xpload">No se pudo generar el archivo. Revisa tu conexión e inténtalo de nuevo.</div>';$('xp-dl').textContent='Descargar'}}}
function cellFmt(v,z){if(v===''||v==null)return'';if(v instanceof Date)return fmtD(isoUTC(v));
  if(typeof v==='number'){if(z==='0.0%')return(v*100).toFixed(1).replace('.',',')+'\u00a0%';if(z&&z.includes('€'))return r2(v);if(z==='dd/mm/yyyy')return fmtD(isoUTC(new Date(Math.round((v-25569)*864e5))));return v.toLocaleString('es-ES',{maximumFractionDigits:2})}
  return esc(v)}
function renderSheet(res,i){const sh=res.sheets[i],LIM=60;
  $('xp-sheets').innerHTML=res.sheets.map((s,j)=>`<button type="button" class="sm" data-xs="${j}" aria-pressed="${j===i}">${esc(s.name)}</button>`).join('');
  const rows=sh.aoa.slice(1,LIM+1),num=c=>sh.cols[c]&&sh.cols[c][1]&&sh.cols[c][1]!=='dd/mm/yyyy',zf=(ri,c)=>(c===1&&sh.rowz&&sh.rowz[ri+1])||(sh.cols[c]&&sh.cols[c][1]);
  $('xp-body').innerHTML=`<table><thead><tr>${sh.aoa[0].map((h,c)=>`<th${num(c)?' class="n"':''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r,ri)=>`<tr>${sh.aoa[0].map((_,c)=>`<td${num(c)||(c===1&&sh.rowz)?' class="n"':''}>${cellFmt(r[c],zf(ri,c))}</td>`).join('')}</tr>`).join('')}</tbody></table>`+(sh.aoa.length-1>LIM?`<p class="msg" style="padding:0 10px 10px">Se muestran las primeras ${LIM} filas de ${(sh.aoa.length-1).toLocaleString('es-ES')}. El archivo las incluye todas.</p>`:'')}
async function renderPdfPreview(blob,tok){const L=await getPDFJS();const doc=await L.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false}).promise;
  const box=$('xp-body');box.innerHTML='';const W=Math.min(820,box.clientWidth-28),dpr=Math.min(2,devicePixelRatio||1);
  for(let i=1;i<=doc.numPages;i++){if(tok!==XP.tok)return doc.numPages;const pg=await doc.getPage(i),v0=pg.getViewport({scale:1}),vp=pg.getViewport({scale:W/v0.width*dpr});
    const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;c.style.width=(vp.width/dpr)+'px';c.setAttribute('aria-label',`Página ${i}`);box.append(c);await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise}
  return doc.numPages}

/* ================= eventos ================= */
document.addEventListener('change',e=>{const s=e.target;
  if(s.matches('select.st,select.sc')){const t=byId.get(s.closest('tr')?.dataset.id);if(!t)return;
    const type=s.classList.contains('st')?s.value:t.type,cat=s.classList.contains('st')?defCat(t,type):s.value;S.rules[t.k]={type,cat};save();renderAll();toast(`Guardado: «${t.c.slice(0,40)}» y los conceptos iguales ahora son ${TYPES[type]}, ${cat}.`);return}
  if(s.dataset.cut){const k=s.dataset.cut;S.subCut=s.checked?[...new Set([...S.subCut,k])]:S.subCut.filter(x=>x!==k);save();renderSubs();return}});
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-act]');if(!b)return;const d=b.dataset;
  if(d.rng){UI.rng=d.rng;saveUI();renderCartera()}
  else if(d.prng){UI.prng=d.prng;saveUI();renderPatrimonio()}
  else if(d.qrng){UI.qrng=d.qrng;saveUI();renderQuotes()}
  else if(d.tv){openTV(d.tv)}
  else if(d.posave!=null){const p=I.pos[+d.posave],inp=$('pos-'+d.posave),v=num(inp.value);if(!p||!isFinite(v)||v<0){inp.focus();toast('Escribe el valor actual, por ejemplo 5.240,50');return}
    S.vals=S.vals.filter(x=>!(x.d===TODAY&&(x.dest||'')===p.d)).concat({d:TODAY,v,dest:p.d});save();renderAll();toast(`Valoración de ${p.d} guardada: ${eur2(v)} a ${fmtD(TODAY)}.`)}
  else if(d.qdel&&b.dataset.arm!=='1'){QARM.id=d.qdel;QARM.until=Date.now()+4000;renderQuotes();setTimeout(()=>{if(Date.now()>=QARM.until){QARM.id=null;renderQuotes()}},4100)}
  else if((d.vdel!=null||d.delkw!=null||d.delcat||d.delru)&&b.dataset.arm!=='1'){b.dataset.arm='1';const t=b.textContent;b.textContent='¿Seguro?';b.classList.add('arm');setTimeout(()=>{if(b.isConnected){b.dataset.arm='';b.textContent=t;b.classList.remove('arm')}},4000)}
  else if(d.qdel){QARM.id=null;S.pos=S.pos.filter(p=>p.id!==d.qdel);save();openCryptoWS();renderQuotes();toast('Posición borrada.')}
  else if(d.vdel!=null){S.vals.splice(+d.vdel,1);save();renderAll();toast('Valoración borrada.')}
  else if(d.ign){S.subIgnore=[...new Set([...S.subIgnore,d.ign])];S.subCut=S.subCut.filter(x=>x!==d.ign);save();renderSubs();renderReglas();toast('Descartado. Puedes recuperarlo en Ajustes.')}
  else if(d.unign){S.subIgnore=S.subIgnore.filter(x=>x!==d.unign);save();renderSubs();renderReglas()}
  else if(d.delkw!=null){S.kw.splice(+d.delkw,1);save();renderAll();toast('Regla borrada.')}
  else if(d.delcat){S.cats[d.delcat]=S.cats[d.delcat].filter(c=>c!==d.n);save();renderAll();toast('Categoría borrada.')}
  else if(d.delru){delete S.rules[d.delru];save();renderAll();toast('Cambio borrado: ese concepto vuelve a la clasificación automática.')}
  else if(d.renacc!=null){const accs=[...new Set(S.tx.map(t=>t.acc))],old=accs[+d.renacc],nw=$('acc-'+d.renacc).value.trim();if(!nw||nw===old)return;for(const t of S.tx)if(t.acc===old)t.acc=nw;if(EP.acc===old)EP.acc=nw;save();renderAll();toast(`Cuenta renombrada a «${nw}».`)}
  else if(d.delacc!=null){if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='¿Seguro? Pulsa otra vez';setTimeout(()=>{b.dataset.arm='';b.textContent='Borrar'},4000);return}
    const accs=[...new Set(S.tx.map(t=>t.acc))],old=accs[+d.delacc];S.tx=S.tx.filter(t=>t.acc!==old);if(EP.acc===old)EP.acc='*';
    if(!S.tx.length&&!S.pos.length){wipeAll();renderAll();go('inicio');toast(`Cuenta «${old}» borrada. No queda ningún dato guardado en este navegador.`);return}
    // quita también lo que dependía de esa cuenta: cambios de clasificación, suscripciones, valoraciones y cotizaciones
    prep();const ks=new Set(S.tx.map(t=>t.k)),ds=new Set(S.tx.filter(t=>t.type==='inversion').map(t=>t.dest));
    for(const k in S.rules)if(!ks.has(k))delete S.rules[k];S.subIgnore=S.subIgnore.filter(k=>ks.has(k));S.subCut=S.subCut.filter(k=>ks.has(k));
    S.vals=S.vals.filter(v=>v.dest?ds.has(v.dest):ds.size>0);pruneQC();openCryptoWS();
    save();EP.anchor=null;renderAll();toast(`Cuenta «${old}» borrada, con sus valoraciones y cotizaciones.`);if(!S.tx.length)go('inicio')}
  else if(d.act==='imp')openImp();
  else if(d.act==='flash'){FLASH='';renderAlerts()}});
$('c-more').onclick=()=>{invLimit+=200;renderCartera()};
$('e-more').onclick=()=>{cashLimit+=200;renderEfectivo()};
$('v-more').onclick=()=>{valAll=true;renderCartera()};
$('vf').addEventListener('submit',e=>{e.preventDefault();const d=$('v-d').value,v=num($('v-v').value),dest=$('v-dest').value;if(!d||!isFinite(v)){$('v-v').focus();return}
  S.vals=S.vals.filter(x=>!(x.d===d&&(x.dest||'')===dest)).concat(dest?{d,v,dest}:{d,v});save();$('v-v').value='';renderAll();toast('Valoración guardada.')});
$('v-d').value=TODAY;
$('q-form').addEventListener('submit',e=>{e.preventDefault();const sym=$('q-sym').value.trim().toUpperCase(),qty=num($('q-qty').value),date=$('q-date').value,buy=num($('q-buy').value),man=num($('q-man').value);
  if(!sym){$('q-sym').focus();return}if(!isFinite(qty)||qty<=0){$('q-qty').focus();toast('Escribe cuántas participaciones tienes, por ejemplo 120 o 0,05.');return}if(!date){$('q-date').focus();return}
  S.pos.push({id:'q'+Date.now().toString(36),sym,qty,date,buy:isFinite(buy)&&buy>0?buy:null,man:isFinite(man)&&man>0?man:null});save();
  for(const id of ['q-sym','q-qty','q-buy','q-man'])$(id).value='';renderQuotes();toast(`Posición añadida: ${sym}.`);refreshQuotes(true)});
$('tv-close').onclick=()=>{try{$('tvd').close()}catch(e){$('tvd').removeAttribute('open')}};
$('tvd').addEventListener('close',()=>{$('tv-box').innerHTML=''});
$('e-mode').onchange=e=>{EP.mode=e.target.value;cashLimit=100;renderEfectivo()};
$('e-acc').onchange=e=>{EP.acc=e.target.value;EP.anchor=null;renderEfectivo()};
$('e-from').onchange=e=>{EP.from=e.target.value;renderEfectivo()};
$('e-to').onchange=e=>{EP.to=e.target.value;renderEfectivo()};
$('e-prev').onclick=()=>{EP.anchor=addM(EP.anchor,-STEP[EP.mode]);renderEfectivo()};
$('e-next').onclick=()=>{EP.anchor=addM(EP.anchor,STEP[EP.mode]);renderEfectivo()};
$('e-yoy').onchange=()=>renderEfectivo();
for(const id of ['m-q','m-type','m-per'])$(id).addEventListener('input',()=>{cashLimit=100;const all=S.tx.filter(t=>EP.acc==='*'||t.acc===EP.acc);renderTable(all,period())});
$('r-year').onchange=()=>renderRenta();
$('k-type').onchange=()=>renderReglas();
$('k-form').addEventListener('submit',e=>{e.preventDefault();const q=norm($('k-q').value.trim());if(!q)return;S.kw=S.kw.filter(x=>x.q!==q);S.kw.unshift({q,type:$('k-type').value,cat:$('k-cat').value});$('k-q').value='';save();renderAll();toast('Regla añadida.')});
$('cat-form').addEventListener('submit',e=>{e.preventDefault();const n=$('cat-n').value.trim(),t=$('cat-t').value;if(!n)return;if(!catsOf(t).includes(n))S.cats[t].push(n);$('cat-n').value='';save();renderAll();toast(`Categoría «${n}» añadida.`)});
$('b-priv').onclick=()=>{PRIV=!PRIV;UI.priv=PRIV;saveUI();renderAll()};
$('b-imp').onclick=()=>openImp();
$('x-xlsx').onclick=()=>openPreview('xlsx');$('x-pdf').onclick=()=>openPreview('pdf');$('x-html').onclick=()=>openPreview('html');
$('xp-tabs').onclick=e=>{const b=e.target.closest('[data-xp]');if(b&&b.dataset.xp!==XP.kind)showPreview(b.dataset.xp)};
$('xp-sheets').onclick=e=>{const b=e.target.closest('[data-xs]');if(b&&XP.res&&XP.res.sheets)renderSheet(XP.res,+b.dataset.xs)};
$('xp-close').onclick=()=>{XP.tok++;try{$('xp').close()}catch(e){$('xp').removeAttribute('open')}};
$('xp').addEventListener('close',()=>{XP.tok++});
$('xp-dl').onclick=async()=>{if(!XP.res)return;$('xp-dl').disabled=true;try{await saveFile(XP.res.name,XP.res.data)}finally{$('xp-dl').disabled=false}};

$('b-home').onclick=()=>{$('dd-more').open=false;go('inicio')};
$('b-copy').onclick=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(serial()));$('more-msg').textContent='Copiada. Para restaurarla, pégala en Importar.'}catch(e){$('more-msg').textContent='El navegador no permitió copiar.'}};
$('b-demo').onclick=()=>{$('dd-more').open=false;demo()};
let delArm=0;$('b-del').onclick=()=>{if(!delArm){delArm=1;$('b-del').textContent='Pulsa otra vez para borrar todo';setTimeout(()=>{delArm=0;$('b-del').textContent='Borrar todos los datos'},4000);return}
  delArm=0;$('b-del').textContent='Borrar todos los datos';wipeAll();$('dd-more').open=false;renderAll();go('inicio');toast('Datos borrados. No queda nada guardado en este navegador.')};
for(const dd of ['dd-exp','dd-more'])document.addEventListener('click',e=>{const el=$(dd);if(el.open&&!el.contains(e.target))el.open=false});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;for(const dd of ['dd-exp','dd-more']){const el=$(dd);if(el.open){el.open=false;el.querySelector('summary').focus()}}});
$('l-add').onclick=()=>{$('l-file').value='';$('l-file').click()};
$('l-file').onchange=e=>landingFiles(e.target.files);
$('l-demo').onclick=()=>demo();
$('l-cont').onclick=()=>go('patrimonio');
async function demo(){await loader('Preparando el ejemplo',['Generando 18 meses de movimientos','Clasificando ingresos, gastos e inversiones','Buscando suscripciones y recibos','Calculando rentabilidad','Preparando gráficas'],async next=>{await next();S=sample();save();await next();prep();await next();detectSubs();await next();I=invEngine();await next()});
  FLASH='';EP.anchor=null;renderAll();go('patrimonio')}
// diálogo
$('map').addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k||!imp)return;imp.map[k]=+e.target.value;preview()});
$('f-file').addEventListener('change',e=>dialogFiles(e.target.files));
$('f-read').onclick=()=>{const t=$('f-paste').value;if(!t.trim())return;const j=tryBackup(t);if(j)return restore(j);const rows=parseCSV(t);if(!rows.length){$('f-msg').textContent='No se reconoce el texto.';return}if(isTR(rows[0])){const out=parseTR(rows);showBatch([{name:'Texto pegado',tr:true,out,ok:out.length>0,acc:'Trade Republic'}]);return}imp=detect(rows);showMap()};
const dz=$('dz');dz.addEventListener('dragover',e=>{e.preventDefault();dz.classList.add('on')});dz.addEventListener('dragleave',()=>dz.classList.remove('on'));
dz.addEventListener('drop',e=>{e.preventDefault();dz.classList.remove('on');dialogFiles(e.dataTransfer.files)});
$('f-cancel').onclick=closeImp;
$('f-go').onclick=()=>{if(BATCH){const l=BATCH.filter(b=>b.out&&b.out.length).map(b=>({out:b.out,acc:(b.acc||'').trim()||guessAcc(b.name)}));if(!l.length)return;closeImp();runImportBatch(l);return}
  if(!imp)return;const{out}=build();if(!out.length)return;const acc=$('f-acc').value.trim()||guessAcc('');closeImp();runImport(out,acc)};
$('map').addEventListener('input',e=>{const i=e.target.dataset?.bacc;if(i!=null&&BATCH)BATCH[+i].acc=e.target.value});
$('map').addEventListener('click',e=>{const b=e.target.closest('[data-bmap]');if(!b||!BATCH)return;const i=+b.dataset.bmap;BI=BI===i?-1:i;renderBatch()});
// teclado
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||$('app').hidden||$('imp').open)return;const tg=e.target.tagName;if(/INPUT|SELECT|TEXTAREA/.test(tg))return;
  const n=+e.key;if(n>=1&&n<=VIEWS.length){go(VIEWS[n-1][0]);return}
  if(e.key==='/'){e.preventDefault();$('cmd').focus()}else if(e.key==='p'||e.key==='P')$('b-priv').click();else if(e.key==='i'||e.key==='I')openImp()});

/* ================= arranque ================= */
PRIV=!!UI.priv;
S=load()||blank();
renderAll();route();startQuotes();
}
