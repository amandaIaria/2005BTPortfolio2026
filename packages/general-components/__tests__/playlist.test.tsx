import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Playlist } from '../src/components/2005/playlist';

describe('Playlist', () => {
  it('renders tracks and keeps playback controls disabled until the player is ready', () => {
    render(
      <Playlist
        videos={[
          { id: 'track-one', title: 'First track' },
          { id: 'track-two', title: 'Second track' },
        ]}
      />,
    );

    expect(screen.getByText('Select a track')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /first track/i })).toBeDisabled();
    expect(
      screen.getByRole('button', { name: /second track/i }),
    ).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Play' })).toBeDisabled();
  });
});
