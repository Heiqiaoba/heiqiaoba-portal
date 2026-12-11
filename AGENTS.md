# AI 协作规范（AGENTS.md）

> 本文件是 HeiQiaoBa 的独立纯前端项目门户。供 AI 助手与人类协作者共同遵守。

## 项目定位

- 纯前端展示站：React + TypeScript + Vite，静态部署在 Cloudflare Workers。
- 无后端、无数据库、无登录、不展示体验账号。
- 单一职责：集中展示个人项目，供博客与 EMS 跳转进入。

## Commit Message 规范（中英双语，强制）

每条提交信息必须中英双语，格式：

```
<type>: <中文一句话概述> / <English one-line summary>
```

- `type`：`feat` / `fix` / `docs` / `chore` / `refactor` / `style` / `perf`
- 主题行中文在前、英文在后，用 ` / ` 分隔，说同一件事；每边不超过 72 字符，不加句号
- 正文多条改动时逐行中英对照；引用文件/模块名保持原样
- 禁止：只有中文或只有英文；无信息量主题；一次提交混合多个不相关改动

## 其它约定

- **数据**：所有项目统一在 `src/data/projects.ts` 维护，不在组件里硬编码项目信息
- **地址**：跳转地址用占位 URL，部署后替换；博客与 EMS 的门户地址分别是各自 `src/lib/portal.ts` / `portal.js` 里的单一常量
- **验证**：提交前必须通过 `npm run typecheck` 与 `npm run build`
- **跳转**：外部项目一律 `target="_blank" rel="noopener noreferrer"` 新标签页打开，不用 iframe
