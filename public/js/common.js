/**
 * 公共脚本：统一 fetch 封装、401 拦截、localStorage 存储、导航与页脚
 * 姓名：鲁家祺  学号：24001010920  时间：2026-11
 */
const luStorage = {
  get(key, def) { try { return JSON.parse(localStorage.getItem('lu_' + key)) ?? def; } catch { return def; } },
  set(key, val) { try { localStorage.setItem('lu_' + key, JSON.stringify(val)); } catch (e) { console.warn(e); } },
  remove(key) { localStorage.removeItem('lu_' + key); },
  addFavorite(id) {
    const list = this.get('favorites', []);
    if (!list.includes(id)) list.push(id);
    this.set('favorites', list);
  },
  removeFavorite(id) { this.set('favorites', this.get('favorites', []).filter(x => x !== id)); },
  addHistory(kw) {
    const list = this.get('history', []);
    if (kw && !list.includes(kw)) { list.unshift(kw); this.set('history', list.slice(0, 8)); }
  }
};

function luToken() { return luStorage.get('token', ''); }
function luUser() { return luStorage.get('user', null); }

async function luFetch(url, options = {}) {
  const opts = { ...options, headers: { ...(options.headers || {}) } };
  if (luToken()) opts.headers['Authorization'] = 'Bearer ' + luToken();
  if (opts.body && typeof opts.body === 'object') {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(opts.body);
  }
  const res = await fetch(url, opts);
  const data = await res.json();
  if (data.code === 401) {
    luStorage.remove('token'); luStorage.remove('user');
    if (!location.pathname.endsWith('login.html')) location.href = '/login.html';
  }
  return data;
}

function luHeader(active) {
  const u = luUser();
  return `<header class="lu-header"><div class="lu-header-inner">
    <a class="lu-logo" href="/index.html"><img src="/images/logo.svg" alt="瓜子二手车"></a>
    <nav class="lu-nav">
      <a href="/index.html" class="${active === 'index' ? 'active' : ''}">首页</a>
      <a href="/list.html" class="${active === 'list' ? 'active' : ''}">买车</a>
      <a href="/search.html" class="${active === 'search' ? 'active' : ''}">搜索</a>
      <a href="/ai.html" class="${active === 'ai' ? 'active' : ''}">AI选车</a>
      <a href="/admin/index.html">后台管理</a>
    </nav>
    <div class="lu-header-right">
      ${u ? `<span class="lu-user">${u.username}</span><button class="lu-btn lu-btn-ghost" id="luLogout">退出</button>`
        : `<a class="lu-btn lu-btn-ghost" href="/login.html">登录</a><a class="lu-btn lu-btn-orange" href="/register.html">注册</a>`}
    </div>
  </div></header>`;
}
function luFooter() {
  return `<footer class="lu-footer"><p>瓜子二手车网站设计与实现 · 高级网页设计I 三级项目</p>
    <p>姓名：鲁家祺　学号：24001010920　© 2026</p></footer>`;
}
function luMount(active) {
  document.getElementById('luHeader').innerHTML = luHeader(active);
  document.getElementById('luFooter').innerHTML = luFooter();
  const logout = document.getElementById('luLogout');
  if (logout) logout.onclick = () => { luStorage.remove('token'); luStorage.remove('user'); location.reload(); };
}
function luMoney(n) { return Number(n).toFixed(1) + '万'; }
window.luStorage = luStorage;
window.luFetch = luFetch;
window.luMount = luMount;
window.luToken = luToken;
window.luUser = luUser;
window.luMoney = luMoney;
