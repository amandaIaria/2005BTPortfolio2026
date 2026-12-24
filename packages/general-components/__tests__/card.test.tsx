import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../src/components/ui/card';

describe('Card', () => {
  it('renders composed content and forwards the compact size', () => {
    const { container } = render(
      <Card size="sm" className="custom-card">
        <CardHeader>
          <CardTitle>Account settings</CardTitle>
          <CardDescription>Manage your profile.</CardDescription>
        </CardHeader>
        <CardContent>Profile details</CardContent>
        <CardFooter>
          <button type="button">Save changes</button>
        </CardFooter>
      </Card>,
    );

    const card = container.querySelector('[data-slot="card"]');

    expect(card).toHaveAttribute('data-size', 'sm');
    expect(card).toHaveClass('custom-card');
    expect(screen.getByText('Account settings')).toBeInTheDocument();
    expect(screen.getByText('Manage your profile.')).toBeInTheDocument();
    expect(screen.getByText('Profile details')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Save changes' }),
    ).toBeInTheDocument();
  });
});
