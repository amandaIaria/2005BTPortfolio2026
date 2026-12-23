import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { AnimatedFooter } from '../src/components/2005/animated-footer';
import { AnimatedTitle } from '../src/components/2005/animated-title';
import { TentacleFooter } from '../src/components/2005/tentacle-footer';

describe('AnimatedTitle', () => {
  it('renders its title and decorative underline', () => {
    const { container } = render(<AnimatedTitle>Featured work</AnimatedTitle>);

    expect(screen.getByText('Featured work')).toBeInTheDocument();
    expect(
      container.querySelector('[data-component="animated-title"] svg'),
    ).toBeInTheDocument();
  });
});

describe('AnimatedFooter', () => {
  it('renders supplied footer content instead of the default copyright', () => {
    render(
      <AnimatedFooter text="Fallback">
        <p>Get in touch</p>
      </AnimatedFooter>,
    );

    expect(screen.getByRole('contentinfo')).toHaveTextContent('Get in touch');
    expect(screen.queryByText('Fallback')).not.toBeInTheDocument();
  });
});

describe('TentacleFooter', () => {
  it('renders the requested number of animated tentacles and footer text', () => {
    const { container } = render(
      <TentacleFooter tentacleCount={3} text="Made with care" />,
    );

    expect(container.querySelectorAll('path.animated-tentacle')).toHaveLength(
      3,
    );
    expect(screen.getByText('Made with care')).toBeInTheDocument();
  });
});
