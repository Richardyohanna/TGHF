import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { ImpactImage } from "../impactStories";

type ImpactGalleryProps = {
  activityId: string;
  activityTitle: string;
  images: ImpactImage[];
};

const ImpactGallery = ({
  activityId,
  activityTitle,
  images,
}: ImpactGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const hasMultipleImages = images.length > 1;
  const activeImage =
    activeIndex === null ? undefined : images[activeIndex];
  const activePosition = activeIndex === null ? 0 : activeIndex + 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  const closeGallery = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setActiveIndex(null);
  };

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + images.length) % images.length,
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % images.length,
    );
  };

  return (
    <>
      <div
        className={
          images.length === 1
            ? "mx-auto max-w-3xl"
            : "columns-1 gap-4 sm:columns-2 lg:columns-3"
        }
      >
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open photo ${index + 1} of ${images.length}: ${image.caption}`}
            className={`group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-slate-100 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue ${
              images.length === 1 ? "mb-0" : ""
            }`}
          >
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 31vw"
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
            />
            <span className="sr-only">{image.caption}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={`gallery-title-${activityId}`}
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeGallery();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeGallery();
            return;
          }
          if (!hasMultipleImages) return;
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            showPrevious();
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showNext();
          }
        }}
        className="m-auto max-h-[85dvh] w-[min(92vw,64rem)] max-w-none overflow-hidden border-0 bg-transparent p-0 text-white backdrop:bg-[#0d1b4c]/90"
      >
        {activeImage && (
          <div className="flex max-h-[85dvh] flex-col overflow-hidden rounded-2xl bg-[#0d1b4c] shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <h2
                id={`gallery-title-${activityId}`}
                className="text-sm font-semibold sm:text-base"
              >
                {activityTitle} · Photo {activePosition} of {images.length}
              </h2>
              <button
                type="button"
                onClick={closeGallery}
                aria-label="Close photo gallery"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X size={21} aria-hidden="true" />
              </button>
            </div>

            <figure className="relative min-h-0 overflow-y-auto overscroll-contain">
              <img
                src={activeImage.src}
                srcSet={activeImage.srcSet}
                sizes="94vw"
                alt={activeImage.alt}
                width={activeImage.width}
                height={activeImage.height}
                decoding="async"
                className="mx-auto max-h-[calc(85dvh-9rem)] w-full bg-black/20 object-contain sm:max-h-[calc(85dvh-8rem)]"
              />
              <figcaption className="px-4 py-3 text-sm text-white/85 sm:px-6">
                {activeImage.caption}
              </figcaption>

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0d1b4c]/80 text-white transition-colors hover:bg-[#0d1b4c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-5 sm:size-12"
                  >
                    <ChevronLeft size={24} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0d1b4c]/80 text-white transition-colors hover:bg-[#0d1b4c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5 sm:size-12"
                  >
                    <ChevronRight size={24} aria-hidden="true" />
                  </button>
                </>
              )}
            </figure>
          </div>
        )}
      </dialog>
    </>
  );
};

export default ImpactGallery;
