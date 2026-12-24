import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useAvoidOverlap } from '../src/hooks/use-avoid-overlap';

describe('useAvoidOverlap', () => {
  it('adds padding to keep a target clear of a right-side obstacle', () => {
    const obstacle = document.createElement('div');
    const target = document.createElement('div');
    vi.spyOn(obstacle, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(80, 20, 20, 30),
    );
    vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, 0, 100, 100),
    );

    const obstacleRef = { current: obstacle };
    const targetRefs = [{ current: target }];

    const { unmount } = renderHook(() =>
      useAvoidOverlap(obstacleRef, targetRefs, { mode: 'padding' }),
    );

    expect(target.style.paddingRight).toBe('32px');
    expect(target.style.clipPath).toBe('');

    unmount();

    expect(target.style.paddingRight).toBe('');
  });

  it('clips the target around the obstacle in clip-path mode', () => {
    const obstacle = document.createElement('div');
    const target = document.createElement('div');
    vi.spyOn(obstacle, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(80, 40, 20, 20),
    );
    vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, 0, 100, 100),
    );

    renderHook(() =>
      useAvoidOverlap({ current: obstacle }, [{ current: target }], { gap: 0 }),
    );

    expect(target.style.clipPath).toContain('80% 40%');
  });

  it('clears overlap styles when the target does not overlap vertically', () => {
    const obstacle = document.createElement('div');
    const target = document.createElement('div');
    target.style.clipPath = 'polygon(0 0, 100% 0, 0 100%)';
    target.style.paddingRight = '24px';
    vi.spyOn(obstacle, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(80, 150, 20, 20),
    );
    vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, 0, 100, 100),
    );

    renderHook(() =>
      useAvoidOverlap({ current: obstacle }, [{ current: target }], {
        mode: 'padding',
      }),
    );

    expect(target.style.clipPath).toBe('');
    expect(target.style.paddingRight).toBe('');
  });
});
