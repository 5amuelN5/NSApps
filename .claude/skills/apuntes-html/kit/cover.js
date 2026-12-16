// Carátula 4:3 (1200×900) de la portada en modo claro, para el catálogo de nunezsouto.com.
// Uso: node cover.js /ruta/index.html /ruta/salida.jpg
const {chromium}=require('playwright');const path=require('path');const {execFileSync}=require('child_process');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
await p.goto('file://'+path.resolve(process.argv[2]));await p.evaluate(()=>{localStorage.clear()});
await p.emulateMedia({colorScheme:'light'});await p.reload();await p.waitForTimeout(2500);
const png=process.argv[3].replace(/\.jpe?g$/,'')+'.png';await p.screenshot({path:png});await b.close();
execFileSync('python3',['-c',`from PIL import Image;Image.open(${JSON.stringify(png)}).convert('RGB').save(${JSON.stringify(process.argv[3])},quality=85)`]);
require('fs').unlinkSync(png);console.log('Carátula: '+process.argv[3])})();
