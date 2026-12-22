import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../components/button';

describe('Button', () => {
  it('uses the default variant and size', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass(
      'bg-primary',
      'h-10',
    );
  });

  it.each([
    ['destructive', 'bg-destructive'],
    ['outline', 'border-input'],
    ['secondary', 'bg-secondary'],
    ['ghost', 'hover:bg-accent'],
    ['link', 'hover:underline'],
  ] as const)('styles the %s variant', (variant, expected) => {
    render(<Button variant={variant}>Save</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass(expected);
    expect(button).not.toHaveClass('bg-primary');
  });

  it.each([
    ['sm', 'h-9'],
    ['lg', 'h-11'],
    ['icon', 'size-10'],
  ] as const)('styles the %s size', (size, expected) => {
    render(<Button size={size}>Save</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass(expected);
    expect(button).not.toHaveClass('h-10');
  });

  it('lets className override variant styles', () => {
    render(<Button className="bg-card">Save</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-card');
    expect(button).not.toHaveClass('bg-primary');
  });

  it('calls onClick only while enabled', () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Save</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();

    rerender(
      <Button onClick={onClick} disabled>
        Save
      </Button>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders the child element when asChild is set', () => {
    render(
      <Button asChild variant="outline">
        <a href="/docs">Docs</a>
      </Button>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link).toHaveAttribute('href', '/docs');
    expect(link).toHaveClass('border-input');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
