/**
 * 全站共享头部/页脚：使用瓜子官网真实样式类与 logo
 * 姓名：鲁家祺  学号：24001010920
 */
(function () {
  var LOGO = '/images/official/img-3c1695fa37.png';
  var shell = document.getElementById('luHeader') || document.getElementById('gzShell');
  if (!shell) return;
  // 移除官网克隆页自带的头部与弹窗遮罩，避免双重头部
  document.querySelectorAll('.global-head, .header-tabs-box, .user-shortcut, .comp-mask').forEach(function (el) {
    if (!shell.contains(el)) el.remove();
  });
  Array.prototype.forEach.call(document.body.children, function (el) {
    if (el !== shell && el.tagName === 'DIV' && !el.id && !el.className && el.textContent.trim() === '登录') el.remove();
  });

  var headerHTML =
    '<div class="screen-wrap"><div class="global-head"><div class="head-content">' +
    '<div class="head-content-left">' +
    '<a class="home" href="/index.html"><img alt="瓜子二手车" width="147" height="28" src="' + LOGO + '"></a>' +
    '<div class="city-box"><div class="city-content"><span class="city-content__text">大连</span><span class="city-content__arrow"></span></div></div>' +
    '</div>' +
    '<div class="head-content-right">' +
    '<div class="user-search"><div class="search-input-mimic"><div class="input-box"><input class="inp" id="shellSearch" maxlength="20" placeholder="搜索你想要的车型"><div class="btn"></div></div></div></div>' +
    '<div class="user-shortcut"><ul class="nav list-style-none">' +
    '<li><img alt="Global" width="16" height="16" src="/images/official/img-69f730aff2.png"><span>Global</span></li>' +
    '<li><img alt="小程序" width="16" height="16" src="/images/official/img-f2bae0a00a.png"><span>小程序</span></li>' +
    '<li><a class="nav-item--link" href="/gujia.html"><img alt="我要卖车" width="16" height="16" src="/images/official/img-6ad273033d.png"><span>我要卖车</span></a></li>' +
    '</ul></div>' +
    '<div class="user-login" id="shellLogin">登录</div>' +
    '</div></div></div>' +
    '<div class="header-tabs-box"><nav class="header-tabs">' +
    '<a class="header-tabs-item" href="/index.html"><div class="header-tabs-item-text"><span class="header-tabs-item-label">首页</span></div></a>' +
    '<a class="header-tabs-item" href="/gujia.html"><div class="header-tabs-item-text"><span class="header-tabs-item-label">高价卖车</span></div></a>' +
    '<a class="header-tabs-item" href="/dl.html"><div class="header-tabs-item-text"><span class="header-tabs-item-label">买车</span></div></a>' +
    '<a class="header-tabs-item" href="/zhimai-detail.html"><div class="header-tabs-item-text"><span class="header-tabs-item-label">直卖场</span></div></a>' +
    '<div class="header-tabs-item gz-faq-nav"><div class="header-tabs-item-text"><span class="header-tabs-item-label">常见问题</span></div>' +
    '<div class="gz-faq-dropdown">' +
    '<a href="/question-ptms.html">平台模式</a>' +
    '<a href="/question-mcjylc.html">卖车交易流程</a>' +
    '<a href="/question-fysm.html">费用说明</a>' +
    '<a href="/question-xnyesh.html">新能源二手车</a>' +
    '</div></div>' +
    '<a class="header-tabs-item" href="/aboutus.html"><div class="header-tabs-item-text"><span class="header-tabs-item-label">关于我们</span></div></a>' +
    '</nav></div></div>';

  shell.innerHTML = headerHTML;

  // 常见问题下拉样式
  if (!document.getElementById('gzFaqStyle')) {
    var st = document.createElement('style');
    st.id = 'gzFaqStyle';
    st.textContent = '.gz-faq-nav{position:relative}' +
      '.gz-faq-nav .gz-faq-dropdown{display:none;position:absolute;top:100%;left:0;min-width:168px;background:#fff;border-radius:0 0 8px 8px;box-shadow:0 6px 18px rgba(0,0,0,.12);padding:6px 0;z-index:999}' +
      '.gz-faq-nav:hover .gz-faq-dropdown{display:block}' +
      '.gz-faq-dropdown a{display:block;padding:11px 22px;font-size:15px;color:#303745;text-decoration:none;text-align:center;white-space:nowrap}' +
      '.gz-faq-dropdown a:hover{background:#eafaf3;color:#009b3f}';
    document.head.appendChild(st);
  }

  // 高亮当前导航
  var path = location.pathname;
  document.querySelectorAll('.header-tabs-item').forEach(function (a) {
    a.classList.remove('header-tabs-item--active');
    var label = a.querySelector('.header-tabs-item-label');
    if (label) label.classList.remove('header-tabs-item-label--active');
    if ((path.indexOf('list') >= 0 || path.indexOf('dl') >= 0 || (path.indexOf('detail') >= 0 && path.indexOf('zhimai') < 0)) && a.textContent.indexOf('买车') >= 0 ||
        path.indexOf('gujia') >= 0 && a.textContent.indexOf('高价卖车') >= 0 ||
        path.indexOf('zhimai') >= 0 && a.textContent.indexOf('直卖场') >= 0 ||
        path.indexOf('index') >= 0 && a.textContent.indexOf('首页') >= 0 ||
        path.indexOf('question') >= 0 && a.textContent.indexOf('常见问题') >= 0 ||
        path.indexOf('aboutus') >= 0 && a.textContent.indexOf('关于我们') >= 0) {
      a.classList.add('header-tabs-item--active');
      if (label) label.classList.add('header-tabs-item-label--active');
    }
  });

  // 登录按钮与搜索
  var login = document.getElementById('shellLogin');
  if (login) login.onclick = function () { location.href = '/login.html'; };
  var search = document.getElementById('shellSearch');
  if (search) search.onkeydown = function (e) {
    if (e.key === 'Enter') location.href = '/search.html?kw=' + encodeURIComponent(search.value);
  };

  // 页脚
  var footer = document.getElementById('luFooter') || document.getElementById('gzFooter');
  if (footer) {
    footer.className = 'gz-footer';
    footer.innerHTML = '<p>瓜子二手车网站设计与实现 · 高级网页设计I 三级项目</p>' +
      '<p>姓名：鲁家祺　学号：24001010920　参考原型：www.guazi.com</p>';
  }
})();
