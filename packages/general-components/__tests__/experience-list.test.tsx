import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ExperienceList } from '../src/components/modern/experience-list';

describe('ExperienceList', () => {
  it('renders experience details, ordinal, and tags', () => {
    render(
      <ExperienceList
        experiences={[
          {
            title: 'Frontend Developer',
            company: 'Example Studio',
            years: '2022–2025',
            type: 'Full-time',
            tags: ['React', 'Accessibility'],
            summary: 'Built accessible product experiences.',
          },
        ]}
      />,
    );

    expect(
      screen.getByRole('heading', { name: 'Frontend Developer' }),
    ).toBeInTheDocument();
    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByText(/Example Studio/)).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('Accessibility')).toBeInTheDocument();
    expect(
      screen.getByText('Built accessible product experiences.'),
    ).toBeInTheDocument();
  });
});
