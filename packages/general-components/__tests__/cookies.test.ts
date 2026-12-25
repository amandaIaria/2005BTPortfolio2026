import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { getCookie, setCookie } from '../src/lib/cookies';

const cookieName = 'general-components-test-cookie';

function clearTestCookie() {
  document.cookie = `${cookieName}=; Max-Age=0; path=/`;
}

describe('cookie utilities', () => {
  beforeEach(clearTestCookie);
  afterEach(clearTestCookie);

  it('retrieves a cookie by name', () => {
    document.cookie = `${cookieName}=stored-value; path=/`;

    expect(getCookie(cookieName)).toBe('stored-value');
  });

  it('returns undefined when the cookie is missing', () => {
    expect(getCookie(cookieName)).toBeUndefined();
  });

  it('sets a cookie with the requested value', () => {
    setCookie(cookieName, 'new-value', 3);

    expect(document.cookie).toContain(`${cookieName}=new-value`);
  });

  it('safely handles calls without a document', () => {
    const documentDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      'document',
    );

    try {
      Object.defineProperty(globalThis, 'document', {
        configurable: true,
        value: undefined,
      });

      expect(getCookie(cookieName)).toBeUndefined();
      expect(() => setCookie(cookieName, 'new-value', 3)).not.toThrow();
    } finally {
      if (documentDescriptor) {
        Object.defineProperty(globalThis, 'document', documentDescriptor);
      }
    }
  });
});
