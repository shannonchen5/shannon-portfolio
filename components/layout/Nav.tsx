"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { isNavItemActive } from "@/lib/nav-active";
import { MobileMenu } from "./MobileMenu";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let framed = false;
    const onScroll = () => {
      if (framed) return;
      framed = true;
      requestAnimationFrame(() => {
        framed = false;
        setScrolled((prev) => {
          const next = window.scrollY > 8;
          return prev === next ? prev : next;
        });
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "site-nav sticky top-0 z-50 text-[var(--ink)] backdrop-blur-[32px] backdrop-saturate-[1.8]",
        scrolled ? "is-scrolled bg-white/42" : "bg-white/30",
      )}
    >
      <nav
        className="mx-auto flex h-16 w-full max-w-[var(--page-max)] items-center justify-between px-[var(--page-gutter)]"
        aria-label="Primary"
      >
        <Link
          href="/"
          className="link-draw text-sm font-semibold tracking-tight text-[var(--ink)]"
        >
          {pathname === "/" ? site.name : "Home"}
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => {
            const active = isNavItemActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "link-draw text-sm font-medium text-[color-mix(in_srgb,var(--ink)_62%,transparent)] hover:text-[var(--ink)]",
                    active && "text-[var(--ink)]",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <MobileMenu />
      </nav>
    </header>
  );
}
