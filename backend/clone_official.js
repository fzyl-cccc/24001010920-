/**
 * 把瓜子官网首页完整克隆到本地：
 * 1. 抓取渲染后 DOM
 * 2. 下载所有 CSS 并内联
 * 3. 下载所有图片（含 CSS 背景图）到本地并重写路径
 * 4. 移除原站脚本，注入本项目数据脚本
 * 姓名：鲁家祺  学号：24001010920
 */
const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const https = require('https');

const CHROME = 'C:/Users/Administrator/.agent-browser/browsers/chrome-158.0.8127.88/chrome.exe';
const PUBLIC = path.join(__dirname, '..', 'public');
const IMGDIR = path.join(PUBLIC, 'images', 'official');
fs.mkdirSync(IMGDIR, { recursive: true });

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const get = (u, redirects = 0) => {
      if (redirects > 5) return reject(new Error('too many redirects'));
      https.get(u, { headers: { 'User-Agent': 'Mozilla/5.0', 'Referer': 'https://www.guazi.com/' } }, res => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return get(new URL(res.headers.location, u).href, redirects + 1);
        }
        if (res.statusCode !== 200) return reject(new Error('HTTP ' + res.statusCode + ' ' + u));
        const chunks = [];
        res.on('data', c => chunks.push(c));
        res.on('end', () => { fs.writeFileSync(dest, Buffer.concat(chunks)); resolve(); });
      }).on('error', reject);
    };
    get(url);
  });
}

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('https://www.guazi.com/', { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise(r => setTimeout(r, 6000));

  // 1. DOM + 所有 CSS 文本
  const data = await page.evaluate(async () => {
    const cssTexts = [];
    for (const sheet of document.styleSheets) {
      try {
        if (sheet.href) {
          const r = await fetch(sheet.href);
          cssTexts.push(await r.text());
        } else if (sheet.cssRules) {
          cssTexts.push([...sheet.cssRules].map(r => r.cssText).join('\n'));
        }
      } catch (e) { /* 跨域样式忽略 */ }
    }
    return {
      html: document.documentElement.outerHTML,
      css: cssTexts.join('\n'),
      imgUrls: [...new Set([...document.querySelectorAll('img')].flatMap(i => [i.src, i.srcset ? i.srcset.split(/,\s*/).map(s => s.trim().split(' ')[0]) : []].flat()).filter(Boolean))]
    };
  });

  // 2. 下载所有 <img> 图片，建立 URL -> 本地路径映射
  const urlMap = {};
  let n = 0;
  for (const url of data.imgUrls) {
    const ext = (url.split('?')[0].match(/\.(png|jpe?g|gif|webp|svg|avif)$/i) || ['', 'png'])[1].toLowerCase();
    const hash = crypto.createHash('md5').update(url).digest('hex').slice(0, 10);
    const name = `img-${hash}.${ext}`;
    const dest = path.join(IMGDIR, name);
    if (!fs.existsSync(dest)) {
      try { await download(url, dest); } catch (e) { console.log('skip img', e.message); continue; }
    }
    urlMap[url] = `/images/official/${name}`;
    n++;
  }
  console.log('downloaded images:', n);

  // 3. CSS 里的 url() 图片也下载并替换
  let css = data.css;
  const cssUrls = [...new Set([...css.matchAll(/url\(["']?(https?:\/\/[^"')]+)["']?\)/g)].map(m => m[1]))];
  let cn = 0;
  for (const url of cssUrls) {
    const ext = (url.split('?')[0].match(/\.(png|jpe?g|gif|webp|svg|avif)$/i) || ['', 'png'])[1].toLowerCase();
    const hash = crypto.createHash('md5').update(url).digest('hex').slice(0, 10);
    const name = `bg-${hash}.${ext}`;
    const dest = path.join(IMGDIR, name);
    if (!fs.existsSync(dest)) {
      try { await download(url, dest); } catch (e) { continue; }
    }
    css = css.split(url).join(`/images/official/${name}`);
    cn++;
  }
  console.log('downloaded CSS backgrounds:', cn);

  // 4. 重写 HTML：删原 link/script，注入本地 CSS 和数据脚本
  let html = data.html;
  html = html.replace(/<link[^>]*rel=["']stylesheet["'][^>]*>/gi, '');
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<link[^>]*rel=["']preload["'][^>]*>/gi, '');
  html = html.replace(/<link[^>]*rel=["']preconnect["'][^>]*>/gi, '');
  for (const [url, local] of Object.entries(urlMap)) {
    html = html.split(url).join(local);
  }
  // 注入本地 CSS
  html = html.replace('</head>', `<style>${css}</style></head>`);
  // 注入项目数据脚本（后续单独接入）
  html = html.replace('</body>', `<script src="/js/common.js"></script><script src="/js/official-data.js"></script></body>`);

  fs.writeFileSync(path.join(PUBLIC, 'index.html'), html, 'utf8');
  fs.writeFileSync(path.join(PUBLIC, 'official.css'), css, 'utf8');
  console.log('written index.html size:', html.length, 'css size:', css.length);
  await browser.close();
})().catch(e => { console.error('FATAL', e); process.exit(1); });
