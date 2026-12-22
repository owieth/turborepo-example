import { describe, expect, it } from 'vitest';
import { cn } from '../lib/utils';

describe('cn', () => {
  it('drops falsy values and flattens conditional classes', () => {
    expect(cn('flex', false, undefined, ['gap-2', { hidden: false }])).toBe(
      'flex gap-2',
    );
  });

  it('lets later Tailwind classes win over conflicting earlier ones', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('keeps conflicting utilities that apply to different states', () => {
    expect(cn('bg-card', 'hover:bg-accent')).toBe('bg-card hover:bg-accent');
  });
});
