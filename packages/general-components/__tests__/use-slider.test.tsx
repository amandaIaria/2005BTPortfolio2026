import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useSlider } from '../src/hooks/use-slider';

describe('useSlider', () => {
  it('moves next and previous through the slides', () => {
    const { result } = renderHook(() =>
      useSlider({ count: 3, initialIndex: 1 }),
    );

    act(() => result.current.next());
    expect(result.current.index).toBe(2);
    expect(result.current.direction).toBe(1);

    act(() => result.current.onTransitionSettled());
    act(() => result.current.prev());
    expect(result.current.index).toBe(1);
    expect(result.current.direction).toBe(-1);
  });

  it('wraps at the first and last slides when looping', () => {
    const { result } = renderHook(() =>
      useSlider({ count: 3, initialIndex: 2 }),
    );

    act(() => result.current.next());
    expect(result.current.index).toBe(0);
    expect(result.current.isFirst).toBe(true);

    act(() => result.current.onTransitionSettled());
    act(() => result.current.prev());
    expect(result.current.index).toBe(2);
    expect(result.current.isLast).toBe(true);
  });

  it('stays at the first and last slides when looping is disabled', () => {
    const { result } = renderHook(() => useSlider({ count: 3, loop: false }));

    act(() => result.current.prev());
    expect(result.current.index).toBe(0);
    expect(result.current.isFirst).toBe(true);

    act(() => result.current.onTransitionSettled());
    act(() => result.current.goTo(2));
    expect(result.current.index).toBe(2);
    expect(result.current.isLast).toBe(true);

    act(() => result.current.onTransitionSettled());
    act(() => result.current.next());
    expect(result.current.index).toBe(2);
  });

  it('goes to valid indices and ignores invalid or current targets', () => {
    const { result } = renderHook(() =>
      useSlider({ count: 3, initialIndex: 1 }),
    );

    act(() => result.current.goTo(2));
    expect(result.current.index).toBe(2);
    expect(result.current.direction).toBe(1);
    expect(result.current.isTransitioning).toBe(true);

    act(() => result.current.onTransitionSettled());
    act(() => result.current.goTo(0));
    expect(result.current.index).toBe(0);
    expect(result.current.direction).toBe(-1);

    act(() => result.current.onTransitionSettled());
    act(() => result.current.goTo(0));
    act(() => result.current.goTo(-1));
    act(() => result.current.goTo(3));
    expect(result.current.index).toBe(0);
    expect(result.current.isTransitioning).toBe(false);
  });

  it('locks navigation until the current transition settles', () => {
    const { result } = renderHook(() => useSlider({ count: 3 }));

    act(() => result.current.next());
    expect(result.current.index).toBe(1);
    expect(result.current.isTransitioning).toBe(true);

    act(() => result.current.prev());
    expect(result.current.index).toBe(1);

    act(() => result.current.onTransitionSettled());
    act(() => result.current.next());
    expect(result.current.index).toBe(2);
  });
});
