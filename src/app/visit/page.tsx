import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Phone from "@/components/Phone";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plan a visit",
  description: `How to find ${church.name} on New Dennison Road outside ${church.city}, ${church.state}, and what a Sunday morning is like.`,
};

const address = `${church.streetNumber} ${church.street}, ${church.city}, ${church.stateCode} ${church.zip}`;

export default function Visit() {
  return (
    <>
      <PageHero
        eyebrow="Plan a visit"
        title={
          <>
            Come as you
            <br />
            are, this Sunday.
          </>
        }
        lead="We are a small country church. Nobody will make a fuss of you, and nobody will ignore you either."
      />

      {/* Split: copy beside the uncropped photo. */}
      <section className="grid md:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photos/building.jpg"
          alt="The LivingStone Community Church building: a white single-storey church with steps and a ramp up to its door, the fenced playground beside it and the church sign out by the road"
          className="h-72 w-full object-cover md:h-full"
        />
        <div className="bg-paper px-6 py-14 sm:px-12">
          <p className="carved text-[0.6rem] text-muted">Sunday morning</p>
          <div className="mt-7 space-y-7">
            {[
              {
                time: "9:30 am",
                title: "Sunday School",
                body: "Classes for every age. A good hour to arrive if you would rather slip in before the crowd.",
              },
              {
                time: "10:45 am",
                title: "Worship Service",
                body: "We sing, we pray, and the Bible is opened and preached. Usually done a little after noon.",
              },
            ].map((s) => (
              <div key={s.title} className="border-l-2 border-gold pl-5">
                <p className="time text-sm font-semibold text-maroon">{s.time}</p>
                <h2 className="display mt-1 text-2xl text-ink">{s.title}</h2>
                <p className="mt-2 text-[0.97rem] text-muted">{s.body}</p>
              </div>
            ))}
            <div className="border-l-2 border-rule pl-5">
              <p className="time text-sm font-semibold text-muted">6:30 pm, 1st &amp; 3rd Wednesday</p>
              <h2 className="display mt-1 text-2xl text-ink">Evangelism &amp; Prayer Night</h2>
              <p className="mt-2 text-[0.97rem] text-muted">
                In our own words: come and be the church on mission for Christ our King.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr]">
            <div data-reveal="0">
              <h2 className="display text-4xl text-ink">What to expect</h2>
              <dl className="mt-9 space-y-7">
                {[
                  {
                    q: "What should I wear?",
                    a: "Whatever you own. Some come in a shirt and tie, most do not. Nobody is counting.",
                  },
                  {
                    q: "Where do I park?",
                    a: "In the lot right at the building. There is room, and you will not have to walk far.",
                  },
                  {
                    q: "What about my kids?",
                    a: "Bring them. There are Sunday School classes for every age at 9:30, and children are welcome to stay with you in the worship service.",
                  },
                  {
                    q: "Will I have to stand up and introduce myself?",
                    a: "No. Come in, sit down, and let the morning happen. If you’d like to meet Pastor Matt afterwards, he will be at the back.",
                  },
                  {
                    q: "What kind of church is this?",
                    a: "Southern Baptist, out in the country. The preaching works straight through books of the Bible — right now, the Gospel of Mark.",
                  },
                ].map((f) => (
                  <div key={f.q}>
                    <dt className="display text-xl text-ink">{f.q}</dt>
                    <dd className="mt-2 text-[0.97rem] text-muted">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div data-reveal="1">
              <h2 className="display text-4xl text-ink">Finding us</h2>
              <address className="time mt-6 not-italic text-lg text-ink">
                {church.streetNumber} {church.street}
                <br />
                {church.city}, {church.stateCode} {church.zip}
              </address>
              <p className="mt-3 text-[0.97rem] text-muted">
                We are out past the edge of {church.city} — a white church building set back off the road.
                Watch for the sign.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={church.mapsUrl}
                  className="carved border border-stone px-6 py-3 text-[0.62rem] text-stone transition-colors hover:bg-stone hover:text-paper"
                >
                  Directions
                </a>
                <Phone className="carved border border-stone px-6 py-3 text-[0.62rem] text-stone transition-colors hover:bg-stone hover:text-paper" />
              </div>

              <div className="mt-8 overflow-hidden border border-rule">
                <iframe
                  src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
                  title={`Map to ${church.name}`}
                  className="h-80 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <p className="mt-6 text-sm text-muted">
                Questions before you come?{" "}
                <Link href="/contact" className="link-gold text-maroon">
                  Send us a message
                </Link>{" "}
                and Pastor Matt will answer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
