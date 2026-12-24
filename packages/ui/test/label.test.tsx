import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Input } from '#components/input';
import { Label } from '#components/label';

describe('Label', () => {
  it('names the field it points to and forwards the ref', () => {
    const ref = createRef<HTMLLabelElement>();
    render(
      <>
        <Label ref={ref} htmlFor="email">
          Email
        </Label>
        <Input id="email" />
      </>,
    );
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute(
      'id',
      'email',
    );
    expect(ref.current).toBe(screen.getByText('Email'));
  });

  it('lets className override default styles', () => {
    render(<Label className="text-base">Email</Label>);
    const label = screen.getByText('Email');
    expect(label).toHaveClass('text-base');
    expect(label).not.toHaveClass('text-sm');
  });
});
