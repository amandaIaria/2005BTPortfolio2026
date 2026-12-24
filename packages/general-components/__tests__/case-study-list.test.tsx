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

import { CaseStudyList } from '../src/components/modern/case-study-list';
import { PageTransitionProvider } from '../src/components/page-transition/page-transition-provider';

async function renderCaseStudies(children: ReactNode) {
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

describe('CaseStudyList', () => {
  it('renders each study with its image, description, and detail link', async () => {
    await renderCaseStudies(
      <CaseStudyList
        caseStudies={[
          {
            slug: 'accessibility-review',
            title: 'Accessibility review',
            description: 'Improving access across the product.',
            image: {
              src: '/case-study.jpg',
              alt: 'Accessibility review cover',
            },
            link: { copy: 'Read the case study' },
          },
        ]}
      />,
    );

    expect(
      screen.getByRole('heading', { name: 'Accessibility review' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Accessibility review cover' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Improving access across the product.'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Read the case study' }),
    ).toHaveAttribute('href', '/case-studies/accessibility-review');
  });
});
