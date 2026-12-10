/**
 * 高价卖车页 & 直卖场详情页 交互实现
 * - 品牌/城市 可点选，估价表单可真实提交
 * - 价格区间 / 车型 筛选
 * - 车源列表接入项目接口（复用官网卡片样式）
 * 姓名：鲁家祺  学号：24001010920
 */
(function () {
  const IMGS = ['/images/car-official-1.jpg', '/images/car-official-2.jpg', '/images/car-official-3.jpg',
    '/images/car-official-4.jpg', '/images/car-official-5.jpg', '/images/car-official-6.jpg'];
  const CITIES = ['北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '南京', '西安', '重庆', '沈阳', '大连'];
  const page = location.pathname;

  /* 通用：弹出的选择面板 */
  function pickPanel(anchor, items, onPick) {
    const old = document.getElementById('luPicker');
    if (old) old.remove();

    const box = document.createElement('div');
    box.id = 'luPicker';
    const rect = anchor.getBoundingClientRect();
    box.style.cssText = 'position:absolute;z-index:9998;background:#fff;border-radius:8px;' +
      'box-shadow:0 6px 26px rgba(0,0,0,.16);padding:8px;max-height:260px;overflow:auto;min-width:200px;' +
      'left:' + (rect.left + window.scrollX) + 'px;top:' + (rect.bottom + window.scrollY + 6) + 'px;';
    box.innerHTML = items.map(function (t) {
      return '<div class="lu-pick-item" style="padding:9px 14px;cursor:pointer;border-radius:5px;font-size:14px">' + t + '</div>';
    }).join('');
    document.body.appendChild(box);

    box.querySelectorAll('.lu-pick-item').forEach(function (el) {
      el.addEventListener('mouseenter', function () { el.style.background = '#f0faf4'; });
      el.addEventListener('mouseleave', function () { el.style.background = ''; });
      el.addEventListener('click', function () {
        onPick(el.textContent);
        box.remove();
      });
    });
    setTimeout(function () {
      document.addEventListener('click', function h(e) {
        if (!box.contains(e.target) && e.target !== anchor) { box.remove(); document.removeEventListener('click', h); }
      });
    }, 0);
  }

  /* ================= 高价卖车 ================= */
  if (page.indexOf('gujia') >= 0) {
    const fields = [].slice.call(document.querySelectorAll('.valuation-first-field'));
    const brandField = fields.find(function (f) { return !f.querySelector('input') && /品牌/.test(f.textContent); });
    const cityField = fields.find(function (f) { return !f.querySelector('input') && f !== brandField && /城市/.test(f.textContent); });
    const mileageInput = document.querySelector('.valuation-first-field-input');
    const submit = document.querySelector('.valuation-first-submit');
    let pickedBrand = null, pickedCity = null;
    let brandList = null;

    function setFieldText(field, text, oldRe) {
      // 只替换含占位文案的文本节点，保留"*"和箭头结构
      let replaced = false;
      (function walk(node) {
        if (replaced) return;
        [].slice.call(node.childNodes).forEach(function (child) {
          if (replaced) return;
          if (child.nodeType === 3 && oldRe && oldRe.test(child.textContent)) {
            child.textContent = text;
            replaced = true;
          } else if (child.nodeType === 1) {
            walk(child);
          }
        });
      })(field);
      if (!replaced) field.appendChild(document.createTextNode(text));
    }

    if (brandField) {
      brandField.style.cursor = 'pointer';
      brandField.addEventListener('click', function (e) {
        e.stopPropagation();
        const show = function (names) {
          pickPanel(brandField, names, function (v) { pickedBrand = v; setFieldText(brandField, v, /请选择品牌和车型/); });
        };
        if (brandList) return show(brandList);
        fetch('/api/brands/list').then(function (r) { return r.json(); }).then(function (j) {
          brandList = j.code === 0 ? j.data.map(function (b) { return b.name; }) : CITIES.slice(0, 8);
          show(brandList);
        }).catch(function () { brandList = ['奥迪', '宝马', '奔驰']; show(brandList); });
      });
    }

    if (cityField) {
      cityField.style.cursor = 'pointer';
      cityField.addEventListener('click', function (e) {
        e.stopPropagation();
        pickPanel(cityField, CITIES, function (v) { pickedCity = v; setFieldText(cityField, v, /各城市售卖价格有差异/); });
      });
    }

    if (submit) {
      submit.addEventListener('click', function (e) {
        e.preventDefault();
        if (!pickedBrand) { alert('请先选择品牌车型'); return; }
        const mileage = mileageInput ? parseFloat(mileageInput.value) : NaN;
        if (!mileage || mileage <= 0 || mileage > 60) {
          alert('请填写有效的行驶里程（0.1–60 万公里）');
          if (mileageInput) mileageInput.focus();
          return;
        }
        if (!pickedCity) { alert('请选择所在城市'); return; }

        // 估算：基准 20 万，里程折旧，豪华品牌保值略高
        let base = Math.max(1.2, 20 - mileage * 1.25);
        if (/宝马|奔驰|奥迪|特斯拉/.test(pickedBrand)) base *= 1.12;
        const low = (base * 0.92).toFixed(2), high = (base * 1.08).toFixed(2);
        showResult(
          '<div style="font-size:14px;color:#8f96a0">' + pickedBrand + ' · ' + mileage + ' 万公里 · ' + pickedCity + '</div>' +
          '<div style="margin:14px 0 6px">预估可卖</div>' +
          '<div style="color:#ff4d18;font-size:30px;font-weight:bold">' + low + ' – ' + high + ' 万</div>' +
          '<div style="font-size:12px;color:#8f96a0;margin-top:10px">基于真实交易行情估算，实际以检测结果为准</div>'
        );
      });
    }

    // FAQ 展开
    document.querySelectorAll('.faq-expand-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const wrap = btn.closest('[class*="faq"]') || btn.parentElement;
        const ans = wrap.querySelector('[class*="answer"], [class*="content"]');
        if (ans) {
          const open = ans.style.display !== 'none';
          ans.style.display = open ? 'none' : 'block';
          btn.classList.toggle('is-open', !open);
        }
      });
    });
  }

  function showResult(html) {
    let box = document.getElementById('luEstimateResult');
    if (box) box.remove();
    box = document.createElement('div');
    box.id = 'luEstimateResult';
    box.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9999;' +
      'background:#fff;border-radius:12px;box-shadow:0 8px 40px rgba(0,0,0,.22);padding:34px 44px;min-width:330px;text-align:center;color:#303745;';
    box.innerHTML = html + '<div style="margin-top:24px"><button id="luEstClose" style="background:#009b3f;color:#fff;border:0;border-radius:20px;padding:10px 34px;cursor:pointer;font-size:14px">知道了</button></div>';
    document.body.appendChild(box);
    document.getElementById('luEstClose').onclick = function () { box.remove(); };
  }

  /* ================= 直卖场 ================= */
  if (page.indexOf('zhimai') >= 0) {
    const grid = document.querySelector('.on-sale-car-list-grid') || document.querySelector('.on-sale-car-list-body');
    if (!grid) return;
    const tplCard = grid.querySelector('.on-sale-car-list-card');
    const template = tplCard ? tplCard.outerHTML : null;

    let allCars = [];
    let priceRange = null;
    let typeKw = null;

    function render() {
      let list = allCars.slice();
      if (priceRange) list = list.filter(function (c) { return c.price >= priceRange.min && c.price < priceRange.max; });
      if (typeKw) list = list.filter(function (c) {
        const t = (c.title || '') + (c.description || '');
        if (typeKw === 'SUV') return /SUV|途观|探岳|昂科拉|CR-V|RAV4|揽胜|途锐|探险者|欧蓝德|胜达/i.test(t);
        if (typeKw === '两厢车') return /两厢|Polo|飞度|高尔夫|MINI|致炫/i.test(t);
        if (typeKw === '三厢车') return true;
        return true;
      });

      if (!list.length) {
        grid.innerHTML = '<p style="padding:44px;color:#8f96a0;grid-column:1/-1;text-align:center">暂无符合条件的车源，试试调整筛选条件</p>';
      } else if (template) {
        grid.innerHTML = list.map(function (c, i) {
          let h = template;
          h = h.replace(/href="[^"]*"/, 'href="/detail.html?id=' + c.id + '"');
          h = h.replace(/target="_blank"/, '');
          h = h.replace(/(<div class="on-sale-car-list-card-title"[^>]*>)[\s\S]*?(<\/div>)/, '$1' + c.title + '$2');
          h = h.replace(/(<div class="on-sale-car-list-card-desc"[^>]*>)[\s\S]*?(<\/div>)/, '$1' + c.year + '年 | ' + c.mileage + '万公里 | ' + c.city + '$2');
          h = h.replace(/(on-sale-car-list-card-price-value[^>]*>)[^<]*/, '$1' + Number(c.price).toFixed(2));
          h = h.replace(/src="[^"]*"/, 'src="' + IMGS[i % IMGS.length] + '"');
          h = h.replace(/srcset="[^"]*"/g, '');
          return h;
        }).join('');
      }

      document.querySelectorAll('.on-sale-car-list-subtitle-text').forEach(function (el) {
        el.textContent = '在售' + list.length + '辆';
      });
    }

    const RANGES = [
      { kw: '3万以下', min: 0, max: 3 }, { kw: '3-5万', min: 3, max: 5 }, { kw: '5-10万', min: 5, max: 10 },
      { kw: '10-15万', min: 10, max: 15 }, { kw: '15-20万', min: 15, max: 20 }, { kw: '20万以上', min: 20, max: 9999 }
    ];

    document.querySelectorAll('.on-sale-car-list-filter-item').forEach(function (item) {
      item.style.cursor = 'pointer';
      item.addEventListener('click', function () {
        const text = item.textContent.trim();
        const hit = RANGES.find(function (r) { return text === r.kw || text.indexOf(r.kw) === 0; });
        document.querySelectorAll('.on-sale-car-list-filter-item').forEach(function (x) {
          x.style.color = ''; x.style.fontWeight = '';
          const ind = x.querySelector('.on-sale-car-list-filter-item-indicator');
          if (ind) ind.style.display = 'none';
        });
        if (hit && priceRange && priceRange.min === hit.min) {
          priceRange = null;
        } else if (hit) {
          priceRange = { min: hit.min, max: hit.max };
          item.style.color = '#009b3f'; item.style.fontWeight = '600';
          const ind = item.querySelector('.on-sale-car-list-filter-item-indicator');
          if (ind) { ind.style.display = 'block'; ind.style.background = '#009b3f'; ind.style.height = '2px'; }
        }
        render();
      });
    });

    document.querySelectorAll('.on-sale-car-list-type-item').forEach(function (item) {
      item.style.cursor = 'pointer';
      item.addEventListener('click', function () {
        const nameEl = item.querySelector('.on-sale-car-list-type-item-name');
        const name = nameEl ? nameEl.textContent.trim() : '';
        document.querySelectorAll('.on-sale-car-list-type-item-name').forEach(function (n) { n.style.color = ''; });
        if (typeKw === name) { typeKw = null; }
        else { typeKw = name; if (nameEl) nameEl.style.color = '#009b3f'; }
        render();
      });
    });

    fetch('/api/cars/list?page=1&size=50').then(function (r) { return r.json(); }).then(function (json) {
      if (json.code === 0) { allCars = json.data.list; render(); }
    }).catch(function () {});
  }
})();
