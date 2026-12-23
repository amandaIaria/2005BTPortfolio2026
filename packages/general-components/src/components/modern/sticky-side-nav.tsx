import { useEffect, useRef, useState, useMemo } from 'react';
import { cn } from '@general/components/lib/utils.ts';
import type { StickySideNavProps } from '@packages/general-components/src/components/types.ts';
import { renderAccentMarkup } from '@/lib/render-accent-markup';

type StickySideNavLink = {
  id: string;
  title: string;
  subnav: boolean;
  children: Array<{ id: string; title: string }>;
};

type FlatSideNavLink = { id: string; title: string; depth: 0 | 1 };

export const StickySideNav = (props: StickySideNavProps) => {
  const { content, navLabel, containerRef } = props;
  const stickyNavRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string | null>('0');
  const contentLinks = useMemo(() => {
    const links: StickySideNavLink[] = [];
    content.content?.forEach((block) => {
      if (block.title && block.id) {
        links.push({
          id: block.id,
          title: block.title,
          subnav: false,
          children: [],
        });
      }
    });
    return links;
  }, [content.content]);
  const [linksObj, setLinksObj] = useState(contentLinks);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) {
      setLinksObj(contentLinks);
      return;
    }

    const sectionLinks = Array.from(
      container.querySelectorAll<HTMLElement>(
        '[data-component="character-section"]',
      ),
    ).flatMap((section): StickySideNavLink[] => {
      const heading = section.querySelector<HTMLHeadingElement>('h2');
      const id = heading?.closest<HTMLElement>('[id]')?.id;
      if (!heading || !id) return [];

      const children = Array.from(
        section.querySelectorAll<HTMLHeadingElement>('h3[id]'),
      ).map((subheading) => ({
        id: subheading.id,
        title: subheading.textContent.trim() || '',
      }));

      return [
        {
          id,
          title: heading.textContent.trim() || '',
          subnav: children.length > 0,
          children,
        },
      ];
    });

    setLinksObj(sectionLinks.length > 0 ? sectionLinks : contentLinks);
  }, [containerRef, contentLinks]);

  const allLinks = useMemo(
    () =>
      linksObj.flatMap((link) => [
        { id: link.id, title: link.title, depth: 0 as const },
        ...link.children.map((child) => ({ ...child, depth: 1 as const })),
      ]),
    [linksObj],
  );

  const stickyNavClickHandler = (
    event:
      | React.MouseEvent<HTMLAnchorElement>
      | React.ChangeEvent<HTMLSelectElement>,
  ) => {
    if (event.type !== 'change') {
      event.preventDefault();
    }
    const target = event.currentTarget as HTMLElement;
    const id =
      target.getAttribute('href')?.substring(1) ||
      (target as HTMLSelectElement).selectedOptions[0].value;
    const section = document.getElementById(id || '');

    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (linksObj.length === 0) return;

    const headings = allLinks
      .map((link) => document.getElementById(link.id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '0px 0px -95% 0px', threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [allLinks]);

  return (
    <aside
      data-component="sticky-side-nav"
      className="sticky top-4 flex flex-1 p-8 flex-col gap-6 md:border-t md:border-(--surface-strong) pt-0 md:pl-0 md:pr-0 px-10"
      ref={stickyNavRef}
    >
      <nav className="inner-nav sticky top-4 bg-(--surface)/90 backdrop-blur-md rounded-2xl shadow-lg border border-(--surface-strong) p-4 flex gap-4 md:gap-0 flex-row md:flex-col">
        <div className="border-b border-b-accent pb-2 w-fit md:w-full">
          <span className="text-lg font-bold">{navLabel}</span>
        </div>
        <ul className="list-style-none hidden md:flex flex-row md:flex-col gap-0">
          {linksObj.map((link, idx) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={cn(
                  'text-foreground before:-bottom-px capitalize group flex gap-4 border-l-2 pl-4 text-sm transition-colors no-underline',
                  link.id === activeId ||
                    link.children.some((child) => child.id === activeId) ||
                    (activeId === '0' && idx === 0)
                    ? 'border-accent'
                    : 'border-transparent',
                )}
                onClick={stickyNavClickHandler}
              >
                <span className="font-bold py-4">{renderAccentMarkup(link.title)}</span>
              </a>
              {(link.subnav && link.children.length > 1) && (
                <ul className="py-2 pl-4 border-b border-[#333]">
                  {link.children.map((subLink) => (
                    <li key={subLink.id} className="block w-full">
                      <a
                        href={`#${subLink.id}`}
                        className={cn(
                          'text-foreground font-bold inline-block w-[calc(100%-16px)]  py-2 pl-4 text-sm no-underline before:content-none hover:text-accent',
                          subLink.id === activeId
                            ? 'bg-accent hover:bg-foreground'
                            : 'bg-background',
                        )}
                        onClick={stickyNavClickHandler}
                      >
                        {subLink.title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="block md:hidden flex-1">
          <select onChange={stickyNavClickHandler} className="w-full text-lg ">
            {allLinks.map((link: FlatSideNavLink) => (
              <option
                key={link.id}
                value={link.id}
                className="text-foreground dark:text-foreground group-hover:border-b-accent border-b-transparent font-bold ease-in-out duration-300 pb-1 border-b-2 mt-1"
              >
                {link.depth === 1 ? `— ${link.title}` : link.title}
              </option>
            ))}
          </select>
        </div>
      </nav>
    </aside>
  );
};
