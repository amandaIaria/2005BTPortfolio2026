import { describe, expect, it } from 'vitest';

import { cn, componentName } from '../src/lib/utils';

describe('class and component name utilities', () => {
  it('merges conflicting Tailwind classes and conditional classes', () => {
    expect(
      cn('px-2 py-1', false && 'hidden', ['px-4', { 'font-bold': true }]),
    ).toBe('py-1 px-4 font-bold');
  });

  it('converts a component name to kebab case', () => {
    expect(componentName({ name: 'ModernShrineCard' })).toBe(
      'modern-shrine-card',
    );
  });
});
