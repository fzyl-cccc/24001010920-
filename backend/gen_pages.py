# -*- coding: utf-8 -*-
"""生成前台 9 页与后台 4 页 HTML。"""
import os
BASE = os.path.join(os.path.dirname(__file__), '..', 'public')
os.makedirs(os.path.join(BASE, 'admin'), exist_ok=True)

HEAD = '''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>%(title)s - 瓜子二手车</title>
<link rel="stylesheet" href="%(css)s">
</head>
<body>
<!-- 姓名：鲁家祺  学号：24001010920  时间：2026-11 -->
%(head)s
<div class="lu-main">
'''

FOOT = '''</div>
<div id="luFooter"></div>
<script src="%(jsbase)sjs/common.js"></script>
%(scripts)s
<script>luMount('%(active)s');</script>
</body>
</html>
'''

def page(path, title, head, body, scripts='', active='', css='/css/lujiaqi.css', jsbase='/'):
    html = HEAD % dict(title=title, css=css, head=head) + body + FOOT % dict(jsbase=jsbase, scripts=scripts, active=active)
    full = os.path.join(BASE, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, 'w', encoding='utf-8') as f: f.write(html)
    print('wrote', path)

def hdr(active=''):
    return '<div id="luHeader"></div>'

# ---------------- 首页 ----------------
index_body = '''<div class="lu-hero">
  <div class="lu-slide active"><img src="/images/car-1.svg" alt="推荐车源1"><div class="lu-slide-text"><h2>好车不贵 · 放心购买</h2><p>专业检测，每一辆车都值得信赖</p></div></div>
  <div class="lu-slide"><img src="/images/car-5.svg" alt="推荐车源2"><div class="lu-slide-text"><h2>品质二手车 · 超值精选</h2><p>海量车源，总有一款适合你</p></div></div>
  <div class="lu-slide"><img src="/images/car-7.svg" alt="推荐车源3"><div class="lu-slide-text"><h2>新能源好车 · 绿色出行</h2><p>续航扎实，用车无忧</p></div></div>
  <div class="lu-dots"><span class="lu-dot active"></span><span class="lu-dot"></span><span class="lu-dot"></span></div>
</div>
<div class="lu-section">
  <h2 class="lu-section-title">热门品牌</h2>
  <div class="lu-brands" id="luBrands"></div>
</div>
<div class="lu-section">
  <h2 class="lu-section-title">为你推荐</h2>
  <div class="lu-cars" id="luCars"></div>
  <div style="text-align:center;margin-top:22px"><a class="lu-btn lu-btn-ghost" href="/list.html">查看全部车源</a></div>
</div>'''
index_script = '''<script>
let slides=document.querySelectorAll('.lu-slide'), dots=document.querySelectorAll('.lu-dot'), cur=0, timer;
function go(i){ slides[cur].classList.remove('active'); dots[cur].classList.remove('active'); cur=i; slides[cur].classList.add('active'); dots[cur].classList.add('active'); }
function play(){ timer=setInterval(()=>go((cur+1)%slides.length),4000); }
dots.forEach((d,i)=>d.onclick=()=>{clearInterval(timer);go(i);play();});
document.querySelector('.lu-hero').onmouseenter=()=>clearInterval(timer);
document.querySelector('.lu-hero').onmouseleave=play;
play();
(async()=>{
  const b=await luFetch('/api/brands/list');
  document.getElementById('luBrands').innerHTML=b.data.slice(0,8).map(x=>`<a class="lu-brand" href="/list.html?brand=${x.id}"><img src="${x.logo}" alt="${x.name}"><span>${x.name}</span></a>`).join('');
  const r=await luFetch('/api/cars/list?page=1&size=8');
  document.getElementById('luCars').innerHTML=r.data.list.map(c=>`<a class="lu-card" href="/detail.html?id=${c.id}"><img src="${c.cover}" alt="${c.title}" loading="lazy"><div class="lu-card-body"><div class="lu-card-title">${c.title}</div><div class="lu-card-meta">${c.year}年 · ${c.mileage}万公里 · ${c.city}</div><div class="lu-card-price">${luMoney(c.price)}</div></div></a>`).join('');
})();
</script>'''
page('index.html', '首页', hdr(), index_body, index_script, 'index')

# ---------------- 列表页 ----------------
list_body = '''<div class="lu-section">
<h2 class="lu-section-title">车源列表</h2>
<div class="lu-list-layout">
  <aside class="lu-filter">
    <h3>筛选条件</h3>
    <div class="lu-filter-group"><h3>品牌</h3><div id="luBrandFilter"></div></div>
    <div class="lu-filter-group"><h3>价格</h3>
      <label><input type="radio" name="price" value="">不限</label>
      <label><input type="radio" name="price" value="15">15万以下</label>
      <label><input type="radio" name="price" value="25">25万以下</label>
      <label><input type="radio" name="price" value="100">25万以上</label>
    </div>
  </aside>
  <div>
    <div class="lu-toolbar"><input id="luKw" placeholder="输入关键词搜索车源"><button class="lu-btn lu-btn-orange" id="luSearchBtn">搜索</button></div>
    <div class="lu-cars" id="luCars"></div>
    <div class="lu-pagination" id="luPager"></div>
  </div>
</div></div>'''
list_script = '''<script>
let pageNo=1, brand=new URLSearchParams(location.search).get('brand')||'', kw='';
(async()=>{
  const b=await luFetch('/api/brands/list');
  document.getElementById('luBrandFilter').innerHTML='<label><input type="radio" name="brand" value="">全部品牌</label>'+b.data.map(x=>`<label><input type="radio" name="brand" value="${x.id}" ${brand==x.id?'checked':''}>${x.name}</label>`).join('');
  document.querySelectorAll('[name=brand]').forEach(el=>el.onchange=()=>{brand=el.value;pageNo=1;load();});
  document.querySelectorAll('[name=price]').forEach(el=>el.onchange=()=>{pageNo=1;load();});
  document.getElementById('luSearchBtn').onclick=()=>{kw=document.getElementById('luKw').value.trim();luStorage.addHistory(kw);pageNo=1;load();};
  load();
})();
async function load(){
  const d=(await luFetch(`/api/cars/list?page=${pageNo}&size=8&brand=${brand}&kw=${encodeURIComponent(kw)}`)).data;
  document.getElementById('luCars').innerHTML=d.list.map(c=>`<a class="lu-card" href="/detail.html?id=${c.id}"><img src="${c.cover}" alt="${c.title}" loading="lazy"><div class="lu-card-body"><div class="lu-card-title">${c.title}</div><div class="lu-card-meta">${c.year}年 · ${c.mileage}万公里 · ${c.city}</div><div class="lu-card-price">${luMoney(c.price)}</div></div></a>`).join('')||'<p>暂无匹配车源</p>';
  const pages=Math.ceil(d.total/d.size)||1;
  let html=''; for(let i=1;i<=pages;i++) html+=`<button class="${i===pageNo?'active':''}" onclick="pageNo=${i};load()">${i}</button>`;
  document.getElementById('luPager').innerHTML=html;
}
</script>'''
page('list.html', '车源列表', hdr(), list_body, list_script, 'list')

# ---------------- 详情页 ----------------
detail_body = '''<div class="lu-section" id="luDetail"></div>'''
detail_script = '''<script>
(async()=>{
 const id=new URLSearchParams(location.search).get('id')||1;
 const d=(await luFetch('/api/cars/detail?id='+id)).data;
 if(!d.car){document.getElementById('luDetail').innerHTML='<p>车源不存在</p>';return;}
 const c=d.car;
 document.getElementById('luDetail').innerHTML=`
 <div class="lu-detail-grid">
  <div class="lu-detail-main"><img id="luMainImg" src="${c.cover}" alt="${c.title}">
   <div class="lu-thumbs">
    ${['/images/car-1.svg','/images/car-2.svg','/images/car-3.svg','/images/car-4.svg'].map((p,i)=>`<img src="${p}" class="${i===0?'active':''}" onclick="document.getElementById('luMainImg').src='${p}';document.querySelectorAll('.lu-thumbs img').forEach(x=>x.classList.remove('active'));this.classList.add('active')">`).join('')}
   </div>
  </div>
  <div class="lu-detail-info">
   <h1>${c.title}</h1>
   <div class="lu-detail-price">${luMoney(c.price)}</div>
   <div class="lu-spec">
    <div><span>上牌时间</span>${c.year}年</div><div><span>行驶里程</span>${c.mileage}万公里</div>
    <div><span>所在城市</span>${c.city}</div><div><span>车辆品牌</span>${c.brand_name}</div>
   </div>
   <button class="lu-btn lu-btn-orange" id="luFavBtn">收藏此车</button>
   <a class="lu-btn lu-btn-ghost" href="/list.html">返回列表</a>
  </div>
 </div>
 <div style="background:#fff;padding:20px;margin-top:18px;border-radius:8px">
  <div class="lu-tabs"><button class="active" data-t="0">车辆参数</button><button data-t="1">车况说明</button><button data-t="2">相关推荐</button></div>
  <div class="lu-tab-panel active" data-p="0"><p>品牌：${c.brand_name}　车型：${c.title}</p><p>上牌年份：${c.year}年　行驶里程：${c.mileage}万公里　所属城市：${c.city}</p></div>
  <div class="lu-tab-panel" data-p="1"><p>${c.description}</p></div>
  <div class="lu-tab-panel" data-p="2"><div class="lu-cars" style="grid-template-columns:repeat(3,1fr)">${d.related.map(r=>`<a class="lu-card" href="/detail.html?id=${r.id}"><img src="${r.cover}"><div class="lu-card-body"><div class="lu-card-title">${r.title}</div><div class="lu-card-price">${luMoney(r.price)}</div></div></a>`).join('')}</div></div>
 </div>`;
 document.querySelectorAll('.lu-tabs button').forEach(b=>b.onclick=()=>{
   document.querySelectorAll('.lu-tabs button').forEach(x=>x.classList.remove('active')); b.classList.add('active');
   document.querySelectorAll('.lu-tab-panel').forEach(p=>p.classList.toggle('active',p.dataset.p===b.dataset.t));
 });
 document.getElementById('luFavBtn').onclick=async()=>{
   if(!luToken()){alert('请先登录');location.href='/login.html';return;}
   const r=await luFetch('/api/favorite/add',{method:'POST',body:{carId:c.id}});
   alert(r.code===0?'收藏成功':'收藏失败'); luStorage.addFavorite(c.id);
 };
})();
</script>'''
page('detail.html', '车源详情', hdr(), detail_body, detail_script, 'list')

# ---------------- 登录 ----------------
login_body = '''<div class="lu-form-wrap"><h2>用户登录</h2>
<form id="luForm">
<div class="lu-field"><label>用户名</label><input id="luUsername" autocomplete="username" placeholder="4-16位字母数字"></div>
<div class="lu-field"><label>密码</label><input id="luPassword" type="password" autocomplete="current-password" placeholder="至少8位"></div>
<div class="lu-error" id="luError"></div>
<button class="lu-btn lu-btn-orange" type="submit">登录</button>
</form>
<p class="lu-form-tip">还没有账号？<a href="/register.html" style="color:#f26522">立即注册</a></p>
<p class="lu-form-tip">测试账号：lujiaqi / 12345678</p></div>'''
login_script = '''<script>
document.getElementById('luForm').onsubmit=async e=>{
 e.preventDefault();
 const username=document.getElementById('luUsername').value.trim(), password=document.getElementById('luPassword').value;
 if(!/^[a-zA-Z0-9]{4,16}$/.test(username)){document.getElementById('luError').textContent='用户名需4-16位字母数字';return;}
 if(password.length<8){document.getElementById('luError').textContent='密码至少8位';return;}
 const r=await luFetch('/api/user/login',{method:'POST',body:{username,password}});
 if(r.code===0){luStorage.set('token',r.data.token);luStorage.set('user',r.data.user);location.href='/index.html';}
 else document.getElementById('luError').textContent=r.message;
};
</script>'''
page('login.html', '登录', hdr(), login_body, login_script)

# ---------------- 注册 ----------------
reg_body = '''<div class="lu-form-wrap"><h2>用户注册</h2>
<form id="luForm">
<div class="lu-field"><label>用户名</label><input id="luUsername" placeholder="4-16位字母数字"></div>
<div class="lu-field"><label>密码</label><input id="luPassword" type="password" placeholder="至少8位"></div>
<div class="lu-field"><label>手机号</label><input id="luPhone" placeholder="11位手机号"></div>
<div class="lu-field"><label>邮箱</label><input id="luEmail" placeholder="选填"></div>
<div class="lu-error" id="luError"></div>
<button class="lu-btn lu-btn-orange" type="submit">注册</button>
</form>
<p class="lu-form-tip">已有账号？<a href="/login.html" style="color:#f26522">去登录</a></p></div>'''
reg_script = '''<script>
document.getElementById('luForm').onsubmit=async e=>{
 e.preventDefault();
 const username=document.getElementById('luUsername').value.trim(), password=document.getElementById('luPassword').value;
 const phone=document.getElementById('luPhone').value.trim(), email=document.getElementById('luEmail').value.trim();
 if(!/^[a-zA-Z0-9]{4,16}$/.test(username)){document.getElementById('luError').textContent='用户名需4-16位字母数字';return;}
 if(password.length<8){document.getElementById('luError').textContent='密码至少8位';return;}
 if(!/^1\\d{10}$/.test(phone)){document.getElementById('luError').textContent='手机号格式不正确';return;}
 const r=await luFetch('/api/user/register',{method:'POST',body:{username,password,phone,email}});
 if(r.code===0){luStorage.set('token',r.data.token);luStorage.set('user',r.data.user);location.href='/index.html';}
 else document.getElementById('luError').textContent=r.message;
};
</script>'''
page('register.html', '注册', hdr(), reg_body, reg_script)

# ---------------- 个人中心 ----------------
profile_body = '''<div class="lu-section lu-profile">
<div class="lu-profile-card"><div class="lu-avatar" id="luAvatar">鲁</div><div><h2 id="luName">—</h2><p id="luInfo" style="color:#888;margin-top:8px"></p></div></div>
<h2 class="lu-section-title">我的收藏</h2>
<div class="lu-cars" id="luFavs" style="grid-template-columns:repeat(3,1fr)"></div></div>'''
profile_script = '''<script>
(async()=>{
 if(!luToken()){location.href='/login.html';return;}
 const u=(await luFetch('/api/user/profile')).data;
 document.getElementById('luName').textContent=u.username;
 document.getElementById('luInfo').textContent='手机号：'+u.phone+'　邮箱：'+u.email;
 const f=(await luFetch('/api/favorite/list')).data;
 document.getElementById('luFavs').innerHTML=f.length?f.map(c=>`<a class="lu-card" href="/detail.html?id=${c.id}"><img src="${c.cover}"><div class="lu-card-body"><div class="lu-card-title">${c.title}</div><div class="lu-card-price">${luMoney(c.price)}</div></div></a>`).join(''):'<p>暂无收藏，去列表页挑选喜欢的车吧</p>';
})();
</script>'''
page('profile.html', '个人中心', hdr(), profile_body, profile_script)

# ---------------- 搜索页 ----------------
search_body = '''<div class="lu-section">
<h2 class="lu-section-title">搜索车源</h2>
<div class="lu-toolbar"><input id="luKw" placeholder="输入品牌或车型关键词" style="flex:1"><button class="lu-btn lu-btn-orange" id="luBtn">搜索</button></div>
<p id="luHistory" style="color:#888;margin:8px 0"></p>
<div class="lu-cars" id="luCars"></div></div>'''
search_script = '''<script>
const h=luStorage.get('history',[]);
document.getElementById('luHistory').textContent=h.length?'搜索历史：'+h.join('、'):'';
async function doSearch(){
 const kw=document.getElementById('luKw').value.trim(); luStorage.addHistory(kw);
 const d=(await luFetch('/api/cars/search?kw='+encodeURIComponent(kw))).data;
 document.getElementById('luCars').innerHTML=d.list.map(c=>`<a class="lu-card" href="/detail.html?id=${c.id}"><img src="${c.cover}"><div class="lu-card-body"><div class="lu-card-title">${c.title}</div><div class="lu-card-price">${luMoney(c.price)}</div></div></a>`).join('')||'<p>没有找到匹配车源</p>';
}
document.getElementById('luBtn').onclick=doSearch;
document.getElementById('luKw').onkeydown=e=>{if(e.key==='Enter')doSearch();};
doSearch();
</script>'''
page('search.html', '搜索', hdr(), search_body, search_script, 'search')

# ---------------- 收藏页 ----------------
fav_body = '''<div class="lu-section"><h2 class="lu-section-title">我的收藏（本地）</h2>
<div class="lu-cars" id="luCars" style="grid-template-columns:repeat(3,1fr)"></div></div>'''
fav_script = '''<script>
(async()=>{
 const ids=luStorage.get('favorites',[]);
 const all=(await luFetch('/api/cars/list?page=1&size=50')).data.list;
 const list=all.filter(c=>ids.includes(c.id));
 document.getElementById('luCars').innerHTML=list.length?list.map(c=>`<div class="lu-card"><a href="/detail.html?id=${c.id}"><img src="${c.cover}"><div class="lu-card-body"><div class="lu-card-title">${c.title}</div><div class="lu-card-price">${luMoney(c.price)}</div></div></a><button class="lu-btn lu-btn-ghost" onclick="luStorage.removeFavorite(${c.id});location.reload()">移除</button></div>`).join(''):'<p>暂无本地收藏</p>';
})();
</script>'''
page('favorite.html', '我的收藏', hdr(), fav_body, fav_script)

# ---------------- AI 选车 ----------------
ai_body = '''<div class="lu-section">
<h2 class="lu-section-title">AI 智能选车助手</h2>
<div class="lu-form-wrap" style="max-width:560px;margin:10px 0 20px">
<div class="lu-field"><label>预算（万元）</label><input id="luBudget" placeholder="例如：20"></div>
<div class="lu-field"><label>主要用途</label><input id="luUsage" placeholder="例如：家用代步"></div>
<div class="lu-field"><label>偏好</label><input id="luPref" placeholder="例如：SUV、新能源"></div>
<button class="lu-btn lu-btn-orange" id="luBtn">生成选车建议</button></div>
<div id="luResult" class="lu-msg" style="display:none"></div></div>'''
ai_script = '''<script>
document.getElementById('luBtn').onclick=async()=>{
 const budget=document.getElementById('luBudget').value.trim(), usage=document.getElementById('luUsage').value.trim(), preference=document.getElementById('luPref').value.trim();
 const box=document.getElementById('luResult'); box.style.display='block'; box.textContent='正在生成建议…';
 const r=await luFetch('/api/ai/recommend',{method:'POST',body:{budget,usage,preference}});
 if(r.code===0){box.classList.add('lu-fade');box.textContent=r.data.content;}
 else box.textContent='生成失败：'+r.message;
};
</script>'''
page('ai.html', 'AI选车', hdr(), ai_body, ai_script, 'ai')

# ---------------- 后台管理 ----------------
ADMIN_CSS = '/css/lujiaqi.css'
def admin_head(active):
    return '''<div class="lu-admin-layout"><aside class="lu-sidebar"><h3>后台管理</h3>
<a href="/admin/index.html" class="%s">仪表盘</a>
<a href="/admin/car.html" class="%s">车源管理</a>
<a href="/admin/brand.html" class="%s">品牌管理</a>
<a href="/admin/user.html" class="%s">用户管理</a>
<a href="/index.html">返回前台</a></aside><div class="lu-admin-main">''' % tuple('active' if x == active else '' for x in ['index','car','brand','user'])

admin_index_body = admin_head('index') + '''<h2 style="margin-bottom:14px">数据仪表盘</h2>
<div class="lu-stat-cards">
<div class="lu-stat-card">车源总数<b id="luCars">0</b></div>
<div class="lu-stat-card">注册用户<b id="luUsers">0</b></div>
<div class="lu-stat-card">最近更新<b id="luUpdated">—</b></div></div>
<div class="lu-chart" id="luChart"></div></div>'''
admin_index_script = '''<script src="/js/echarts.min.js"></script><script>
(async()=>{
 if(!luToken()){location.href='/login.html';return;}
 const d=(await luFetch('/api/admin/stat/overview')).data;
 document.getElementById('luCars').textContent=d.totalCars;
 document.getElementById('luUsers').textContent=d.totalUsers;
 document.getElementById('luUpdated').textContent=d.updatedAt.slice(11,19);
 const chart=echarts.init(document.getElementById('luChart'));
 chart.setOption({title:{text:'各品牌车源数量（接口真实数据）',left:'center'},tooltip:{},xAxis:{type:'category',data:d.byBrand.map(x=>x.name)},yAxis:{type:'value'},series:[{type:'bar',data:d.byBrand.map(x=>x.value),itemStyle:{color:'#f26522'},barWidth:'40%'}]});
})();
</script>'''
page('admin/index.html', '后台仪表盘', '<div id="luHeader" style="display:none"></div>', admin_index_body, admin_index_script, '', css=ADMIN_CSS)

admin_car_body = admin_head('car') + '''<h2>车源管理</h2>
<div class="lu-toolbar"><input id="luKw" placeholder="搜索车源"><button class="lu-btn lu-btn-orange" id="luBtn">搜索</button><button class="lu-btn lu-btn-ghost" id="luAdd">新增车源</button></div>
<table class="lu-admin-table"><thead><tr><th>ID</th><th>标题</th><th>品牌</th><th>价格</th><th>里程</th><th>城市</th><th>操作</th></tr></thead><tbody id="luBody"></tbody></table>
<div class="lu-pagination" id="luPager"></div></div>'''
admin_car_script = '''<script>
let p=1;
async function load(){
 const d=(await luFetch(`/api/admin/cars?page=${p}&size=8&kw=${encodeURIComponent(document.getElementById('luKw').value)}`)).data;
 document.getElementById('luBody').innerHTML=d.list.map(c=>`<tr><td>${c.id}</td><td>${c.title}</td><td>${c.brand_name}</td><td>${luMoney(c.price)}</td><td>${c.mileage}万km</td><td>${c.city}</td><td><button onclick="edit(${c.id})">编辑</button> <button onclick="del(${c.id})">删除</button></td></tr>`).join('');
 let h='';for(let i=1;i<=Math.ceil(d.total/8);i++)h+=`<button class="${i===p?'active':''}" onclick="p=${i};load()">${i}</button>`;document.getElementById('luPager').innerHTML=h;
}
async function del(id){if(confirm('确认删除？')){await luFetch('/api/admin/car/'+id,{method:'DELETE'});load();}}
function edit(id){const t=prompt('新标题');if(t)luFetch('/api/admin/car/'+id,{method:'PUT',body:{title:t,brand_id:1,price:10,mileage:1,year:2023,city:'北京'}}).then(load);}
document.getElementById('luBtn').onclick=()=>{p=1;load();};
document.getElementById('luAdd').onclick=()=>{const t=prompt('车源标题');if(t)luFetch('/api/admin/car',{method:'POST',body:{title:t,brand_id:1,price:9.9,mileage:2,year:2022,city:'北京'}}).then(load);};
if(!luToken())location.href='/login.html';else load();
</script>'''
page('admin/car.html', '车源管理', '<div id="luHeader" style="display:none"></div>', admin_car_body, admin_car_script, '', css=ADMIN_CSS)

admin_brand_body = admin_head('brand') + '''<h2>品牌管理</h2>
<div class="lu-toolbar"><button class="lu-btn lu-btn-orange" id="luAdd">新增品牌</button></div>
<table class="lu-admin-table"><thead><tr><th>ID</th><th>品牌名称</th><th>首字母</th><th>排序</th><th>操作</th></tr></thead><tbody id="luBody"></tbody></table></div>'''
admin_brand_script = '''<script>
async function load(){const d=await luFetch('/api/admin/brands');document.getElementById('luBody').innerHTML=d.data.map(b=>`<tr><td>${b.id}</td><td>${b.name}</td><td>${b.initial}</td><td>${b.sort}</td><td><button onclick="edit(${b.id},'${b.name}')">编辑</button> <button onclick="del(${b.id})">删除</button></td></tr>`).join('');}
async function del(id){if(confirm('确认删除？')){await luFetch('/api/admin/brand/'+id,{method:'DELETE'});load();}}
function edit(id,name){const n=prompt('品牌名称',name);if(n)luFetch('/api/admin/brand/'+id,{method:'PUT',body:{name:n,initial:n[0],sort:0}}).then(load);}
document.getElementById('luAdd').onclick=()=>{const n=prompt('品牌名称');if(n)luFetch('/api/admin/brand',{method:'POST',body:{name:n}}).then(load);};
if(!luToken())location.href='/login.html';else load();
</script>'''
page('admin/brand.html', '品牌管理', '<div id="luHeader" style="display:none"></div>', admin_brand_body, admin_brand_script, '', css=ADMIN_CSS)

admin_user_body = admin_head('user') + '''<h2>用户管理</h2>
<div class="lu-toolbar"><button class="lu-btn lu-btn-orange" id="luAdd">新增用户</button></div>
<table class="lu-admin-table"><thead><tr><th>ID</th><th>用户名</th><th>手机号</th><th>邮箱</th><th>注册时间</th><th>操作</th></tr></thead><tbody id="luBody"></tbody></table></div>'''
admin_user_script = '''<script>
async function load(){const d=await luFetch('/api/admin/users');document.getElementById('luBody').innerHTML=d.data.map(u=>`<tr><td>${u.id}</td><td>${u.username}</td><td>${u.phone}</td><td>${u.email}</td><td>${u.created_at}</td><td><button onclick="edit(${u.id},'${u.phone}','${u.email}')">编辑</button> <button onclick="del(${u.id})">删除</button></td></tr>`).join('');}
async function del(id){if(confirm('确认删除？')){await luFetch('/api/admin/user/'+id,{method:'DELETE'});load();}}
function edit(id,phone,email){const p=prompt('手机号',phone);if(p!==null)luFetch('/api/admin/user/'+id,{method:'PUT',body:{phone:p,email:email}}).then(load);}
document.getElementById('luAdd').onclick=()=>{const n=prompt('用户名');if(n)luFetch('/api/admin/user',{method:'POST',body:{username:n,password:'12345678'}}).then(load);};
if(!luToken())location.href='/login.html';else load();
</script>'''
page('admin/user.html', '用户管理', '<div id="luHeader" style="display:none"></div>', admin_user_body, admin_user_script, '', css=ADMIN_CSS)

print('all pages generated')
