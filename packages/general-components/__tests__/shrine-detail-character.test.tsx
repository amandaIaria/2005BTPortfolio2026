import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import '@/i18n';
import { ShrineDetailCharacter } from '../src/components/modern/shrines/shrine-detail-character';
import { renderWithPageTransition } from './shrine-test-utils';

describe('ShrineDetailCharacter', () => {
  it('composes the shrine header and character content', async () => {
    await renderWithPageTransition(
      <ShrineDetailCharacter
        shrineSlug="shrine-of-the-stargate"
        character={{
          id: 'jack-oneill',
          name: 'Jack O’Neill',
          image: { src: '/jack.jpg', alt: 'Jack O’Neill in uniform' },
          quote: 'That’s O’Neill with two Ls.',
          series: '<span>Stargate SG-1</span>',
          content: [
            {
              id: 'profile',
              title: 'Profile',
              type: 'stats',
              intro_label: 'At a glance',
              summary: 'A short character summary.',
              stats: [
                {
                  id: 'rank',
                  label: 'Rank',
                  icon: 'star',
                  value: 'General',
                },
              ],
            },
          ],
        }}
      />,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Jack O’Neill' }),
    ).toBeInTheDocument();
    expect(screen.getByText('That’s O’Neill with two Ls.')).toBeInTheDocument();
    expect(screen.getByText('A short character summary.')).toBeInTheDocument();
    expect(screen.getByText('General')).toBeInTheDocument();
  });
});
