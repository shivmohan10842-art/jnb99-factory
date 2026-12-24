const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
 const [,,mode,a,b,outdir]=process.argv; // mode: stills "t1,t2" / range f0 f1
 const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const pg=await br.newPage({viewport:{width:1920,height:1080}});
 await pg.goto('file:///tmp/w/web/page.html');await pg.waitForFunction('window.READY');
 fs.mkdirSync(outdir,{recursive:true});
 if(mode==='stills'){for(const t of a.split(',')){await pg.evaluate(t=>setTime(t),parseFloat(t));await pg.screenshot({path:`${outdir}/s_${t}.png`})}}
 else{const fps=30;for(let f=+a;f<+b;f++){await pg.evaluate(t=>setTime(t),f/fps);await pg.screenshot({path:`${outdir}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:82})}}
 await br.close();})();
