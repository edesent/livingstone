"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Seal from "@/components/Seal";
import { VisitButton } from "@/components/VisitDialog";
import { church, nav } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-stone/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <Seal uid="hdr" ring={false} className="h-10 w-10 sm:h-11 sm:w-11" />
            <span className="leading-none">
              <span className="block font-[family-name:var(--font-carved)] text-[0.95rem] font-semibold tracking-[0.1em] text-paper sm:text-[1.05rem]">
                LIVING<span className="text-gold">STONE</span>
              </span>
              <span className="mt-1 block font-[family-name:var(--font-carved)] text-[0.52rem] tracking-[0.26em] text-paper/55 sm:text-[0.58rem]">
                COMMUNITY CHURCH
              </span>
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-5 lg:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`carved text-[0.66rem] transition-colors hover:text-gold ${
                  path === n.href ? "text-gold" : "text-paper/75"
                }`}
              >
                {n.short}
              </Link>
            ))}
          </nav>

          <VisitButton
            className="ml-auto hidden shrink-0 border border-gold/70 px-4 py-2 font-[family-name:var(--font-carved)] text-[0.62rem] font-semibold tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-stone lg:ml-5 lg:block"
          >
            PLAN A VISIT
          </VisitButton>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center border border-gold/50 text-gold lg:hidden"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
              {open ? (
                <path d="M4 4 L16 16 M16 4 L4 16" stroke="currentColor" strokeWidth="1.8" fill="none" />
              ) : (
                <path d="M3 6 H17 M3 10 H17 M3 14 H17" stroke="currentColor" strokeWidth="1.8" fill="none" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Sibling of the blurred header on purpose: nested inside it, a fixed
          panel is clipped by the backdrop filter and becomes untappable. */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col stone-ground lg:hidden">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <span className="font-[family-name:var(--font-carved)] text-[0.95rem] font-semibold tracking-[0.1em] text-paper">
              LIVING<span className="text-gold">STONE</span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center border border-gold/50 text-gold"
            >
              <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
                <path d="M4 4 L16 16 M16 4 L4 16" stroke="currentColor" strokeWidth="1.8" fill="none" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-6">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="block border-b border-white/10 py-4 font-[family-name:var(--font-display)] text-2xl text-paper"
              >
                {n.label}
              </Link>
            ))}
            <VisitButton
              onClick={() => setOpen(false)}
              className="carved mt-7 w-full border border-gold bg-gold px-6 py-4 text-[0.65rem] text-stone"
            >
              Plan a visit
            </VisitButton>
            <div className="mt-8 text-sm text-paper/60">
              <p className="time">
                {church.streetNumber} {church.street}
              </p>
              <p className="time">
                {church.city}, {church.stateCode} {church.zip}
              </p>
              <p className="time mt-3">Sunday School 9:30 am · Worship 10:45 am</p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
