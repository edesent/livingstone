import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { PrayerForm } from "@/components/Forms";
import { nowInChurch } from "@/lib/schedule";
import { events } from "@/lib/site";

const event = events.find((e) => e.id === "prayer-initiative");

export const metadata: Metadata = {
  title: "Prayer Initiative",
  description:
    "Our November – December Prayer Initiative: two requests, every day — our community, and our church.",
};

/** Comes down by itself at the end of December — see `endsOn` in site.ts. */
export default function PrayerInitiative() {
  if (!event || event.endsOn < nowInChurch().date) notFound();

  return (
    <>
      <PageHero
        eyebrow="November – December"
        title={
          <>
            We must be a
            <br />
            praying church.
          </>
        }
        lead="Two requests. Every day, between now and the end of December. Will you take them up with us?"
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-px bg-rule md:grid-cols-2">
            <div className="bg-paper p-9 sm:p-11" data-reveal="0">
              <p className="carved text-[0.56rem] text-gold">One</p>
              <h2 className="display mt-4 text-3xl text-ink">Pray for our community</h2>
              <p className="mt-5 text-muted">
                In the Thanksgiving and Christmas season — for the lost, the hurting, the wandering, and the
                growing. These are weeks when a house can be full and a person still be alone in it.
              </p>
            </div>
            <div className="bg-paper p-9 sm:p-11" data-reveal="1">
              <p className="carved text-[0.56rem] text-gold">Two</p>
              <h2 className="display mt-4 text-3xl text-ink">Pray for our church</h2>
              <p className="mt-5 text-muted">
                For spiritual growth. That God would bring new believers into our family. And that we would
                be a massive beacon of the Light of Christ in the world.
              </p>
            </div>
          </div>

          <div className="mt-14 text-center" data-reveal="0">
            <p className="mx-auto max-w-2xl text-muted">
              We come together for this on the 1st and 3rd Wednesday of the month at 6:30 pm — Evangelism
              &amp; Prayer Night. Come and be the church on mission for Christ our King.
            </p>
            <Link
              href="/calendar"
              className="carved mt-7 inline-block border border-stone px-7 py-3.5 text-[0.62rem] text-stone transition-colors hover:bg-stone hover:text-paper"
            >
              See the dates
            </Link>
          </div>
        </div>
      </section>

      <section className="stone-ground">
        <div className="mx-auto max-w-2xl px-5 py-20 sm:px-6 sm:py-24">
          <h2 className="display text-4xl text-paper">Add yours</h2>
          <p className="mt-5 text-paper/70">
            Give us something specific to pray for — yours, or somebody you are carrying. It goes straight to
            Pastor Matt.
          </p>
          <div className="mt-10 bg-paper p-7 sm:p-9">
            <PrayerForm />
          </div>
        </div>
      </section>
    </>
  );
}
