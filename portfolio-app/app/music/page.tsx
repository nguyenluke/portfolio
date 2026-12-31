import type { Metadata } from "next";
import VideoCarousel from "@/components/ui/video-carousel";
import { MUSIC_PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Music",
  description: "Selected mixing, sound engineering, and music projects.",
};

export default function MusicPage() {
  return (
    <main id="main-content">
      <h1 className="sr-only">Music</h1>
      <VideoCarousel
        projects={MUSIC_PROJECTS}
        ariaLabel="Music projects carousel"
      />
    </main>
  );
}
