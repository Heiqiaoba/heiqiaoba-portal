/**
 * 全站唯一的线上地址常量（真实已部署的 workers.dev 域名，不要 invented 自定义域名）。
 * 静态 HTML / XML / SVG 不能 import TS，已在各自文件里同步写死同一组地址，
 * 改动这里时请一并更新 index.html、public/sitemap.xml、public/robots.txt、public/og.svg。
 */

/** 作品集门户（本站点） */
export const PORTAL_URL = 'https://heiqiaoba-portal.a634086776.workers.dev';

/** 个人博客 */
export const BLOG_URL = 'https://heiqiaoba-personal-site.a634086776.workers.dev';

/** 员工管理系统 EMS */
export const EMS_URL = 'https://heiqiaoba-ems.a634086776.workers.dev';
