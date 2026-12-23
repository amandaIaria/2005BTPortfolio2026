import { useTranslation } from 'react-i18next';
import { StickySideNav } from '../../sticky-side-nav';
import { CharacterSections } from './character-sections';
import { ImageModal } from '../../../image-modal';
import React from 'react';
import { PortfolioImage } from '../../../atoms/portfolio-image';
import DOMPurify from 'dompurify';
import type { ImageProps, DetailCharacterProps } from '../../../types';
import { CharacterDetailCard } from './character-detail-card';
import {
  ExternalTransitionLink,
  PortfolioAlert,
  PortfolioButton,
} from '@/index';
import { ArrowRightIcon } from '@phosphor-icons/react';

interface CopyWithImagesProps {
  copy: string;
  images?: ImageProps | ImageProps[];
}

export const CopyWithImages = ({ copy, images }: CopyWithImagesProps) => {
  const parts = copy.split('<__IMAGE__>');
  const imageList = images ? (Array.isArray(images) ? images : [images]) : [];
  const markerCount = parts.length - 1;

  return (
    <div className="grid items-center text-foreground">
      {parts.map((part, index) => {
        const imagesAtMarker =
          markerCount === imageList.length
            ? imageList.slice(index, index + 1)
            : index === 0
              ? imageList
              : [];

        return (
          <React.Fragment key={index}>
            {part && (
              <div
                className="max-w-200 mx-auto w-full"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(part),
                }}
              />
            )}

            {index < markerCount &&
              imagesAtMarker.map(
                (image, imageIndex) =>
                  image.src !== '' && (
                    <PortfolioImage
                      key={`${index}-${imageIndex}`}
                      imageClasses="h-full w-full object-cover object-center"
                      cn="h-100 w-full overflow-hidden bg-(--surface) pt-7 pb-10"
                      image={{
                        src: image.src,
                        alt: image.alt,
                      }}
                    />
                  ),
              )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export function DetailContent({ shrine }: DetailCharacterProps) {
  const { t } = useTranslation();
  const detailRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <div className="relative z-5">
      <div className="absolute z-1 bg-background/95 blur-3xl inset-0" />
      <div className="relative z-2  ml-[169px] ">
        <div className="flex gap-10 max-w-[1500px] mx-auto">
          <div className="basis-[1100px] w-[1100px]" ref={detailRef}>
            <CharacterSections
              title={shrine.content[0].title}
              id={shrine.content[0].id}
              className=""
            >
              <div
                className="detail-intro"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(shrine.content[0].copy),
                }}
              />
            </CharacterSections>

            <CharacterSections
              title="Main Characters"
              id="main-characters"
              className=""
            >
              <div className="flex w-full">
                {shrine.characters.map((character) => (
                  <CharacterDetailCard
                    length={shrine.characters.length}
                    id={character.id}
                    name={character.name}
                    quote={character.quote}
                    cardImage={character.cardImage}
                    link={{
                      href: `/shrines/${shrine.slug}/character/${character.id}`,
                      label: 'To Profile',
                    }}
                    series=""
                    content={character.content}
                    key={character.id}
                  />
                ))}
              </div>
            </CharacterSections>

            <CharacterSections title="Arcs" id="arcs" className="">
              <div className="w-full grid gap-6">
                {shrine.content.map(
                  (content, indx: number) =>
                    indx > 0 && (
                      <React.Fragment key={`${content.id}__${indx}_${indx}`}>
                        {content.title && (
                          <h3
                            id={content.id}
                            className="border-b-2 pb-4 mb-4 block w-full text-foreground scroll-mt-30.5"
                          >
                            {content.title}
                          </h3>
                        )}

                        {content.citation && (
                          <PortfolioAlert
                            variant="info"
                            className="max-w-125 mx-auto"
                          >
                            <div className="flex justify-between items-center">
                              <p className="text-white pb-0">
                                {content.citation.link.label}
                              </p>
                              <div className="basis-auto">
                                <PortfolioButton
                                  asChild
                                  size="sm"
                                  variant="link"
                                  className="text-foreground group/profile-link cursor-pointer font-bold flex gap-4 items-center"
                                >
                                  <ExternalTransitionLink
                                    href={content.citation.link.href}
                                  >
                                    <span>To Citation</span>
                                    <ArrowRightIcon
                                      weight="bold"
                                      aria-hidden="true"
                                      className="group-hover:text-accent w-6 h-6  z-2 group-hover/profile-link:translate-x-2 transition-transform ease-in-out duration-300"
                                    />
                                  </ExternalTransitionLink>
                                </PortfolioButton>
                              </div>
                            </div>
                          </PortfolioAlert>
                        )}

                        {content.copy && (
                          <CopyWithImages
                            copy={content.copy}
                            images={content.image}
                          />
                        )}
                      </React.Fragment>
                    ),
                )}
              </div>
            </CharacterSections>

            <CharacterSections title="Gallery" id="gallery" className="">
              {shrine.gallery.map((image: ImageProps, index: number) => (
                <div
                  key={index}
                  className="aspect-square h-[300px] overflow-hidden bg-(--surface)"
                >
                  <ImageModal
                    src={image.src}
                    alt={image.alt}
                    className="object-cover h-full"
                    imageClassName="h-full"
                    figureClasses="h-full"
                  />
                </div>
              ))}
            </CharacterSections>
          </div>
          <StickySideNav
            content={{ content: shrine.content }}
            navLabel={t('shrines.navSidebarLabel')}
            containerRef={detailRef}
          />
        </div>
      </div>
    </div>
  );
}
