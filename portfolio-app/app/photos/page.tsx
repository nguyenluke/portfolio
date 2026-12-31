import type { Metadata } from "next";
import { Suspense } from "react";
import { getCloudinaryPhotos } from "@/lib/cloudinary";
import PhotoGallery from "./photo-gallery";

export const metadata: Metadata = {
  title: "Photos",
  description: "Photography portfolio curated via Cloudinary.",
};

function PhotosSkeleton() {
  const heights = [
    "h-72",
    "h-56",
    "h-80",
    "h-64",
    "h-64",
    "h-80",
    "h-56",
    "h-72",
  ];

  return (
    <div
      aria-busy="true"
      aria-label="Loading photos"
      className="mx-auto max-w-[1600px] columns-1 gap-5 px-4 pb-20 pt-6 sm:columns-2 md:columns-3 lg:columns-4"
    >
      {heights.map((height, index) => (
        <div
          key={index}
          className={`mb-5 w-full break-inside-avoid animate-pulse bg-[#7F011F]/10 ${height}`}
        />
      ))}
    </div>
  );
}

async function PhotosContent() {
  const result = await getCloudinaryPhotos();

  if (result.status === "unconfigured") {
    return (
      <div className="mx-auto my-24 max-w-xl border border-[#7F011F]/25 p-8 text-center">
        <h1 className="text-2xl">Connect Cloudinary to load your photos</h1>
        <p className="mt-3 text-sm opacity-80">
          Add the following keys to{" "}
          <code className="bg-[#7F011F]/10 px-1.5 py-0.5 text-xs">
            .env.local
          </code>{" "}
          and restart the dev server:
        </p>
        <ul className="mt-4 space-y-1 text-xs opacity-85">
          {result.missing.map((key) => (
            <li key={key}>
              <code>{key}</code>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (result.status === "error") {
    return (
      <div className="mx-auto my-24 max-w-xl border border-[#7F011F]/25 p-8 text-center">
        <h1 className="text-2xl">Unable to load photos</h1>
        <p className="mt-3 text-sm opacity-80">{result.message}</p>
      </div>
    );
  }

  return (
    <PhotoGallery photos={result.photos} categories={result.categories} />
  );
}

export default function PhotosPage() {
  return (
    <main id="main-content">
      <h1 className="sr-only">Photos</h1>
      <Suspense fallback={<PhotosSkeleton />}>
        <PhotosContent />
      </Suspense>
    </main>
  );
}
