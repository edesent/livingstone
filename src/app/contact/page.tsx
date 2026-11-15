import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Phone from "@/components/Phone";
import { ContactForm, PrayerForm } from "@/components/Forms";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & prayer",
  description: `Send a prayer request or a message to ${church.name} in ${church.city}, ${church.state}.`,
};

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us how we
            <br />
            can pray.
          </>
        }
        lead="We mean it. Write it down and it will be prayed over — on Wednesday night, and before that."
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-16 lg:grid-cols-2">
            <div data-reveal="0">
              <p className="carved text-[0.58rem] text-maroon">Prayer request</p>
              <h2 className="display mt-4 text-3xl text-ink">Pray for me</h2>
              <p className="mt-4 text-muted">
                Anything at all. You do not have to be a member here, or a Christian, or sure what you
                believe.
              </p>
              <div className="mt-8">
                <PrayerForm />
              </div>
            </div>

            <div data-reveal="1">
              <p className="carved text-[0.58rem] text-maroon">Everything else</p>
              <h2 className="display mt-4 text-3xl text-ink">Send a message</h2>
              <p className="mt-4 text-muted">
                Questions about visiting, baptism, the Men’s Ministry, or anything you read on this site.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stone-ground">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-16 sm:grid-cols-3 sm:px-6">
          <div>
            <p className="carved text-[0.56rem] text-gold">Find us</p>
            <address className="time mt-3 not-italic text-sm text-paper/80">
              {church.streetNumber} {church.street}
              <br />
              {church.city}, {church.stateCode} {church.zip}
            </address>
          </div>
          <div>
            <p className="carved text-[0.56rem] text-gold">Call or text</p>
            <p className="mt-3 text-sm">
              <Phone className="link-gold time" fallback="Call the church" />
            </p>
          </div>
          <div>
            <p className="carved text-[0.56rem] text-gold">Sunday</p>
            <p className="time mt-3 text-sm text-paper/80">
              Sunday School 9:30 am
              <br />
              Worship 10:45 am
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
