import { createFileRoute, notFound } from '@tanstack/react-router';
import { ModernShrineDetailPage } from '@modern/feature';
import type { ShrineItemProps } from '@general/components';
import json from '@json/data/json/shrines.json';

export const Route = createFileRoute('/_app/shrines/$slug/')({
  loader: ({ params }) => {
    const shrine = Object.values(
      json['shrine-pages'] as Record<string, ShrineItemProps>,
    ).find((page) => page.slug === params.slug);

    if (!shrine) throw notFound();

    return { shrine };
  },
  component: ShrineDetailRoute,
});

function ShrineDetailRoute() {
  const { shrine } = Route.useLoaderData();
  return <ModernShrineDetailPage shrine={shrine} />;
}
