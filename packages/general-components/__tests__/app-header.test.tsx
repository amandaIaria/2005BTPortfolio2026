import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AppHeader } from '../src/components/app-header';

describe('AppHeader', () => {
  beforeEach(() => {
    document.documentElement.className = '';
    document.documentElement.removeAttribute('data-theme');
  });

  it('reports theme selection and requests navigation', () => {
    const onThemeVariantChange = vi.fn();
    const navigate = vi.fn();

    render(
      <AppHeader
        onThemeVariantChange={onThemeVariantChange}
        navigate={navigate}
      >
        Portfolio
      </AppHeader>,
    );

    const themeSwitch = screen.getByRole('switch', {
      name: 'Switch between 2005 and modern theme',
    });

    expect(screen.getByText('Portfolio')).toBeInTheDocument();
    expect(themeSwitch).toHaveAttribute('aria-checked', 'false');

    fireEvent.click(themeSwitch);

    expect(onThemeVariantChange).toHaveBeenCalledWith('modern');
    expect(navigate).toHaveBeenCalledWith('/');
    expect(themeSwitch).toHaveAttribute('aria-checked', 'true');
  });

  it('updates the color mode and document theme', () => {
    const onColorModeChange = vi.fn();
    render(<AppHeader onColorModeChange={onColorModeChange} />);

    const colorSwitch = screen.getByRole('switch', {
      name: 'Switch between light and dark mode',
    });

    fireEvent.click(colorSwitch);

    expect(onColorModeChange).toHaveBeenCalledWith('dark');
    expect(document.documentElement).toHaveClass('dark');
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(colorSwitch).toHaveAttribute('aria-checked', 'true');
  });
});
