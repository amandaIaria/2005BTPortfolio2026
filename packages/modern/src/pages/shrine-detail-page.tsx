import { Container, ShrineDetail } from '@general/components';
import type { ShrineItemProps } from '@general/components';

interface ModernShrineDetailPageProps {
  readonly shrine: ShrineItemProps;
}

function ModernShrineDetailPage({ shrine }: ModernShrineDetailPageProps) {
  return (
    <Container
      data-component="modern-shrine-detail-page"
      className="bg-background"
    >
      <ShrineDetail shrine={shrine} />
    </Container>
  );
}

export { ModernShrineDetailPage };
