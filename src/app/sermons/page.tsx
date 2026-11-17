import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { VisitButton } from "@/components/VisitDialog";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sermons",
  description: `Recent messages from ${church.name} — currently working through the Gospel of Mark.`,
};

/**
 * The two most recent messages we could confirm from the church's own Facebook
 * posts. Add each new one to the top after Sunday; the newest becomes the
 * featured message automatically.
 */
const sermons = [
  {
    ref: "Mark 11:27–33",
    title: "By What Authority?",
    date: "2026-11-15",
    display: "Sunday 15 November 2026",
    note: "The chief priests want to know who gave Jesus the right. He answers their question with a question.",
  },
  {
    ref: "Mark 11:12–26",
    title: "The Wrath of Jesus",
    date: "2026-11-08",
    display: "Sunday 8 November 2026",
    note: "The fig tree and the temple. What Jesus does when worship has gone rotten.",
  },
];

export default function Sermons() {
  const [latest, ...rest] = sermons;

  return (
    <>
      <PageHero
        eyebrow="Preach Christ"
        title="Sermons"
        lead="We work straight through a book of the Bible, a passage at a time. Nothing skipped, nothing softened."
      />

      {/* The series, as they brand it */}
      <section className="border-b border-rule bg-stone-2">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6 px-5 py-10 sm:px-6">
          <div>
            <p className="carved text-[0.58rem] text-gold">Current series</p>
            <h2 className="display mt-3 text-3xl text-paper sm:text-4xl">The Gospel of Mark</h2>
          </div>
          <p className="carved text-[0.68rem] text-gold-light">Servant · Savior · Sovereign</p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
          <article className="border border-rule bg-paper p-9 sm:p-12" data-reveal="0">
            <p className="carved text-[0.58rem] text-maroon">Most recent</p>
            <p className="time mt-6 text-sm tracking-wide text-gold">{latest.ref}</p>
            <h2 className="display mt-2 text-4xl text-ink sm:text-5xl">{latest.title}</h2>
            <p className="time mt-3 text-sm text-muted">{latest.display}</p>
            <p className="mt-6 max-w-xl text-muted">{latest.note}</p>
            <a
              href={church.facebook}
              className="carved mt-9 inline-block bg-stone px-7 py-3.5 text-[0.62rem] text-paper transition-colors hover:bg-maroon"
            >
              Watch on Facebook
            </a>
          </article>

          <ul className="mt-px divide-y divide-rule border-x border-b border-rule">
            {rest.map((s, i) => (
              <li key={s.ref} data-reveal={String(i + 1)}>
                <a
                  href={church.facebook}
                  className="group flex flex-col gap-1 p-7 transition-colors hover:bg-stone sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-6"
                >
                  <span className="time shrink-0 text-[0.72rem] tracking-wide text-gold sm:w-28">{s.ref}</span>
                  <span className="display flex-1 text-2xl text-ink transition-colors group-hover:text-paper">
                    {s.title}
                  </span>
                  <span className="time shrink-0 text-xs text-muted transition-colors group-hover:text-paper/60">
                    {s.display}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-14 border-l-2 border-gold bg-paper py-2 pl-6" data-reveal="0">
            <p className="text-muted">
              Every message is recorded and posted after the service. The back catalogue — including the
              earlier weeks of Mark and the series on Psalm 2,{" "}
              <span className="text-ink">“The Lord Reigns”</span> — is on our Facebook page and our YouTube
              channel.
            </p>
            <p className="mt-4">
              <a href={church.facebook} className="link-gold text-maroon">
                All our videos on Facebook
              </a>
            </p>
          </div>

          <div className="mt-16 text-center" data-reveal="0">
            <h2 className="display text-3xl text-ink">Better than listening: be here.</h2>
            <p className="mx-auto mt-4 max-w-lg text-muted">
              Sunday School at 9:30, worship at 10:45, every Sunday on New Dennison Road.
            </p>
            <VisitButton
              className="carved mt-7 inline-block border border-stone px-7 py-3.5 text-[0.62rem] text-stone transition-colors hover:bg-stone hover:text-paper"
            >
              Plan a visit
            </VisitButton>
          </div>
        </div>
      </section>
    </>
  );
}
