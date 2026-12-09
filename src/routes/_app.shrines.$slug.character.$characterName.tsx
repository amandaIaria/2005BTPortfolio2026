import { createFileRoute } from '@tanstack/react-router';
import { ModernShrineDetailCharacterPage } from '@modern/feature';

export const Route = createFileRoute(
  '/_app/shrines/$slug/character/$characterName',
)({
  component: ModernShrineDetailCharacterPage,
});