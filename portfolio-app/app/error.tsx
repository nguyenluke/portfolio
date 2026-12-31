"use client";

import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center"
    >
      <h1 className="text-3xl md:text-4xl">Something went wrong</h1>
      <p className="mt-4 text-sm opacity-80">
        An unexpected error occurred while loading this page.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 cursor-pointer border border-[#7F011F] px-6 py-2 text-xs uppercase tracking-wider transition-colors hover:bg-[#7F011F] hover:text-[#FFF9EA]"
      >
        Try again
      </button>
    </main>
  );
}
