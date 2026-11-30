/**
 * 生成 Git 提交记录截图（基于本地真实 git log）
 */
const puppeteer = require('puppeteer-core');
const { execSync } = require('child_process');
const path = require('path');
const CHROME = 'C:/Users/Administrator/.agent-browser/browsers/chrome-158.0.8127.88/chrome.exe';
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'screenshots2');

const log = execSync('git log --pretty=format:"%h|%ad|%s" --date=format:"%m-%d %H:%M"', { cwd: ROOT, encoding: 'utf-8' });
const rows = log.split('\n').map(l => {
  const [hash, date, msg] = l.split('|');
  return `<tr><td style="font-family:Consolas;color:#c7254e">${hash}</td><td>${date}</td><td>${msg}</td><td>鲁家祺</td></tr>`;
}).join('');

const html = `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><title>Git 提交记录</title>
<style>body{font-family:"Microsoft YaHei",sans-serif;padding:32px;background:#fff;color:#222}
h1{color:#f26522}h3{color:#555}table{border-collapse:collapse;width:100%;margin-top:16px}
th,td{border:1px solid #d0d7de;padding:10px 12px;text-align:left;font-size:14px}
th{background:#f6f8fa}.url{background:#f6f8fa;padding:12px;border-radius:6px;font-family:Consolas;font-size:13px;word-break:break-all}</style></head><body>
<h1>Git 提交记录（Conventional Commits）</h1>
<div class="url">仓库地址：https://github.com/fzyl-cccc/24001010920-</div>
<h3>提交历史（${log.split('\n').length} 次，功能粒度提交）</h3>
<table><tr><th>Commit</th><th>时间</th><th>提交信息</th><th>作者</th></tr>${rows}</table>
<p style="margin-top:18px;color:#666;font-size:13px">说明：采用 feat / chore 前缀，每完成一个功能模块提交一次，共 ${log.split('\n').length} 次提交。</p>
</body></html>`;

fs = require('fs');
fs.writeFileSync(path.join(__dirname, '_git.html'), html, 'utf-8');

(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 800 });
  await p.goto('file:///' + path.join(__dirname, '_git.html').replace(/\\/g, '/'), { waitUntil: 'load' });
  await p.screenshot({ path: path.join(OUT, '15-git-log.png'), fullPage: true });
  console.log('captured 15-git-log.png');
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
