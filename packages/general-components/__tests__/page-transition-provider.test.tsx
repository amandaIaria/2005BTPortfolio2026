import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PageTransitionProvider } from '../src/components/page-transition/page-transition-provider';
import { usePageTransition } from '../src/components/page-transition/page-transition-context';

const motionMocks = vi.hoisted(() => ({
  animate: vi.fn(),
  useReducedMotion: vi.fn(() => false),
}));

vi.mock('motion/react', () => ({
  animate: motionMocks.animate,
  useMotionValue: (initial: number) => ({
    get: () => initial,
    set: vi.fn(),
  }),
  useReducedMotion: motionMocks.useReducedMotion,
}));

vi.mock('../src/components/page-transition/page-transition-overlay', () => ({
  PageTransitionOverlay: ({ active }: { active: boolean }) => (
    <div
      data-testid="transition-overlay"
      data-active={String(active)}
      aria-hidden={!active}
    />
  ),
}));

function TransitionControls() {
  const { startTransition, isTransitioning } = usePageTransition();

  function start(href: string) {
    startTransition({
      rect: new DOMRect(20, 10, 30, 40),
      href,
      backgroundColor: '#123456',
    });
  }

  return (
    <>
      <p>Transitioning: {String(isTransitioning)}</p>
      <button onClick={() => start('/destination')}>Start destination</button>
      <button onClick={() => start('/other')}>Start other</button>
    </>
  );
}

function HomePage() {
  return <TransitionControls />;
}

function DestinationPage({ children }: { children: ReactNode }) {
  return <p>{children}</p>;
}

async function renderTransitionApp() {
  function RootLayout() {
    return (
      <PageTransitionProvider>
        <Outlet />
      </PageTransitionProvider>
    );
  }

  const rootRoute = createRootRoute({ component: RootLayout });
  const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: HomePage,
  });
  const destinationRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/destination',
    component: () => <DestinationPage>Destination</DestinationPage>,
  });
  const otherRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/other',
    component: () => <DestinationPage>Other</DestinationPage>,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([homeRoute, destinationRoute, otherRoute]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });

  await router.load();
  const result = render(<RouterProvider router={router} />);

  return { ...result, router };
}

describe('PageTransitionProvider', () => {
  beforeEach(() => {
    motionMocks.animate.mockReset().mockResolvedValue(undefined);
    motionMocks.useReducedMotion.mockReturnValue(false);
    vi.stubGlobal('scrollTo', vi.fn());
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callback(0);
      return 0;
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('animates navigation and ignores additional transitions while running', async () => {
    let finishAnimation!: () => void;
    motionMocks.animate.mockReturnValue(
      new Promise<void>((resolve) => {
        finishAnimation = resolve;
      }),
    );

    const user = userEvent.setup();
    await renderTransitionApp();

    expect(screen.getByText('Transitioning: false')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Start destination' }));

    await waitFor(() => {
      expect(screen.getByTestId('transition-overlay')).toHaveAttribute(
        'data-active',
        'true',
      );
    });
    expect(motionMocks.animate).toHaveBeenCalledTimes(4);

    await user.click(screen.getByRole('button', { name: 'Start other' }));
    expect(motionMocks.animate).toHaveBeenCalledTimes(4);

    finishAnimation();

    expect(await screen.findByText('Destination')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByTestId('transition-overlay')).toHaveAttribute(
        'data-active',
        'false',
      );
    });
    expect(screen.queryByText('Other')).not.toBeInTheDocument();
  });

  it('navigates without animating when reduced motion is preferred', async () => {
    motionMocks.useReducedMotion.mockReturnValue(true);
    const user = userEvent.setup();

    await renderTransitionApp();
    await user.click(screen.getByRole('button', { name: 'Start destination' }));

    expect(await screen.findByText('Destination')).toBeInTheDocument();
    expect(motionMocks.animate).not.toHaveBeenCalled();
    expect(screen.getByTestId('transition-overlay')).toHaveAttribute(
      'data-active',
      'false',
    );
  });
});
