import { notFound, useParams } from '@tanstack/react-router';
import type { ShrineItemProps } from '@general/components';
import json from '@json/data/json/shrines.json';

function ModernShrineCharactersPage() {
  const { slug } = useParams({
    from: '/_app/shrines/$slug/character/',
  });
  const shrine = Object.values(
    json['shrine-pages'] as Record<string, ShrineItemProps>,
  ).find((page) => page.slug === slug);

  if (!shrine) throw notFound();

  return <div data-component="modern-shrine-characters-page" />;
}

export { ModernShrineCharactersPage };
