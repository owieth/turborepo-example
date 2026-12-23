import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../components/card';

describe('Card', () => {
  it('composes its parts with the title as a heading', () => {
    render(
      <Card role="region" aria-label="Plan">
        <CardHeader>
          <CardTitle>Pro</CardTitle>
          <CardDescription>For teams</CardDescription>
        </CardHeader>
        <CardContent>Unlimited seats</CardContent>
        <CardFooter>Billed yearly</CardFooter>
      </Card>,
    );
    const card = screen.getByRole('region', { name: 'Plan' });
    expect(card).toContainElement(
      screen.getByRole('heading', { level: 3, name: 'Pro' }),
    );
    expect(card).toHaveTextContent('ProFor teamsUnlimited seatsBilled yearly');
  });

  it.each([
    ['Card', Card, 'rounded-lg', 'rounded-none'],
    ['CardHeader', CardHeader, 'p-6', 'p-2'],
    ['CardTitle', CardTitle, 'text-base', 'text-lg'],
    ['CardDescription', CardDescription, 'text-sm', 'text-xs'],
    ['CardContent', CardContent, 'p-6', 'p-2'],
    ['CardFooter', CardFooter, 'p-6', 'p-2'],
  ])('lets className override %s styles', (_name, Part, base, override) => {
    const { rerender } = render(<Part>Text</Part>);
    expect(screen.getByText('Text')).toHaveClass(base);

    rerender(<Part className={override}>Text</Part>);
    expect(screen.getByText('Text')).toHaveClass(override);
    expect(screen.getByText('Text')).not.toHaveClass(base);
  });
});
