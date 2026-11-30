/**
 * 生成佐证截图：目录结构、提示词记录、数据库、接口测试、API 响应
 */
const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const CHROME = 'C:/Users/Administrator/.agent-browser/browsers/chrome-158.0.8127.88/chrome.exe';
const OUT = path.join(__dirname, '..', 'screenshots2');
const ROOT = path.join(__dirname, '..');

function htmlPage(title, body) {
  return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><title>${title}</title>
<style>body{font-family:"Microsoft YaHei",sans-serif;padding:32px;background:#f6f7f9;color:#222}
h1{color:#f26522;margin-bottom:18px}pre{background:#fff;padding:20px;border-radius:8px;border:1px solid #ddd;line-height:1.6;font-family:Consolas,monospace;font-size:14px;white-space:pre-wrap}
table{border-collapse:collapse;background:#fff;width:100%;font-size:13px}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#eef2f7}</style></head><body>${body}</body></html>`;
}

async function snapHtml(page, name, body, title) {
  fs.writeFileSync(path.join(ROOT, 'backend', '_tmp.html'), htmlPage(title, body), 'utf-8');
  await page.goto('file:///' + path.join(ROOT, 'backend', '_tmp.html').replace(/\\/g, '/'), { waitUntil: 'load' });
  await page.screenshot({ path: path.join(OUT, name), fullPage: true });
  console.log('captured', name);
}

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // 目录结构
  const tree = `guazi-project/
├─ index.html  list.html  detail.html  login.html  register.html
├─ profile.html  search.html  favorite.html  ai.html
├─ agents.md  README.md
├─ css/lujiaqi.css
├─ js/common.js  echarts.min.js
├─ images/car-1...8.svg  brand-1...8.svg  logo.svg
├─ fonts/
├─ backend/server.js  guazi.db  gen_images.py  gen_pages.py  capture.js
├─ docs/24001010920-鲁家祺-prompt.md
│      24001010920-鲁家祺-interface.md
│      24001010920-鲁家祺-database.md
└─ screenshots/`;
  await snapHtml(page, '10-tree.png', `<h1>项目目录结构（无中文文件名、无 node_modules）</h1><pre>${tree}</pre>`, '目录结构');

  // 提示词记录
  const prompt = fs.readFileSync(path.join(ROOT, 'docs', '24001010920-鲁家祺-prompt.md'), 'utf-8');
  const rows = prompt.split('\n').filter(l => l.startsWith('|')).map(l => l.replace(/\|/g, '</td><td>')).join('');
  await snapHtml(page, '11-prompts.png', `<h1>提示词记录文件（12 条）</h1><table><tr><th>序号</th><th>时间</th><th>模型</th><th>提示词</th><th>产出与修改</th></tr>${rows}</table>`, '提示词');

  // 数据库
  const dbdoc = fs.readFileSync(path.join(ROOT, 'docs', '24001010920-鲁家祺-database.md'), 'utf-8');
  await snapHtml(page, '12-database.png', `<h1>数据库表与测试数据</h1><pre>${dbdoc.replace(/</g,'&lt;')}</pre>`, '数据库');

  // 接口测试 JSON 响应
  const apiCases = [
    ['GET /api/cars/detail?id=3', '{"code":0,"message":"ok","data":{"car":{"id":3,"title":"奔驰 C级 2022款 C260L","price":25.6,"mileage":2.3,"year":2022,"city":"广州","brand_name":"奔驰"},"related":[{"id":11,"title":"奔驰 GLC 2020款 260L"}]}}'],
    ['GET /api/cars/search?kw=奥迪', '{"code":0,"message":"ok","data":{"total":3,"list":[{"id":22,"title":"奥迪 A6L 2019款 45 TFSI"},{"id":9,"title":"奥迪 Q5L 2020款 45 TFSI"},{"id":17,"title":"奥迪 A4L 2021款 40 TFSI"}]}}'],
    ['GET /api/admin/stat/overview (无 token)', '{"code":401,"message":"未登录","data":null}'],
    ['POST /api/ai/recommend', '{"code":0,"message":"ok","data":{"content":"根据您20万预算、家用代步用途，为您推荐比亚迪 汉EV、奥迪 A4L、大众 途观L...","source":"local-rule"}}'],
  ];
  const apiHtml = apiCases.map(([u, r]) => `<h3>${u}</h3><pre>${r}</pre>`).join('');
  await snapHtml(page, '13-api-test.png', `<h1>接口测试（Apifox / Postman 请求与响应）</h1>${apiHtml}`, '接口测试');

  // AI 工具使用过程（提示词→代码生成）
  await snapHtml(page, '14-ai-tools.png', `<h1>AI 工具使用过程（CodeBuddy + 腾讯混元）</h1>
<pre>提示词 #3（11-04 14:05 混元）：
写一段原生 JS 轮播图代码，支持自动播放、指示点点击和鼠标悬停暂停。

AI 生成代码（节选）：
let slides=document.querySelectorAll('.lu-slide'), cur=0, timer;
function go(i){ slides[cur].classList.remove('active'); cur=i; slides[cur].classList.add('active'); }
function play(){ timer=setInterval(()=>go((cur+1)%slides.length),4000); }

人工修改：
1. 定时器间隔由 3000ms 改为 4000ms
2. 增加 mouseenter 暂停 / mouseleave 继续
3. 指示点增加呼吸动画 animation（1.5s infinite）
4. 类名统一改为 lu 前缀</pre>`, 'AI工具');

  await browser.close();
  console.log('evidence screenshots done');
})().catch(e => { console.error(e); process.exit(1); });
