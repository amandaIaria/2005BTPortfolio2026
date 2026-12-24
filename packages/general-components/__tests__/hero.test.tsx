import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Hero } from '../src/components/ui/hero';

describe('Hero', () => {
  it('renders its accessible title, image, and text content', () => {
    const { container } = render(
      <Hero
        image={{ src: '/hero.jpg', alt: 'Ocean at sunset' }}
        topText="Explore"
        bottomText="The coast"
        caption="A quiet place"
        heading="A coastal escape"
        hiddenH1="Amanda's portfolio"
        nameStatement="Amanda Iaria"
        startAnimation={false}
        className="custom-hero"
      />,
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: "Amanda's portfolio",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Ocean at sunset' }),
    ).toBeInTheDocument();
    expect(container.querySelector('[data-component="hero"]')).toHaveClass(
      'custom-hero',
    );
    expect(container.textContent).toContain('Explore');
    expect(container.textContent).toContain('The coast');
  });
});
