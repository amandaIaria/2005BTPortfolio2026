import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '../src/components/ui/navigation-menu';

describe('NavigationMenu', () => {
  it('opens a menu item and displays its link', async () => {
    render(
      <NavigationMenu viewport={false}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Explore</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/projects">Projects</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    );

    const trigger = screen.getByRole('button', { name: 'Explore' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);

    expect(
      await screen.findByRole('link', { name: 'Projects' }),
    ).toHaveAttribute('href', '/projects');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });
});
