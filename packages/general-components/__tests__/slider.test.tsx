import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from '@tanstack/react-router';
import { describe, expect, it, vi } from 'vitest';
import { MotionConfig } from 'motion/react';

import { PageTransitionProvider } from '../src/components/page-transition/page-transition-provider';
import { Slider } from '../src/components/slider';

const slides = [
  {
    left: { image: { src: '/first.jpg', alt: 'First project image' } },
    right: {
      title: 'First project',
      description: 'Details for the first project.',
      list: ['First feature'],
      link: { url: 'https://example.com/first', copy: 'View first project' },
      company: 'First Company',
      tags: ['Design'],
    },
  },
  {
    left: { image: { src: '/second.jpg', alt: 'Second project image' } },
    right: {
      title: 'Second project',
      description: 'Details for the second project.',
      list: ['Second feature'],
      link: { url: 'https://example.com/second', copy: 'View second project' },
      company: 'Second Company',
      tags: ['Development'],
    },
  },
];

interface RenderSliderOptions {
  initialIndex?: number;
  loop?: boolean;
  onSlideChange?: (index: number) => void;
}

async function renderSlider({
  initialIndex = 0,
  loop = true,
  onSlideChange,
}: RenderSliderOptions = {}) {
  function TestRoot() {
    return <Outlet />;
  }

  function TestPage() {
    return (
      <PageTransitionProvider>
        <MotionConfig reducedMotion="always">
          <Slider
            slides={slides}
            initialIndex={initialIndex}
            loop={loop}
            ariaLabel="Featured projects"
            onSlideChange={onSlideChange}
          />
        </MotionConfig>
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

describe('Slider', () => {
  it('renders the current slide and an accessible announcement', async () => {
    await renderSlider();

    expect(
      screen.getByRole('region', { name: 'Featured projects' }),
    ).toHaveAttribute('aria-roledescription', 'carousel');
    expect(
      screen.getByRole('heading', { name: 'First project' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Slide 1 of 2: First project')).toBeInTheDocument();
  });

  it('advances with the next button and reports the changed index', async () => {
    const onSlideChange = vi.fn();
    await renderSlider({ onSlideChange });

    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));

    expect(
      await screen.findByRole('heading', { name: 'Second project' }),
    ).toBeInTheDocument();
    expect(
      await screen.findByText('Slide 2 of 2: Second project'),
    ).toBeInTheDocument();
    await waitFor(() => expect(onSlideChange).toHaveBeenLastCalledWith(1));
  });

  it('navigates to a selected slide using pagination dots', async () => {
    await renderSlider();

    fireEvent.click(screen.getByRole('button', { name: 'Go to slide 2 of 2' }));

    expect(
      await screen.findByRole('heading', { name: 'Second project' }),
    ).toBeInTheDocument();
  });

  it('disables previous and next controls at non-looping boundaries', async () => {
    await renderSlider({ loop: false });

    const previous = screen.getByRole('button', { name: 'Previous slide' });
    const next = screen.getByRole('button', { name: 'Next slide' });

    expect(previous).toBeDisabled();
    expect(next).toBeEnabled();

    fireEvent.click(next);

    expect(
      await screen.findByRole('heading', { name: 'Second project' }),
    ).toBeInTheDocument();
    expect(next).toBeDisabled();
  });
});
