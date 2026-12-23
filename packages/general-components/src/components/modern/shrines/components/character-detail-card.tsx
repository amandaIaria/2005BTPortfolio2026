import { PortfolioImage } from '../../../atoms/portfolio-image';
import type { CharacterCardProps } from '../../../types';
import { PortfolioButton } from '../../../atoms/portfolio-button';
import { InternalTransitionLink } from '../../../page-transition/internal-transition-link';
import { cn } from '@/lib/utils';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { useLayoutEffect, useRef, useState } from 'react';
import { renderAccentMarkup } from '@/lib/render-accent-markup';

function CharacterDetailCard({
  link,
  name,
  cardImage,
  quote,
  content,
  length
}: CharacterCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [align, setAlign] = useState<'left' | 'right'>('left');

  useLayoutEffect(() => {
    const card = cardRef.current;
    const container = card?.parentElement;

    if (!card || !container) return;

    const updateAlign = () => {
      const cardRect = card.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const containerCenter = containerRect.left + containerRect.width / 2;
      const nextAlign = cardCenter > containerCenter ? 'right' : 'left';

      setAlign((currentAlign) =>
        currentAlign === nextAlign ? currentAlign : nextAlign,
      );
    };

    updateAlign();

    const observer = new ResizeObserver(updateAlign);
    observer.observe(container);
    observer.observe(card);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={cn(
        'w-[calc(100%-16px)] group relative h-100 hover:z-20 focus-within:z-20 basis-1/6 shrink-1',
        {
          "grow-0": length >= 6,
          "grow": length < 6,
        }
      )}
      data-component="character-detail-card"
    >
      <div className="relative h-full w-full">
        <div className="z-4 transition-opacity duration-200 group-hover:opacity-0 group-focus-within:opacity-0">
          <PortfolioImage
            imageClasses="h-full w-full object-cover object-center cursor-pointer"
            cn="h-100 w-full overflow-hidden bg-(--surface) pt-7 pb-10 cursor-pointer absolute z-4 top-0 left-0"
            image={{
              src: cardImage.src,
              alt: cardImage.alt,
            }}
          />
        </div>

        <div
          className={cn(
            'pointer-events-none relative top-0 z-5 h-100 border-2 bg-background opacity-0 transition-opacity w-0 duration-200 group-hover:pointer-events-auto group-hover:opacity-100 group-hover:w-200 group-focus-within:pointer-events-auto group-focus-within:opacity-100',
            align === 'right' ? 'right-0' : 'left-0',
          )}
        >
          <div className="flex gap-4 h-full w-full">
            {align === 'left' && (
              <PortfolioImage
                imageClasses="h-full w-full object-cover object-center"
                cn="h-full w-full basis-[350px] overflow-hidden bg-(--surface)"
                image={{
                  src: cardImage.src,
                  alt: cardImage.alt,
                }}
              />
            )}
            <div className="basis-[440px]">
              <div className="grid gap-4 h-full grid-rows-[auto,1fr]  w-full grid-cols-1 py-4">
                <div className="grid grid-rows-[auto_auto_auto_1fr] gap-4">
                  <div
                    className={cn(
                      'text-[60px] font-bold mix-blend-difference text-background leading-[1]',
                      {
                        'text-right -mr-20': align === 'right',
                        'text-left -ml-20': align === 'left',
                      },
                    )}
                  >
                    {renderAccentMarkup(name)}
                  </div>
                  <div className="strip-background text-accent h-[40px] basis-[40px] w-full" />
                  <div className={cn("pr-4",{
                        'text-right pl-4': align === 'right',
                        'text-left': align === 'left',
                      })}>{quote}</div>

                  {(content.length !== 0 && link) && (
                    <div className={cn("w-full h-full flex items-end px-4", 
                      {
                        'justify-start': align === 'right',
                        'justify-end': align === 'left',
                      })}>
                      <PortfolioButton asChild size="sm" variant="link" className="text-foreground text-xl group/profile-link cursor-pointer font-bold flex gap-4 items-center">
                        <InternalTransitionLink href={link.href}>
                          <span>To Profile</span>
                          <ArrowRightIcon 
                            weight="bold"
                            aria-hidden="true"
                            className="text-accent w-6 h-6  z-2 group-hover/profile-link:translate-x-2 transition-transform ease-in-out duration-300" />
                        </InternalTransitionLink>
                      </PortfolioButton>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {align === 'right' && (
              <PortfolioImage
                imageClasses="h-full w-full object-cover object-center"
                cn="h-full w-full basis-[350px] overflow-hidden bg-(--surface)"
                image={{
                  src: cardImage.src,
                  alt: cardImage.alt,
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export { CharacterDetailCard };
