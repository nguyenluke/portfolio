import type { Metadata } from "next";
import { Fragment } from "react";
import VideoCarousel from "@/components/ui/video-carousel";
import { VIDEO_CATEGORIES } from "@/data/projects";

export const metadata: Metadata = {
  title: "Videos",
  description: "Music videos, event coverage, and filmmaking work.",
};

export default function VideosPage() {
  return (
    <main id="main-content">
      <h1 className="sr-only">Videos</h1>
      {VIDEO_CATEGORIES.map((category, index) => (
        <Fragment key={category.id}>
          {index > 0 && (
            <hr className="mx-auto w-40 border-0 border-t border-[#7F011F]/30" />
          )}
          <VideoCarousel
            heading={category.title}
            projects={category.projects}
            ariaLabel={`${category.title} carousel`}
            hideDetails={category.hideDetails}
          />
        </Fragment>
      ))}
    </main>
  );
}
