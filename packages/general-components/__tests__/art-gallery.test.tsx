import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ArtGallery } from '../src/components/modern/art-gallery';

describe('ArtGallery', () => {
  it('renders artwork titles and descriptive image alternatives', () => {
    render(<ArtGallery />);

    expect(screen.getByText('Evil Sam')).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'Vampire woman with blood on her mouth gripping a man by the throat',
      }),
    ).toBeInTheDocument();
  });
});
