import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../lib/utils';
import { Footer } from '../footer';
import { Breadcrumb } from '../breadcrumb';
import { StickySideNav } from '../sticky-side-nav';
import { ImageModal } from '../../image-modal';
import type { ShrineCharaterDetailProps } from '@packages/general-components/src/components/types.ts';
import { PortfolioImage } from '../../atoms/portfolio-image';
import { ShrineHeader } from './components/shrine-header';
import { CharacterContent } from './components/character-content';

function ShrineDetailCharacter({
  character,
  className,
  ...props
}: ShrineCharaterDetailProps) {
  const { t } = useTranslation();
  const contentNavRef = React.useRef<HTMLDivElement | null>(null);
  return (
    <div
      data-component="shrine-detail-character"
      className={cn(className)}
      {...props}
    >
      <ShrineHeader
        characterName={character.name}
        name={''}
        image={character.image}
        quote={character.quote}
        series={character.series}
      />
      
      <CharacterContent content={character.content} />
      
      <Footer />
    </div>
  );
}

export { ShrineDetailCharacter };
