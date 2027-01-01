"use client";

import Image from "next/image";
import { useLayoutEffect, useState } from "react";

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
}

export default function YouTubeEmbed({ videoId, title }: YouTubeEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [thumbnailQuality, setThumbnailQuality] = useState<
    "maxresdefault" | "hqdefault"
  >("maxresdefault");

  // Next.js 16 Cache Components preserves hidden routes with React <Activity>.
  // Resetting when the route hides unmounts the iframe so audio cannot keep
  // playing or resume on Space/click after navigating away.
  useLayoutEffect(() => {
    return () => {
      setIsLoaded(false);
    };
  }, []);

  const thumbnailUrl = `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/${thumbnailQuality}.jpg`;

  if (isLoaded) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-[#7F011F]">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsLoaded(true)}
      aria-label={`Play video: ${title}`}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-[#7F011F] text-[#FFF9EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F011F]"
    >
      <Image
        src={thumbnailUrl}
        alt={`Thumbnail for ${title}`}
        fill
        unoptimized
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        onError={() => {
          if (thumbnailQuality === "maxresdefault") {
            setThumbnailQuality("hqdefault");
          }
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[#160508]/25 transition-colors duration-300 group-hover:bg-[#160508]/10"
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFF9EA]/70 bg-[#7F011F]/90 pl-1 text-xl shadow-md transition-transform duration-300 group-hover:scale-110"
      >
        ▶
      </span>
    </button>
  );
}
