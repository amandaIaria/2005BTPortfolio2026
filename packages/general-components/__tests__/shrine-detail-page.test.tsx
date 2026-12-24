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

// Correct shrine lookup, not-found behavior, rendered detail component

describe('Shrine detail route', () => {
  it('When needing to look up a shrine from the shrine json make sure it is the correct object.', async () => {
    const expectedShrine = shrines['shrine-pages'].babylon5;
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({
        initialEntries: [`/shrines/${expectedShrine.slug}/`],
      }),
    });

    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole('heading', { name: expectedShrine.title }),
    ).toBeInTheDocument();
  });

  it('shows the not-found page when the slug has no matching shrine', async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({
        initialEntries: [`/shrines/abcd/`],
      }),
    });

    render(<RouterProvider router={router} />);

    expect(
      await screen.findByText(/This page doesn't exist/i),
    ).toBeInTheDocument();
  });
});
