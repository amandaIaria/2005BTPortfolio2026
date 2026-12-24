import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CassetteCarousel } from '../src/components/2005/cassette-carousel';

describe('CassetteCarousel', () => {
  it('opens a slide with its modal title and content', () => {
    render(
      <CassetteCarousel
        slides={[
          {
            id: 'side-a',
            label: 'Side A',
            sublabel: 'Indie favorites',
            modalTitle: 'The first mixtape',
            modalContent: <p>Listen to the full track list.</p>,
          },
        ]}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /side a/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'The first mixtape' }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('dialog')).getByText('Indie favorites'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Listen to the full track list.'),
    ).toBeInTheDocument();
  });

  it('uses the slide label and fallback message when optional modal content is absent', () => {
    render(<CassetteCarousel slides={[{ id: 'side-b', label: 'Side B' }]} />);

    fireEvent.click(screen.getByRole('button', { name: 'Side B' }));

    expect(screen.getByRole('heading', { name: 'Side B' })).toBeInTheDocument();
    expect(
      screen.getByText('No content provided for this tape.'),
    ).toBeInTheDocument();
  });
});
