import { Container, ShrineDetailCharacter } from '@general/components';
import json from '@json/data/json/shrine-test.json';
import { notFound, useParams } from '@tanstack/react-router';
import type { ShrineItemProps } from '@general/components';

function ModernShrineDetailCharacterPage() {
  const { slug, characterName } = useParams({
    from: '/_app/shrines/$slug/character/$characterName',
  });

  const shrine = Object.values(
    json['shrine-pages'] as Record<string, ShrineItemProps>,
  ).find((page) => page.slug === slug);

  if (!shrine) {
    throw notFound();
  }

  const character = shrine.characters?.find(
    (item) => item.id === characterName,
  );

  if (!character) {
    throw notFound();
  }

  return (
    <Container
      className="bg-background"
      data-component="shrine-detail-character-page"
    >
      <ShrineDetailCharacter character={character} shrineSlug={shrine.slug} />
    </Container>
  );
}

export { ModernShrineDetailCharacterPage };
