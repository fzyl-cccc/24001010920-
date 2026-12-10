/**
 * 生成数据库文档（建表 SQL + 每表完整测试数据）
 * 姓名：鲁家祺  学号：24001010920
 */
const { DatabaseSync } = require('node:sqlite');
const fs = require('fs');
const path = require('path');

const db = new DatabaseSync(path.join(__dirname, 'guazi.db'));
const md = [];

md.push('# 数据库文档\n');
md.push('姓名：鲁家祺　学号：24001010920　数据库：SQLite　文件：`backend/guazi.db`\n');
md.push('下表按**执行顺序**记录建表 SQL，可据此完整重建数据库；每张表附实际测试数据。\n');
md.push('---\n');

const order = ['lu_brands', 'lu_cars', 'lu_users', 'lu_favorites'];
const titles = {
  lu_brands: '品牌表（先建，被车源表外键引用）',
  lu_cars: '车源表',
  lu_users: '用户表',
  lu_favorites: '收藏表（依赖用户表与车源表）'
};

order.forEach((name, idx) => {
  const ddl = db.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name=?").get(name);
  const rows = db.prepare('SELECT * FROM ' + name).all();
  md.push(`## ${idx + 1}. ${name} —— ${titles[name]}\n`);
  md.push('**建表 SQL**\n');
  md.push('```sql');
  md.push(ddl.sql + ';');
  md.push('```\n');

  if (rows.length) {
    md.push(`**测试数据（共 ${rows.length} 条）**\n`);
    const cols = Object.keys(rows[0]);
    // 车源表只展示前 10 条，其余表全展示
    const show = name === 'lu_cars' ? rows.slice(0, 10) : rows;
    md.push('| ' + cols.join(' | ') + ' |');
    md.push('|' + cols.map(() => '---').join('|') + '|');
    for (const r of show) {
      md.push('| ' + cols.map(c => {
        let v = r[c];
        if (v === null || v === undefined) return '';
        v = String(v).replace(/\|/g, '\\|').replace(/\n/g, ' ');
        return v.length > 60 ? v.slice(0, 57) + '...' : v;
      }).join(' | ') + ' |');
    }
    if (rows.length > show.length) {
      md.push(`\n> 表中另有 ${rows.length - show.length} 条同类测试数据，完整数据见导出的 \`24001010920-鲁家祺.sql\`。`);
    }
    md.push('');
  }
  md.push('---\n');
});

md.push('## 附：重建数据库步骤\n');
md.push('1. 新建空库文件 `backend/guazi.db`；');
md.push('2. 按上文 1→4 的顺序执行建表 SQL；');
md.push('3. 执行 `24001010920-鲁家祺.sql` 中的 `INSERT` 语句导入测试数据；');
md.push('4. 启动 `node backend/server.js`，接口即可返回上述数据。\n');
md.push('> 说明：项目采用路径 A（真实数据库文件）提交，同时提供 `.sql` 导出文件，两种方式均可还原。');

const out = path.join(__dirname, '..', 'docs', '24001010920-鲁家祺-database.md');
fs.writeFileSync(out, md.join('\n'), 'utf8');
console.log('written', out, 'bytes', fs.statSync(out).size);
