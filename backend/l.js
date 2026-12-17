const p=require('puppeteer-core');
(async()=>{
 const b=await p.launch({executablePath:'C:/Users/Administrator/.agent-browser/browsers/chrome-158.0.8127.88/chrome.exe',headless:'new',args:['--no-sandbox']});
 const pg=await b.newPage(); await pg.setViewport({width:1440,height:900});
 await pg.goto('http://localhost:3000/list.html',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,900));
 await pg.screenshot({path:'../screenshots2/02-list.png'});
 console.log('body bg:',await pg.evaluate(()=>getComputedStyle(document.body).backgroundColor));
 console.log('body display:',await pg.evaluate(()=>getComputedStyle(document.body).display));
 console.log('cards:',await pg.$$eval('.gz-card',e=>e.length));
 await b.close();
})();
