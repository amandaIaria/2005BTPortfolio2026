import { Container, ShrineDetailCharacter } from '@general/components';
import json from '@json/data/json/shrines.json';
import { notFound, useParams } from '@tanstack/react-router';
import type { ShrineItemProps } from '@general/components';

function ModernShrineDetailCharacterPage() {
  const { slug } = useParams({ from: '/_app/shrines/$slug' });
  const {characterName} = useParams({ from: '/_app/shrines/$slug/$characterName'});
  const character = Object.values(
    json['shrine-pages']['stargate']['characters'] as Record<string, ShrineItemProps>,
  ).find((page) => page.characterName === characterName);

  if (!character) {
    throw notFound();
  }

  return (
    <Container
      data-component="modern-shrine-detail-character-page-blah"
      className="bg-background"
    >
      {/* <ShrineDetailCharacter character={character} /> */}
    </Container>
  );
}

export { ModernShrineDetailCharacterPage };
