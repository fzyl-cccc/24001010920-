/**
 * 批量克隆瓜子官网页面到本地（完整 DOM + CSS + 图片本地化）
 * 页面：aboutus / gujia / dl(买车列表) / zhimai详情 / question问答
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

const PAGES = [
  { url: 'https://www.guazi.com/aboutus.html', out: 'aboutus.html' },
  { url: 'https://www.guazi.com/gujia/', out: 'gujia.html' },
  { url: 'https://www.guazi.com/dl/', out: 'dl.html' },
  { url: 'https://www.guazi.com/zhimai/dl/2057.html', out: 'zhimai-detail.html' },
  { url: 'https://www.guazi.com/question/ptms/', out: 'question.html' },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const get = (u, n = 0) => {
      if (n > 5) return reject(new Error('redirects'));
      https.get(u, { headers: { 'User-Agent': 'Mozilla/5.0', 'Referer': 'https://www.guazi.com/' } }, res => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location)
          return get(new URL(res.headers.location, u).href, n + 1);
        if (res.statusCode !== 200) return reject(new Error('HTTP ' + res.statusCode));
        const chunks = [];
        res.on('data', c => chunks.push(c));
        res.on('end', () => { fs.writeFileSync(dest, Buffer.concat(chunks)); resolve(); });
      }).on('error', reject);
    };
    get(url);
  });
}

const localName = (url, prefix) => {
  const ext = (url.split('?')[0].match(/\.(png|jpe?g|gif|webp|svg|avif)$/i) || ['', 'png'])[1].toLowerCase();
  return `${prefix}-${crypto.createHash('md5').update(url).digest('hex').slice(0, 10)}.${ext}`;
};

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  for (const spec of PAGES) {
    console.log(' cloning', spec.url);
    try {
      await page.goto(spec.url, { waitUntil: 'networkidle2', timeout: 60000 });
      await new Promise(r => setTimeout(r, 4000));

      const data = await page.evaluate(async () => {
        const cssTexts = [];
        for (const sheet of document.styleSheets) {
          try {
            if (sheet.href) cssTexts.push(await (await fetch(sheet.href)).text());
            else if (sheet.cssRules) cssTexts.push([...sheet.cssRules].map(r => r.cssText).join('\n'));
          } catch (e) {}
        }
        return {
          html: document.documentElement.outerHTML,
          css: cssTexts.join('\n'),
          imgUrls: [...new Set([...document.querySelectorAll('img')].flatMap(i =>
            [i.src, ...(i.srcset ? i.srcset.split(/,\s*/).map(s => s.trim().split(' ')[0]) : [])]).filter(Boolean))]
        };
      });

      let css = data.css;
      let html = data.html;
      let nImg = 0, nBg = 0;

      // 图片
      for (const url of data.imgUrls) {
        const name = localName(url, 'img');
        const dest = path.join(IMGDIR, name);
        if (!fs.existsSync(dest)) {
          try { await download(url, dest); } catch (e) { continue; }
        }
        html = html.split(url).join(`/images/official/${name}`);
        nImg++;
      }
      // CSS 背景图
      const cssUrls = [...new Set([...css.matchAll(/url\(["']?(https?:\/\/[^"')]+)["']?\)/g)].map(m => m[1]))];
      for (const url of cssUrls) {
        const name = localName(url, 'bg');
        const dest = path.join(IMGDIR, name);
        if (!fs.existsSync(dest)) {
          try { await download(url, dest); } catch (e) { continue; }
        }
        css = css.split(url).join(`/images/official/${name}`);
        nBg++;
      }

      // 清理外链与脚本
      html = html.replace(/<link[^>]*rel=["']stylesheet["'][^>]*>/gi, '');
      html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
      html = html.replace(/<link[^>]*(dns-prefetch|canonical|alternate|apple-touch-icon|manifest)[^>]*>/gi, '');
      html = html.replace(/<meta[^>]*(og:image|twitter:image|mobile-agent)[^>]*>/gi, '');
      html = html.replace(/<video[^>]*>[\s\S]*?<\/video>/gi, '');
      html = html.replace('</head>', `<style>${css}</style></head>`);
      html = html.replace('</body>', '<script src="/js/site-shell.js"></script><script src="/js/common.js"></script><script src="/js/official-data.js"></script></body>');

      // 注入到壳容器（若原页面已有 header，先移除避免重复）
      const shell = '<div id="gzShell"></div>';
      if (html.indexOf('<body') >= 0) {
        html = html.replace(/<body[^>]*>/, m => m + shell);
        html = html.replace('</body>', '<div id="gzFooter"></div></body>');
      }
      // 移除官网原头部（保留主体）
      html = html.replace(/<div class="global-head[\s\S]*?<\/div><\/div><\/div><\/div>/, '');

      fs.writeFileSync(path.join(PUBLIC, spec.out), html, 'utf8');
      console.log('  saved', spec.out, 'imgs', nImg, 'bg', nBg, 'size', html.length);
    } catch (e) {
      console.log('  FAILED', spec.url, e.message);
    }
  }

  await browser.close();
  console.log('all pages cloned');
})().catch(e => { console.error('FATAL', e); process.exit(1); });
