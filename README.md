# HeiQiaoBa 作品集

一个独立的纯前端门户页，集中展示 HeiQiaoBa 的所有个人项目（博客、EMS、状态页、脚手架），供博客与 EMS 跳转进入。无后端、无数据库、无登录。

## 技术栈

React 18 + TypeScript + Vite 5，部署在 Cloudflare Workers（静态资源）。

## 本地开发

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # 类型检查
npm run build      # 产出 dist/
```

## 项目数据

所有项目在 `src/data/projects.ts` 的 `projects` 数组中。字段说明：

- `href`：跳转地址，可选。不填则卡片渲染为不可点击（用于施工中项目）。
- `kind`：类型标识 `demo`（在线 Demo）/ `source`（开源源码）/ `wip`（施工中），显示在卡片上。
- `detailUrl`：可选，介绍文章的完整 URL；填了会在卡片底部显示「了解详情」链接。
- `featured: true`：出现在「精选项目」区（首页只展示这两个主力项目）。
- `accent`：卡片配色（`amber` / `indigo` / `emerald` / `sky`）。
- `icon`：卡片图标（`blog` / `ems` / `status` / `spark`）。

主题：首次访问跟随系统 `prefers-color-scheme`，手动切换后写入 `localStorage`（key `hqb-portal-theme`）并持久记住。
社交分享：`public/og.png`（1200×630）为 OG/Twitter 卡片封面，`public/favicon.svg` 为站点图标；源图 `public/og.svg` 可用 Chrome headless 重新渲染为 PNG。

不想展示某项目，删除对应条目或去掉 `featured` 即可；要加新项目，复制一条改字段。

## 部署到 Cloudflare Workers

```bash
npm run build
npx wrangler deploy
```

`wrangler.jsonc` 中 `name` 决定最终地址，默认为 `https://heiqiaoba-portal.a634086776.workers.dev`。

部署后请同步修改两处跳转地址（目前都指向上面的占位地址）：

- 博客：`HeiQiaoBa-personal-site/frontend/src/lib/portal.ts`
- EMS：`heiqiaoba-ems/client/src/lib/portal.js`

两处都是单一常量，改一处即可全站生效。

## 设计说明

- 博客与 EMS 均用**新标签页跳转链接**（`target="_blank"`）进入门户，不采用 iframe：
  iframe 会带来双层滚动、移动端适配差、SEO 与浏览器后退体验问题；跳转更轻量清晰。
- 门户本身不展示体验账号（账号信息拿不到时不展示，避免误导）。
