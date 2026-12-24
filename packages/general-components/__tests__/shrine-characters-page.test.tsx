import { render, waitFor } from '@testing-library/react';
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { describe, expect, it } from 'vitest';

import '@/i18n';
import { routeTree } from '@/routeTree.gen';

async function renderPath(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  });

  await router.load();

  return render(<RouterProvider router={router} />);
}

describe('Shrine characters page route', () => {
  it('renders the character page for a known shrine', async () => {
    await renderPath('/shrines/shrine-of-the-stargate/character/');

    await waitFor(() => {
      expect(
        document.querySelector(
          '[data-component="modern-shrine-characters-page"]',
        ),
      ).not.toBeNull();
    });
  });
});
