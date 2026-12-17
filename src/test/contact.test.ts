import { describe, expect, it } from 'vitest';
import { getEmail, getQQEmail, openMail, openQQMail, TELEGRAM_URL } from '../lib/contact';

describe('contact', () => {
  it('assembles the full email address at runtime', () => {
    expect(getEmail()).toBe('a634086776@gmail.com');
    expect(getQQEmail()).toBe('634086776@qq.com');
    expect(TELEGRAM_URL).toBe('https://t.me/+8618883362793');
  });

  it('opens a mailto link on click', () => {
    // jsdom 不会真正执行 mailto 导航，stub location 后验证写入的地址
    const originalLocation = window.location;
    const assigned: string[] = [];
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: {
        ...originalLocation,
        get href() { return assigned[assigned.length - 1] ?? 'http://localhost:3000/'; },
        set href(value: string) { assigned.push(value); },
      },
    });
    try {
      openMail();
      openQQMail();
      expect(assigned).toContain('mailto:a634086776@gmail.com');
      expect(assigned).toContain('mailto:634086776@qq.com');
    } finally {
      Object.defineProperty(window, 'location', { configurable: true, value: originalLocation });
    }
  });
});
