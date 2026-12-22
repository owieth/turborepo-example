import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Input } from '../components/input';

describe('Input', () => {
  it('forwards native props, change events and ref', () => {
    const onChange = vi.fn();
    const ref = createRef<HTMLInputElement>();
    render(
      <Input
        ref={ref}
        type="email"
        aria-label="Email"
        placeholder="you@example.com"
        onChange={onChange}
      />,
    );
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveAttribute('placeholder', 'you@example.com');
    expect(ref.current).toBe(input);

    fireEvent.change(input, { target: { value: 'a@example.com' } });
    expect(onChange).toHaveBeenCalledOnce();
    expect(input).toHaveValue('a@example.com');
  });

  it('can be disabled', () => {
    render(<Input disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('lets className override default styles', () => {
    render(<Input className="h-12" />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('h-12');
    expect(input).not.toHaveClass('h-10');
  });
});
