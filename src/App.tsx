import { useState } from 'react';
import { projects, type Project } from './data/projects';
import { useI18n, type DictKey } from './i18n';
import { openMail } from './lib/contact';

const THEME_KEY = 'hqb-portal-theme';

/** 首次访问跟随系统偏好，之后记住用户手动选择。 */
function getInitialTheme(): boolean {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved === 'dark';
  } catch { /* 隐私模式下 localStorage 可能不可用 */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

function Icon({ name }: { name: Project['icon'] }) {
  const paths: Record<Project['icon'], React.ReactNode> = {
    blog: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </>
    ),
    ems: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 12h18" />
      </>
    ),
    status: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8.5 12 2.5 2.5 4.5-5" />
      </>
    ),
    spark: (
      <>
        <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

const kindKeys: Record<Project['kind'], DictKey> = {
  demo: 'kind.demo',
  source: 'kind.source',
  wip: 'kind.wip',
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t, pick } = useI18n();
  const kindLabel = t(kindKeys[project.kind]);
  const name = pick(project.name);
  // 主内容区：有 href 则整块可点击，否则渲染为静态 div（施工中项目）
  const main = (
    <>
      <div className="card-top">
        <span className="card-icon"><Icon name={project.icon} /></span>
        {project.href ? (
          <span className="card-arrow"><ArrowIcon /></span>
        ) : (
          <span className={`project-kind project-kind-${project.kind}`}>{kindLabel}</span>
        )}
      </div>
      <div className="card-body">
        <p className="card-tagline">{pick(project.tagline)}</p>
        <h3 className="card-title">{name}</h3>
        <p className="card-desc">{pick(project.description)}</p>
      </div>
      <div className="card-footer">
        {project.href && <span className={`project-kind project-kind-${project.kind}`}>{kindLabel}</span>}
        {project.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
      </div>
    </>
  );

  return (
    <div className={`card card-${project.accent}`} style={{ animationDelay: `${index * 70}ms` }}>
      {project.href ? (
        <a className="card-main" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={t('card.open', { name })}>
          {main}
        </a>
      ) : (
        <div className="card-main card-static">{main}</div>
      )}
      {project.detailUrl && (
        <a
          className="card-detail-link"
          href={project.detailUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('detail')} <ArrowIcon />
        </a>
      )}
    </div>
  );
}

function App() {
  const [dark, setDark] = useState(getInitialTheme);
  const { t, toggleLang } = useI18n();
  const featured = projects.filter((p) => p.featured);

  // 首屏立即应用主题，避免闪白
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem(THEME_KEY, next ? 'dark' : 'light'); } catch { /* 忽略隐私模式错误 */ }
  };

  return (
    <div className="app">
      <a className="skip-link" href="#top">{t('skip')}</a>
      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark">H</span>
          <span className="brand-text">HeiQiaoBa<span className="brand-dot">.</span></span>
        </a>
        <nav className="site-nav">
          <a href="#projects">{t('nav.projects')}</a>
          <a href="#about">{t('nav.about')}</a>
          <button className="lang-toggle" onClick={toggleLang} aria-label="Switch language" title="Switch language">
            {t('lang.switch')}
          </button>
          <button className="theme-toggle" onClick={toggleTheme} aria-label={t('theme.toggle')} title={t('theme.toggle')}>
            {dark ? '☀' : '☾'}
          </button>
        </nav>
      </header>

      <main id="top" tabIndex={-1}>
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-inner">
            <span className="hero-badge">✦ &nbsp; {t('hero.badge')}</span>
            <h1 className="hero-title">
              {t('hero.greeting')} <span className="gradient-text">HeiQiaoBa</span>
              <br />{t('hero.title2')}<span className="gradient-text">{t('hero.title2.accent')}</span>
            </h1>
            <p className="hero-sub">
              {t('hero.sub1')}
              <br className="desktop-only" />{t('hero.sub2')}
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">{t('hero.browse')} <span>→</span></a>
              <a className="btn btn-ghost" href="https://github.com/Heiqiaoba" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </div>
        </section>

        <section className="featured" id="projects">
          <div className="section-head">
            <div>
              <p className="section-kicker">{t('featured.kicker')}</p>
              <h2 className="section-title">{t('featured.title')}</h2>
            </div>
            <p className="section-note">{t('featured.note')}</p>
          </div>
          <div className="featured-grid">
            {featured.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
          </div>
        </section>

        <section className="all-projects">
          <div className="section-head">
            <div>
              <p className="section-kicker">{t('all.kicker')}</p>
              <h2 className="section-title">{t('all.title')}</h2>
            </div>
            <p className="section-note">{t('all.note', { n: String(projects.length) })}</p>
          </div>
          <div className="project-grid">
            {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-card">
            <p className="section-kicker">{t('about.kicker')}</p>
            <h2 className="section-title">{t('about.title')}</h2>
            <p className="about-text">{t('about.text')}</p>
            <div className="about-status">
              <span className="status-dot" aria-hidden="true" />
              <span className="sr-only">{t('about.status.label')}</span>{t('about.status.text')}
            </div>
            <div className="about-contact">
              <span className="about-contact-label">{t('about.contact')}</span>
              <div className="about-links">
                <button className="contact-link" onClick={openMail} title={t('about.email')}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 6 10 7 10-7" /></svg>
                  <span>{t('about.email')}</span>
                </button>
                <a href="https://github.com/Heiqiaoba" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8A5.2 5.2 0 0 0 19.1 3 4.8 4.8 0 0 0 19 0S17.8-.4 15 2a13.4 13.4 0 0 0-7 0C5.2-.4 4 0 4 0a4.8 4.8 0 0 0-.1 3A5.2 5.2 0 0 0 2.7 7.7c0 5.3 3.2 6.5 6.2 6.8A3.4 3.4 0 0 0 8 17v4" /></svg>
                  <span>{t('about.link.github')}</span>
                </a>
                <a href="https://heiqiaoba-personal-site.a634086776.workers.dev/" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                  <span>{t('about.link.blog')}</span>
                </a>
                <a href="https://heiqiaoba-personal-site.a634086776.workers.dev/about" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
                  <span>{t('about.link.more')}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>{t('footer.rights')}</span>
        <span>{t('footer.built')}</span>
      </footer>
    </div>
  );
}

export default App;
