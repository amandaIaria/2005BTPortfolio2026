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

function Title({copy, id}) {
    return (
        <div className="p-10 bg-foreground mb-6" id={id}>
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

export function CharacterSections({ children, title, className, id }) {
    return (
        <section 
                className=" w-full">
            <div 
                className="px-4 md:px-0 w-full"
                data-component="character-section">
                    <Title copy={title} id={id} />
                    <div className={ `flex flex-nowrap gap-6 ${className}` }>
                        { children }
                    </div>
            </div>
            <Divider />
        </section>
    );
}