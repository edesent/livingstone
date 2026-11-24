"use client";

import { useEffect, useMemo, useState } from "react";
import type { SermonVideo } from "@/lib/youtube";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path d="M8 5.5 18 12 8 18.5Z" fill="currentColor" />
    </svg>
  );
}

export default function SermonLibrary({ sermons }: { sermons: SermonVideo[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = useMemo(
    () => sermons.find((sermon) => sermon.id === activeId) ?? null,
    [activeId, sermons],
  );

  useEffect(() => {
    if (!active) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [active]);

  return (
    <>
      <div className="grid gap-px border border-rule bg-rule md:grid-cols-2 xl:grid-cols-3">
        {sermons.map((sermon, index) => (
          <button
            key={sermon.id}
            type="button"
            onClick={() => setActiveId(sermon.id)}
            className="group bg-paper text-left transition-colors hover:bg-stone"
            data-reveal={String(index % 3)}
          >
            <span className="relative block overflow-hidden bg-stone">
              {/* YouTube thumbnails are dynamic feed content, so a plain image avoids remote-host config churn. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sermon.thumbnail}
                alt=""
                className="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.025] group-hover:opacity-75"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-stone/65 via-transparent to-transparent" />
              <span className="absolute right-5 bottom-5 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-stone shadow-lg transition-transform group-hover:scale-110">
                <PlayIcon />
              </span>
            </span>
            <span className="block p-6 sm:p-7">
              <span className="time text-xs tracking-wide text-maroon group-hover:text-gold-light">
                {sermon.published}
              </span>
              <span className="display mt-3 block text-2xl text-ink transition-colors group-hover:text-paper">
                {sermon.title}
              </span>
              <span className="mt-4 block text-sm text-muted transition-colors group-hover:text-paper/60">
                Watch this message on the LivingStone website
              </span>
            </span>
          </button>
        ))}
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-stone/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setActiveId(null);
          }}
        >
          <div className="w-full max-w-6xl">
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="display line-clamp-1 text-xl text-paper sm:text-2xl">{active.title}</p>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="carved shrink-0 border border-gold/60 px-4 py-2 text-[0.58rem] text-gold transition-colors hover:bg-gold hover:text-stone"
              >
                Close
              </button>
            </div>
            <div className="aspect-video overflow-hidden border border-white/10 bg-black shadow-2xl">
              <iframe
                src={`https://www.youtube.com/embed/${active.id}?autoplay=1&rel=0`}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
