import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import '@/i18n';
import { ShrineHeader } from '../src/components/modern/shrines/components/shrine-header';
import { renderWithPageTransition } from './shrine-test-utils';

describe('ShrineHeader', () => {
  it('renders a character heading, quote, series, image, and shrine breadcrumb', async () => {
    await renderWithPageTransition(
      <ShrineHeader
        shrineSlug="shrine-of-the-stargate"
        type="character"
        characterName="J<accent>a</accent>ck O’Neill"
        image={{ src: '/jack.jpg', alt: 'Jack O’Neill portrait' }}
        quote="That’s O’Neill with two Ls."
        series="<span>Stargate SG-1</span>"
      />,
    );

    expect(
      screen.getByRole('heading', { name: 'Jack O’Neill' }),
    ).toBeInTheDocument();
    expect(screen.getByText('That’s O’Neill with two Ls.')).toBeInTheDocument();
    expect(screen.getByText('Stargate SG-1')).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Jack O’Neill portrait' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute(
      'href',
      '/shrines/shrine-of-the-stargate',
    );
  });

  it('sanitizes series markup and links back to the shrine listing', async () => {
    await renderWithPageTransition(
      <ShrineHeader
        shrineSlug="shrine-of-the-stargate"
        type="series"
        image={{ src: '/series.jpg', alt: 'Series artwork' }}
        quote="A story across the stars."
        series="<span>Stargate</span><script>alert(1)</script>"
      />,
    );

    expect(screen.getByRole('heading')).toHaveTextContent('Stargate');
    expect(screen.queryByText('alert(1)')).not.toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/shrines');
  });
});
