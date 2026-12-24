import { createFileRoute } from '@tanstack/react-router';
import { ModernShrineCharactersPage } from '@modern/feature';

export const Route = createFileRoute(
  '/_app/shrines/$slug/character/',
)({
  component: ModernShrineCharactersPage,
});