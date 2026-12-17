import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from '../components/ErrorBoundary';

function Boom(): never {
  throw new Error('boom');
}

describe('ErrorBoundary', () => {
  it('renders a friendly fallback instead of crashing to white screen', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<ErrorBoundary><Boom /></ErrorBoundary>);
    expect(screen.getByRole('alert')).toHaveTextContent('页面暂时出了点问题');
    expect(screen.getByRole('link', { name: '个人博客' })).toHaveAttribute(
      'href',
      'https://heiqiaoba-personal-site.a634086776.workers.dev',
    );
    consoleSpy.mockRestore();
  });
});
