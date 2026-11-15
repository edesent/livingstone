import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { church, giving } from "@/lib/site";

export const metadata: Metadata = {
  title: "Giving",
  description: `How to give to ${church.name} in ${church.city}, ${church.state}.`,
};

export default function Give() {
  return (
    <>
      <PageHero
        eyebrow="Giving"
        title="Giving"
        lead="Everything here is kept going by the people who call this church home. Thank you for taking a part in it."
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="prose-church text-lg text-muted" data-reveal="0">
            <p>
              We give because God gave first, and because the work of a church — the lights, the preaching,
              the going out — costs something. Nobody here is going to pressure you. Give cheerfully or do not
              give at all.
            </p>
          </div>

          <div className="mt-14 grid gap-px bg-rule sm:grid-cols-2" data-reveal="1">
            <div className="bg-paper p-8">
              <p className="carved text-[0.58rem] text-maroon">In the service</p>
              <h2 className="display mt-4 text-2xl text-ink">On Sunday morning</h2>
              <p className="mt-3 text-[0.97rem] text-muted">
                The offering is taken during the worship service at 10:45. Cash or cheque — make cheques out
                to {church.name}.
              </p>
            </div>
            <div className="bg-paper p-8">
              <p className="carved text-[0.58rem] text-maroon">By post</p>
              <h2 className="display mt-4 text-2xl text-ink">Send it in</h2>
              <address className="time mt-3 not-italic text-[0.97rem] text-muted">
                {church.name}
                <br />
                {church.streetNumber} {church.street}
                <br />
                {church.city}, {church.stateCode} {church.zip}
              </address>
            </div>
          </div>

          {giving.url ? (
            <div className="mt-10 text-center">
              <a
                href={giving.url}
                className="carved inline-block bg-gold px-10 py-4 text-[0.68rem] text-stone transition-colors hover:bg-gold-light"
              >
                {giving.label}
              </a>
            </div>
          ) : (
            <div className="mt-10 border-l-2 border-gold bg-stone p-9 text-paper" data-reveal="0">
              <p className="carved text-[0.58rem] text-gold">Online giving</p>
              <h2 className="display mt-4 text-2xl text-paper sm:text-3xl">We are not set up for it yet.</h2>
              <p className="mt-5 text-paper/80">
                Rather than send you to a link that does not exist, we will say it plainly: there is no online
                giving at LivingStone today. If that would make it easier for you to give — or if you would be
                willing to help us set it up — say so and we will get it sorted.
              </p>
              <Link
                href="/contact"
                className="carved mt-7 inline-block border border-gold px-6 py-3 text-[0.62rem] text-gold transition-colors hover:bg-gold hover:text-stone"
              >
                Talk to us about it
              </Link>
            </div>
          )}

          <p className="mt-14 text-center text-sm text-muted" data-reveal="0">
            Giving is worship, not a subscription. If money is tight this month, come anyway — you are wanted
            here either way.
          </p>
        </div>
      </section>
    </>
  );
}
