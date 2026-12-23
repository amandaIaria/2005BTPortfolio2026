import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ShrineListingCard } from '../src/components/modern/shrines/shrine-listing-card';
import { renderWithPageTransition } from './shrine-test-utils';

describe('ShrineListingCard', () => {
  it('keeps the shrine link available while toggling the cover image on hover', async () => {
    await renderWithPageTransition(
      <ShrineListingCard
        slug="shrine-of-the-stargate"
        image={{ src: '/stargate.jpg', alt: 'Stargate cover' }}
        video={{ id: 'video-id' }}
      />,
    );

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/shrines/shrine-of-the-stargate');
    expect(
      screen.getByRole('img', { name: 'Stargate cover' }),
    ).toBeInTheDocument();
    expect(screen.getByTitle('YouTube video player')).toHaveAttribute(
      'src',
      'https://www.youtube.com/embed/video-id?controls=0&mute=1&showinfo=0&rel=0&autoplay=1&loop=1&enablejsapi=1',
    );

    fireEvent.mouseEnter(link);

    expect(link).toHaveAttribute('href', '/shrines/shrine-of-the-stargate');
    expect(
      screen.queryByRole('img', { name: 'Stargate cover' }),
    ).not.toBeInTheDocument();

    fireEvent.mouseLeave(link);

    expect(
      screen.getByRole('img', { name: 'Stargate cover' }),
    ).toBeInTheDocument();
  });
});
