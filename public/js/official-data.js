/**
 * 官网克隆页的数据接入与交互
 * 姓名：鲁家祺  学号：24001010920
 */
(async function () {
  // 把自营商城车源卡片换成项目接口数据（保持官网卡片样式）
  try {
    const res = await fetch('/api/cars/list?page=1&size=12');
    const json = await res.json();
    if (json.code === 0) {
      const cards = document.querySelectorAll('.self-operated-store-car-card');
      const localImgs = ['/images/car-official-1.jpg','/images/car-official-2.jpg','/images/car-official-3.jpg','/images/car-official-4.jpg','/images/car-official-5.jpg','/images/car-official-6.jpg'];
      json.data.list.forEach((car, i) => {
        const card = cards[i];
        if (!card) return;
        card.href = '/detail.html?id=' + car.id;
        card.removeAttribute('target');
        const title = card.querySelector('.self-operated-store-car-title');
        if (title) {
          // 保留标签 img，替换文字节点
          const tag = title.querySelector('img');
          title.textContent = car.title;
          if (tag) title.insertBefore(tag, title.firstChild);
        }
        const desc = card.querySelector('.self-operated-store-car-desc');
        if (desc) desc.textContent = `${car.year}年 | ${car.mileage}万公里 | ${car.city}`;
        const price = card.querySelector('.self-operated-store-car-price-value');
        if (price) price.textContent = Number(car.price).toFixed(2);
        const img = card.querySelector('.self-operated-store-car-image img');
        if (img) { img.src = localImgs[i % localImgs.length]; img.removeAttribute('srcset'); }
      });
    }
  } catch (e) { console.warn('data inject skipped', e); }

  // 把指向官网的链接改为本项目页面
  document.querySelectorAll('a[href^="https://www.guazi.com/"]').forEach(a => {
    const t = a.textContent.trim();
    if (t.includes('买车')) a.href = '/list.html';
    else if (t.includes('卖车')) a.href = '/login.html';
    else if (t.includes('首页')) a.href = '/index.html';
    else a.href = '/index.html';
  });
  // 登录按钮
  document.querySelectorAll('button, a').forEach(el => {
    if (el.textContent.trim() === '登录' && el.tagName === 'A') {
      el.href = '/login.html';
    }
    if (el.textContent.trim() === '登录' && (el.tagName === 'BUTTON' || el.tagName === 'DIV')) {
      el.onclick = () => location.href = '/login.html';
      el.style.cursor = 'pointer';
    }
  });
  // 品牌入口链接
  document.querySelectorAll('a[href*="/car-list"], a[href*="/brand"]').forEach(a => {
    a.href = '/list.html';
  });
})();
