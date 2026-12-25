import '@testing-library/jest-dom/vitest';
// import { expect } from 'vitest'
// import * as matchers from '@testing-library/jest-dom/matchers'

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

vi.stubGlobal(
  'IntersectionObserver',
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

vi.stubGlobal(
  'ResizeObserver',
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

const storedValues = new Map<string, string>();

vi.stubGlobal('localStorage', {
  clear: () => storedValues.clear(),
  getItem: (key: string) => storedValues.get(key) ?? null,
  key: (index: number) => [...storedValues.keys()][index] ?? null,
  removeItem: (key: string) => storedValues.delete(key),
  setItem: (key: string, value: string) => storedValues.set(key, String(value)),
  get length() {
    return storedValues.size;
  },
});

Object.defineProperty(Element.prototype, 'animate', {
  configurable: true,
  value: vi.fn(),
});

Object.defineProperty(Element.prototype, 'getAnimations', {
  configurable: true,
  value: vi.fn(() => []),
});
