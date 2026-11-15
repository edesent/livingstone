import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "What we believe",
  description: `${church.name} is a Southern Baptist church. What we hold to, and where it comes from.`,
};

const beliefs = [
  {
    head: "The Scriptures",
    body: "The Bible is God's Word, given by men moved by the Holy Spirit. It is true, without error, and it is the final authority over this church — over our opinions, our traditions and our preferences.",
  },
  {
    head: "God",
    body: "There is one God, eternally existing as Father, Son and Holy Spirit — three Persons, one in nature and purpose.",
  },
  {
    head: "Jesus Christ",
    body: "Fully God and fully man. Born of a virgin, sinless in His life, crucified in our place, raised bodily from the dead, now reigning, and coming again.",
  },
  {
    head: "The Holy Spirit",
    body: "He convicts the world of sin, gives new birth, indwells every believer, and gives the power without which none of our work means anything.",
  },
  {
    head: "Salvation",
    body: "By God's grace alone, through faith in Christ alone — never earned, never deserved, and never lost by those who are truly His.",
  },
  {
    head: "The Church",
    body: "A local body of baptised believers, gathered under the Word, keeping the Lord's Supper and baptism, and sent out on mission.",
  },
  {
    head: "Baptism and the Lord's Supper",
    body: "Baptism is the immersion of a believer — a picture of the death and resurrection of Christ, and of our union with Him. The Lord's Supper is how the church remembers His death together until He comes.",
  },
  {
    head: "Last things",
    body: "Jesus Christ will return, bodily and visibly. There will be a resurrection and a judgement, and an eternity with God for all who are in Christ.",
  },
];

export default function Beliefs() {
  return (
    <>
      <PageHero
        eyebrow="Know Christ"
        title="What we believe"
        lead={`${church.welcome} We stand with the Southern Baptist Convention, and we hold to the Baptist Faith & Message.`}
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-px bg-rule sm:grid-cols-2">
            {beliefs.map((b, i) => (
              <div key={b.head} className="bg-paper p-8" data-reveal={String(i % 4)}>
                <h2 className="display text-2xl text-ink">{b.head}</h2>
                <p className="mt-3 text-[0.97rem] text-muted">{b.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 border-l-2 border-gold bg-stone p-9 text-paper" data-reveal="0">
            <p className="carved text-[0.58rem] text-gold">Where this comes from</p>
            <p className="mt-5 text-paper/80">
              The summary above is the shape of what is preached here week by week. Our full confession is the{" "}
              <a
                href="https://bfm.sbc.net/bfm2000/"
                className="link-gold"
                target="_blank"
                rel="noreferrer"
              >
                Baptist Faith &amp; Message 2000
              </a>
              , the statement of the Southern Baptist Convention, and we hold to it without reservation.
            </p>
            <p className="mt-4 text-paper/80">
              If you want to know what we think about something that is not on this page, ask. Pastor Matt
              would far rather answer a straight question than have you guess.
            </p>
            <Link
              href="/contact"
              className="carved mt-7 inline-block border border-gold px-6 py-3 text-[0.62rem] text-gold transition-colors hover:bg-gold hover:text-stone"
            >
              Ask a question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
