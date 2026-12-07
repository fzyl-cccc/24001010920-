/**
 * 克隆页通用数据接入：车源卡片使用本项目真实接口数据，登录可点
 * 姓名：鲁家祺  学号：24001010920
 */
(async function () {
  const IMGS = ['/images/car-official-1.jpg','/images/car-official-2.jpg','/images/car-official-3.jpg',
                '/images/car-official-4.jpg','/images/car-official-5.jpg','/images/car-official-6.jpg'];

  // 登录按钮（官网原生的 div）
  document.querySelectorAll('.user-login').forEach(function (el) {
    el.onclick = function () { location.href = '/login.html'; };
    el.style.cursor = 'pointer';
  });

  // 车源卡片接入接口（匹配官网各种卡片类名）
  let res;
  try {
    res = await fetch('/api/cars/list?page=1&size=12');
    const json = await res.json();
    if (json.code !== 0) return;
    const cars = json.data.list;

    const selectors = ['.self-operated-store-car-card', '.car-card', '[class*="car-card"]', '[class*="car-item"]'];
    for (const sel of selectors) {
      const cards = document.querySelectorAll(sel);
      cards.forEach(function (card, i) {
        const car = cars[i % cars.length];
        if (!car) return;
        // 链接
        card.setAttribute('href', '/detail.html?id=' + car.id);
        card.removeAttribute('target');
        // 标题
        const title = card.querySelector('[class*="car-title"]');
        if (title) {
          const img = title.querySelector('img');
          title.textContent = car.title;
          if (img) title.insertBefore(img, title.firstChild);
        }
        // 描述
        const desc = card.querySelector('[class*="car-desc"], [class*="car-info"]');
        if (desc) desc.textContent = car.year + '年 | ' + car.mileage + '万公里 | ' + car.city;
        // 价格
        const price = card.querySelector('[class*="price-value"], [class*="car-price"]');
        if (price) price.textContent = Number(car.price).toFixed(2);
        // 图片
        const img = card.querySelector('img[src*="/images/official/"], img');
        if (img) { img.src = IMGS[i % IMGS.length]; img.removeAttribute('srcset'); }
      });
    }
  } catch (e) { console.warn('clone data inject skipped', e); }
})();
