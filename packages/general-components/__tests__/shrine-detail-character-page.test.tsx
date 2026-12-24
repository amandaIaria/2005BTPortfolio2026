import { render, screen } from '@testing-library/react';
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { describe, expect, it } from 'vitest';

import '@/i18n';
import { routeTree } from '@/routeTree.gen';
import shrines from '@json/data/json/shrines.json';

describe('Shrine character detail route', () => {
  const shrine = shrines['shrine-pages'].stargate;
  const character = shrine.characters[0];

  async function renderPath(path: string) {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: [path] }),
    });

    await router.load();

    return render(<RouterProvider router={router} />);
  }

  it('renders the selected character for a known shrine', async () => {
    await renderPath(`/shrines/${shrine.slug}/character/${character.id}`);

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /Jack O'Neill/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Who He Is' }),
    ).toBeInTheDocument();
  });
});
