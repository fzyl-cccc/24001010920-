/**
 * 买车列表页（dl.html）筛选交互：品牌字母/品牌/价格/级别/其他下拉/排序/已选条件/重置
 * 数据来自 /api/cars/list 真实接口
 * 姓名：鲁家祺  学号：24001010920
 */
(function () {
  var IMGS = ['/images/car-official-1.jpg', '/images/car-official-2.jpg', '/images/car-official-3.jpg',
    '/images/car-official-4.jpg', '/images/car-official-5.jpg', '/images/car-official-6.jpg'];
  var PY = { '奥迪': 'A', '宝马': 'B', '奔驰': 'B', '比亚迪': 'B', '本田': 'B', '大众': 'D', '丰田': 'F', '特斯拉': 'T' };
  var PRICE = { '3万以下': [0, 3], '3-5万': [3, 5], '5-10万': [5, 10], '10-15万': [10, 15], '15-20万': [15, 20], '20万以上': [20, 9999] };
  var MILEAGE = { '1万以下': [0, 1], '1-3万': [1, 3], '3-5万': [3, 5], '5万以上': [5, 999] };
  var AGE = { '1年以内': [0, 1], '1-3年': [1, 3], '3-5年': [3, 5], '5年以上': [5, 99] };
  var NATION = { '奥迪': '德系', '宝马': '德系', '奔驰': '德系', '大众': '德系', '丰田': '日系', '本田': '日系', '比亚迪': '中国', '特斯拉': '美国' };
  var DROPDOWN_OPTS = {
    '能源类型': ['不限', '纯电动', '插电混动', '汽油'],
    '里程': ['不限', '1万以下', '1-3万', '3-5万', '5万以上'],
    '车龄': ['不限', '1年以内', '1-3年', '3-5年', '5年以上'],
    '年款': ['不限', '2023', '2022', '2021', '2020', '2019'],
    '国别': ['不限', '德系', '日系', '中国', '美国']
  };

  var state = { brand: null, letter: null, price: null, level: null, energy: null, mileage: null, age: null, year: null, nation: null, sort: '默认排序' };
  var all = [], brands = [], tpl = null, box = null;

  function energyOf(c) {
    var t = (c.title || '') + ' ' + (c.description || '');
    if (/DM-i|插电|混动|PHEV/i.test(t)) return '插电混动';
    if (/EV|特斯拉|Model|纯电/i.test(t)) return '纯电动';
    return '汽油';
  }
  function levelOf(c) {
    var t = (c.title || '') + ' ' + (c.description || '');
    if (/Model Y|RAV4|CR-V|途观|GLC|X3|Q5L|宋PLUS/i.test(t)) return 'SUV';
    return '三厢车';
  }
  function ageOf(c) { return 2026 - (c.year || 2026); }

  function filtered() {
    var l = all.filter(function (c) {
      if (state.brand && c.brand_name !== state.brand) return false;
      if (state.letter && PY[c.brand_name] !== state.letter) return false;
      if (state.price) { var r = PRICE[state.price]; if (!r || c.price < r[0] || c.price >= r[1]) return false; }
      if (state.level && levelOf(c) !== state.level) return false;
      if (state.energy && energyOf(c) !== state.energy) return false;
      if (state.mileage) { var r2 = MILEAGE[state.mileage]; if (!r2 || c.mileage < r2[0] || c.mileage >= r2[1]) return false; }
      if (state.age) { var r3 = AGE[state.age]; var a = ageOf(c); if (!r3 || a < r3[0] || a >= r3[1]) return false; }
      if (state.year && String(c.year) !== String(state.year)) return false;
      if (state.nation && NATION[c.brand_name] !== state.nation) return false;
      return true;
    });
    var s = state.sort;
    if (s === '价格') l.sort(function (a, b) { return a.price - b.price; });
    else if (s === '车龄') l.sort(function (a, b) { return a.year - b.year; });
    else if (s === '里程' || s === '成色最好') l.sort(function (a, b) { return a.mileage - b.mileage; });
    else if (s === '最新上架') l.sort(function (a, b) { return b.year - a.year; });
    else l.sort(function (a, b) { return b.id - a.id; });
    return l;
  }

  function renderCards(list) {
    if (!box) return;
    // 更新总数文案
    var sr = document.querySelector('.filter-box__sort-right');
    if (sr) sr.innerHTML = '共找到' + list.length + '辆“<h1>大连二手车</h1>”';
    box.innerHTML = '';
    if (!list.length) {
      var e = document.createElement('div');
      e.className = 'c-empty';
      e.style.cssText = 'padding:80px 0;text-align:center;color:#8f96a0;font-size:15px;width:100%';
      e.textContent = '没有找到符合条件的车源，试试放宽筛选条件';
      box.appendChild(e);
      return;
    }
    list.forEach(function (c, i) {
      var n = tpl.cloneNode(true);
      var a = n.querySelector('a');
      if (a) { a.setAttribute('href', '/detail.html?id=' + c.id); a.removeAttribute('target'); }
      var ti = n.querySelector('.car-item-info-title');
      if (ti) { var ic = ti.querySelector('img'); ti.textContent = c.title; if (ic) ti.insertBefore(ic, ti.firstChild); }
      var ds = n.querySelector('.car-item-info-desc');
      if (ds) ds.textContent = c.year + '年 | ' + c.mileage + '万公里 | ' + c.city;
      var pv = n.querySelector('.car-item-info-price-value');
      if (pv) pv.textContent = Number(c.price).toFixed(2);
      var pr = n.querySelector('.car-item-info-price');
      if (pr) {
        var spans = pr.querySelectorAll(':scope > span');
        if (spans.length > 1) spans[spans.length - 1].textContent = '可议价';
      }
      var tag = n.querySelector('.car-item-info-tag');
      if (tag) {
        tag.innerHTML = '<span style="border-color:#99D7B2;color:#009B3F">已检测</span>' +
          '<span style="border-color:#99D7B2;color:#009B3F">' + energyOf(c) + '</span>';
      }
      var img = n.querySelector('.list-bg-img-class-name img') || n.querySelector('img');
      if (img) { img.src = IMGS[i % IMGS.length]; img.removeAttribute('srcset'); }
      box.appendChild(n);
    });
  }

  function renderBrands() {
    var wrap = document.querySelector('.filter-box__brand-content');
    if (!wrap) return;
    var list = brands.filter(function (b) { return !state.letter || PY[b.name] === state.letter; });
    wrap.innerHTML = list.map(function (b) {
      return '<a class="filter-box__brand-item' + (state.brand === b.name ? ' filter-box__brand-item--active' : '') + '" href="javascript:;" data-brand="' + b.name + '">' +
        '<div style="position:relative;width:32px;height:32px;overflow:hidden"><img alt="' + b.name + '" width="32" height="32" src="' + b.logo + '"></div>' +
        '<span class="brand-name">' + b.name + '</span></a>';
    }).join('');
    wrap.style.maxHeight = 'none'; wrap.style.height = 'auto'; wrap.style.overflowY = 'visible';
    wrap.querySelectorAll('.filter-box__brand-item').forEach(function (a) {
      a.onclick = function (e) {
        e.preventDefault();
        var n = a.getAttribute('data-brand');
        state.brand = (state.brand === n) ? null : n;
        renderBrands(); updateSelected(); renderCards(filtered());
      };
    });
  }

  function updateSelected() {
    var cont = document.querySelector('.filter-box__selected-content');
    if (!cont) return;
    cont.querySelectorAll('.gz-chip').forEach(function (x) { x.remove(); });
    var items = [];
    if (state.brand) items.push(['brand', '品牌：' + state.brand]);
    if (state.letter) items.push(['letter', '字母：' + state.letter]);
    if (state.price) items.push(['price', '价格：' + state.price]);
    if (state.level) items.push(['level', '级别：' + state.level]);
    if (state.energy) items.push(['energy', '能源：' + state.energy]);
    if (state.mileage) items.push(['mileage', '里程：' + state.mileage]);
    if (state.age) items.push(['age', '车龄：' + state.age]);
    if (state.year) items.push(['year', '年款：' + state.year]);
    if (state.nation) items.push(['nation', '国别：' + state.nation]);
    items.forEach(function (it) {
      var chip = document.createElement('span');
      chip.className = 'gz-chip';
      chip.innerHTML = it[1] + ' <i>×</i>';
      chip.onclick = function () { clearKey(it[0]); };
      cont.appendChild(chip);
    });
  }

  var KEY_BY_LABEL = { '能源类型': 'energy', '里程': 'mileage', '车龄': 'age', '年款': 'year', '国别': 'nation' };

  function clearKey(k) {
    if (k === 'brand') { state.brand = null; }
    else if (k === 'letter') { state.letter = null; }
    else if (k === 'price') { state.price = null; }
    else if (k === 'level') { state.level = null; }
    else state[k] = null;
    syncUI(); renderCards(filtered());
  }

  function syncUI() {
    // 价格按钮
    document.querySelectorAll('.filter-box__price .filter-box__btn').forEach(function (x) {
      x.classList.toggle('filter-box__btn--active', (state.price === null && x.textContent.trim() === '不限') || x.textContent.trim() === state.price);
    });
    // 级别按钮
    document.querySelectorAll('.filter-box__level-btn').forEach(function (x) {
      x.classList.toggle('filter-box__level-btn--active', x.textContent.trim() === state.level);
    });
    var lim = document.querySelector('.filter-box__level .filter-box__limit .filter-box__btn');
    if (lim) lim.classList.toggle('filter-box__btn--active', !state.level);
    // 字母按钮
    document.querySelectorAll('.filter-box__brand-letter .filter-box__btn').forEach(function (x) {
      var t = x.textContent.trim();
      x.classList.toggle('filter-box__btn--active', (t === '热门' && !state.letter) || t === state.letter);
    });
    // 排序
    document.querySelectorAll('.filter-box__sort-item').forEach(function (x) {
      x.classList.toggle('filter-box__sort-item--active', x.textContent.trim() === state.sort);
    });
    renderBrands();
    updateSelected();
  }

  function reset() {
    state = { brand: null, letter: null, price: null, level: null, energy: null, mileage: null, age: null, year: null, nation: null, sort: '默认排序' };
    syncUI(); renderCards(filtered());
  }

  function bind() {
    // 价格
    document.querySelectorAll('.filter-box__price .filter-box__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var t = btn.textContent.trim();
        state.price = (t === '不限') ? null : t;
        syncUI(); renderCards(filtered());
      });
    });
    // 级别
    document.querySelectorAll('.filter-box__level-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var t = btn.textContent.trim();
        state.level = (state.level === t) ? null : t;
        syncUI(); renderCards(filtered());
      });
    });
    var lim = document.querySelector('.filter-box__level .filter-box__limit .filter-box__btn');
    if (lim) lim.addEventListener('click', function () { state.level = null; syncUI(); renderCards(filtered()); });

    // 品牌字母
    document.querySelectorAll('.filter-box__brand-letter .filter-box__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var t = btn.textContent.trim();
        if (t === '热门') state.letter = null;
        else state.letter = (state.letter === t) ? null : t;
        if (state.brand && state.letter && PY[state.brand] !== state.letter) state.brand = null;
        syncUI(); renderCards(filtered());
      });
    });

    // 排序
    document.querySelectorAll('.filter-box__sort-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.sort = btn.textContent.trim();
        syncUI(); renderCards(filtered());
      });
    });

    // 其他下拉
    document.querySelectorAll('.filter-box__other .dropdown').forEach(function (dd) {
      var labelEl = dd.querySelector('.dropdown-text');
      var label = labelEl ? labelEl.textContent.trim() : '';
      var trigger = dd.querySelector('.dropdown-trigger');
      if (trigger) trigger.style.cursor = 'pointer';
      dd.addEventListener('click', function (e) {
        e.stopPropagation();
        closeMenu();
        var menu = document.createElement('div');
        menu.className = 'gz-dd-menu gz-dd-menu--open';
        var opts = DROPDOWN_OPTS[label];
        if (opts) {
          var cur = state[KEY_BY_LABEL[label]];
          menu.innerHTML = opts.map(function (o) {
            var on = (o === '不限' && !cur) || o === cur;
            return '<div class="gz-dd-opt' + (on ? ' on' : '') + '" data-v="' + o + '">' + o + '</div>';
          }).join('');
          menu.querySelectorAll('.gz-dd-opt').forEach(function (op) {
            op.onclick = function () {
              var v = op.getAttribute('data-v');
              state[KEY_BY_LABEL[label]] = (v === '不限') ? null : v;
              var t = dd.querySelector('.dropdown-text');
              if (t) t.textContent = (v === '不限') ? label : label + '：' + v;
              t && t.classList.toggle('gz-dd-on', v !== '不限');
              closeMenu(); updateSelected(); renderCards(filtered());
            };
          });
        } else {
          menu.innerHTML = '<div class="gz-dd-tip">演示数据暂未收录「' + label + '」字段</div>';
        }
        var r = trigger ? trigger.getBoundingClientRect() : dd.getBoundingClientRect();
        menu.style.left = (r.left + window.scrollX) + 'px';
        menu.style.top = (r.bottom + window.scrollY + 6) + 'px';
        document.body.appendChild(menu);
      });
    });

    // 重置
    var clr = document.querySelector('.filter-box__selected-clear');
    if (clr) clr.addEventListener('click', function (e) { e.preventDefault(); reset(); });
  }

  function closeMenu() {
    document.querySelectorAll('.gz-dd-menu--open').forEach(function (m) { m.remove(); });
  }
  document.addEventListener('click', function () { closeMenu(); });

  // 样式注入
  var st = document.createElement('style');
  st.textContent = '.gz-chip{display:inline-flex;align-items:center;gap:6px;background:#f1fff9;border:1px solid #1aac72;color:#1aac72;border-radius:99px;padding:4px 12px;font-size:13px;margin-right:8px;cursor:pointer}' +
    '.gz-chip i{font-style:normal;font-size:14px}' +
    '.gz-dd-menu{position:absolute;background:#fff;border-radius:8px;box-shadow:0 6px 22px rgba(0,0,0,.14);padding:6px 0;z-index:9999;min-width:120px}' +
    '.gz-dd-opt{padding:9px 18px;font-size:14px;cursor:pointer;color:#303745;white-space:nowrap}' +
    '.gz-dd-opt:hover{background:#eafaf3;color:#009b3f}' +
    '.gz-dd-opt.on{color:#1aac72;font-weight:600}' +
    '.gz-dd-tip{padding:12px 16px;font-size:13px;color:#8f96a0;white-space:nowrap}' +
    '.gz-dd-on{color:#1aac72;font-weight:600}' +
    '.filter-box__brand-item--active .brand-name{color:#1aac72;font-weight:600}';
  document.head.appendChild(st);

  // 启动
  box = document.querySelector('.car-box');
  var first = box ? box.querySelector('.car-item') : null;
  if (first) tpl = first.cloneNode(true);
  if (!box || !tpl) return;

  Promise.all([
    fetch('/api/cars/list?page=1&size=50').then(function (r) { return r.json(); }),
    fetch('/api/brands/list').then(function (r) { return r.json(); })
  ]).then(function (res) {
    all = res[0].data.list || [];
    brands = res[1].data || [];
    bind();
    syncUI();
    renderCards(filtered());
  }).catch(function (e) { console.warn('dl filter init failed', e); });
})();
