import json from '@json/data/json/shrines.json';
import type { ShrineListItemProps, ShrineListingProps } from '@general/types';
import { ShrineListingCard } from './shrine-listing-card';

const items = json.listing as ShrineListItemProps[];

function ShrineListing({ kicker, heading, intro }: ShrineListingProps) {
  return (
    <div
      data-component="shrine-gallery"
      className="grid grid-cols-1 lg:grid-cols-2"
    >
      <div className="flex aspect-square flex-col justify-center gap-3 bg-(--surface) p-6 sm:p-8">
        {kicker && (
          <p className="text-sm font-medium tracking-wide text-accent uppercase">
            {kicker}
          </p>
        )}
        <h1 className="">{heading}</h1>
        {intro && <p className="text-(--sea-ink-soft)">{intro}</p>}
      </div>

      {items.map((item) => (
        <ShrineListingCard key={item.slug} {...item} />
      ))}
    </div>
  );
}

export { ShrineListing };
