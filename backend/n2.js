const p=require('puppeteer-core');
(async()=>{
 const b=await p.launch({executablePath:'C:/Users/Administrator/.agent-browser/browsers/chrome-158.0.8127.88/chrome.exe',headless:'new',args:['--no-sandbox']});
 const pg=await b.newPage();
 for(const u of ['/dl.html','/zhimai-detail.html','/detail.html?id=3','/gujia.html','/index.html']){
  await pg.goto('http://localhost:3000'+u,{waitUntil:'networkidle2'});
  await new Promise(r=>setTimeout(r,300));
  console.log(u.padEnd(20),'高亮:',await pg.$$eval('.header-tabs .header-tabs-item--active',e=>e.map(x=>x.textContent.trim())).then(x=>x.join(',')||'-'));
 }
 await b.close();
})();
