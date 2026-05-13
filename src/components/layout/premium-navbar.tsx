"use client";

import { useState } from "react";
import type { NavItem } from "@/types/business";

type PremiumNavbarProps = {
  brandName: string;
  brandType: string;
  links: NavItem[];
  bookingLabel: string;
  bookingHref: string;
  mobileMenuLabel: string;
};

export function PremiumNavbar({
  brandName,
  brandType,
  links,
  bookingLabel,
  bookingHref,
  mobileMenuLabel
}: PremiumNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1c1512d9] backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between">
        <a href="#home" className="group">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#d7c6b5]">{brandType}</p>
          <p className="text-xl font-semibold tracking-[0.04em] text-[#fdf4e9] transition group-hover:text-[#f4cc9f]">{brandName}</p>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-[#dbc8b6] lg:flex">
          {links.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-[#fff4e7]">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={bookingHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold tracking-[0.02em] text-[var(--color-primary-foreground)] transition hover:brightness-110"
          >
            {bookingLabel}
          </a>
        </div>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-label={mobileMenuLabel}
          onClick={() => setIsOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-sm text-[#fff0df] transition hover:border-[#f4cc9f] lg:hidden"
        >
          <span className="sr-only">{mobileMenuLabel}</span>
          <span className="text-lg">{isOpen ? "x" : "+"}</span>
        </button>
      </div>

      {isOpen ? (
        <div className="mobile-menu border-t border-white/10 bg-[#1b1512f5] lg:hidden">
          <div className="section-shell py-4">
            <nav className="flex flex-col gap-1">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl px-4 py-3 text-[#e7d7c8] transition hover:bg-white/10 hover:text-[#fff4e7]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={bookingHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex justify-center rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-[var(--color-primary-foreground)]"
              >
                {bookingLabel}
              </a>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
