import * as React from 'react';
import { cn } from '../../../lib/utils';
import { Footer } from '../footer';
import type { ShrineCharaterDetailProps } from '@packages/general-components/src/components/types.ts';
import { ShrineHeader } from './components/shrine-header';
import { CharacterContent } from './components/character-content';

function ShrineDetailCharacter({
  character,
  shrineSlug,
  className,
  ...props
}: ShrineCharaterDetailProps) {
  const contentNavRef = React.useRef<HTMLDivElement | null>(null);
  return (
    <div
      data-component="shrine-detail-character"
      className={cn(className)}
      {...props}
    >
      <ShrineHeader
        shrineSlug={shrineSlug}
        type="character"
        characterName={character.name}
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
