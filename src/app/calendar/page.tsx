import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import {
  addMonths,
  daysInMonth,
  entriesBetween,
  fmtDay,
  fmtTime,
  monthOf,
  nowInChurch,
  upcoming,
  weekday,
} from "@/lib/schedule";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Calendar",
  description: `Services and events at ${church.name} — Sunday School, worship, Evangelism & Prayer Nights and what is coming up.`,
};

const DOW = ["S", "M", "T", "W", "T", "F", "S"];

/** One month, filled in from the service rules and the events list. */
function Month({ ym, today }: { ym: string; today: string }) {
  const first = `${ym}-01`;
  const pad = weekday(first);
  const days = daysInMonth(ym);
  const last = `${ym}-${String(days).padStart(2, "0")}`;
  const entries = entriesBetween(first, last);

  const byDay = new Map<string, typeof entries>();
  for (const e of entries) {
    const list = byDay.get(e.date) ?? [];
    list.push(e);
    byDay.set(e.date, list);
  }

  return (
    <div>
      <h2 className="display text-2xl text-ink">
        {fmtDay(first, { month: "long", year: "numeric" })}
      </h2>
      <div className="mt-5 grid grid-cols-7 gap-px border border-rule bg-rule">
        {DOW.map((d, i) => (
          <div
            key={i}
            className="carved bg-paper py-2 text-center text-[0.52rem] text-muted"
            aria-hidden="true"
          >
            {d}
          </div>
        ))}
        {Array.from({ length: pad }).map((_, i) => (
          <div key={`pad-${i}`} className="bg-paper/40" />
        ))}
        {Array.from({ length: days }).map((_, i) => {
          const iso = `${ym}-${String(i + 1).padStart(2, "0")}`;
          const list = byDay.get(iso) ?? [];
          const hasEvent = list.some((e) => e.kind === "event");
          const isToday = iso === today;
          return (
            <div
              key={iso}
              className={`min-h-[4.2rem] bg-paper p-1.5 sm:min-h-[5.5rem] sm:p-2 ${
                isToday ? "ring-2 ring-inset ring-gold" : ""
              }`}
            >
              <span
                className={`time block text-[0.7rem] ${
                  hasEvent ? "font-semibold text-maroon" : isToday ? "font-semibold text-ink" : "text-muted"
                }`}
              >
                {i + 1}
              </span>
              <ul className="mt-1 space-y-0.5">
                {list.map((e, k) => (
                  <li
                    key={`${iso}-${k}`}
                    className={`truncate text-[0.56rem] leading-tight sm:text-[0.62rem] ${
                      e.kind === "event" ? "font-semibold text-maroon" : "text-muted"
                    }`}
                    title={e.title}
                  >
                    {e.kind === "event" ? "● " : ""}
                    {e.title}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
        {/* Square off the last row so the month ends on a clean edge. */}
        {Array.from({ length: (7 - ((pad + days) % 7)) % 7 }).map((_, i) => (
          <div key={`tail-${i}`} className="bg-paper/40" />
        ))}
      </div>
    </div>
  );
}

export default function Calendar() {
  const today = nowInChurch().date;
  const thisMonth = monthOf(today);
  const next = upcoming(8);

  return (
    <>
      <PageHero
        eyebrow="Glorify Christ"
        title="Calendar"
        lead="Everything that is on, filled in from our regular week — Sunday School, worship, and the Wednesday prayer nights — plus whatever else is coming."
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-2">
            <div data-reveal="0">
              <Month ym={thisMonth} today={today} />
            </div>
            <div data-reveal="1">
              <Month ym={addMonths(thisMonth, 1)} today={today} />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-xs text-muted">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-maroon" /> Special event
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rule" /> Regular service
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 border border-gold" /> Today
            </span>
          </div>
        </div>
      </section>

      <section className="stone-ground">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-6 sm:py-24">
          <h2 className="display text-4xl text-paper">Next up</h2>
          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {next.map((e, i) => (
              <li
                key={`${e.date}-${e.title}-${i}`}
                className="flex flex-col gap-1 py-5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-6"
              >
                <span className="time shrink-0 text-sm text-gold sm:w-36">
                  {fmtDay(e.date, { weekday: "short", month: "short", day: "numeric" })}
                </span>
                <span className="flex-1">
                  <span
                    className={`block ${
                      e.kind === "event" ? "display text-xl text-paper" : "text-paper/85"
                    }`}
                  >
                    {e.title}
                  </span>
                  {e.note && <span className="mt-1 block text-sm text-paper/50">{e.note}</span>}
                </span>
                <span className="time shrink-0 text-sm text-paper/60">{e.when ?? fmtTime(e.time24)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="border border-gold/30 p-7">
              <p className="carved text-[0.58rem] text-gold">Every week</p>
              <p className="time mt-4 text-paper/80">
                Sunday School <span className="text-paper">9:30 am</span>
                <br />
                Worship Service <span className="text-paper">10:45 am</span>
              </p>
            </div>
            <div className="border border-gold/30 p-7">
              <p className="carved text-[0.58rem] text-gold">Twice a month</p>
              <p className="time mt-4 text-paper/80">
                Evangelism &amp; Prayer Night
                <br />
                <span className="text-paper">6:30 pm</span>, 1st &amp; 3rd Wednesday
              </p>
            </div>
          </div>

          <p className="mt-12 text-sm text-paper/55">
            Something missing, or a date to add?{" "}
            <Link href="/contact" className="link-gold">
              Let us know
            </Link>
            . Services from{" "}
            <span className="time">{fmtDay(today, { month: "long", day: "numeric" })}</span> onward are filled
            in automatically — nobody has to retype them each month.
          </p>
        </div>
      </section>
    </>
  );
}
