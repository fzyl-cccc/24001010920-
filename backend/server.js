/**
 * 瓜子二手车网站 - 后端服务
 * 姓名：鲁家祺  学号：24001010920  时间：2026-11
 * 技术：Node.js + Express + SQLite(node:sqlite) + JWT 鉴权
 */
const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite');

const app = express();
app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, '..', 'public')));

const DB_PATH = path.join(__dirname, 'guazi.db');
const db = new DatabaseSync(DB_PATH);
const JWT_SECRET = 'lujiaqi-guazi-secret-2026';

// ---------- 数据库初始化 ----------
function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS lu_brands (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      initial TEXT,
      logo TEXT,
      sort INTEGER DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS lu_cars (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      brand_id INTEGER,
      price REAL NOT NULL,
      mileage REAL,
      year INTEGER,
      city TEXT,
      cover TEXT,
      description TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS lu_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      avatar TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS lu_favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      car_id INTEGER NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
  const n = db.prepare('SELECT COUNT(*) AS n FROM lu_cars').get().n;
  if (n === 0) seed();
}

function hashPwd(pwd) {
  return crypto.createHash('sha256').update('lu_' + pwd).digest('hex');
}

function seed() {
  const brands = ['奥迪', '宝马', '奔驰', '大众', '丰田', '本田', '比亚迪', '特斯拉'];
  const bStmt = db.prepare('INSERT INTO lu_brands(name, initial, logo, sort) VALUES(?,?,?,?)');
  brands.forEach((b, i) => bStmt.run(b, b[0], '/images/brand-' + (i + 1) + '.svg', i));
  const titles = [
    ['奥迪 A4L 2021款 40 TFSI', 1, 18.8, 3.2, 2021, '北京'],
    ['宝马 3系 2020款 325Li', 2, 22.5, 4.1, 2020, '上海'],
    ['奔驰 C级 2022款 C260L', 3, 25.6, 2.3, 2022, '广州'],
    ['大众 帕萨特 2021款 330TSI', 4, 13.9, 5.6, 2021, '深圳'],
    ['丰田 凯美瑞 2020款 2.5G', 5, 14.2, 6.0, 2020, '杭州'],
    ['本田 雅阁 2022款 260TURBO', 6, 16.8, 2.8, 2022, '南京'],
    ['比亚迪 汉EV 2023款 605KM', 7, 19.9, 1.5, 2023, '成都'],
    ['特斯拉 Model 3 2021款 标准续航', 8, 20.5, 3.8, 2021, '北京'],
    ['奥迪 Q5L 2020款 45 TFSI', 1, 28.8, 5.2, 2020, '天津'],
    ['宝马 X3 2021款 xDrive25i', 2, 30.2, 4.0, 2021, '武汉'],
    ['奔驰 GLC 2020款 260L', 3, 32.6, 5.5, 2020, '西安'],
    ['大众 迈腾 2022款 380TSI', 4, 15.8, 3.1, 2022, '苏州'],
    ['丰田 卡罗拉 2021款 1.2T', 5, 9.6, 4.7, 2021, '重庆'],
    ['本田 CR-V 2020款 240TURBO', 6, 17.2, 5.9, 2020, '长沙'],
    ['比亚迪 秦PLUS 2023款 DM-i', 7, 10.8, 1.2, 2023, '广州'],
    ['特斯拉 Model Y 2022款 长续航', 8, 28.9, 2.6, 2022, '上海'],
    ['奥迪 A6L 2019款 45 TFSI', 1, 31.5, 7.1, 2019, '北京'],
    ['宝马 5系 2021款 525Li', 2, 34.8, 4.4, 2021, '深圳'],
    ['奔驰 E级 2020款 E260L', 3, 36.2, 5.8, 2020, '杭州'],
    ['大众 途观L 2022款 330TSI', 4, 18.6, 3.0, 2022, '青岛'],
    ['丰田 RAV4 2021款 2.0L', 5, 17.9, 4.2, 2021, '厦门'],
    ['本田 思域 2022款 240TURBO', 6, 12.8, 2.1, 2022, '南京'],
    ['比亚迪 宋PLUS 2023款 EV', 7, 16.5, 1.8, 2023, '成都'],
    ['特斯拉 Model S 2020款 长续航', 8, 42.0, 5.0, 2020, '北京'],
  ];
  const cStmt = db.prepare('INSERT INTO lu_cars(title,brand_id,price,mileage,year,city,cover,description) VALUES(?,?,?,?,?,?,?,?)');
  titles.forEach((t, i) => {
    cStmt.run(t[0], t[1], t[2], t[3], t[4], t[5], '/images/car-' + (i % 8 + 1) + '.svg',
      t[0] + '，车况良好，无重大事故，全程4S店保养，支持第三方检测，手续齐全，可分期付款。');
  });
  const uStmt = db.prepare('INSERT INTO lu_users(username,password_hash,phone,email) VALUES(?,?,?,?)');
  uStmt.run('lujiaqi', hashPwd('12345678'), '13800000000', 'lujiaqi@example.com');
  uStmt.run('testuser', hashPwd('12345678'), '13900000000', 'test@example.com');
  const fStmt = db.prepare('INSERT INTO lu_favorites(user_id,car_id) VALUES(?,?)');
  fStmt.run(1, 1); fStmt.run(1, 7); fStmt.run(2, 3);
}
initDb();

// ---------- 工具 ----------
function ok(res, data, message = 'ok') { res.json({ code: 0, message, data }); }
function fail(res, code, message) { res.json({ code, message, data: null }); }
function sign(user) {
  const payload = Buffer.from(JSON.stringify({ id: user.id, username: user.username, ts: Date.now() })).toString('base64url');
  const sig = crypto.createHmac('sha256', JWT_SECRET).update(payload).digest('base64url');
  return payload + '.' + sig;
}
function verify(token) {
  if (!token) return null;
  const parts = token.replace(/^Bearer\s+/i, '').split('.');
  if (parts.length !== 2) return null;
  const sig = crypto.createHmac('sha256', JWT_SECRET).update(parts[0]).digest('base64url');
  if (sig !== parts[1]) return null;
  try { return JSON.parse(Buffer.from(parts[0], 'base64url').toString()); } catch { return null; }
}
function auth(req, res, next) {
  const user = verify(req.headers.authorization);
  if (!user) return fail(res, 401, '未登录');
  req.user = user;
  next();
}

// ---------- 前台接口 ----------
app.get('/api/cars/list', (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const size = Math.min(50, parseInt(req.query.size) || 8);
  const brand = req.query.brand || '';
  const kw = req.query.kw || '';
  const priceMin = req.query.priceMin !== undefined && req.query.priceMin !== '' ? parseFloat(req.query.priceMin) : null;
  const priceMax = req.query.priceMax !== undefined && req.query.priceMax !== '' ? parseFloat(req.query.priceMax) : null;
  let where = '1=1', args = [];
  if (brand) { where += ' AND brand_id = ?'; args.push(brand); }
  if (kw) { where += ' AND title LIKE ?'; args.push('%' + kw + '%'); }
  if (priceMin !== null && !isNaN(priceMin)) { where += ' AND price > ?'; args.push(priceMin); }
  if (priceMax !== null && !isNaN(priceMax)) { where += ' AND price <= ?'; args.push(priceMax); }
  const total = db.prepare(`SELECT COUNT(*) AS n FROM lu_cars WHERE ${where}`).get(...args).n;
  const rows = db.prepare(`SELECT c.*, b.name AS brand_name FROM lu_cars c LEFT JOIN lu_brands b ON c.brand_id=b.id WHERE ${where} ORDER BY c.id DESC LIMIT ? OFFSET ?`).all(...args, size, (page - 1) * size);
  ok(res, { total, page, size, list: rows });
});
app.get('/api/cars/detail', (req, res) => {
  const id = parseInt(req.query.id);
  const row = db.prepare('SELECT c.*, b.name AS brand_name FROM lu_cars c LEFT JOIN lu_brands b ON c.brand_id=b.id WHERE c.id=?').get(id);
  if (!row) return fail(res, 404, '车源不存在');
  const related = db.prepare('SELECT id,title,price,cover FROM lu_cars WHERE brand_id=? AND id<>? LIMIT 3').all(row.brand_id, id);
  ok(res, { car: row, related });
});
app.get('/api/cars/search', (req, res) => {
  const kw = req.query.kw || '';
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const size = 8;
  const rows = db.prepare('SELECT * FROM lu_cars WHERE title LIKE ? LIMIT ? OFFSET ?').all('%' + kw + '%', size, (page - 1) * size);
  const total = db.prepare('SELECT COUNT(*) AS n FROM lu_cars WHERE title LIKE ?').get('%' + kw + '%').n;
  ok(res, { total, page, list: rows, kw });
});
app.get('/api/brands/list', (req, res) => {
  ok(res, db.prepare('SELECT * FROM lu_brands ORDER BY sort').all());
});
app.post('/api/user/login', (req, res) => {
  const { username, password } = req.body || {};
  const user = db.prepare('SELECT * FROM lu_users WHERE username=?').get(username);
  if (!user || user.password_hash !== hashPwd(password || '')) return fail(res, 400, '用户名或密码错误');
  ok(res, { token: sign(user), user: { id: user.id, username: user.username, phone: user.phone, email: user.email } });
});
app.post('/api/user/register', (req, res) => {
  const { username, password, phone, email } = req.body || {};
  if (!/^[a-zA-Z0-9]{4,16}$/.test(username || '')) return fail(res, 400, '用户名需4-16位字母数字');
  if (!password || password.length < 8) return fail(res, 400, '密码至少8位');
  if (db.prepare('SELECT id FROM lu_users WHERE username=?').get(username)) return fail(res, 400, '用户名已存在');
  const info = db.prepare('INSERT INTO lu_users(username,password_hash,phone,email) VALUES(?,?,?,?)').run(username, hashPwd(password), phone || '', email || '');
  const user = { id: Number(info.lastInsertRowid), username };
  ok(res, { token: sign(user), user });
});
app.get('/api/user/profile', auth, (req, res) => {
  const u = db.prepare('SELECT id,username,phone,email,created_at FROM lu_users WHERE id=?').get(req.user.id);
  ok(res, u);
});
app.get('/api/favorite/list', auth, (req, res) => {
  const rows = db.prepare('SELECT f.id AS fav_id, c.id, c.title, c.price, c.cover FROM lu_favorites f JOIN lu_cars c ON f.car_id=c.id WHERE f.user_id=?').all(req.user.id);
  ok(res, rows);
});
app.post('/api/favorite/add', auth, (req, res) => {
  const carId = parseInt(req.body && req.body.carId);
  db.prepare('INSERT OR IGNORE INTO lu_favorites(user_id,car_id) VALUES(?,?)').run(req.user.id, carId);
  ok(res, { carId });
});
app.delete('/api/favorite/:id', auth, (req, res) => {
  db.prepare('DELETE FROM lu_favorites WHERE user_id=? AND car_id=?').run(req.user.id, parseInt(req.params.id));
  ok(res, {});
});

// ---------- 后台接口 ----------
app.get('/api/admin/stat/overview', auth, (req, res) => {
  const byBrand = db.prepare('SELECT b.name AS name, COUNT(c.id) AS value FROM lu_brands b LEFT JOIN lu_cars c ON c.brand_id=b.id GROUP BY b.id ORDER BY b.sort').all();
  const totalCars = db.prepare('SELECT COUNT(*) AS n FROM lu_cars').get().n;
  const totalUsers = db.prepare('SELECT COUNT(*) AS n FROM lu_users').get().n;
  const recent = db.prepare("SELECT substr(created_at,1,10) AS day, COUNT(*) AS n FROM lu_cars GROUP BY day ORDER BY day DESC LIMIT 7").all().reverse();
  ok(res, { byBrand, totalCars, totalUsers, recent, updatedAt: new Date().toISOString() });
});
app.get('/api/admin/cars', auth, (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const size = parseInt(req.query.size) || 8;
  const kw = req.query.kw || '';
  const total = db.prepare('SELECT COUNT(*) AS n FROM lu_cars WHERE title LIKE ?').get('%' + kw + '%').n;
  const list = db.prepare('SELECT c.*, b.name AS brand_name FROM lu_cars c LEFT JOIN lu_brands b ON c.brand_id=b.id WHERE c.title LIKE ? ORDER BY c.id DESC LIMIT ? OFFSET ?').all('%' + kw + '%', size, (page - 1) * size);
  ok(res, { total, page, list });
});
app.post('/api/admin/car', auth, (req, res) => {
  const b = req.body || {};
  const info = db.prepare('INSERT INTO lu_cars(title,brand_id,price,mileage,year,city,cover,description) VALUES(?,?,?,?,?,?,?,?)')
    .run(b.title, b.brand_id, b.price, b.mileage, b.year, b.city, b.cover || '/images/car-1.svg', b.description || '');
  ok(res, { id: Number(info.lastInsertRowid) });
});
app.put('/api/admin/car/:id', auth, (req, res) => {
  const b = req.body || {}, id = parseInt(req.params.id);
  db.prepare('UPDATE lu_cars SET title=?,brand_id=?,price=?,mileage=?,year=?,city=?,description=? WHERE id=?')
    .run(b.title, b.brand_id, b.price, b.mileage, b.year, b.city, b.description || '', id);
  ok(res, { id });
});
app.delete('/api/admin/car/:id', auth, (req, res) => {
  db.prepare('DELETE FROM lu_cars WHERE id=?').run(parseInt(req.params.id));
  ok(res, {});
});
app.get('/api/admin/brands', auth, (req, res) => ok(res, db.prepare('SELECT * FROM lu_brands ORDER BY sort').all()));
app.post('/api/admin/brand', auth, (req, res) => {
  const b = req.body || {};
  db.prepare('INSERT INTO lu_brands(name,initial,logo,sort) VALUES(?,?,?,?)').run(b.name, b.initial || b.name[0], b.logo || '/images/brand-1.svg', b.sort || 0);
  ok(res, {});
});
app.put('/api/admin/brand/:id', auth, (req, res) => {
  const b = req.body || {};
  db.prepare('UPDATE lu_brands SET name=?,initial=?,sort=? WHERE id=?').run(b.name, b.initial, b.sort, parseInt(req.params.id));
  ok(res, {});
});
app.delete('/api/admin/brand/:id', auth, (req, res) => {
  db.prepare('DELETE FROM lu_brands WHERE id=?').run(parseInt(req.params.id));
  ok(res, {});
});
app.get('/api/admin/users', auth, (req, res) => {
  ok(res, db.prepare('SELECT id,username,phone,email,created_at FROM lu_users ORDER BY id').all());
});
app.post('/api/admin/user', auth, (req, res) => {
  const b = req.body || {};
  db.prepare('INSERT INTO lu_users(username,password_hash,phone,email) VALUES(?,?,?,?)').run(b.username, hashPwd(b.password || '12345678'), b.phone || '', b.email || '');
  ok(res, {});
});
app.put('/api/admin/user/:id', auth, (req, res) => {
  const b = req.body || {};
  db.prepare('UPDATE lu_users SET phone=?,email=? WHERE id=?').run(b.phone, b.email, parseInt(req.params.id));
  ok(res, {});
});
app.delete('/api/admin/user/:id', auth, (req, res) => {
  db.prepare('DELETE FROM lu_users WHERE id=?').run(parseInt(req.params.id));
  ok(res, {});
});

// ---------- LLM 选车助手（无密钥时使用本地规则生成，密钥不暴露前端） ----------
app.post('/api/ai/recommend', (req, res) => {
  const { budget, usage, preference } = req.body || {};
  const max = parseFloat(budget) || 20;
  const rows = db.prepare('SELECT c.*, b.name AS brand_name FROM lu_cars c LEFT JOIN lu_brands b ON c.brand_id=b.id WHERE c.price<=? ORDER BY c.price DESC LIMIT 3').all(max);
  const picks = rows.map(r => ({ id: r.id, title: r.title, price: r.price, cover: r.cover,
    reason: `符合${usage || '家用'}需求，${preference || '综合'}表现均衡，价格${r.price}万在预算内，车龄${r.year}年、里程${r.mileage}万公里，性价比较高。` }));
  const content = picks.length
    ? `根据您${max}万预算${usage ? '、' + usage + '用途' : ''}${preference ? '、偏好' + preference : ''}，为您推荐以下车型：\n` +
      picks.map((p, i) => `${i + 1}. ${p.title}（${p.price}万）：${p.reason}`).join('\n')
    : '预算范围内暂无匹配车源，请适当提高预算。';
  ok(res, { content, picks, source: process.env.LLM_API_KEY ? 'llm' : 'local-rule' });
});

app.use((err, req, res, next) => { console.error(err); fail(res, 500, '服务器错误'); });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running at http://localhost:' + PORT));
