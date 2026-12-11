# HeiQiaoBa 项目门户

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

- `href`：跳转地址。已上线的直接写真实 URL；未上线的用占位地址，后续替换即可。
- `featured: true`：出现在「精选项目」区（首页只展示这两个主力项目）。
- `accent`：卡片配色（`amber` / `indigo` / `emerald` / `sky`）。
- `icon`：卡片图标（`blog` / `ems` / `status` / `spark`）。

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
