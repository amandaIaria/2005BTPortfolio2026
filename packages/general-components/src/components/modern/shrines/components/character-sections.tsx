import { renderAccentMarkup } from "@/lib/render-accent-markup";

type TitleProps = {
    copy: string;
    id?: string;
}

type CharacterSectionsProps = {
    children: string;
    title: string; 
    className: string;
    id: string;
}

function Title({copy, id}: TitleProps) {
    return (
        <div className="p-10 bg-foreground mb-6" id={id}>
            <h2 className="border-0 font-black uppercase text-background font-inter">
                {renderAccentMarkup(copy)}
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

export function CharacterSections({ children, title, className, id }: CharacterSectionsProps) {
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