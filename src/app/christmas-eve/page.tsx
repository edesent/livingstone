import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Phone from "@/components/Phone";
import { VisitButton } from "@/components/VisitDialog";
import { nowInChurch } from "@/lib/schedule";
import { church, events } from "@/lib/site";

const event = events.find((e) => e.id === "christmas-eve");

export const metadata: Metadata = {
  title: "Christmas Eve Service",
  description: `Christmas Eve at ${church.name}, ${church.city}, ${church.state}. Everyone is welcome.`,
};

/** This page takes itself down the day after the service — see `endsOn` in site.ts. */
export default function ChristmasEve() {
  if (!event || event.endsOn < nowInChurch().date) notFound();

  return (
    <>
      <PageHero
        eyebrow="Thursday 24 December"
        title={
          <>
            Christmas Eve
            <br />
            at LivingStone
          </>
        }
        lead="Carols by candlelight, the Christmas story read out loud, and the reason all of it happened. Come and bring whoever you are with."
      />

      {/* Split hero: the copy sits beside the photo, uncropped. */}
      <section className="grid md:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photos/building.jpg"
          alt="The LivingStone Community Church building: a white single-storey church with steps and a ramp up to its door, the fenced playground beside it and the church sign out by the road"
          className="h-72 w-full object-cover md:h-full"
        />
        <div className="stone-ground flex flex-col justify-center px-6 py-14 text-paper sm:px-12">
          <p className="carved text-[0.58rem] text-gold">The details</p>
          <dl className="mt-7 space-y-6">
            <div>
              <dt className="carved text-[0.54rem] text-paper/50">When</dt>
              <dd className="time mt-1.5 text-2xl text-paper">Thursday 24 December</dd>
              <dd className="time mt-1 text-paper/60">{event.when}</dd>
            </div>
            <div>
              <dt className="carved text-[0.54rem] text-paper/50">Where</dt>
              <dd className="time mt-1.5 not-italic text-paper/85">
                {church.streetNumber} {church.street}
                <br />
                {church.city}, {church.stateCode} {church.zip}
              </dd>
            </div>
            <div>
              <dt className="carved text-[0.54rem] text-paper/50">Who it is for</dt>
              <dd className="mt-1.5 text-paper/85">
                Anyone. Members, visitors, people who have not been inside a church in twenty years, and
                children who will not sit still. All of it is fine.
              </dd>
            </div>
          </dl>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={church.mapsUrl}
              className="carved border border-gold px-6 py-3 text-[0.62rem] text-gold transition-colors hover:bg-gold hover:text-stone"
            >
              Directions
            </a>
            <Phone className="carved border border-paper/35 px-6 py-3 text-[0.62rem] text-paper transition-colors hover:border-gold hover:text-gold" />
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="prose-church text-lg text-muted" data-reveal="0">
            <p>
              Christmas Eve is the easiest night of the year to walk into a church you have never been to.
              Nobody will ask you to sign anything or stand up. You come in out of the cold, you sing the old
              carols, you hear Luke 2 read, and you go home.
            </p>
            <p>
              But we are not going to pretend it is only about atmosphere. The reason we meet on that night is
              that God kept a promise — He came down into the mess Himself, as a baby in a feed trough, to
              save people who could not save themselves. That is what the candles are for.
            </p>
          </div>

          <div className="mt-14 border-l-2 border-gold py-2 pl-6" data-reveal="0">
            <p className="carved text-[0.56rem] text-maroon">Before you come</p>
            <p className="mt-3 text-muted">
              Never heard it laid out?{" "}
              <Link href="/gospel" className="link-gold text-maroon">
                Read what we mean by the Gospel
              </Link>{" "}
              — it takes about four minutes.
            </p>
          </div>

          <div className="mt-14 text-center" data-reveal="0">
            <p className="text-muted">
              Christmas Eve is one night. We are here every Sunday — School at 9:30, worship at 10:45.
            </p>
            <VisitButton
              className="carved mt-6 inline-block bg-stone px-8 py-4 text-[0.65rem] text-paper transition-colors hover:bg-maroon"
            >
              Plan a visit
            </VisitButton>
          </div>
        </div>
      </section>
    </>
  );
}
