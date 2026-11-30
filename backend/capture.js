/**
 * 真实运行截图脚本：用本地 Chromium 逐页访问并截图
 * 姓名：鲁家祺  学号：24001010920
 */
const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME = 'C:/Users/Administrator/.agent-browser/browsers/chrome-158.0.8127.88/chrome.exe';
const OUT = path.join(__dirname, '..', 'screenshots2');
fs.mkdirSync(OUT, { recursive: true });
const BASE = 'http://localhost:3000';

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function shot(page, url, name, opts = {}) {
  await page.goto(BASE + url, { waitUntil: 'networkidle2', timeout: 20000 }).catch(() => {});
  await sleep(opts.wait || 1200);
  if (opts.login) {
    // 登录并回到页面
    await page.goto(BASE + '/login.html', { waitUntil: 'networkidle2' });
    await page.type('#luUsername', 'lujiaqi');
    await page.type('#luPassword', '12345678');
    await page.click('button[type=submit]');
    await sleep(1200);
    await page.goto(BASE + url, { waitUntil: 'networkidle2' });
    await sleep(1500);
  }
  if (opts.scroll) { await page.evaluate(() => window.scrollTo(0, opts.scroll)); await sleep(400); }
  await page.screenshot({ path: path.join(OUT, name), fullPage: !!opts.full, type: 'png' });
  console.log('captured', name);
}

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  page.on('console', m => { if (m.type() === 'error') console.log('PAGE ERROR:', m.text()); });

  await shot(page, '/index.html', '01-home.png', { wait: 1800 });
  await shot(page, '/list.html', '02-list.png', { wait: 1500 });
  await shot(page, '/detail.html?id=3', '03-detail.png', { wait: 1500 });
  await shot(page, '/login.html', '05-login.png', { wait: 900 });
  await shot(page, '/register.html', '05b-register.png', { wait: 900 });
  await shot(page, '/profile.html', '04-profile.png', { wait: 1200, login: true });
  await shot(page, '/ai.html', '06-ai.png', { wait: 1000 });
  // AI 结果
  await page.goto(BASE + '/ai.html', { waitUntil: 'networkidle2' });
  await page.type('#luBudget', '20');
  await page.type('#luUsage', '家用代步');
  await page.type('#luPref', 'SUV');
  await page.click('#luBtn');
  await sleep(1500);
  await page.screenshot({ path: path.join(OUT, '06b-ai-result.png'), type: 'png' });
  console.log('captured 06b-ai-result.png');
  // 后台：先登录
  await page.goto(BASE + '/login.html', { waitUntil: 'networkidle2' });
  await page.type('#luUsername', 'lujiaqi');
  await page.type('#luPassword', '12345678');
  await page.click('button[type=submit]');
  await sleep(1200);
  await shot(page, '/admin/index.html', '08-dashboard.png', { wait: 1800 });
  await shot(page, '/admin/car.html', '09-admin-car.png', { wait: 1200 });
  await shot(page, '/admin/brand.html', '09b-admin-brand.png', { wait: 1000 });
  await shot(page, '/admin/user.html', '09c-admin-user.png', { wait: 1000 });
  await shot(page, '/search.html', '07-search.png', { wait: 1000 });

  await browser.close();
  console.log('all screenshots saved to', OUT);
})().catch(e => { console.error(e); process.exit(1); });
