const p=require('puppeteer-core');
async function test(flags,label){
 const b=await p.launch({executablePath:'C:/Users/Administrator/.agent-browser/browsers/chrome-158.0.8127.88/chrome.exe',headless:'new',args:['--no-sandbox'].concat(flags)});
 const pg=await b.newPage();
 try{const r=await pg.goto('https://github.com/',{waitUntil:'domcontentloaded',timeout:15000});console.log('OK  ',label,r.status());}
 catch(e){console.log('FAIL',label,e.message.slice(0,40));}
 await b.close();
}
(async()=>{
 await test(['--disable-quic','--disable-http2'],'禁QUIC+禁H2');
 await test(['--disable-http2'],'仅禁H2');
 await test(['--disable-quic','--disable-features=UseDnsHttpsSvcb'],'禁SVCB');
})();
