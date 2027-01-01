"use client";

import { type KeyboardEvent, useState } from "react";
import type { MediaProject } from "@/data/projects";
import YouTubeEmbed from "./youtube-embed";

interface VideoCarouselProps {
  heading?: string;
  projects: readonly MediaProject[];
  ariaLabel: string;
  hideDetails?: boolean;
}

export default function VideoCarousel({
  heading,
  projects,
  ariaLabel,
  hideDetails = false,
}: VideoCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (projects.length === 0) {
    return (
      <section
        aria-label={ariaLabel}
        className="mx-auto max-w-2xl px-4 py-24 text-center"
      >
        {heading && (
          <h2 className="mb-6 text-3xl uppercase tracking-wide md:text-4xl">
            {heading}
          </h2>
        )}
        <p className="text-sm opacity-75">No projects added yet.</p>
      </section>
    );
  }

  const safeIndex = currentIndex % projects.length;
  const currentProject = projects[safeIndex];
  const hasMultiple = projects.length > 1;

  function showNext() {
    setCurrentIndex((index) => (index + 1) % projects.length);
  }

  function showPrevious() {
    setCurrentIndex((index) => (index - 1 + projects.length) % projects.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!hasMultiple) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  }

  return (
    <section
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      className="flex min-h-[82vh] flex-col justify-center px-4 py-16 sm:px-6"
    >
      {heading && (
        <h2 className="mb-12 text-center text-3xl uppercase tracking-wide md:mb-20 md:text-4xl">
          {heading}
        </h2>
      )}

      <div
        className={`mx-auto grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 md:gap-8 lg:gap-12 ${
          hideDetails ? "max-w-5xl" : "max-w-7xl"
        }`}
      >
        {hasMultiple ? (
          <button
            type="button"
            onClick={showPrevious}
            aria-label={`Previous ${heading ? heading.toLowerCase() : "project"}`}
            className="cursor-pointer p-2 text-2xl transition-opacity hover:opacity-50 md:text-3xl"
          >
            ←
          </button>
        ) : (
          <span aria-hidden="true" />
        )}

        <div
          aria-live="polite"
          className={
            hideDetails
              ? "min-w-0 w-full"
              : "grid min-w-0 grid-cols-1 items-center gap-8 md:grid-cols-2"
          }
        >
          <YouTubeEmbed
            key={currentProject.id}
            videoId={currentProject.videoId}
            title={currentProject.title}
          />

          {!hideDetails && (
            <div className="space-y-4">
              <h3 className="text-2xl leading-snug md:text-4xl">
                {currentProject.title}
              </h3>
              {currentProject.client && (
                <p className="text-sm md:text-base">{currentProject.client}</p>
              )}
              {currentProject.role && (
                <p className="text-sm opacity-80">{currentProject.role}</p>
              )}
              {hasMultiple && (
                <p className="pt-2 text-xs uppercase tracking-widest opacity-60">
                  {safeIndex + 1} / {projects.length}
                </p>
              )}
            </div>
          )}
        </div>

        {hasMultiple ? (
          <button
            type="button"
            onClick={showNext}
            aria-label={`Next ${heading ? heading.toLowerCase() : "project"}`}
            className="cursor-pointer p-2 text-2xl transition-opacity hover:opacity-50 md:text-3xl"
          >
            →
          </button>
        ) : (
          <span aria-hidden="true" />
        )}
      </div>

      {hasMultiple && (
        <div
          role="tablist"
          aria-label={`Choose ${heading ? heading.toLowerCase() : "project"}`}
          className="mx-auto mt-10 flex w-full max-w-7xl items-center justify-center gap-2.5"
        >
          {projects.map((project, index) => {
            const isSelected = index === safeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Go to ${project.title}`}
                onClick={() => setCurrentIndex(index)}
                className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-colors ${
                  isSelected
                    ? "bg-[#7F011F]"
                    : "bg-[#E6C3C4] hover:bg-[#7F011F]/50"
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
