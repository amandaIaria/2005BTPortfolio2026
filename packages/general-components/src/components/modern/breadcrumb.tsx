import { ArrowDownIcon } from '@phosphor-icons/react';
import { cn } from '../../lib/utils';
import { InternalTransitionLink } from '../page-transition/internal-transition-link';
import type { BreadcrumbProps } from '@packages/general-components/src/components/types.ts';

function Breadcrumb({ href, label, className, ...props }: BreadcrumbProps) {
  return (
    <div
      data-component="breadcrumb"
      className={cn('flex flex-col gap-4 pb-0 md:py-7 w-full', className)}
      {...props}
    >
      <InternalTransitionLink
        href={href}
        className="flex gap-4 cursor w-fit text-sm group ease-in-out duration-300 pl-0 pr-4 before:bg-transparent hover:before:bg-foreground"
      >
        <span className="flex items-center">
          <ArrowDownIcon
            weight="bold"
            aria-hidden="true"
            className="text-accent  h-6 w-6 rotate-90 group-hover:-translate-x-2 ease-in-out duration-300"
          />
        </span>
        <span className="text-white group-hover:dark:text-background group-hover:border-b-accent border-b-transparent font-bold ease-in-out duration-300 pb-1 border-b-2 mt-2 text-base">
          {label}
        </span>
      </InternalTransitionLink>
      <div className="w-full h-0.5 bg-white" />
    </div>
  );
}

export { Breadcrumb };
