import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from '../components/skeleton';

describe('Skeleton', () => {
  it('pulses and takes its shape from className', () => {
    render(<Skeleton data-testid="skeleton" className="size-8 rounded-full" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('animate-pulse', 'size-8', 'rounded-full');
    expect(skeleton).not.toHaveClass('rounded-md');
  });
});
