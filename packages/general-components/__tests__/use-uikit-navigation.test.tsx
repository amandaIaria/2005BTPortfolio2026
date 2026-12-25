import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useUIkitNavigation } from '../src/hooks/use-uikit-navigation';

describe('useUIkitNavigation', () => {
  it('collects section IDs and uses each heading or the ID as its title', async () => {
    const container = document.createElement('div');
    container.innerHTML = `
      <section id="introduction"><h2>Introduction</h2></section>
      <section id="details"><h3>Ignored heading level</h3></section>
      <section><h2>Section without an ID</h2></section>
    `;

    const { result } = renderHook(() =>
      useUIkitNavigation({ current: container }),
    );

    await waitFor(() => {
      expect(result.current.tocItems).toEqual([
        { id: 'introduction', title: 'Introduction' },
        { id: 'details', title: 'details' },
      ]);
    });

    expect(result.current.activeId).toBeNull();
  });

  it('returns an empty table of contents when the ref is empty', async () => {
    const { result } = renderHook(() => useUIkitNavigation({ current: null }));

    await waitFor(() => {
      expect(result.current.tocItems).toEqual([]);
    });

    expect(result.current.activeId).toBeNull();
  });
});
