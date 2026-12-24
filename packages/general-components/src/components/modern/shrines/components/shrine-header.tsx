import { useTranslation } from 'react-i18next';
// import { cn } from '../../../../lib/utils';
import { Breadcrumb } from '../../breadcrumb';
import type { ShrineCharacterProps } from '@packages/general-components/src/components/types.ts';
import { PortfolioImage } from '../../../atoms/portfolio-image';
import { CircleIcon } from '@phosphor-icons/react';
import DOMPurify from 'dompurify';
import { renderAccentMarkup, sanitizeSeriesMarkup } from '@/lib/render-accent-markup';

export function ShrineHeader({
  shrineSlug,
  characterName,
  quote,
  series,
  className,
  image,
  type,
  ...props
}: ShrineCharacterProps) {
  const { t } = useTranslation();
  // const contentNavRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <header
      data-component="shrine-header"
      className="bg-black w-screen dark:bg-(--surface) pt-22 md:pt-20 relative block pb-10 z-9"
    >
      <div className="max-w-300  px-4 md:px-0 mx-auto w-full mb-0 ">
        <div className="flex gap-4">
          <div className="flex-1/2 flex gap-4 flex-col">
            <div className="">
              {type === 'character' 
                ?
                <Breadcrumb
                  href={`/shrines/${shrineSlug}`}
                  label={t('shrines.detail.backLink')}
                />
                :
                <Breadcrumb
                  href={`/shrines`}
                  label={t('shrines.detail.backLink')}
                />
              }
            </div>
            <div>
              <h1 className="uppercase text-white text-8xl font-bold">
                {type === 'character' && characterName ? (
                  <span>{renderAccentMarkup(characterName)}</span>
                ) : (
                  <span
                    dangerouslySetInnerHTML={{
                      __html: typeof series === 'string' ? sanitizeSeriesMarkup(series) : '',
                    }}
                  />
                )}
              </h1>
            </div>

            {type === 'character' && (
              <div className="flex gap-6 py-6">
                <div className="w-14.5 h-full block text-foreground strip-background"></div>

                <div className="text-white">
                  <p className="m-0 p-0">{quote}</p>
                </div>
              </div>
            )}

            {type === 'series' && (
              <div className="flex gap-6 py-6">
                <div className="w-14.5 h-full block text-accent strip-background"></div>

                <div className="text-white  font-black">
                  <p className="m-0 p-0 text-4xl">{quote}</p>
                </div>
              </div>
            )}

            {type === 'character' && (
              <div className="bg-foreground flex p-4 content-center w-full gap-4">
                <div className="basis-10">
                  <CircleIcon className="text-accent h-21 w-21" />
                </div>
                <div
                  className="text-background uppercase font-mono font-black leading-5 text-right flex flex-col justify-center text-[32px]"
                  dangerouslySetInnerHTML={{
                    __html: typeof series === 'string' ? sanitizeSeriesMarkup(series) : '',
                  }}
                />

                <div className="block text-accent strip-background w-full h-21"></div>
              </div>
            )}
          </div>
          <div className="flex-1/2 text-foreground">
            <div className="relative block w-full h-full">
              <div className="bg-accent inset-0 absolute z-1 m-10"></div>

              {type === 'character' && characterName && (
                <div className="top-1/2 left-0 right-0 bottom-1/2 absolute z-2">
                  <div className="text-white font-extrabold text-[87px] text-right uppercase leading-21.75">
                    {renderAccentMarkup(characterName)}
                  </div>
                </div>
              )}

              <div className="inset-0 absolute z-3">
                <PortfolioImage
                  cn="overflow-hidden w-full h-full"
                  image={{
                    src: image.src,
                    alt: image.alt,
                    width: image.width,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
