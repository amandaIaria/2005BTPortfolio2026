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
import { describe, expect, it, vi } from 'vitest';

import { CaseStudyDetail } from '../src/components/modern/case-study-detail';
import { PageTransitionProvider } from '../src/components/page-transition/page-transition-provider';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock('../src/components/webgl-tentacle-wall', () => ({
  WebGLTentacleWall: () => <div aria-hidden="true" />,
}));

async function renderCaseStudy(children: ReactNode) {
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

describe('CaseStudyDetail', () => {
  it('renders the case study overview, outcomes, sections, and navigation links', async () => {
    await renderCaseStudy(
      <CaseStudyDetail
        caseStudy={{
          slug: 'community-platform',
          title: 'Community platform',
          description: 'A platform for local organizers.',
          image: { src: '/platform.jpg', alt: 'Community platform dashboard' },
          contributor: {
            name: 'Alex Morgan',
            role: 'Product designer',
            avatar: { src: '/alex.jpg', alt: 'Alex Morgan' },
          },
          overview: {
            label: 'Project overview',
            description: 'A focused redesign for community groups.',
            sector: 'Nonprofit',
            teamSize: '4 people',
            location: 'Boston',
          },
          problem: 'Organizers struggled to coordinate events.',
          approach: 'We simplified the event planning workflow.',
          outcomes: ['More event signups', 'Faster coordination'],
          content: [
            {
              id: 'research',
              title: 'Research',
              copy: 'We interviewed organizers about their needs.',
            },
          ],
        }}
      />,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Community platform' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Project overview')).toBeInTheDocument();
    expect(screen.getByText('Nonprofit')).toBeInTheDocument();
    expect(
      screen.getByText('Organizers struggled to coordinate events.'),
    ).toBeInTheDocument();
    expect(screen.getByText('More event signups')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Research' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /caseStudies\.detail\.backLink/i }),
    ).toHaveAttribute('href', '/case-studies');
    expect(screen.getByRole('link', { name: 'Research' })).toHaveAttribute(
      'href',
      '#research',
    );
  });
});
