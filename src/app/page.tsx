import Link from "next/link";
import Seal from "@/components/Seal";
import { VisitButton } from "@/components/VisitDialog";
import { fmtTime, nextService, relativeDay, upcoming } from "@/lib/schedule";
import { church, creed, mission, pastor } from "@/lib/site";

/**
 * The concept: their own seal, opened out.
 *
 * LivingStone's mark is a cross set into a stone, ringed by three phrases they
 * put on every flyer — Know Christ · Preach Christ · Glorify Christ. Those three
 * verbs happen to be exactly the three things Pastor Matt asked this website to
 * do, so the home page is the seal taken apart: the ring becomes the spine of
 * the page, and each verb opens into what he asked for.
 *
 *   Know Christ    → "What is the Gospel?", what we believe, resources
 *   Preach Christ  → recent sermons (the Gospel of Mark series)
 *   Glorify Christ → the events calendar, Christmas Eve, the Prayer Initiative
 */
export default function Home() {
  const next = nextService();
  // Reach far enough ahead to catch Christmas Eve, not just the next few Sundays.
  const soon = upcoming(60).filter((e) => e.kind === "event");
  const christmas = soon.find((e) => e.title === "Christmas Eve Service");
  const others = soon.filter((e) => e.title !== "Christmas Eve Service").slice(0, 3);

  return (
    <>
      {/* ——— Hero: the seal ——— */}
      <section className="relative overflow-hidden bg-stone">
        {/* Their own building at sunset, fading down into the stone. The seal sits on the seam. */}
        <div className="relative h-[17rem] sm:h-[28rem] lg:h-[34rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/hero-sunset.jpg"
            alt="LivingStone Community Church at sunset: the white church building with its steps and ramp, the playground beside it, and a gold and blue evening sky behind the bare trees"
            className="h-full w-full object-cover object-[50%_70%]"
            fetchPriority="high"
          />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent to-stone" />
        </div>
        <div className="relative mx-auto -mt-20 flex max-w-5xl flex-col items-center px-5 pb-20 text-center sm:-mt-28 sm:px-6 sm:pb-24">
          <div data-reveal="0">
            <Seal uid="hero" className="h-36 w-36 drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)] sm:h-52 sm:w-52" />
          </div>

          <h1 className="mt-9 font-[family-name:var(--font-carved)] text-[2.1rem] font-bold leading-[1.05] tracking-[0.06em] text-paper sm:text-6xl">
            LIVING<span className="gold-text">STONE</span>
          </h1>
          <p className="mt-3 font-[family-name:var(--font-carved)] text-[0.68rem] tracking-[0.42em] text-paper/60 sm:text-sm sm:tracking-[0.5em]">
            COMMUNITY CHURCH
          </p>

          <div className="rule-gold mt-8 w-40 opacity-60" />

          <p className="display mt-8 max-w-2xl text-[1.75rem] text-paper sm:text-[2.6rem]">
            A country church that will not stop talking about Jesus.
          </p>
          <p className="mt-5 max-w-xl text-paper/70">
            {church.welcome} You are welcome here on Sunday morning, exactly as you are.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <VisitButton
              className="carved w-full bg-gold px-8 py-4 text-[0.68rem] text-stone transition-colors hover:bg-gold-light sm:w-auto"
            >
              Plan a visit
            </VisitButton>
            <Link
              href="/gospel"
              className="carved w-full border border-paper/35 px-8 py-4 text-[0.68rem] text-paper transition-colors hover:border-gold hover:text-gold sm:w-auto"
            >
              What is the Gospel?
            </Link>
          </div>

          {next && (
            <p className="time mt-10 text-sm text-paper/60">
              Next gathering —{" "}
              <span className="text-gold">
                {next.title}, {relativeDay(next.date)} at {fmtTime(next.time24)}
              </span>
            </p>
          )}
        </div>
      </section>

      {/* ——— Service times, the first thing a stranger looks for ——— */}
      <section className="border-b border-rule bg-paper">
        <div className="mx-auto grid max-w-5xl gap-px bg-rule px-0 sm:grid-cols-3">
          {[
            { label: "Sunday School", time: "9:30 am", note: "Every Sunday · all ages" },
            { label: "Worship Service", time: "10:45 am", note: "Every Sunday" },
            { label: "Evangelism & Prayer", time: "6:30 pm", note: "1st & 3rd Wednesday" },
          ].map((s) => (
            <div key={s.label} className="bg-paper px-6 py-8 text-center">
              <p className="carved text-[0.58rem] text-muted">{s.label}</p>
              <p className="time mt-2 text-3xl font-semibold text-ink">{s.time}</p>
              <p className="time mt-1 text-xs text-muted">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ——— Our name, our identity: living stones in Christ ——— */}
      <section className="stone-ground border-y border-gold/20">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-6 sm:py-20" data-reveal="0">
          <p className="carved text-[0.6rem] tracking-[0.22em] text-gold">Our name · Our foundation</p>
          <h2 className="display mt-5 text-3xl leading-tight text-paper sm:text-4xl">
            Living Stones, Built Upon Christ
          </h2>
          <blockquote className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-paper/85 sm:text-xl">
            “As you come to Him, a Living Stone rejected by men but in the sight of God chosen and precious,
            you yourselves like living stones are being built up as a spiritual house, to be a holy priesthood,
            to offer spiritual sacrifices acceptable to God through Jesus Christ.”
          </blockquote>
          <p className="carved mt-7 text-[0.62rem] tracking-[0.16em] text-gold-light">1 Peter 2:4–5 · ESV</p>
        </div>
      </section>

      {/* ——— The ring, opened out ——— */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
          <div className="text-center" data-reveal="0">
            <p className="carved text-[0.6rem] text-muted">Three things we are here to do</p>
            <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
              Know Christ. Preach Christ. <span className="text-maroon">Glorify Christ.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-muted">
              It is written around the edge of our seal, and it is the whole of what we are trying to do out
              here on New Dennison Road.
            </p>
          </div>

          <div className="mt-14 grid gap-px bg-rule sm:grid-cols-3">
            {creed.map((c, i) => (
              <Link
                key={c.verb}
                href={c.href}
                className="group flex flex-col bg-paper p-8 transition-colors hover:bg-stone sm:p-9"
                data-reveal={String(i + 1)}
              >
                <span className="carved text-[0.58rem] text-gold">0{i + 1}</span>
                <h3 className="display mt-5 text-[2.1rem] leading-tight text-ink transition-colors group-hover:text-paper sm:text-[2.4rem]">
                  {c.verb}
                </h3>
                <p className="mt-4 flex-1 text-[1.02rem] text-muted transition-colors group-hover:text-paper/70">
                  {c.line}
                </p>
                <span className="carved mt-7 text-[0.6rem] text-maroon transition-colors group-hover:text-gold">
                  {c.linkLabel} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Preach Christ: the series they are in right now ——— */}
      <section className="stone-ground">
        {/* The room, seen from where the preaching happens: the open Bible on the pulpit. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photos/sanctuary.jpg"
          alt="The sanctuary at LivingStone seen from behind the pulpit: an open Bible on the wooden pulpit, rows of grey chairs, wood-panelled walls and a wooden cross at the back of the room"
          className="h-64 w-full object-cover object-[50%_50%] sm:h-[30rem]"
          loading="lazy"
        />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div data-reveal="0">
              <p className="carved text-[0.6rem] text-gold">Now preaching</p>
              <h2 className="display mt-5 text-[2.6rem] leading-[0.98] text-paper sm:text-6xl">
                The Gospel
                <br />
                of Mark
              </h2>
              <p className="carved mt-6 text-[0.72rem] text-gold-light">Servant · Savior · Sovereign</p>
              <p className="mt-7 max-w-md text-paper/70">
                We are working straight through Mark, a passage at a time, Sunday after Sunday. No skipping the
                hard parts.
              </p>
              <Link
                href="/sermons"
                className="carved mt-9 inline-block border border-gold px-7 py-3.5 text-[0.65rem] text-gold transition-colors hover:bg-gold hover:text-stone"
              >
                Recent sermons
              </Link>
            </div>

            <div className="space-y-px bg-white/10" data-reveal="1">
              {[
                {
                  ref: "Mark 11:27–33",
                  title: "By What Authority?",
                  when: "Sunday 15 November 2026",
                },
                {
                  ref: "Mark 11:12–26",
                  title: "The Wrath of Jesus",
                  when: "Sunday 8 November 2026",
                },
              ].map((s) => (
                <div key={s.ref} className="bg-stone-2 p-7">
                  <p className="time text-[0.7rem] tracking-wide text-gold">{s.ref}</p>
                  <h3 className="display mt-2 text-2xl text-paper">{s.title}</h3>
                  <p className="time mt-2 text-xs text-paper/45">{s.when}</p>
                </div>
              ))}
              <div className="bg-stone-2 p-7">
                <p className="text-sm text-paper/60">
                  Every message is posted after the service.{" "}
                  <Link href="/sermons" className="link-gold">
                    See them all
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— The pastor ——— */}
      <section className="border-b border-rule bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-6 sm:py-28 md:grid-cols-[0.85fr_1fr] md:gap-16">
          <div data-reveal="0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pastor.photo}
              alt={pastor.photoAlt}
              className="w-full border border-rule"
              width={1215}
              height={1620}
              loading="lazy"
            />
          </div>
          <div data-reveal="1">
            <p className="carved text-[0.6rem] text-muted">Our pastor</p>
            <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
              {pastor.title} {pastor.name}
            </h2>
            <div className="prose-church mt-7 max-w-xl text-lg text-muted">
              <p>
                Pastor Matt came to LivingStone at the end of 2025, and he and his family have made this church
                their home. He preaches straight through the Bible a passage at a time — we are in the Gospel
                of Mark right now.
              </p>
              <p>
                He is serious about two things in particular: that this would be a praying church, and that
                the people around us who do not know Christ would hear the Gospel. Come on a Sunday and say
                hello — he would be glad to meet you.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
              <Link
                href="/about"
                className="carved inline-block bg-stone px-7 py-3.5 text-[0.63rem] text-paper transition-colors hover:bg-maroon"
              >
                About our church
              </Link>
              <Link href="/contact" className="carved self-center text-[0.62rem] text-maroon hover:text-gold">
                Get in touch with Pastor Matt →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Glorify Christ: what is coming up ——— */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6" data-reveal="0">
            <div>
              <p className="carved text-[0.6rem] text-muted">Glorify Christ</p>
              <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">What’s coming up</h2>
            </div>
            <Link href="/calendar" className="carved text-[0.62rem] text-maroon hover:text-gold">
              Full calendar →
            </Link>
          </div>

          {christmas && (
            <Link
              href="/christmas-eve"
              className="stone-ground group mt-12 block overflow-hidden border border-gold/30"
              data-reveal="1"
            >
              <div className="grid md:grid-cols-2">
                {/* Split hero: the copy sits beside the photo rather than on it,
                    so nothing is cropped and nothing fights the sky. */}
                <div className="flex flex-col justify-center p-9 sm:p-12">
                  <p className="carved text-[0.58rem] text-gold">Thursday 24 December</p>
                  <h3 className="display mt-4 text-[2.4rem] leading-none text-paper sm:text-5xl">
                    Christmas Eve
                    <br />
                    Service
                  </h3>
                  <p className="mt-6 text-paper/70">{christmas.note}</p>
                  <span className="carved mt-8 text-[0.6rem] text-gold">Details →</span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/photos/building-snow.jpg"
                  alt="The LivingStone Community Church building covered in snow under a clear blue sky"
                  className="h-64 w-full object-cover object-[50%_35%] md:h-full"
                  loading="lazy"
                />
              </div>
            </Link>
          )}

          <div className="mt-px grid gap-px bg-rule sm:grid-cols-3">
            {others.map((e, i) => (
              <div key={e.title} className="bg-paper p-8" data-reveal={String(i + 2)}>
                <p className="time text-[0.68rem] tracking-wide text-maroon">{e.when ?? fmtTime(e.time24)}</p>
                <h3 className="display mt-3 text-2xl text-ink">{e.title}</h3>
                <p className="mt-3 text-sm text-muted">{e.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Their own words ——— */}
      <section className="bg-maroon">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-6 sm:py-24" data-reveal="0">
          <p className="carved text-[0.58rem] text-gold-light">We must be a praying church</p>
          <blockquote className="display mt-7 text-[1.6rem] leading-snug text-paper sm:text-[2.1rem]">
            “Pray for our community in the Thanksgiving and Christmas season — the lost, the hurting, the
            wandering, and the growing. And pray for our church.”
          </blockquote>
          <p className="mt-7 text-sm text-paper/70">
            Our November – December Prayer Initiative. Two requests, every day.
          </p>
          <Link
            href="/prayer-initiative"
            className="carved mt-8 inline-block border border-paper/40 px-7 py-3.5 text-[0.63rem] text-paper transition-colors hover:border-gold hover:text-gold"
          >
            Pray with us
          </Link>
        </div>
      </section>

      {/* ——— Mission + visit ——— */}
      <section className="bg-paper">
        <div className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-6 sm:py-28" data-reveal="0">
          <Seal uid="mission" className="mx-auto h-16 w-16 opacity-90" ring={false} />
          <p className="display mx-auto mt-9 max-w-3xl text-[1.4rem] leading-snug text-ink sm:text-[1.9rem]">
            {mission}
          </p>
          <div className="rule-gold mx-auto mt-10 w-32 opacity-70" />
          <p className="time mt-10 text-muted">
            {church.streetNumber} {church.street}, {church.city}, {church.stateCode} {church.zip}
          </p>
          <VisitButton
            className="carved mt-7 inline-block bg-stone px-8 py-4 text-[0.65rem] text-paper transition-colors hover:bg-maroon"
          >
            Plan your visit
          </VisitButton>
        </div>
      </section>
    </>
  );
}
