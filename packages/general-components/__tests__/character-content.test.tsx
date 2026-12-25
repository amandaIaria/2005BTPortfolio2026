import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from '@tanstack/react-router';
import {
  CharacterContent,
  PageTransitionProvider,
  type CharacterContentSection,
} from '@general/components';

import '@/i18n';

const statsSection: CharacterContentSection = {
  id: 'profile',
  title: 'Profile',
  type: 'stats',
  intro_label: 'At a glance',
  summary: 'A short character summary',
  stats: [
    {
      id: 'years-active',
      label: 'Years active',
      icon: 'calendar',
      value: 'Five years',
    },
  ],
};

const historySection: CharacterContentSection = {
  id: 'history',
  title: 'History',
  type: 'history',
  groups: [
    {
      id: 'early-years',
      title: 'Early years',
      items: ['Joined the station crew'],
    },
  ],
};

async function renderContent(content: CharacterContentSection[]) {
  function TestRoot() {
    return <Outlet />;
  }

  function TestPage() {
    return (
      <PageTransitionProvider>
        <CharacterContent content={content} />
      </PageTransitionProvider>
    );
  }

  const rootRoute = createRootRoute({ component: TestRoot });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: TestPage,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });

  await router.load();

  return render(<RouterProvider router={router} />);
}

describe('character content rendering', () => {
  it('renders section headings, stats, and history', async () => {
    await renderContent([statsSection, historySection]);

    expect(
      screen.getByRole('heading', { name: 'Profile' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Five years')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'History' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Joined the station crew')).toBeInTheDocument();
  });

  it('renders episode details and the optional IMDb link', async () => {
    await renderContent([
      {
        id: 'episodes',
        title: 'Episodes',
        type: 'episode-list',
        items: [
          {
            season_1: [
              {
                id: 'pilot',
                title: 'The Pilot',
                season: 1,
                episode: 1,
                description: 'The crew arrives at the station.',
                character_tags: ['Commander'],
                image: { src: '/pilot.jpg', alt: 'The station crew' },
                link: 'https://example.com/pilot',
              },
            ],
          },
        ],
      },
    ]);

    expect(
      screen.getByRole('heading', { level: 3, name: 'The Pilot' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('The crew arrives at the station.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /imdb/i })).toHaveAttribute(
      'href',
      'https://example.com/pilot',
    );
  });

  it('renders image gallery controls with descriptive labels', async () => {
    await renderContent([
      {
        id: 'gallery',
        title: 'Gallery',
        type: 'image-gallery',
        items: [{ src: '/station.jpg', alt: 'Station exterior' }],
      },
    ]);

    expect(
      screen.getByRole('button', { name: 'View full image: Station exterior' }),
    ).toBeInTheDocument();
  });

  it('omits the IMDb link when an episode has no link', async () => {
    await renderContent([
      {
        id: 'episodes',
        title: 'Episodes',
        type: 'episode-list',
        items: [
          {
            season_1: [
              {
                id: 'pilot',
                title: 'The Pilot',
                season: 1,
                episode: 1,
                description: 'The crew arrives at the station.',
                character_tags: [],
                image: { src: '/pilot.jpg', alt: 'The station crew' },
              },
            ],
          },
        ],
      },
    ]);

    expect(
      screen.getByRole('heading', { level: 3, name: 'The Pilot' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /imdb/i }),
    ).not.toBeInTheDocument();
  });

  it('renders safely when there is no content', async () => {
    await renderContent([]);

    expect(
      screen.queryByRole('heading', { level: 3, name: 'The Pilot' }),
    ).not.toBeInTheDocument();
  });
});
