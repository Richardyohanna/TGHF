import { Children, useCallback, useEffect, useId, useRef, useState } from "react";
import type { FocusEvent, ReactNode, UIEvent } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

type MobileCardCarouselProps = {
  ariaLabel: string;
  children: ReactNode;
  className?: string;
  indicatorTheme?: "light" | "dark";
};

const MobileCardCarousel = ({
  ariaLabel,
  children,
  className = "",
  indicatorTheme = "dark",
}: MobileCardCarouselProps) => {
  const cards = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(trackRef, { once: false, amount: 0.2 });
  const carouselId = useId();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateMobileState = () => setIsMobile(mediaQuery.matches);

    updateMobileState();
    mediaQuery.addEventListener("change", updateMobileState);
    return () => mediaQuery.removeEventListener("change", updateMobileState);
  }, []);

  useEffect(() => {
    const updateVisibility = () =>
      setIsDocumentVisible(document.visibilityState === "visible");

    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(
    () => () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    },
    [],
  );

  const pauseAutoplay = () => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    setIsInteracting(true);
  };

  const resumeAutoplayAfterInteraction = () => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setIsInteracting(false);
      resumeTimerRef.current = null;
    }, 1200);
  };

  const updateActiveCard = (event: UIEvent<HTMLDivElement>) => {
    const track = event.currentTarget;
    const viewportCenter =
      track.getBoundingClientRect().left +
      track.clientLeft +
      track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, index) => {
      if (!(child instanceof HTMLElement)) return;

      const cardBounds = child.getBoundingClientRect();
      const cardCenter = cardBounds.left + cardBounds.width / 2;
      const distance = Math.abs(viewportCenter - cardCenter);

      if (distance < closestDistance) {
        closestIndex = index;
        closestDistance = distance;
      }
    });

    setActiveIndex((current) =>
      current === closestIndex ? current : closestIndex,
    );
  };

  const goToCard = useCallback((index: number) => {
    const track = trackRef.current;
    const card = track?.children[index];
    const firstCard = track?.children[0];

    if (
      !track ||
      !(card instanceof HTMLElement) ||
      !(firstCard instanceof HTMLElement)
    ) {
      return;
    }

    track.scrollTo({
      left: card.offsetLeft - firstCard.offsetLeft,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [reduceMotion]);

  useEffect(() => {
    if (
      !isMobile ||
      reduceMotion ||
      !isInView ||
      !isDocumentVisible ||
      isInteracting ||
      hasFocus ||
      cards.length < 2
    ) {
      return;
    }

    const timeout = window.setTimeout(
      () => goToCard((activeIndex + 1) % cards.length),
      5000,
    );
    return () => window.clearTimeout(timeout);
  }, [
    activeIndex,
    cards.length,
    goToCard,
    hasFocus,
    isDocumentVisible,
    isInView,
    isInteracting,
    isMobile,
    reduceMotion,
  ]);

  const handleBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    if (
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }
    setHasFocus(false);
    resumeAutoplayAfterInteraction();
  };

  return (
    <div
      onPointerDown={pauseAutoplay}
      onPointerUp={resumeAutoplayAfterInteraction}
      onPointerCancel={resumeAutoplayAfterInteraction}
      onWheel={() => {
        pauseAutoplay();
        resumeAutoplayAfterInteraction();
      }}
      onFocusCapture={() => {
        setHasFocus(true);
        pauseAutoplay();
      }}
      onBlurCapture={handleBlurCapture}
    >
      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        aria-roledescription="carousel"
        aria-live="off"
        onScroll={updateActiveCard}
        className={`flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-1 pb-4 touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:snap-none md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 ${className}`}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            className="w-[88%] shrink-0 snap-center md:w-auto md:shrink md:snap-align-none"
          >
            {card}
          </div>
        ))}
      </div>

      {cards.length > 1 && (
        <div className="mt-2 flex justify-center gap-2 md:hidden">
          {cards.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to card ${index + 1}`}
              aria-current={activeIndex === index}
              onClick={() => {
                pauseAutoplay();
                goToCard(index);
                resumeAutoplayAfterInteraction();
              }}
              className={`relative h-2.5 overflow-hidden rounded-full transition-[width] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none ${
                indicatorTheme === "light"
                  ? "focus-visible:outline-white"
                  : "focus-visible:outline-primary-blue"
              } ${activeIndex === index ? "w-6" : "w-2.5"}`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-0 ${
                  activeIndex === index
                    ? indicatorTheme === "light"
                      ? "bg-white"
                      : "bg-primary-blue"
                    : indicatorTheme === "light"
                      ? "bg-white/45"
                      : "bg-primary-blue/35"
                }`}
              />
              {activeIndex === index && (
                <motion.span
                  layoutId={`carousel-indicator-${carouselId}`}
                  aria-hidden="true"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 500, damping: 35 }
                  }
                  className={`absolute inset-0 ${
                    indicatorTheme === "light" ? "bg-white" : "bg-primary-blue"
                  }`}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default MobileCardCarousel;
