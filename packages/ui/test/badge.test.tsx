import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from '../components/badge';

describe('Badge', () => {
  it('uses the default variant', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toHaveClass('bg-primary');
  });

  it.each([
    ['secondary', 'bg-secondary'],
    ['destructive', 'bg-destructive'],
    ['outline', 'text-foreground'],
  ] as const)('styles the %s variant', (variant, expected) => {
    render(<Badge variant={variant}>New</Badge>);
    const badge = screen.getByText('New');
    expect(badge).toHaveClass(expected);
    expect(badge).not.toHaveClass('bg-primary');
  });
});
