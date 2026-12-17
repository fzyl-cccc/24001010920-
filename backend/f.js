const p=require('puppeteer-core');
(async()=>{
 const b=await p.launch({executablePath:'C:/Users/Administrator/.agent-browser/browsers/chrome-158.0.8127.88/chrome.exe',headless:'new',args:['--no-sandbox']});
 const pg=await b.newPage();
 const pages=['/index.html','/gujia.html','/dl.html','/zhimai-detail.html','/aboutus.html','/question.html','/login.html','/ai.html','/profile.html','/admin/index.html','/list.html','/detail.html?id=3'];
 let ok=0;
 for(const u of pages){
  await pg.goto('http://localhost:3000'+u,{waitUntil:'networkidle2',timeout:20000}).catch(()=>{});
  await new Promise(r=>setTimeout(r,300));
  const nav=await pg.$$eval('.header-tabs .header-tabs-item',els=>els.map(e=>e.textContent.trim()).filter(Boolean).join('/'));
  const good = nav==='首页/高价卖车/买车/直卖场/常见问题/关于我们';
  if(good) ok++;
  console.log(u.padEnd(20), good?'✓':'✗', nav);
 }
 console.log('统一:',ok+'/'+pages.length);
 await b.close();
})();
