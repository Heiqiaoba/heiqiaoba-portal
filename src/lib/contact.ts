/**
 * 联系方式：邮箱地址分段保存、运行时拼接，避免以明文全串出现在静态源码 / HTML 中，
 * 降低被垃圾邮件机器人直接抓取的风险。点击时才通过 location.href 打开 mailto。
 */
const MAIL_USER = 'a634086776';
const MAIL_DOMAIN = 'gmail';
const MAIL_TLD = 'com';

/** 运行时拼出的完整邮箱地址。 */
export function getEmail(): string {
  return `${MAIL_USER}@${MAIL_DOMAIN}.${MAIL_TLD}`;
}

/** 点击处理：打开邮件客户端（不把 mailto 写进 DOM，爬虫抓不到）。 */
export function openMail(): void {
  window.location.href = `mailto:${getEmail()}`;
}
