const p=require('puppeteer-core');
const path=require('path');
const OUT='C:/Users/Administrator/WorkBuddy/2026-11-30-13-42-52/guazi-project/screenshots2';
(async()=>{
 const b=await p.launch({executablePath:'C:/Users/Administrator/.agent-browser/browsers/chrome-158.0.8127.88/chrome.exe',headless:'new',args:['--no-sandbox']});
 const pg=await b.newPage(); await pg.setViewport({width:1440,height:900});
 const shot=async(u,n,w=900)=>{await pg.goto('http://localhost:3000'+u,{waitUntil:'networkidle2',timeout:20000});await new Promise(r=>setTimeout(r,w));await pg.screenshot({path:path.join(OUT,n)});console.log('shot',n);};
 // 登录
 await pg.goto('http://localhost:3000/login.html',{waitUntil:'networkidle2'});
 await pg.type('#luUsername','lujiaqi'); await pg.type('#luPassword','12345678'); await pg.click('#btnAccount');
 await new Promise(r=>setTimeout(r,1200));
 await shot('/list.html','02-list.png');
 await shot('/detail.html?id=3','03-detail.png');
 await shot('/profile.html','04-profile.png');
 await shot('/admin/index.html','08-dashboard.png');
 await shot('/aboutus.html','16-aboutus.png');
 await shot('/dl.html','18-dl.png');
 await shot('/question.html','20-question.png');
 // AI 结果
 await pg.goto('http://localhost:3000/ai.html',{waitUntil:'networkidle2'});
 await pg.type('#luBudget','20'); await pg.type('#luUsage','家用通勤'); await pg.type('#luPref','省油');
 await pg.click('#luBtn'); await new Promise(r=>setTimeout(r,1500));
 await pg.screenshot({path:path.join(OUT,'06b-ai-result.png')}); console.log('shot 06b-ai-result.png');
 // 直卖场筛选
 await pg.goto('http://localhost:3000/zhimai-detail.html',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1200));
 for(const el of await pg.$$('.on-sale-car-list-filter-item')){const t=await el.evaluate(x=>x.textContent.trim());if(t.indexOf('5-10万')===0){await el.click();break;}}
 await new Promise(r=>setTimeout(r,700));
 await pg.screenshot({path:path.join(OUT,'21-store-filter.png')}); console.log('shot 21-store-filter.png');
 // 高价卖车估价
 await pg.goto('http://localhost:3000/gujia.html',{waitUntil:'networkidle2'});
 await new Promise(r=>setTimeout(r,1200));
 for(const f of await pg.$$('.valuation-first-field')){const t=await f.evaluate(x=>x.textContent);if(t.includes('品牌')){await f.click();break;}}
 await new Promise(r=>setTimeout(r,800));
 for(const o of await pg.$$('.lu-pick-item')){const t=await o.evaluate(x=>x.textContent);if(t==='奔驰'){await o.click();break;}}
 await new Promise(r=>setTimeout(r,400));
 for(const f of await pg.$$('.valuation-first-field')){const t=await f.evaluate(x=>x.textContent);if(t.includes('各城市')){await f.click();break;}}
 await new Promise(r=>setTimeout(r,700));
 for(const o of await pg.$$('.lu-pick-item')){const t=await o.evaluate(x=>x.textContent);if(t==='上海'){await o.click();break;}}
 await new Promise(r=>setTimeout(r,400));
 await pg.type('.valuation-first-field-input','5');
 await pg.click('.valuation-first-submit');
 await new Promise(r=>setTimeout(r,700));
 await pg.screenshot({path:path.join(OUT,'22-gujia-estimate.png')}); console.log('shot 22-gujia-estimate.png');
 await b.close();
})();
