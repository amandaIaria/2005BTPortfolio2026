import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { Footer } from './footer';
import { Breadcrumb } from './breadcrumb';
import { StickySideNav } from './sticky-side-nav';
import { ImageModal } from '../image-modal';
import type { ShrineCharacterProps } from '@packages/general-components/src/components/types.ts';
import { PortfolioImage } from '../atoms/portfolio-image';

function ShrineDetailCharacter({ shrine, className, ...props }: ShrineCharacterProps) {
  const { t } = useTranslation();
  const contentNavRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <div data-component="shrine-detail-character" className={cn(className)} {...props}>
      <header className="bg-black dark:bg-(--surface) pt-22 md:pt-20 relative block mb-10 md:h-150 md:mb-25">
        <div className="flex">
          <div className="flex-1/2">
            <div className="max-w-300  px-4 md:px-0 mx-auto w-full mb-0 md:-mb-17">
              <Breadcrumb href="/shrines-detail" label={t('shrines.detail.backLink')} />
            </div>
          </div>
          <div className="flex-1/2"></div>
        </div>
      </header>


      <Footer />
    </div>
  );
}

export { ShrineDetailCharacter };
