import { fireEvent, render, screen } from '@testing-library/react';
import { useTheme } from 'next-themes';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from '../components/theme-toggle';

vi.mock('next-themes', () => ({ useTheme: vi.fn() }));

const setTheme = vi.fn();

function mockResolvedTheme(resolvedTheme: string | undefined) {
  vi.mocked(useTheme).mockReturnValue({ resolvedTheme, setTheme, themes: [] });
}

describe('ThemeToggle', () => {
  beforeEach(() => {
    setTheme.mockClear();
  });

  it.each([
    ['light', 'dark'],
    ['dark', 'light'],
  ])('switches from %s to %s', (current, next) => {
    mockResolvedTheme(current);
    render(<ThemeToggle />);
    fireEvent.click(
      screen.getByRole('button', { name: `Switch to ${next} theme` }),
    );
    expect(setTheme).toHaveBeenCalledExactlyOnceWith(next);
  });

  it('server-renders a disabled, labelled placeholder for any theme', () => {
    mockResolvedTheme('dark');
    const darkHtml = renderToString(<ThemeToggle />);
    mockResolvedTheme(undefined);
    expect(renderToString(<ThemeToggle />)).toBe(darkHtml);

    document.body.innerHTML = darkHtml;
    expect(screen.getByRole('button', { name: 'Toggle theme' })).toBeDisabled();
    document.body.innerHTML = '';
  });
});
