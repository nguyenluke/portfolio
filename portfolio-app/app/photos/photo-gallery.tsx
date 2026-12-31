"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { PortfolioPhoto } from "@/lib/cloudinary";

const INITIAL_BATCH_SIZE = 16;

interface PhotoGalleryProps {
  photos: PortfolioPhoto[];
  categories: string[];
}

export default function PhotoGallery({ photos, categories }: PhotoGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_BATCH_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const showCategoryFilter = categories.length >= 2;

  const filteredPhotos = useMemo(() => {
    if (!showCategoryFilter || selectedCategory === "All") return photos;
    return photos.filter((photo) => photo.category === selectedCategory);
  }, [photos, selectedCategory, showCategoryFilter]);

  const visiblePhotos = useMemo(
    () => filteredPhotos.slice(0, visibleCount),
    [filteredPhotos, visibleCount]
  );

  const remainingCount = filteredPhotos.length - visiblePhotos.length;
  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  function handleSelectCategory(category: string) {
    setSelectedCategory(category);
    setVisibleCount(INITIAL_BATCH_SIZE);
    setLightboxIndex(null);
  }

  function openLightbox(index: number, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setLightboxIndex(index);
  }

  function closeLightbox() {
    setLightboxIndex(null);
  }

  function showPrevious() {
    setLightboxIndex((current) => {
      if (current === null || filteredPhotos.length === 0) return current;
      return (current - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }

  function showNext() {
    setLightboxIndex((current) => {
      if (current === null || filteredPhotos.length === 0) return current;
      return (current + 1) % filteredPhotos.length;
    });
  }

  const isLightboxOpen = lightboxIndex !== null;

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      lastTriggerRef.current?.focus();
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((current) => {
          if (current === null || filteredPhotos.length === 0) return current;
          return (current - 1 + filteredPhotos.length) % filteredPhotos.length;
        });
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((current) => {
          if (current === null || filteredPhotos.length === 0) return current;
          return (current + 1) % filteredPhotos.length;
        });
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null || filteredPhotos.length < 2) return;
    const neighborIndices = [
      (lightboxIndex + 1) % filteredPhotos.length,
      (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length,
    ];
    for (const index of neighborIndices) {
      const preloader = new window.Image();
      preloader.src = filteredPhotos[index].fullUrl;
    }
  }, [lightboxIndex, filteredPhotos]);

  if (photos.length === 0) {
    return (
      <div className="mx-auto my-24 max-w-xl rounded-sm border border-[#7F011F]/20 p-10 text-center">
        <p className="text-xl">No photos found yet</p>
        <p className="mt-3 text-sm opacity-75">
          Upload images to your Cloudinary Media Library and they will appear
          here automatically.
        </p>
      </div>
    );
  }

  return (
    <section aria-label="Photography portfolio" className="mx-auto max-w-[1600px] px-4 pb-20 pt-6">
      {showCategoryFilter && (
        <div
          role="tablist"
          aria-label="Filter photos by category"
          className="mb-8 flex flex-wrap items-center justify-center gap-2"
        >
          {["All", ...categories].map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(category)}
                className={`cursor-pointer border px-4 py-1.5 text-xs uppercase tracking-wider transition-colors ${
                  isActive
                    ? "border-[#7F011F] bg-[#7F011F] text-[#FFF9EA]"
                    : "border-[#7F011F]/30 text-[#7F011F] hover:border-[#7F011F]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="columns-1 gap-5 sm:columns-2 md:columns-3 lg:columns-4">
        {visiblePhotos.map((photo, index) => (
          <figure key={photo.id} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={(event) => openLightbox(index, event.currentTarget)}
              aria-label={`View ${photo.alt}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-[#7F011F]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F011F]"
            >
              <Image
                src={photo.thumbnailUrl}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                unoptimized
                loading={index < 4 ? "eager" : "lazy"}
                className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              {photo.caption && (
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#160508]/75 via-[#160508]/30 to-transparent px-3 pb-2.5 pt-8 text-left text-xs text-[#FFF9EA] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {photo.caption}
                </figcaption>
              )}
            </button>
          </figure>
        ))}
      </div>

      {remainingCount > 0 && (
        <div className="mt-12 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((current) => current + INITIAL_BATCH_SIZE)
            }
            className="cursor-pointer border border-[#7F011F] px-8 py-2.5 text-sm uppercase tracking-wider text-[#7F011F] transition-colors hover:bg-[#7F011F] hover:text-[#FFF9EA]"
          >
            Load more ({remainingCount} left)
          </button>
        </div>
      )}

      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#160508]/95 p-4 text-[#FFF9EA] backdrop-blur-sm md:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-4 text-xs uppercase tracking-widest"
          >
            <span>
              {lightboxIndex + 1} / {filteredPhotos.length}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="cursor-pointer px-3 py-1 text-2xl leading-none transition-opacity hover:opacity-60"
            >
              ×
            </button>
          </div>

          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[82vh] w-full max-w-6xl items-center justify-center"
          >
            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous photo"
                className="absolute left-0 z-10 cursor-pointer px-3 py-4 text-3xl transition-opacity hover:opacity-60 md:-left-12"
              >
                ←
              </button>
            )}

            <Image
              key={activePhoto.id}
              src={activePhoto.fullUrl}
              alt={activePhoto.alt}
              width={activePhoto.width}
              height={activePhoto.height}
              unoptimized
              className="max-h-[82vh] w-auto max-w-full object-contain"
            />

            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-0 z-10 cursor-pointer px-3 py-4 text-3xl transition-opacity hover:opacity-60 md:-right-12"
              >
                →
              </button>
            )}
          </div>

          {(activePhoto.caption || activePhoto.category) && (
            <div
              onClick={(event) => event.stopPropagation()}
              className="mt-4 flex flex-col items-center gap-1 text-center"
            >
              {activePhoto.caption && (
                <p className="text-sm">{activePhoto.caption}</p>
              )}
              {activePhoto.category && (
                <p className="text-xs uppercase tracking-widest opacity-65">
                  {activePhoto.category}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
