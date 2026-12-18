import { cn } from '../../../lib/utils';
import { Footer } from '../footer';
import type { ShrineDetailProps } from '@packages/general-components/src/components/types.ts';
import { ShrineHeader } from './components/shrine-header';
import { DetailContent } from './components/detail-content';

function ShrineDetail({ shrine, className, ...props }: ShrineDetailProps) {
  return (
    <div data-component="shrine-detail" className={cn(className)} {...props}>
      <ShrineHeader
        shrineSlug={shrine.slug}
        type="series"
        image={shrine.image}
        quote={shrine.description}
        series={shrine.title}
      />

      <DetailContent
        shrine={{
          ...shrine,
          content:
            shrine.content?.map((block) => ({
              ...block,
              image: block.image!,
            })) ?? [],
          gallery: shrine.gallery ?? [],
          characters: shrine.characters ?? [],
        }}
      />

      <Footer />
    </div>
  );
}

export { ShrineDetail };
