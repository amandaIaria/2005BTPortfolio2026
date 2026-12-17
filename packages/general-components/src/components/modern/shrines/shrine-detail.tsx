import { useTranslation } from 'react-i18next';
import { cn } from '../../../lib/utils';
import { Footer } from '../footer';
import type { ShrineDetailProps } from '@packages/general-components/src/components/types.ts';
import { ShrineHeader } from './components/shrine-header';
import { DetailContent } from './components/detail-content';

function ShrineDetail({ shrine, className, ...props }: ShrineDetailProps) {
  const { t } = useTranslation();
  // const contentNavRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <div data-component="shrine-detail" className={cn(className)} {...props}>
       <ShrineHeader
              type="series"
              image={shrine.image}
              quote={shrine.description}
              series={shrine.title}
            />

      <DetailContent shrine={shrine} />

      <Footer />
    </div>
  );
}

export { ShrineDetail };
