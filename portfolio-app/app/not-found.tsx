import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center"
    >
      <p className="text-xs uppercase tracking-widest opacity-65">404</p>
      <h1 className="mt-3 text-3xl md:text-4xl">Page not found</h1>
      <p className="mt-4 text-sm opacity-80">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-8 border border-[#7F011F] px-6 py-2 text-xs uppercase tracking-wider transition-colors hover:bg-[#7F011F] hover:text-[#FFF9EA]"
      >
        Back to home
      </Link>
    </main>
  );
}
