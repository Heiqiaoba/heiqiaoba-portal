export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  href?: string; // 没有 href 的项目渲染为不可点击卡片（如施工中）
  kind: 'demo' | 'source' | 'wip'; // 在线 Demo / 源码仓库 / 施工中
  detailUrl?: string; // 介绍文章链接，卡片上显示「了解详情」
  featured?: boolean;
  accent: 'amber' | 'indigo' | 'emerald' | 'sky';
  icon: 'blog' | 'ems' | 'status' | 'spark';
};

/**
 * 门户里展示的所有个人项目。
 * 地址集中在这里管理：已上线的用真实 URL，未上线的项目用 kind: 'wip' 且不填 href。
 * 不想展示的项目把 featured 去掉或直接删掉这条即可。
 */
export const projects: Project[] = [
  {
    id: 'blog',
    name: '黑巧巴笔记',
    tagline: 'HeiQiaoBa Notes',
    description:
      '你现在看到的这个站点：一个从全栈脚手架演化而来的个人博客。支持中英双语、Markdown 写作、深浅主题与文章检索，记录我的笔记与想法。',
    stack: ['React 18', 'Vite 5', 'Fastify 5', 'PostgreSQL 16', 'ByteMD'],
    href: 'https://heiqiaoba-personal-site.a634086776.workers.dev/',
    kind: 'demo',
    detailUrl: 'https://heiqiaoba-personal-site.a634086776.workers.dev/notes/portfolio-page',
    featured: true,
    accent: 'amber',
    icon: 'blog',
  },
  {
    id: 'ems',
    name: 'HeiQiaoBa EMS',
    tagline: '员工管理系统',
    description:
      '自主研发的 MERN 员工管理系统，覆盖 HR 与员工双端完整业务：考勤、请假、公告、审批与权限管理，界面与功能均为自主实现。',
    stack: ['React', 'Node.js', 'MongoDB', 'Express'],
    href: 'https://heiqiaoba-ems.a634086776.workers.dev/',
    kind: 'demo',
    detailUrl: 'https://heiqiaoba-personal-site.a634086776.workers.dev/notes/ems-project',
    featured: true,
    accent: 'indigo',
    icon: 'ems',
  },
  {
    id: 'status',
    name: 'HeiQiaoBa Status',
    tagline: '服务状态页 · 施工中',
    description:
      '自托管的服务监控与状态页：实时检查博客、门户等服务的可用性，异常自动告警，并用公开页面展示运行状况。目前仍在开发中，敬请期待。',
    stack: ['Node.js', 'Vue 3', 'SQLite', 'Docker'],
    kind: 'wip',
    accent: 'emerald',
    icon: 'status',
  },
  {
    id: 'starter',
    name: '全栈开发脚手架',
    tagline: 'Fullstack Starter',
    description:
      '前后端分离的通用模板，已接入认证、权限、CRUD、事务、可观测性与容器化部署。新项目从这里起步，并提供一条命令生成干净项目。',
    stack: ['pnpm workspace', 'Turborepo', 'Drizzle', 'Better Auth'],
    href: 'https://github.com/Heiqiaoba/fullstack-template',
    kind: 'source',
    accent: 'sky',
    icon: 'spark',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
