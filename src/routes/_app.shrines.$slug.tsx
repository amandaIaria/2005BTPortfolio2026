import { createFileRoute, Outlet } from '@tanstack/react-router';

function ShrineSlugLayout() {
  return <Outlet />;
}

export const Route = createFileRoute('/_app/shrines/$slug')({
  component: ShrineSlugLayout,
});