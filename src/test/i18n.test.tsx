/** i18n 语言切换与文案derivation 的回归测试。 */
import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { LangProvider, useI18n, CURRENT_YEAR } from '../i18n';

function LangControls() {
  const { lang, t, toggleLang } = useI18n();
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="rights">{t('footer.rights')}</span>
      <span data-testid="status">{t('about.status.text')}</span>
      <button onClick={toggleLang}>toggle</button>
    </div>
  );
}

describe('i18n', () => {
  beforeEach(() => {
    localStorage.clear();
    // 固定为英文初始语言，避免测试机语言差异影响断言
    localStorage.setItem('hqb-portal-lang', 'en');
  });

  it('toggles language and updates dictionary + document lang', () => {
    render(<LangProvider><LangControls /></LangProvider>);
    expect(screen.getByTestId('lang')).toHaveTextContent('en');
    expect(screen.getByTestId('rights')).toHaveTextContent('Portfolio');

    fireEvent.click(screen.getByRole('button', { name: 'toggle' }));

    expect(screen.getByTestId('lang')).toHaveTextContent('zh');
    expect(screen.getByTestId('rights')).toHaveTextContent('作品集');
    expect(document.documentElement.lang).toBe('zh-CN');
  });

  it('derives footer year from the current date', () => {
    expect(CURRENT_YEAR).toBe(new Date().getFullYear());
    render(<LangProvider><LangControls /></LangProvider>);
    expect(screen.getByTestId('rights')).toHaveTextContent(String(new Date().getFullYear()));
  });

  it('supports {var} interpolation via t()', () => {
    function Interpolate() {
      const { t } = useI18n();
      return <span data-testid="open">{t('card.open', { name: 'HeiQiaoBa EMS' })}</span>;
    }
    render(<LangProvider><Interpolate /></LangProvider>);
    expect(screen.getByTestId('open')).toHaveTextContent('Open HeiQiaoBa EMS');
  });
});
