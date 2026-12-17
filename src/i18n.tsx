/**
 * 轻量 i18n：不引入额外依赖，用上下文提供 t() / pick() 与语言切换。
 * 语言持久化到 localStorage，首次访问按浏览器语言自动选择，与博客/EMS 保持一致。
 */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'zh' | 'en';
/** 项目等数据中需要双语的字段统一用这个结构，集中维护在 data/projects.ts。 */
export type Localized = { zh: string; en: string };

/** 页脚版权年份：从当前日期派生，避免硬编码过期。 */
export const CURRENT_YEAR = new Date().getFullYear();

/** 当前在做的事情：一处维护，中英文案共用同一事实。 */
export const STATUS_WORK = {
  zh: '个人博客、员工管理系统与开发脚手架',
  en: 'personal blog, employee management system, and dev scaffolds',
} as const;

const dict = {
  zh: {
    'skip': '跳转到主要内容',
    'nav.projects': '项目',
    'nav.about': '关于',
    'theme.toggle': '切换主题',
    'lang.switch': 'EN',
    'hero.badge': '我的作品集',
    'hero.greeting': '你好，我是',
    'hero.title2': '把想法做成一个个',
    'hero.title2.accent': '作品',
    'hero.sub1': '这里汇集了我的个人项目 —— 博客、员工管理系统与开发脚手架。',
    'hero.sub2': '点开卡片即可前往，一站抵达。',
    'hero.browse': '浏览项目',
    'featured.kicker': '精选项目 · FEATURED',
    'featured.title': '正在做的',
    'featured.note': '精选的两个主力项目',
    'all.kicker': '全部项目 · ALL',
    'all.title': '项目一览',
    'all.note': '{n} 个项目',
    'about.kicker': '关于 · ABOUT',
    'about.title': '关于我',
    'about.avatar': '黑巧巴的头像',
    'about.text': '我是黑巧巴，重庆的独立开发者。2018 年毕业后做前端，写了八年代码。如今独立开发，边做边写。这里收集我的项目和笔记。工具应该简单、可靠，数据留在自己手里。',
    'about.status.label': '当前状态：',
    'about.status.text': `目前在做：${STATUS_WORK.zh}`,
    'about.contact': '联系方式',
    'about.email': '发邮件给我',
    'about.email.qq': '发 QQ 邮件',
    'about.telegram': 'Telegram 链接',
    'about.telegram.qr': 'Telegram 二维码',
    'about.telegram.qr.title': 'Telegram 扫码添加',
    'about.telegram.qr.hint': '扫码或长按识别二维码，添加我的 Telegram',
    'about.close': '关闭',
    'about.link.blog': '阅读博客',
    'about.link.github': 'GitHub',
    'about.link.more': '更多关于我',
    'footer.rights': `© ${CURRENT_YEAR} HeiQiaoBa · 作品集`,
    'footer.built': '基于 React + Vite 构建，部署于 Cloudflare Workers',
    'kind.demo': '在线 Demo',
    'kind.source': '开源源码',
    'detail': '了解详情',
    'card.open': '打开 {name}',
  },
  en: {
    'skip': 'Skip to main content',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'theme.toggle': 'Toggle theme',
    'lang.switch': '中文',
    'hero.badge': 'My Portfolio',
    'hero.greeting': "Hi, I'm",
    'hero.title2': 'Turning ideas into ',
    'hero.title2.accent': 'works',
    'hero.sub1': 'A collection of my personal projects — a blog, an employee management system, and dev scaffolds.',
    'hero.sub2': 'Click a card to visit — everything in one place.',
    'hero.browse': 'Browse projects',
    'featured.kicker': 'FEATURED',
    'featured.title': "What I'm building",
    'featured.note': 'Two flagship projects',
    'all.kicker': 'ALL PROJECTS',
    'all.title': 'All projects',
    'all.note': '{n} projects',
    'about.kicker': 'ABOUT',
    'about.title': 'About me',
    'about.avatar': 'Portrait of HeiQiaoBa',
    'about.text': "I'm HeiQiaoBa, an independent developer in Chongqing. I started in frontend after graduating in 2018 and have been coding for eight years. Now I work independently and write about the process. This is where my projects and notes collect. I believe tools should be simple, reliable, and keep your data in your own hands.",
    'about.status.label': 'Currently: ',
    'about.status.text': `Working on: ${STATUS_WORK.en}`,
    'about.contact': 'Contact',
    'about.email': 'Send me an email',
    'about.email.qq': 'Email me via QQ',
    'about.telegram': 'Telegram link',
    'about.telegram.qr': 'Telegram QR code',
    'about.telegram.qr.title': 'Scan to add me on Telegram',
    'about.telegram.qr.hint': 'Scan or long-press the QR code to add me on Telegram',
    'about.close': 'Close',
    'about.link.blog': 'Read the blog',
    'about.link.github': 'GitHub',
    'about.link.more': 'More about me',
    'footer.rights': `© ${CURRENT_YEAR} HeiQiaoBa · Portfolio`,
    'footer.built': 'Built with React + Vite, deployed on Cloudflare Workers',
    'kind.demo': 'Live Demo',
    'kind.source': 'Source code',
    'detail': 'Learn more',
    'card.open': 'Open {name}',
  },
} as const;

export type DictKey = keyof (typeof dict)['zh'];

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  /** 取界面文案，支持 {var} 占位符替换。 */
  t: (key: DictKey, vars?: Record<string, string>) => string;
  /** 取双语数据字段（项目名/描述等）。 */
  pick: (value: Localized) => string;
};

const LangContext = createContext<I18nValue | null>(null);
const STORAGE_KEY = 'hqb-portal-lang';

function detectInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'zh' || stored === 'en') return stored;
  } catch {
    // 隐私模式下 localStorage 不可用，忽略
  }
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(detectInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // 忽略写入失败
    }
  }, [lang]);

  const value = useMemo<I18nValue>(() => ({
    lang,
    setLang,
    toggleLang: () => setLang((l) => (l === 'zh' ? 'en' : 'zh')),
    t: (key, vars) => {
      let text: string = dict[lang][key] ?? key;
      if (vars) for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, v);
      return text;
    },
    pick: (localized) => localized[lang],
  }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useI18n must be used within LangProvider');
  return ctx;
}
