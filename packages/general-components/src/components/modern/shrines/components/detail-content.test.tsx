import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { CopyWithImages } from './detail-content';

vi.mock('../../../atoms/portfolio-image', () => ({
  PortfolioImage: ({ image }: { image: { src: string; alt: string } }) => (
    <img src={image.src} alt={image.alt} />
  ),
}));

afterEach(cleanup);

describe('CopyWithImages', () => {
  it('places each season image at its corresponding marker', () => {
    const { container } = render(
      <CopyWithImages
        copy="<p>First section</p><__IMAGE__><p>Second section</p><__IMAGE__><p>Third section</p>"
        images={[
          { src: '/first.jpg', alt: 'First season image' },
          { src: '/second.jpg', alt: 'Second season image' },
        ]}
      />,
    );

    const content = container.firstElementChild;
    const orderedContent = Array.from(content?.children ?? []).map((child) =>
      child.tagName === 'IMG' ? child.getAttribute('alt') : child.textContent,
    );

    expect(orderedContent).toEqual([
      'First section',
      'First season image',
      'Second section',
      'Second season image',
      'Third section',
    ]);
  });

  it('renders multiple images at one marker and skips missing image paths', () => {
    render(
      <CopyWithImages
        copy="<p>Season summary</p><__IMAGE__><p>More details</p>"
        images={[
          { src: '/first.jpg', alt: 'Available image' },
          { src: '', alt: 'Image with missing path' },
          { src: '/third.jpg', alt: 'Another available image' },
        ]}
      />,
    );

    expect(
      screen.getAllByRole('img').map((image) => image.getAttribute('alt')),
    ).toEqual(['Available image', 'Another available image']);
  });

  it('continues to render a single image object', () => {
    render(
      <CopyWithImages
        copy="<p>Season summary</p><__IMAGE__>"
        images={{ src: '/season.jpg', alt: 'Season image' }}
      />,
    );

    expect(screen.getByRole('img').getAttribute('alt')).toBe('Season image');
  });
});
