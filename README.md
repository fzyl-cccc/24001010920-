# 瓜子二手车网站设计与实现

高级网页设计I 三级项目 · 学号 24001010920 · 姓名 鲁家祺

## 发布链接

GitHub 公开仓库：https://github.com/fzyl-cccc/24001010920-

## 项目概况

PC 端二手车交易网站，以前后端分离方式实现。前台包含首页、车源列表、详情、搜索、登录、注册、个人中心、收藏与 AI 选车 9 个页面；后台包含仪表盘及车源、品牌、用户 3 个实体的管理，具备增删改查、搜索与分页。

## 技术架构

- 前端：HTML5 + CSS3 + 原生 JavaScript（ES6+），ECharts 图表，全部资源本地化，无 CDN
- 后端：Node.js + Express + SQLite（node:sqlite），JWT 鉴权，统一 JSON 响应格式
- 数据库：SQLite，4 张表（lu_cars / lu_brands / lu_users / lu_favorites）
- AI：CodeBuddy 辅助开发，大模型生成提示词记录，AI 智能选车助手

## 本地运行步骤

1. 确保 Node.js 22+（使用内置 node:sqlite）
2. 安装 Express：`npm install express`（在项目根目录）
3. 启动后端：`node backend/server.js`
4. 浏览器访问：`http://localhost:3000`
5. 测试账号：`lujiaqi / 12345678`

## 目录说明

```
public/       前台与后台页面、CSS、JS、本地图片
backend/      Express 服务、SQLite 数据库、截图脚本
docs/         提示词记录、接口文档、数据库文档
screenshots/  真实运行截图
```

## 项目规则

命名约定、目录约定与代码风格见 `agents.md`。
