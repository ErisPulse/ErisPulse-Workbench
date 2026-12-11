# ErisPulse-Workbench 开发事项

你必须遵守以下规则：

## 协议与兼容
- 1. 统一身份中心（OAuth Provider）与创作者工作台，部署于 Cloudflare Workers + D1（wrangler.toml + schema.sql）；首个注册账户为 admin
- 2. 已发布的 OAuth 端点、令牌语义与 D1 表结构不得破坏；schema 变更附迁移语句并同步 schema.sql
- 3. src/ 按职责分文件（worker.js 主路由、domains.js 域名、images.js/R2 图像、r2.js 存储）；domains-worker 为独立子 worker，改动不得影响主 worker 路由

## 代码与测试
- 4. 前端 public/ 无构建步骤，保持原生 ES Modules；密钥走 wrangler secret/环境变量，禁止硬编码与提交
- 5. 修 bug 先有红测试；tests/（smoke.mjs）离线运行，禁止真实网络请求与读取用户凭据
- 6. 公共函数完整 JSDoc 与类型标注；注释只写客观事实，不写设计缘由与历史叙事

## 文档与发布
- 7. README 分语言（英 README.md + 中 README.zh-CN.md + 繁中/日/俄），简洁事实式；部署步骤与 wrangler.toml/schema.sql 同步
- 8. 发布走 wrangler deploy；用户可感知变更记录净差异，不记过程

## 提交信息
- 9. 一行主题：Conventional Commits 类型前缀 + 中文概述；禁括号副标题、禁过程状态注记