import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

export default function HomePage() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[calc(100vh-96px)] w-full max-w-5xl items-center justify-center px-6 py-12 md:justify-end md:pr-12 lg:pr-24"
    >
      <section aria-label="About" className="flex flex-col items-start gap-8">
        <h1 className="sr-only">{SITE_CONFIG.title}</h1>
        <p className="text-base leading-relaxed md:text-lg">
          {SITE_CONFIG.locationLine}
        </p>
        <p className="text-base leading-relaxed md:text-lg">
          {SITE_CONFIG.availabilityLine}
        </p>
        <ul className="flex items-center gap-4">
          {SITE_CONFIG.socialLinks.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (opens in a new tab)`}
                className="inline-flex transition-opacity hover:opacity-65"
              >
                <Image
                  src={social.iconSrc}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
