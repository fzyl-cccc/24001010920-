/**
 * 导出 SQLite 数据库为 .sql 文件（建表 + 测试数据）
 * 姓名：鲁家祺  学号：24001010920
 */
const { DatabaseSync } = require('node:sqlite');
const fs = require('fs');
const path = require('path');

const db = new DatabaseSync(path.join(__dirname, 'guazi.db'));
const out = [];

const tables = db.prepare("SELECT name, sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY rowid").all();

out.push('-- 瓜子二手车项目数据库导出');
out.push('-- 姓名：鲁家祺  学号：24001010920');
out.push('-- 数据库：SQLite  导出时间：' + new Date().toISOString());
out.push('');

for (const t of tables) {
  out.push('-- ----------------------------');
  out.push('-- Table structure for ' + t.name);
  out.push('-- ----------------------------');
  out.push('DROP TABLE IF EXISTS ' + t.name + ';');
  out.push(t.sql + ';');
  out.push('');

  const rows = db.prepare('SELECT * FROM ' + t.name).all();
  if (rows.length) {
    out.push('-- Records of ' + t.name + ' (' + rows.length + ' rows)');
    const cols = Object.keys(rows[0]);
    for (const r of rows) {
      const vals = cols.map(c => {
        const v = r[c];
        if (v === null || v === undefined) return 'NULL';
        if (typeof v === 'number') return String(v);
        return "'" + String(v).replace(/'/g, "''") + "'";
      });
      out.push(`INSERT INTO ${t.name} (${cols.join(',')}) VALUES (${vals.join(',')});`);
    }
    out.push('');
  }
}

const file = path.join(__dirname, '..', '24001010920-鲁家祺.sql');
fs.writeFileSync(file, out.join('\n'), 'utf8');
console.log('exported', file, 'tables:', tables.map(t => t.name).join(','));
