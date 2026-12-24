import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Dialog as DialogPrimitive } from 'radix-ui';
import { XIcon } from '@phosphor-icons/react';

import { cn } from '../lib/utils';
import {
  Dialog,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import type { ImageModalProps } from '@packages/general-components/src/components/types.ts';
import { PortfolioButton } from './atoms/portfolio-button';
import { ImageComparison } from './image-comparison';
import { PortfolioImage } from './atoms/portfolio-image';

function ImageModal(props: ImageModalProps) {
  const { thumbnail, className, imageClassName, figureClasses } = props;
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  const isCompare = props.variant === 'compare';
  const fallbackAlt = isCompare ? props.before?.alt : props.alt;
  const fallbackSrc = isCompare ? props.before?.src : props.src;
  const alt = thumbnail?.alt ?? fallbackAlt ?? '';
  const thumbSrc = thumbnail?.src ?? fallbackSrc ?? '';
  const thumbnailAlt = thumbnail?.alt ?? '';

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          data-component="image-modal"
          aria-label={t('imageModal.viewFullLabel', { alt })}
          className="h-full aspect-square overflow-hidden block cursor-zoom-in"
        >
          {isCompare && props.before && props.after ? (
            <ImageComparison
              before={{ ...props.before, alt: '' }}
              after={{ ...props.after, alt: '' }}
              beforeLabel={props.beforeLabel}
              afterLabel={props.afterLabel}
              className={cn(imageClassName)}
              thumb
            />
          ) : (
            <div className={cn('h-full w-full object-cover', className)}>
              <PortfolioImage 
                image={{
                  src: thumbSrc,
                  alt: thumbnailAlt
                }} 
                imageClasses={cn(imageClassName)}
                cn={cn(figureClasses)}
              />

              
            </div>
          )}
        </button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay className="bg-black/50 backdrop-blur-md cursor-pointer" />
        <DialogPrimitive.Content
          data-slot="dialog-content"
          className="fixed top-1/2 left-1/2 z-50 grid w-fit max-w-[90vw] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-none p-2 outline-none duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
        >
          <div>
            <DialogTitle className="sr-only">
              {alt ? alt : t('imageModal.defaultTitle')}
            </DialogTitle>
            <DialogDescription className="sr-only">
              {t('imageModal.description')}
            </DialogDescription>
            {isCompare && props.before && props.after ? (
              <ImageComparison
                before={props.before}
                after={props.after}
                beforeLabel={props.beforeLabel}
                afterLabel={props.afterLabel}
                className={cn(imageClassName)}
              />
            ) : (
              
                <PortfolioImage image={props} imageClasses={cn(
                  'mx-auto max-h-[85vh] w-auto object-contain',
                  imageClassName,
                )} />
              
            )}
          </div>
          <DialogPrimitive.Close asChild>
            <PortfolioButton
              size="icon-sm"
              className="absolute -top-10 right-2 cursor-pointer flex items-center justify-center"
            >
              <XIcon />
              <span className="sr-only">Close</span>
            </PortfolioButton>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

export { ImageModal };
