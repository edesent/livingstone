import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources",
  description: `Where to start reading, and what we lean on at ${church.name}.`,
};

export default function Resources() {
  return (
    <>
      <PageHero
        eyebrow="Know Christ"
        title="Resources"
        lead="A short, honest list. Nothing here replaces reading the Bible itself and sitting under it with God's people on Sunday."
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-6 sm:py-24">
          <div data-reveal="0">
            <h2 className="display text-3xl text-ink">If you are starting from nothing</h2>
            <ol className="mt-7 space-y-6">
              {[
                {
                  h: "Read the Gospel of Mark",
                  b: "Sixteen short chapters, and the fastest-moving of the four Gospels. It is also what we are preaching through right now, so you can read ahead and come hear it opened up on Sunday.",
                },
                {
                  h: "Then read the Gospel of John",
                  b: "Mark shows you what Jesus did. John tells you plainly who He is, and why John wrote it down at all (John 20:31).",
                },
                {
                  h: "Start praying, badly",
                  b: "You do not need the right words. Tell God the truth about where you are. That is prayer.",
                },
              ].map((r, i) => (
                <li key={r.h} className="grid gap-4 sm:grid-cols-[2.5rem_1fr]">
                  <span className="display text-3xl text-gold">{i + 1}</span>
                  <div>
                    <h3 className="display text-xl text-ink">{r.h}</h3>
                    <p className="mt-2 text-muted">{r.b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-16" data-reveal="1">
            <h2 className="display text-3xl text-ink">Where to read the Bible online</h2>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {[
                {
                  name: "Bible Gateway",
                  url: "https://www.biblegateway.com/",
                  note: "Every major translation, free, searchable.",
                },
                {
                  name: "The Bible Project",
                  url: "https://bibleproject.com/explore/",
                  note: "Short videos that map out each book before you read it.",
                },
                {
                  name: "Baptist Faith & Message 2000",
                  url: "https://bfm.sbc.net/bfm2000/",
                  note: "The confession we hold to, in full.",
                },
              ].map((l) => (
                <li key={l.name} className="py-5">
                  <a href={l.url} target="_blank" rel="noreferrer" className="group flex flex-wrap items-baseline gap-x-5">
                    <span className="display text-xl text-ink group-hover:text-maroon">{l.name}</span>
                    <span className="text-sm text-muted">{l.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16 border-l-2 border-gold bg-stone p-9 text-paper" data-reveal="0">
            <p className="carved text-[0.58rem] text-gold">From this church</p>
            <h2 className="display mt-4 text-2xl text-paper">Closer to home</h2>
            {/* Their own material first; outside links above are a short, honest list. */}
            <ul className="mt-5 space-y-3 text-paper/80">
              <li>
                <Link href="/sermons" className="link-gold">
                  Recent sermons
                </Link>{" "}
                — the Gospel of Mark, week by week.
              </li>
              <li>
                <Link href="/gospel" className="link-gold">
                  What is the Gospel?
                </Link>{" "}
                — the whole thing on one page.
              </li>
              <li>
                <Link href="/beliefs" className="link-gold">
                  What we believe
                </Link>{" "}
                — where this church stands.
              </li>
              <li>
                <a href={church.facebook} className="link-gold">
                  Our Facebook page
                </a>{" "}
                — videos, flyers, and what is on this week.
              </li>
            </ul>
            <p className="mt-6 text-sm text-paper/60">
              Looking for something you cannot find?{" "}
              <Link href="/contact" className="link-gold">
                Ask us
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
