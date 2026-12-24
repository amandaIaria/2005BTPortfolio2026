import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SidebarOld } from '../src/components/2005/sidebar-old';
import { TooltipProvider } from '../src/components/ui/tooltip';

describe('SidebarOld', () => {
  it('renders the profile stats, social list, and playlist embed', () => {
    render(
      <TooltipProvider>
        <SidebarOld />
      </TooltipProvider>,
    );

    const sidebar = screen.getByRole('complementary');

    expect(within(sidebar).getByText('Stats')).toBeInTheDocument();
    expect(within(sidebar).getByText('Alex')).toBeInTheDocument();
    expect(within(sidebar).getByText('Socials')).toBeInTheDocument();
    expect(within(sidebar).getByText('GitHub')).toBeInTheDocument();
    expect(within(sidebar).getByTitle('YouTube video player')).toHaveAttribute(
      'src',
      'https://www.youtube.com/embed/vteCosE9qnM?autoplay=1',
    );
  });
});
