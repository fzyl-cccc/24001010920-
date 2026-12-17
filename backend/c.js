const p=require('puppeteer-core');
(async()=>{
 const b=await p.launch({executablePath:'C:/Users/Administrator/.agent-browser/browsers/chrome-158.0.8127.88/chrome.exe',headless:'new',args:['--no-sandbox','--ignore-certificate-errors','--host-resolver-rules=MAP github.com 140.82.114.3']});
 const pg=await b.newPage();
 try{const r=await pg.goto('https://github.com/',{waitUntil:'domcontentloaded',timeout:25000});console.log('Chrome:',r.status());}
 catch(e){console.log('Chrome ERR:',e.message.slice(0,60))}
 await b.close();
})();
