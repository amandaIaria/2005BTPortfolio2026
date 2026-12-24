import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import {
  renderAccentMarkup,
  sanitizeSeriesMarkup,
} from '../src/lib/render-accent-markup';

describe('accent and series markup', () => {
  it('renders accent markup as a styled span and preserves surrounding text', () => {
    const { container } = render(
      <p>{renderAccentMarkup('Babylon <accent>Five</accent> station')}</p>,
    );

    expect(container.textContent).toBe('Babylon Five station');
    expect(screen.getByText('Five')).toHaveClass('text-accent');
  });

  it('preserves ordinary text without adding markup', () => {
    const { container } = render(<p>{renderAccentMarkup('Ordinary text')}</p>);

    expect(container.textContent).toBe('Ordinary text');
    expect(container.querySelector('span')).toBeNull();
  });

  it('converts accent tags and removes unsafe HTML from series markup', () => {
    const sanitized = sanitizeSeriesMarkup(
      '<p>Series <accent>One</accent></p><img src=x onerror="alert(1)"><script>alert(1)</script>',
    );

    expect(sanitized).toContain(
      '<p>Series <span class="text-accent">One</span></p>',
    );
    expect(sanitized).not.toMatch(/onerror|<script/i);
  });
});
