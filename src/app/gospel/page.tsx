import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Seal from "@/components/Seal";
import { VisitButton } from "@/components/VisitDialog";

export const metadata: Metadata = {
  title: "What is the Gospel?",
  description:
    "The good news about Jesus Christ, in plain words: who God is, what is wrong with us, what Christ has done, and what He asks of you.",
};

const steps = [
  {
    n: "I",
    head: "God made you, and He is good",
    body: "He made the world and everything in it, and He made you. He is holy — perfectly good, perfectly just — and He has every right to our lives. Nothing about Him is small or grudging.",
    ref: "Genesis 1:1 · Psalm 24:1",
  },
  {
    n: "II",
    head: "We have all turned away from Him",
    body: "Not one of us has loved God the way He deserves. We have gone our own way, and the Bible calls that sin. It is not a slip in an otherwise good record — it has gone through all of us, and it separates us from God.",
    ref: "Romans 3:23 · Isaiah 59:2",
  },
  {
    n: "III",
    head: "And there is a cost to it",
    body: "God is just, so sin is not waved away. The wages of sin is death — and no amount of being decent, religious, or sorry can settle an account we have already run up.",
    ref: "Romans 6:23 · Ephesians 2:8–9",
  },
  {
    n: "IV",
    head: "So God came and paid it Himself",
    body: "Jesus Christ, God's own Son, lived the life we have not lived, and then went to the cross and died the death we had earned. Three days later He walked out of the grave alive. That is not a story about a good teacher. That is God rescuing people who could not rescue themselves.",
    ref: "1 Corinthians 15:3–4 · Romans 5:8",
  },
  {
    n: "V",
    head: "He asks you to turn, and to trust Him",
    body: "Repent — turn away from going your own way. And believe — put the whole weight of your life on what Christ has done, not on what you have done. Everyone who does is forgiven, and nothing can undo it.",
    ref: "Mark 1:15 · Romans 10:9",
  },
];

export default function Gospel() {
  return (
    <>
      <PageHero
        eyebrow="Know Christ"
        title={
          <>
            What is the
            <br />
            Gospel?
          </>
        }
        lead="It is the first word on our seal and the first thing we would want to tell you. Here it is, as plainly as we know how to say it."
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-6 sm:py-24">
          <ol className="space-y-14">
            {steps.map((s, i) => (
              <li key={s.n} className="grid gap-5 sm:grid-cols-[3.5rem_1fr]" data-reveal={String(i)}>
                <span className="display text-4xl text-gold sm:text-[2.6rem]">{s.n}</span>
                <div>
                  <h2 className="display text-[1.7rem] leading-tight text-ink sm:text-3xl">{s.head}</h2>
                  <p className="mt-4 text-muted">{s.body}</p>
                  <p className="time mt-4 text-xs tracking-wide text-maroon">{s.ref}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="stone-ground">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-6 sm:py-24">
          <Seal uid="gospel" ring={false} className="mx-auto h-16 w-16" />
          <h2 className="display mt-8 text-[2rem] text-paper sm:text-4xl">
            If that is stirring something in you, do not sit on it.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-paper/70">
            You do not need the right words and you do not need to clean yourself up first. Talk to God about
            it, and then talk to somebody. Pastor Matt would be glad to sit down with you — this week, not
            someday.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <Link
              href="/contact"
              className="carved w-full bg-gold px-8 py-4 text-[0.65rem] text-stone transition-colors hover:bg-gold-light sm:w-auto"
            >
              Talk to someone
            </Link>
            <VisitButton
              className="carved w-full border border-paper/35 px-8 py-4 text-[0.65rem] text-paper transition-colors hover:border-gold hover:text-gold sm:w-auto"
            >
              Come on Sunday
            </VisitButton>
          </div>
          <p className="mt-10 text-sm text-paper/50">
            Want to read further?{" "}
            <Link href="/resources" className="link-gold">
              Resources
            </Link>{" "}
            ·{" "}
            <Link href="/beliefs" className="link-gold">
              What we believe
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
