import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useActiveSection } from '../src/hooks/use-active-section';

const observers: MockIntersectionObserver[] = [];

class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin = '';
  readonly thresholds: ReadonlyArray<number> = [];
  readonly observed: Element[] = [];

  constructor(private readonly callback: IntersectionObserverCallback) {
    observers.push(this);
  }

  observe(target: Element) {
    this.observed.push(target);
  }

  unobserve() {}

  disconnect = vi.fn();

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  trigger(entries: IntersectionObserverEntry[]) {
    this.callback(entries, this);
  }
}

function makeEntry(
  target: Element,
  top: number,
  isIntersecting = true,
): IntersectionObserverEntry {
  const rect = new DOMRect(0, top, 10, 10);

  return {
    boundingClientRect: rect,
    intersectionRatio: isIntersecting ? 1 : 0,
    intersectionRect: rect,
    isIntersecting,
    rootBounds: null,
    target,
    time: 0,
  };
}

describe('useActiveSection', () => {
  beforeEach(() => {
    observers.length = 0;
    document.body.replaceChildren();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('selects the topmost intersecting section', () => {
    const intro = document.createElement('section');
    intro.id = 'intro';
    const history = document.createElement('section');
    history.id = 'history';
    document.body.append(intro, history);

    const ids = ['intro', 'history'];
    const { result } = renderHook(() => useActiveSection(ids));
    const observer = observers[0];

    expect(observer).toBeDefined();
    expect(observer?.observed).toEqual([intro, history]);

    act(() => {
      observer?.trigger([
        makeEntry(intro, 30),
        makeEntry(history, 10),
        makeEntry(intro, 0, false),
      ]);
    });

    expect(result.current).toBe('history');
  });

  it('does not create an observer for an empty ID list', () => {
    const { result } = renderHook(() => useActiveSection([]));

    expect(result.current).toBeNull();
    expect(observers).toHaveLength(0);
  });

  it('disconnects its observer when unmounted', () => {
    const section = document.createElement('section');
    section.id = 'intro';
    document.body.append(section);

    const { unmount } = renderHook(() => useActiveSection(['intro']));
    const observer = observers[0];

    expect(observer).toBeDefined();
    unmount();

    expect(observer?.disconnect).toHaveBeenCalledTimes(1);
  });
});
