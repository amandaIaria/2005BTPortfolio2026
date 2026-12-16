import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../../lib/utils';
import { Footer } from '../../footer';
import { Breadcrumb } from '../../breadcrumb';
import { StickySideNav } from '../../sticky-side-nav';
import { ImageModal } from '../../../image-modal';
import type { ShrineCharacterProps } from '@packages/general-components/src/components/types.ts';
import { PortfolioImage } from '../../../atoms/portfolio-image';
import { CircleIcon } from '@phosphor-icons/react';

function Title({copy}) {
    return (
        <div className="p-10 bg-foreground mb-6">
            <h2 className="border-0 font-black uppercase text-background font-inter">
                {copy}
            </h2>
        </div>
    );
}

function Divider() {
    return (
        <div className=" flex flex-nowrap gap-6 items-center my-20">
            <div className="w-full h-2 bg-foreground"></div>
            <div className='flex flex-nowrap gap-2 items-center'>
                <div className="h-8 w-8 aspect-square bg-foreground"></div>
                <div className="h-8 w-8 aspect-square bg-accent"></div>
                <div className="h-8 w-8 aspect-square bg-foreground"></div>
            </div>
        </div>
    );
}

function Columns({columns, content}) {
    return (
        <>
            {columns.map(() => (
                <div>
                    asdf
                </div>
            ))}
        </>
    )
}

export function CharacterSections({ children, title, className }) {
    return (
        <section 
                className="max-w-300 mx-auto w-full">
            <div 
                className="px-4 md:px-0 w-full"
                data-component="character-section">
                    <Title copy={title} />
                    <div className={ `flex flex-nowrap gap-6 ${className}` }>
                        { children }
                    </div>
            </div>
            <Divider />
        </section>
    );
}