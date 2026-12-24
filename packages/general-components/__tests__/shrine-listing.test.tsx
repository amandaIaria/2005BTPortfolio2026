import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ShrineListing } from '../src/components/modern/shrines/shrine-listing';
import { renderWithPageTransition } from './shrine-test-utils';

describe('ShrineListing', () => {
  it('renders the introduction and links for all shrine entries', async () => {
    await renderWithPageTransition(
      <ShrineListing
        kicker="Archive"
        heading="Shrines"
        intro="Stories worth returning to."
      />,
    );

    expect(
      screen.getByRole('heading', { name: 'Shrines' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Archive')).toBeInTheDocument();
    expect(screen.getByText('Stories worth returning to.')).toBeInTheDocument();

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(5);
    expect(links[0]).toHaveAttribute('href', '/shrines/shrine-of-the-stargate');
    expect(links[1]).toHaveAttribute('href', '/shrines/shrine-of-babylon-5');
  });
});
