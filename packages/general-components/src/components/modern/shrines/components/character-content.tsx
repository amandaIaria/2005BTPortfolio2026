import { useTranslation } from 'react-i18next';
import { StickySideNav } from '../../sticky-side-nav';
import { ImageModal } from '../../../image-modal';
import { PortfolioImage } from '../../../atoms/portfolio-image';
import {
  ArrowRightIcon,
  CalendarBlankIcon,
  StarIcon,
} from '@phosphor-icons/react';
import { CharacterSections } from './character-sections';
import { PencilIcon } from '@phosphor-icons/react/dist/ssr';
import { ExternalTransitionLink } from '../../../page-transition/external-transition-link';
import { PortfolioButton } from '../../../atoms/portfolio-button';
import type {
  CharacterContentSection,
  CharacterEpisodeListSection,
  CharacterHistorySection,
  CharacterStatsSection,
  ImageProps,
} from '../../../types';
import React, { useRef } from 'react';
import { renderAccentMarkup } from '@/lib/render-accent-markup';

const CharacterSectionsWithChildren = CharacterSections as React.ComponentType<{
  children: React.ReactNode;
  title: string;
  className: string;
  id: string;
}>;

function Tags({ copy }: { copy: string }) {
  return (
    <div className="w-auto flex flex-nowrap gap-2">
      <div className="bg-foreground text-background uppercase font-black p-2">
        {copy}
      </div>
      <div className="w-2 h-full bg-accent"></div>
    </div>
  );
}

function Stats({
  id,
  stats,
  intro_label,
  summary,
}: Pick<CharacterStatsSection, 'stats' | 'intro_label' | 'summary'> & {
  id: string;
}) {
  const ArrayOfIcons = {
    pencil: <PencilIcon className="text-foreground h-10 w-10" />,
    star: <StarIcon className="text-foreground h-10 w-10" />,
    calendar: <CalendarBlankIcon className="text-foreground h-10 w-10" />,
  };
  return (
    <>
      <div className="w-full">
        <h3 id={`${id}-intro`} className="text-justify [text-justify:inter-character] [text-align-last:right] pb-4 font-mono font-bold">
          {renderAccentMarkup(intro_label)}
        </h3>

        <div className="w-full grid gap-6">
          <div className="w-full">
            <div className="flex gap-4 py-4 h-full">
              <div className="w-full block basis-[58px] h-full strip-background text-foreground" />
              <div className="w-full">
                <div className="flex flex-col gap-4">
                  <div className="w-full border-t border-foreground py-4">
                    {summary}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="h-25 w-full strip-background text-accent" />
      </div>

      <div className="w-full grid gap-6">
        <div className="w-full flex flex-col justify-between">
          {stats.map((stat, idx) => (
            <React.Fragment key={`stats__${idx}`}>
              <div className="flex gap-4">
                <div className="w-full basis-14.5 h-full">
                  <div className="strip-background text-accent grid items-center justify-center rounded-full h-15 w-15">
                    {ArrayOfIcons[stat.icon]}
                  </div>
                </div>
                <div className="w-full">
                  <div className="flex flex-col gap-4">
                    <div className="w-full block">
                      <span className="uppercase text-background bg-foreground p-2 font-black">
                        {renderAccentMarkup(stat.label)}
                      </span>
                    </div>
                    <div className="w-full">
                      <div className="uppercase text-[12px] font-sans font-bold">{renderAccentMarkup(stat.value)}</div>
                    </div>
                  </div>
                </div>
              </div>
              {(idx + 1) !== stats.length && (
                <div className="h-5 bg-foreground w-full block"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
}

function History({ groups }: Pick<CharacterHistorySection, 'groups'>) {
  return groups.map((group, idx) => (
    <React.Fragment key={`History__${idx}`}>
      <div className="w-full">
        <div>
          <h3 id={group.id} className="pb-4 font-extrabold uppercase">
            {group.title}
          </h3>
          <div className="flex flex-nowrap gap-4 h-2 mb-4">
            <div className="w-full bg-foreground"></div>
            <div className="w-full bg-accent basis-25"></div>
            <div className="w-full bg-foreground"></div>
          </div>
        </div>
        <div>
          <ul>
            {group.items.map((item, idx) => (
              <li key={`groups__${idx}`}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </React.Fragment>
  ));
}

function Images({ images }: { images: ImageProps[] }) {
  return images.map((image, idx) => (
    <div className="w-full" key={`images__${idx}`}>
      <ImageModal
        src={image.src}
        alt={image.alt}
        className="object-cover h-[250px]"
        imageClassName="h-full object-cover"
        figureClasses="h-full"
      />
    </div>
  ));
}

function Episodes({ items }: Pick<CharacterEpisodeListSection, 'items'>) {
  return (
    <div className="grid">
      {items.flatMap((seasonGroup) =>
        Object.entries(seasonGroup).map(([seasonKey, episodes]) => (
          <div className="flex w-full gap-4" key={seasonKey}>
            <div className="w-full basis-1/4 bg-accent">
              <div className="bg-foreground text-background p-2 uppercase font-black text-[24px] text-center">
                {seasonKey.replace(/^season_/, 'Season ')}
              </div>
            </div>

            <div className="w-full flex gap-4 mb-10">
              <div className="w-full basis-10 strip-background text-[#ccc]" />

              <div className="w-full grid gap-8">
                {episodes.map((ep, idx) => (
                  <div
                    className="flex gap-20 w-full"
                    key={`${seasonKey}__${idx}`}
                  >
                    <div className="flex-1">
                      <div className="grid gap-4 mb-4">
                        <h3 className="uppercase text-foreground text-4xl font-inter font-black">
                          {ep.title}
                        </h3>

                        <div className="font-light bg-foreground text-background p-2">
                          SEASON {ep.season}
                          <span className="text-accent"> /// </span>
                          EPISODE {ep.episode}
                        </div>

                        <div>{ep.description}</div>
                      </div>

                      <div className="flex justify-between">
                        <div className="w-auto flex flex-col gap-4">
                          {ep.character_tags.map((tag, tagIdx) => (
                            <Tags copy={tag} key={`${tag}__${tagIdx}`} />
                          ))}
                        </div>

                        <div className="grid items-end">
                          {ep.link && (
                            <PortfolioButton
                              asChild
                              size="lg"
                              className="flex gap-1"
                            >
                              <ExternalTransitionLink href={ep.link}>
                                <span>IMDB</span>
                                <ArrowRightIcon className="h-10 w-10" />
                              </ExternalTransitionLink>
                            </PortfolioButton>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid items-center justify-center h-full">
                      <PortfolioImage
                        cn="rounded-full h-[185px] w-[185px] aspect-square overflow-hidden"
                        imageClasses="h-full"
                        image={{
                          src: ep.image.src,
                          alt: ep.image.alt,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )),
      )}
    </div>
  );
}

export function CharacterContent({
  content,
}: {
  content: CharacterContentSection[];
}) {
  const { t } = useTranslation();
  const detailRef = useRef<HTMLDivElement | null>(null);
  return (
    <div className="relative z-5">
      <div className="absolute z-1 bg-background/95 blur-3xl inset-0" />
      <div className="relative z-2  ml-43.5 ">
        <div className="flex gap-10 max-w-[1500px] mx-auto">
          <div className="basis-[1200px]" ref={detailRef}>
            {content.map((section) => (
              <React.Fragment key={section.id}>
                <CharacterSectionsWithChildren
                  title={section.title}
                  id={section.id}
                  className=""
                >
                  {section.type === 'stats' && (
                    <Stats
                      id={section.id}
                      stats={section.stats}
                      intro_label={section.intro_label}
                      summary={section.summary}
                    />
                  )}
                  {section.type === 'history' && (
                    <History groups={section.groups} />
                  )}
                  {section.type === 'image-gallery' && (
                    <Images images={section.items} />
                  )}
                  {section.type === 'episode-list' && (
                    <Episodes items={section.items} />
                  )}
                </CharacterSectionsWithChildren>
              </React.Fragment>
            ))}
          </div>
          <StickySideNav
            content={{ content: content }}
            navLabel={t('shrines.navSidebarLabel')}
            containerRef={detailRef}
          />
        </div>
      </div>
    </div>
  );
}
