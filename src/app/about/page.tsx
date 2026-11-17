import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Seal from "@/components/Seal";
import { church, creed, mission, pastor } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: `Who we are: a country Southern Baptist church outside ${church.city}, ${church.state}, with ${pastor.title} ${pastor.name}.`,
};

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            A country church
            <br />
            on New Dennison Road.
          </>
        }
        lead={church.welcome}
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="prose-church text-lg text-muted" data-reveal="0">
            <p>
              LivingStone is not a big church, and we are not trying to pretend otherwise. We are a group of
              families out past the edge of {church.city}, in a white building with a playground beside it, who gather
              every Sunday because we believe the God who made us has spoken and is worth listening to.
            </p>
            <p>
              What happens here is simple on purpose. We sing. We pray — out loud, for each other, by name. The
              Bible is opened and preached straight through, book by book. And then we go back out into the
              week and try to live like it is true.
            </p>
            <p>
              If you are looking for a production, we are not it. If you are looking for people who will learn
              your name and show up when things go wrong, come and sit with us on Sunday.
            </p>
          </div>
        </div>
      </section>

      {/* Our mission, their words */}
      <section className="stone-ground">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-6 sm:py-24" data-reveal="0">
          <Seal uid="about" className="mx-auto h-24 w-24" />
          <p className="carved mt-8 text-[0.58rem] text-gold">Our mission</p>
          <p className="display mt-6 text-[1.4rem] leading-snug text-paper sm:text-[1.95rem]">{mission}</p>
        </div>
      </section>

      {/* The three verbs, explained */}
      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-6 sm:py-24">
          <h2 className="display text-4xl text-ink" data-reveal="0">
            What the seal means
          </h2>
          <p className="mt-5 max-w-2xl text-muted" data-reveal="0">
            A cross set into a stone, with three words around the edge. The stone is 1 Peter 2 — Christ the
            living stone, and His people built up as living stones into a spiritual house. The three words are
            the order of our priorities, and we mean them in that order.
          </p>
          <div className="mt-12 space-y-px bg-rule">
            {creed.map((c, i) => (
              <div key={c.verb} className="bg-paper p-8" data-reveal={String(i)}>
                <h3 className="display text-2xl text-ink">{c.verb}</h3>
                <p className="mt-3 text-muted">{c.line}</p>
                <Link href={c.href} className="carved mt-5 inline-block text-[0.6rem] text-maroon hover:text-gold">
                  {c.linkLabel} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The pastor */}
      <section className="border-t border-rule bg-paper">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-10 sm:grid-cols-[15rem_1fr]" data-reveal="0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pastor.photo}
              alt={pastor.photoAlt}
              className="w-full max-w-xs border border-rule"
              width={1215}
              height={1620}
              loading="lazy"
            />
            <div>
              <p className="carved text-[0.58rem] text-muted">Our pastor</p>
              <h2 className="display mt-3 text-4xl text-ink">
                {pastor.title} {pastor.name}
              </h2>
              <div className="prose-church mt-5 text-muted">
                <p>
                  Pastor Matt came to LivingStone at the end of 2025 and will mark his first year with us this
                  December. He preaches expositionally — we are in the Gospel of Mark at the moment — and he
                  is as likely to record a Sunday preview from the front seat of his truck as from a study.
                </p>
                <p>
                  He is serious about two things in particular: that this church would be a praying church,
                  and that the lost around us would hear the Gospel. The Wednesday Evangelism &amp; Prayer
                  Nights are where those two meet.
                </p>
              </div>
              <Link
                href="/contact"
                className="carved mt-7 inline-block border border-stone px-6 py-3 text-[0.62rem] text-stone transition-colors hover:bg-stone hover:text-paper"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-px bg-rule sm:grid-cols-3" data-reveal="1">
            {[
              { k: "Where", v: `${church.streetNumber} ${church.street}, ${church.city}, ${church.stateCode}` },
              { k: "Who", v: "Southern Baptist Convention" },
              { k: "Preaching", v: "Straight through the book" },
            ].map((d) => (
              <div key={d.k} className="bg-paper px-6 py-7">
                <p className="carved text-[0.55rem] text-muted">{d.k}</p>
                <p className="time mt-2 text-sm text-ink">{d.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
