"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/data/site";

interface HeaderProps {
  brandName: string;
  fullName: string;
  menuItems: readonly NavItem[];
}

export default function Header({
  brandName,
  fullName,
  menuItems,
}: HeaderProps) {
  const pathname = usePathname();

  return (
    <header className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-3 px-4 py-5 sm:px-6 md:grid-cols-3 md:gap-4">
      <Link
        href="/"
        className="justify-self-center text-xs tracking-wide transition-opacity hover:opacity-70 md:justify-self-start md:text-sm"
      >
        {fullName}
      </Link>

      <Link
        href="/"
        className="order-first justify-self-center text-4xl leading-none tracking-tight transition-opacity hover:opacity-80 md:order-none"
      >
        {brandName}
      </Link>

      <nav
        aria-label="Primary"
        className="flex flex-wrap items-center justify-center gap-1 md:justify-self-end"
      >
        {menuItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`px-3 py-1.5 text-xs uppercase tracking-wider transition-opacity hover:underline hover:underline-offset-4 md:px-4 md:text-sm ${
                isActive ? "underline underline-offset-4" : "opacity-85"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
