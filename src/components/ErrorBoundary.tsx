/**
 * 顶层错误边界：渲染出错时显示友好回退页面，而不是白屏。
 * 纯前端静态站点没有服务端，错误只在浏览器端捕获。
 */
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BLOG_URL, EMS_URL, PORTAL_URL } from '../lib/sites';

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // 保留控制台日志便于排查，同时不把技术细节暴露给普通访客
    console.error('Portal render error:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="error-fallback" role="alert">
        <h1>页面暂时出了点问题</h1>
        <p>抱歉，作品集加载失败。请刷新页面重试，或直接访问下列项目：</p>
        <ul>
          <li><a href={`${PORTAL_URL}/#projects`}>浏览项目</a></li>
          <li><a href={BLOG_URL}>个人博客</a></li>
          <li><a href={EMS_URL}>员工管理系统</a></li>
        </ul>
        <button type="button" onClick={() => window.location.reload()}>
          重新加载
        </button>
      </main>
    );
  }
}
