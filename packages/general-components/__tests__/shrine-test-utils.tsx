import { render } from '@testing-library/react';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from '@tanstack/react-router';
import type { ReactNode } from 'react';

import { PageTransitionProvider } from '../src/components/page-transition/page-transition-provider';

export async function renderWithPageTransition(children: ReactNode) {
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
