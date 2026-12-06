import { InternalTransitionLink } from '../page-transition/internal-transition-link';
import type { ShrineListingProps } from '@general/types';
import { PortfolioImage } from '../atoms/portfolio-image';
import { YoutubeOnHover } from '../atoms/youtube-onhover';
import { useState } from 'react';

function ShrineListingCard({ slug, image, video }: ShrineListingProps) {
    const [isHovering, setIsHoving] = useState(false);
    
    return (
        <div
            data-component="shrine-gallery-card"
            className="w-full block h-full"
            onMouseEnter={()=> {setIsHoving(true)} }
            onMouseLeave={()=> {setIsHoving(false)} }
        >
                <InternalTransitionLink
                    href={`/shrines/${slug}`}
                    className="before:bg-transparent w-full h-full group relative aspect-square overflow-hidden bg-(--surface) shadow-sm transition-shadow duration-300 hover:shadow-lg m-0 p-0"
                    
                    >
                        {isHovering
                            ? <YoutubeOnHover {...video} />
                    
                            : <PortfolioImage
                                imageClasses="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                cn="h-full w-full"
                                image={{
                                src: image.src,
                                alt: image.alt
                                }}
                            />
                        }
                </InternalTransitionLink>
        </div>
  );
}

export { ShrineListingCard };