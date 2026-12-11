import { useState } from 'react';
import { projects, type Project } from './data/projects';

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

const kindLabels: Record<Project['kind'], string> = {
  demo: '在线 Demo',
  source: '开源源码',
  wip: '施工中',
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  // 主内容区：有 href 则整块可点击，否则渲染为静态 div（施工中项目）
  const main = (
    <>
      <div className="card-top">
        <span className="card-icon"><Icon name={project.icon} /></span>
        {project.href ? (
          <span className="card-arrow"><ArrowIcon /></span>
        ) : (
          <span className={`project-kind project-kind-${project.kind}`}>{kindLabels[project.kind]}</span>
        )}
      </div>
      <div className="card-body">
        <p className="card-tagline">{project.tagline}</p>
        <h3 className="card-title">{project.name}</h3>
        <p className="card-desc">{project.description}</p>
      </div>
      <div className="card-footer">
        {project.href && <span className={`project-kind project-kind-${project.kind}`}>{kindLabels[project.kind]}</span>}
        {project.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
      </div>
    </>
  );

  return (
    <div className={`card card-${project.accent}`} style={{ animationDelay: `${index * 70}ms` }}>
      {project.href ? (
        <a className="card-main" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`打开 ${project.name}`}>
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
          了解详情 <ArrowIcon />
        </a>
      )}
    </div>
  );
}

function App() {
  const [dark, setDark] = useState(getInitialTheme);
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
      <a className="skip-link" href="#top">跳转到主要内容</a>
      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark">H</span>
          <span className="brand-text">HeiQiaoBa<span className="brand-dot">.</span></span>
        </a>
        <nav className="site-nav">
          <a href="#projects">项目</a>
          <a href="#about">关于</a>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="切换主题" title="切换主题">
            {dark ? '☀' : '☾'}
          </button>
        </nav>
      </header>

      <main id="top" tabIndex={-1}>
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-inner">
            <span className="hero-badge">✦ &nbsp; 我的作品集</span>
            <h1 className="hero-title">
              你好，我是 <span className="gradient-text">HeiQiaoBa</span>
              <br />把想法做成一个个<span className="gradient-text">作品</span>
            </h1>
            <p className="hero-sub">
              这里汇集了我的个人项目 —— 博客、员工管理系统、服务监控与开发脚手架。
              <br className="desktop-only" />点开卡片即可前往，一站抵达。
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">浏览项目 <span>→</span></a>
              <a className="btn btn-ghost" href="https://github.com/Heiqiaoba" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </div>
        </section>

        <section className="featured" id="projects">
          <div className="section-head">
            <div>
              <p className="section-kicker">精选项目 · FEATURED</p>
              <h2 className="section-title">正在做的</h2>
            </div>
            <p className="section-note">精选的两个主力项目</p>
          </div>
          <div className="featured-grid">
            {featured.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
          </div>
        </section>

        <section className="all-projects">
          <div className="section-head">
            <div>
              <p className="section-kicker">全部项目 · ALL</p>
              <h2 className="section-title">项目一览</h2>
            </div>
            <p className="section-note">{projects.length} 个项目</p>
          </div>
          <div className="project-grid">
            {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-card">
            <p className="section-kicker">关于 · ABOUT</p>
            <h2 className="section-title">关于我</h2>
            <p className="about-text">
              我是黑巧巴，一个喜欢把东西做出来、也喜欢把过程写下来的开发者。
              这里收集我的笔记、项目和一些零散的想法。欢迎从任意入口进来逛逛。
            </p>
            <div className="about-status">
              <span className="status-dot" aria-hidden="true" />
              <span className="sr-only">当前状态：</span>目前在做：个人博客、员工管理系统与服务监控
            </div>
            <div className="about-links">
              <a href="https://heiqiaoba-personal-site.a634086776.workers.dev/" target="_blank" rel="noopener noreferrer">阅读博客 →</a>
              <a href="https://github.com/Heiqiaoba" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href="https://heiqiaoba-personal-site.a634086776.workers.dev/about" target="_blank" rel="noopener noreferrer">更多关于我 →</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 HeiQiaoBa · 作品集</span>
        <span>Built with React + Vite, deployed on Cloudflare Workers</span>
      </footer>
    </div>
  );
}

export default App;
