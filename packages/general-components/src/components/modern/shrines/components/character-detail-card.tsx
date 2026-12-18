import { PortfolioImage } from '../../../atoms/portfolio-image';
import type { CharacterCardProps } from '../../../types';
import { PortfolioButton } from '../../../atoms/portfolio-button';
import { InternalTransitionLink } from '../../../page-transition/internal-transition-link';

function CharacterDetailCard({
  link,
  name,
  cardImage,
  quote,
  align = 'left',
}: CharacterCardProps) {
  return (
    <div
      className="group relative h-100 w-full hover:z-20 focus-within:z-20"
      data-component="character-detail-card"
    >
      <div className="relative h-full w-full cursor-pointer">
        <div className="z-4 transition-opacity duration-200 group-hover:opacity-0 group-focus-within:opacity-0">
          <PortfolioImage
            imageClasses="h-full w-full object-cover object-center "
            cn="h-100 w-full overflow-hidden bg-(--surface) pt-7 pb-10 cursor-pointer absolute z-4 top-0 left-0"
            image={{
              src: cardImage.src,
              alt: cardImage.alt,
            }}
          />
        </div>

        <div className="pointer-events-none absolute left-0 top-0 z-5 h-100 w-[800px] border-2 bg-background opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
          <div className="flex gap-4 h-full">
            {align === "left" && <PortfolioImage
              imageClasses="h-full w-full object-cover object-center"
              cn="h-full w-full basis-[350px] overflow-hidden bg-(--surface)"
              image={{
                src: cardImage.src,
                alt: cardImage.alt,
              }}
            />}
            <div className="basis-[440px]">
              <div className="grid gap-4 h-full grid-rows-[auto, auto, auto, 1fr]  w-full grid-cols-1 py-4">
                <div className="text-[60px] font-bold mix-blend-difference text-background leading-[1] -ml-10">
                  {name}
                </div>
                <div className="strip-background text-accent h-[40px] w-full" />
                <div className="pr-4">{quote}</div>

                {link && (
                  <div className="w-full h-full items-end flex justify-end pr-4">
                    <PortfolioButton asChild size="sm" variant="link">
                      <InternalTransitionLink href={link.href}>
                        <span>To Profile</span>
                      </InternalTransitionLink>
                    </PortfolioButton>
                  </div>
                )}
              </div>
            </div>
            {align === "right" && <PortfolioImage
              imageClasses="h-full w-full object-cover object-center"
              cn="h-full w-full basis-[350px] overflow-hidden bg-(--surface)"
              image={{
                src: cardImage.src,
                alt: cardImage.alt,
              }}
            />}
          </div>
        </div>
      </div>
    </div>
  );
}

export { CharacterDetailCard };
