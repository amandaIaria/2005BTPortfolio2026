import { Container, ShrineDetailCharacter } from '@general/components';
import json from '@json/data/json/shrine-test.json';
import { notFound, useParams } from '@tanstack/react-router';
import type {
  ShrineItemProps,
} from '@general/components';

export function ModernShrineCharactersPage () {
const { slug } = useParams({
  from: '/_app/shrines/$slug/characters/',
});

const shrine = Object.values(
  json['shrine-pages'] as Record<string, ShrineItemProps>,
).find((page) => page.slug === slug);

if (!shrine) {
  throw notFound();
}

const characters = shrine.characters ?? [];
    return <></>
}