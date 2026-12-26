import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { tghfPhotos, tghfVideos } from "../data/videoData";
import type { TGHFPhoto, TGHFVideo } from "../data/videoData";

const VideoShowcase = () => {
  const reduceMotion = useReducedMotion();
  const [activeVideo, setActiveVideo] = useState<TGHFVideo>(tghfVideos[0]);
  const [fallbackVideoId, setFallbackVideoId] = useState<string | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<TGHFPhoto | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoInView = useInView(videoRef, { once: true, margin: "200px" });
  const videoUrl =
    fallbackVideoId === activeVideo.id
      ? activeVideo.fallbackVideoUrl
      : activeVideo.videoUrl;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxOpenerRef = useRef<HTMLButtonElement | null>(null);
  const isLightboxOpen = lightboxPhoto !== null;
  const entrance = reduceMotion ? false : { opacity: 0, y: 18 };
  const visible = { opacity: 1, y: 0 };

  const selectVideo = (video: TGHFVideo) => {
    if (video.id === activeVideo.id) return;
    videoRef.current?.pause();
    setActiveVideo(video);
  };

  const closeLightbox = useCallback(() => {
    setLightboxPhoto(null);
    lightboxOpenerRef.current?.focus();
  }, []);

  const moveLightbox = useCallback((direction: -1 | 1) => {
    if (!lightboxPhoto) return;
    const currentIndex = tghfPhotos.findIndex(({ id }) => id === lightboxPhoto.id);
    const nextIndex = (currentIndex + direction + tghfPhotos.length) % tghfPhotos.length;
    setLightboxPhoto(tghfPhotos[nextIndex]);
  }, [lightboxPhoto]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!lightboxPhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") moveLightbox(-1);
      if (event.key === "ArrowRight") moveLightbox(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeLightbox, lightboxPhoto, moveLightbox]);

  const photoIndex = lightboxPhoto
    ? tghfPhotos.findIndex(({ id }) => id === lightboxPhoto.id)
    : -1;

  return (
    <section
      aria-labelledby="stories-heading"
      className="overflow-hidden bg-white text-slate-700"
    >
      <motion.header
        initial={entrance}
        whileInView={visible}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
        className="mx-auto max-w-4xl px-5 pb-12 pt-16 text-center sm:px-8 sm:pb-16 sm:pt-20 lg:pt-18"
      >

        <h2
          id="stories-heading"
          className="mt-3 text-2xl uppercase font-extrabold leading-tight tracking-tight text-[#063B70] sm:text-4xl lg:text-4xl"
        >
          Stories of Hope in Action.
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Go beyond the words and see the work happening on the ground. Discover our
          activities, hear personal testimonies, and experience the stories behind
          our commitment to supporting communities.
        </p>
      </motion.header>

      <section
        aria-labelledby="watch-stories-heading"
        className="bg-[#F3F8FC] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={entrance}
            whileInView={visible}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
            className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1682C5]">
                Video Showcase
              </p>
              <h3
                id="watch-stories-heading"
                className="mt-2 text-2xl font-extrabold text-[#063B70] sm:text-3xl"
              >
                Watch Our Stories
              </h3>
            </div>
            <p className="text-sm text-slate-600 sm:text-base">
              Real moments and experiences from our work.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(18rem,0.8fr)] lg:gap-8">
            <motion.div
              initial={entrance}
              whileInView={visible}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
              className="min-w-0"
            >
              <div className="overflow-hidden bg-[#063B70] shadow-sm">
                <video
                  key={`${activeVideo.id}-${videoUrl}`}
                  ref={videoRef}
                  className="aspect-video w-full bg-black object-contain"
                  controls
                  playsInline
                  preload="none"
                  poster={videoInView ? activeVideo.thumbnail : undefined}
                  width={activeVideo.videoWidth}
                  height={activeVideo.videoHeight}
                  onError={() => {
                    if (videoUrl !== activeVideo.fallbackVideoUrl) {
                      setFallbackVideoId(activeVideo.id);
                    }
                  }}
                  aria-label={activeVideo.title}
                >
                  <source src={videoUrl} type="video/mp4" />
                  Your browser does not support HTML video playback.
                </video>
              </div>
              {fallbackVideoId === activeVideo.id && (
                <p role="status" className="mt-3 text-sm text-slate-600">
                  The hosted video could not be reached. Press play to continue with the local copy.
                </p>
              )}
              <div className="border-b border-slate-200 py-5 sm:py-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1682C5]">
                  {activeVideo.category}
                </p>
                <h4 className="mt-2 text-xl font-bold text-[#063B70] sm:text-2xl">
                  {activeVideo.title}
                </h4>
                <p className="mt-2 leading-relaxed text-slate-600">
                  {activeVideo.description}
                </p>
              </div>
            </motion.div>


            <motion.aside
              initial={entrance}
              whileInView={visible}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: reduceMotion ? 0 : 0.55,
                delay: reduceMotion ? 0 : 0.08,
                ease: "easeOut",
              }}
              aria-label="Available videos"
              className="flex min-w-0 flex-col"
            >
              <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3">
                <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                  More Stories
                </h4>
                <span className="text-xs text-slate-400">
                  {tghfVideos.length} videos
                </span>
              </div>

              {/* Scrollable video list */}
              <div
                className="
                  max-h-[28rem]
                  min-h-0
                  overflow-y-scroll
                  overscroll-contain
                  pr-2
                  [scrollbar-width:thin]
                  [scrollbar-color:#94a3b8_transparent]
                "
                tabIndex={0}
                aria-label="Scroll through available videos"
              >
                <ul className="divide-y divide-slate-200">
                  {tghfVideos.map((video) => {
                    const isActive = video.id === activeVideo.id;

                    return (
                      <li key={video.id}>
                        <button
                          type="button"
                          onClick={() => selectVideo(video)}
                          aria-pressed={isActive}
                          className={`group flex w-full gap-3 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0756A3] ${
                            isActive
                              ? "bg-blue-50/70 text-[#063B70]"
                              : "text-slate-700 hover:bg-white hover:text-[#0756A3]"
                          }`}
                        >
                          {/* Video thumbnail */}
                          <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-md bg-[#063B70] sm:w-36">
                            <img
                              src={video.thumbnail}
                              alt=""
                              width={video.thumbnailWidth}
                              height={video.thumbnailHeight}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />

                            <span className="absolute inset-0 flex items-center justify-center bg-black/15">
                              <span
                                aria-hidden="true"
                                className={`flex h-9 w-9 items-center justify-center rounded-full text-white ${
                                  isActive ? "bg-[#0756A3]" : "bg-black/60"
                                }`}
                              >
                                <span className="ml-0.5 border-y-[6px] border-l-[9px] border-y-transparent border-l-white" />
                              </span>
                            </span>
                          </span>

                          {/* Video information */}
                          <span className="min-w-0 flex-1 self-center">
                            <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#1682C5]">
                              {video.category}
                            </span>

                            <span className="mt-1 block text-sm font-bold leading-snug sm:text-base">
                              {video.title}
                            </span>

                            <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-slate-500 sm:text-sm">
                              {video.description}
                            </span>

                            {isActive && (
                              <span className="mt-2 inline-block text-[10px] font-bold uppercase tracking-wider text-[#0756A3]">
                                Now Playing
                              </span>
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.aside>

          </div>
        </div>
      </section>

      <section
        aria-labelledby="photo-gallery-heading"
        className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <motion.header
            initial={entrance}
            whileInView={visible}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
            className="mb-9 max-w-3xl sm:mb-12"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0756A3]">
              Moments That Matter
            </p>
            <h3
              id="photo-gallery-heading"
              className="mt-3 text-3xl font-extrabold leading-tight text-[#063B70] sm:text-4xl"
            >
              A Glimpse of Our Work
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Every picture tells a story of compassion, collaboration, and the people
              at the heart of our work.
            </p>
          </motion.header>

          <div
            aria-label="TGHF photo gallery"
            className="grid auto-rows-[8.5rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[10rem] sm:gap-4 md:auto-rows-[11rem] md:grid-cols-12"
          >
            {tghfPhotos.map((photo, index) => {
              const layout = [
                "col-span-2 row-span-2 md:col-span-7",
                "col-span-1 row-span-2 md:col-span-5",
                "col-span-1 row-span-2 md:col-span-4",
                "col-span-1 row-span-2 md:col-span-4",
                "col-span-2 row-span-2 md:col-span-4",
                "col-span-1 row-span-2 md:col-span-6",
                "col-span-1 row-span-2 md:col-span-6",
              ][index % 7];

              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  initial={entrance}
                  whileInView={visible}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.45,
                    delay: reduceMotion ? 0 : (index % 3) * 0.05,
                    ease: "easeOut",
                  }}
                  onClick={(event) => {
                    videoRef.current?.pause();
                    lightboxOpenerRef.current = event.currentTarget;
                    setLightboxPhoto(photo);
                  }}
                  aria-label={`Open photo: ${photo.title}`}
                  className={`group relative min-w-0 overflow-hidden bg-[#063B70] text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1682C5] ${layout}`}
                >
                  <img
                    src={photo.image}
                    srcSet={photo.srcSet}
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 60vw"
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#063B70]/85 via-[#063B70]/5 to-transparent"
                  />
                  <span className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-white/80 sm:text-xs">
                      {photo.category}
                    </span>
                    <span className="mt-1 block text-base font-bold leading-snug sm:text-lg">
                      {photo.title}
                    </span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo: ${lightboxPhoto.title}`}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeLightbox();
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 text-white sm:p-6"
          >
            <div className="relative flex max-h-[calc(85dvh-1.5rem)] w-full max-w-6xl flex-col">
              <div className="mb-3 flex items-start justify-between gap-4 sm:mb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9DD8FF]">
                    {lightboxPhoto.category}
                  </p>
                  <h3 className="mt-1 text-lg font-bold sm:text-xl">
                    {lightboxPhoto.title}
                  </h3>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo viewer"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X size={23} aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center">
                <button
                  type="button"
                  onClick={() => moveLightbox(-1)}
                  aria-label="View previous photo"
                  className="absolute left-1 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-[#0756A3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-3"
                >
                  <ChevronLeft size={25} aria-hidden="true" />
                </button>
                <img
                  src={lightboxPhoto.image}
                  srcSet={lightboxPhoto.srcSet}
                  sizes="94vw"
                  alt={lightboxPhoto.alt}
                  width={lightboxPhoto.width}
                  height={lightboxPhoto.height}
                  decoding="async"
                  className="max-h-[calc(85dvh-6rem)] max-w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => moveLightbox(1)}
                  aria-label="View next photo"
                  className="absolute right-1 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-[#0756A3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-3"
                >
                  <ChevronRight size={25} aria-hidden="true" />
                </button>
              </div>

              <p className="mt-3 text-right text-sm text-white/70" aria-live="polite">
                {photoIndex + 1} / {tghfPhotos.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoShowcase;
