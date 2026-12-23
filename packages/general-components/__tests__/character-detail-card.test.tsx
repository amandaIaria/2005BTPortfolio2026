import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CharacterDetailCard } from '../src/components/modern/shrines/components/character-detail-card';
import { renderWithPageTransition } from './shrine-test-utils';

describe('CharacterDetailCard', () => {
  it('shows a profile link for a character with content', async () => {
    await renderWithPageTransition(
      <CharacterDetailCard
        id="jack-oneill"
        name="Jack O’Neill"
        quote="That’s O’Neill with two Ls."
        series="Stargate SG-1"
        cardImage={{ src: '/jack.jpg', alt: 'Jack O’Neill' }}
        content={[
          {
            id: 'profile',
            title: 'Profile',
            type: 'stats',
            intro_label: 'At a glance',
            summary: 'A short summary.',
            stats: [],
          },
        ]}
        link={{
          href: '/shrines/stargate/character/jack-oneill',
          label: 'Profile',
        }}
        length={1}
      />,
    );

    expect(
      screen.getAllByRole('img', { name: 'Jack O’Neill' }).length,
    ).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: 'To Profile' })).toHaveAttribute(
      'href',
      '/shrines/stargate/character/jack-oneill',
    );
  });

  it('omits the profile link when the character has no content', async () => {
    await renderWithPageTransition(
      <CharacterDetailCard
        id="jack-oneill"
        name="Jack O’Neill"
        quote="That’s O’Neill with two Ls."
        series="Stargate SG-1"
        cardImage={{ src: '/jack.jpg', alt: 'Jack O’Neill' }}
        content={[]}
        length={1}
      />,
    );

    expect(
      screen.queryByRole('link', { name: 'To Profile' }),
    ).not.toBeInTheDocument();
  });
});
