import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from '../App';
import { LangProvider } from '../i18n';

function renderApp() {
  return render(<LangProvider><App /></LangProvider>);
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('hqb-portal-lang', 'en');
  });

  it('renders projects with real links opening in a new tab', () => {
    renderApp();
    const ems = screen.getAllByRole('link', { name: /Open HeiQiaoBa EMS/ })[0];
    expect(ems).toHaveAttribute('href', 'https://heiqiaoba-ems.a634086776.workers.dev');
    expect(ems).toHaveAttribute('target', '_blank');
    expect(ems).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('keeps the About navigation link present and anchored', () => {
    renderApp();
    const nav = screen.getByRole('navigation');
    expect(nav).toHaveTextContent('About');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
  });

  it('exposes all contact channels including a Telegram QR modal', () => {
    renderApp();
    const telegram = screen.getByRole('link', { name: 'Telegram link' });
    expect(telegram).toHaveAttribute('href', 'https://t.me/+8618883362793');
    expect(telegram).toHaveAttribute('target', '_blank');
    expect(telegram).toHaveAttribute('rel', 'noopener noreferrer');
    fireEvent.click(screen.getByRole('button', { name: 'Telegram QR code' }));
    expect(screen.getByRole('dialog', { name: 'Scan to add me on Telegram' })).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Scan to add me on Telegram' })).toHaveAttribute('src', '/telegram-qr-crop.png');
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('toggles theme and persists the choice', () => {
    renderApp();
    const toggle = screen.getByRole('button', { name: 'Toggle theme' });
    fireEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('hqb-portal-theme')).toBe('dark');
  });
});
