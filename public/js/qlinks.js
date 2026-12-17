/**
 * 问答中心页链接映射：把官网原始链接转到本项目页面
 * 姓名：鲁家祺  学号：24001010920
 */
(function () {
  var MAP = {
    ptms: 'question-ptms.html',
    mcjylc: 'question-mcjylc.html',
    fysm: 'question-fysm.html',
    xnyesh: 'question-xnyesh.html'
  };

  function map(href) {
    if (!href || href === '#' || href.charAt(0) === '#') return href;
    // 外链转相对路径判断
    var h = href.replace(/^https?:\/\/(www\.)?guazi\.com/i, '');
    var m;
    // 问答分类
    m = h.match(/^\/question\/([a-z]+)\/?/i);
    if (m) {
      var code = m[1].toLowerCase();
      return '/' + (MAP[code] || 'question.html');
    }
    if (h.indexOf('/question') === 0) return '/question.html';
    // 其他已知栏目
    if (h.indexOf('/gujia') === 0) return '/gujia.html';
    if (h.indexOf('/zhimai') === 0) return '/zhimai-detail.html';
    if (h.indexOf('/car-detail') === 0) return '/detail.html?id=3';
    if (h.indexOf('/dl') === 0 || h.indexOf('/tongchuan') === 0) return '/dl.html';
    if (h.indexOf('/aboutus') === 0) return '/aboutus.html';
    if (h.indexOf('/article') === 0 || h.indexOf('/wenzhang') === 0) return '/question.html';
    if (h.indexOf('/app') === 0 || h === '/' || h === '') return '/index.html';
    if (/^[a-z0-9-]+\.guazi\.com/i.test(href) || /^https?:/i.test(h)) return '/index.html';
    if (h.charAt(0) === '/') return '/index.html';
    return href;
  }

  document.querySelectorAll('a[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    var n = map(href);
    if (n && n !== href) a.setAttribute('href', n);
    a.removeAttribute('target');
  });

  // 常见问题下拉在问答页也统一用 site-shell 的导航
})();
