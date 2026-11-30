# 项目规则（agents.md）

姓名：鲁家祺　学号：24001010920

## 命名约定

- 类名、变量名、函数名、表名一律以本人姓的拼音 `lu` 开头
- CSS 类名示例：`lu-header`、`lu-card`、`lu-btn-orange`
- JS 函数示例：`luFetch()`、`luMoney()`、`luMount()`
- 数据库表：`lu_cars`、`lu_brands`、`lu_users`、`lu_favorites`
- 所有文件名与目录名使用英文，禁止中文文件名

## 目录约定

- 页面文件置于 `public/` 根目录，后台页面置于 `public/admin/`
- 样式置于 `public/css/`，脚本置于 `public/js/`，图片置于 `public/images/`
- 后端代码与数据库置于 `backend/`，文档置于 `docs/`

## 代码风格

- 每个文件头部注释写明姓名、学号与时间
- 使用 ES6+ 语法，禁止引入 Vue / React / jQuery / Bootstrap 等框架
- 所有静态资源本地化，禁止 CDN 外链
- 接口统一返回 `{ code, message, data }` 格式

## Git 提交约定

采用 Conventional Commits：`feat:` 新功能、`fix:` 修复、`docs:` 文档、`style:` 样式。
每完成一个功能模块提交一次，禁止一次性提交全部内容。
