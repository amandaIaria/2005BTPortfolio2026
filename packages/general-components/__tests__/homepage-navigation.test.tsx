import { render, screen } from '@testing-library/react';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';

import { HomepageNavigation } from '../src/components/modern/homepage-navigation';
import { PageTransitionProvider } from '../src/components/page-transition/page-transition-provider';

async function renderNavigation(children: ReactNode) {
  function TestRoot() {
    return <Outlet />;
  }

  function TestPage() {
    return <PageTransitionProvider>{children}</PageTransitionProvider>;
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

describe('HomepageNavigation', () => {
  it('renders navigation entries with their destinations', async () => {
    await renderNavigation(
      <HomepageNavigation
        json={[
          {
            href: '/projects',
            label: 'Projects',
            icon: 'briefcase',
            color: 'var(--lagoon)',
          },
          {
            href: '/about',
            label: 'About',
            icon: 'user',
          },
        ]}
      />,
    );

    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'href',
      '/projects',
    );
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute(
      'href',
      '/about',
    );
  });
});
