import type { Localized } from '../i18n';
import { BLOG_URL, EMS_URL } from '../lib/sites';

export type Project = {
  id: string;
  name: Localized;
  tagline: Localized;
  description: Localized;
  stack: string[];
  href: string; // 真实可访问的线上地址，不留死链
  kind: 'demo' | 'source'; // 在线 Demo / 源码仓库
  detailUrl?: string; // 介绍文章链接，卡片上显示「了解详情」
  featured?: boolean;
  accent: 'amber' | 'indigo' | 'emerald' | 'sky';
  icon: 'blog' | 'ems' | 'spark';
};

/**
 * 门户里展示的所有个人项目。文案统一为中英双语（Localized），由 i18n 的 pick() 按当前语言取值。
 * 地址集中在这里管理：所有展示的项目都必须带真实可用的 href，不留死链。
 * 不想展示的项目把 featured 去掉或直接删掉这条即可。
 */
export const projects: Project[] = [
  {
    id: 'blog',
    name: { zh: '黑巧巴笔记', en: 'HeiQiaoBa Notes' },
    tagline: { zh: 'HeiQiaoBa Notes', en: 'Personal Blog' },
    description: {
      zh: '我的个人博客「黑巧巴笔记」：记录笔记与想法，支持中英双语、Markdown 写作、深浅主题与文章检索。技术文章与项目复盘都写在这里。',
      en: 'My personal blog, HeiQiaoBa Notes: a place for my notes and ideas, with bilingual content, Markdown writing, light/dark themes and article search. Technical write-ups and project retrospectives live here.',
    },
    stack: ['React 18', 'Vite 5', 'Fastify 5', 'PostgreSQL 16', 'ByteMD'],
    href: BLOG_URL,
    kind: 'demo',
    detailUrl: `${BLOG_URL}/notes/portfolio-page`,
    featured: true,
    accent: 'amber',
    icon: 'blog',
  },
  {
    id: 'ems',
    name: { zh: 'HeiQiaoBa EMS', en: 'HeiQiaoBa EMS' },
    tagline: { zh: '员工管理系统', en: 'Employee Management' },
    description: {
      zh: '自主研发的 MERN 员工管理系统，覆盖 HR 与员工双端完整业务：考勤、请假、公告、审批与权限管理，界面与功能均为自主实现。',
      en: 'A self-developed MERN employee management system covering both HR and employee sides: attendance, leave, announcements, approvals and permissions — UI and features all built from scratch.',
    },
    stack: ['React', 'Node.js', 'MongoDB', 'Express'],
    href: EMS_URL,
    kind: 'demo',
    detailUrl: `${BLOG_URL}/notes/ems-project`,
    featured: true,
    accent: 'indigo',
    icon: 'ems',
  },
  {
    id: 'starter',
    name: { zh: '全栈开发脚手架', en: 'Fullstack Starter' },
    tagline: { zh: 'Fullstack Starter', en: 'Fullstack Starter' },
    description: {
      zh: '前后端分离的通用模板，已接入认证、权限、CRUD、事务、可观测性与容器化部署。新项目从这里起步，并提供一条命令生成干净项目。',
      en: 'A general-purpose fullstack template with auth, permissions, CRUD, transactions, observability and containerized deployment built in. Start new projects here — one command scaffolds a clean project.',
    },
    stack: ['pnpm workspace', 'Turborepo', 'Drizzle', 'Better Auth'],
    href: 'https://github.com/Heiqiaoba/fullstack-template',
    kind: 'source',
    accent: 'sky',
    icon: 'spark',
  },
];
