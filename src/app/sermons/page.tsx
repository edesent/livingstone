import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SermonLibrary from "@/components/SermonLibrary";
import { VisitButton } from "@/components/VisitDialog";
import { church } from "@/lib/site";
import { getLiveStatus, getSermons } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Sermons & Livestream",
  description: `Watch recent sermons and the livestream from ${church.name}.`,
};

export const dynamic = "force-dynamic";

export default async function Sermons() {
  const [sermons, live] = await Promise.all([getSermons(12), getLiveStatus()]);
  const isLive = live.isLive && live.videoId;

  return (
    <>
      {isLive ? (
        <section className="stone-ground border-b border-gold/25">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
            <p className="carved flex items-center gap-3 text-[0.62rem] text-gold">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
              </span>
              Live now
            </p>
            <h1 className="display mt-5 text-[2.5rem] text-paper sm:text-6xl">Join the service in progress.</h1>
            <p className="mt-5 max-w-2xl text-lg text-paper/70">
              Watch LivingStone’s worship service here. Recent messages remain available below when the service ends.
            </p>
            <div className="mt-9 aspect-video overflow-hidden border border-white/10 bg-black shadow-2xl">
              <iframe
                src={`https://www.youtube.com/embed/${live.videoId}?autoplay=1&rel=0`}
                title={`${church.name} livestream`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </section>
      ) : (
        <PageHero
          eyebrow="Preach Christ"
          title="Sermons & Livestream"
          lead="Watch the latest messages from LivingStone. When a service is live on YouTube, it will play right here on the church website."
        />
      )}

      {!isLive ? (
        <section className="border-b border-rule bg-stone-2 text-paper">
          <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="carved text-[0.58rem] text-gold">Next worship service</p>
              <h2 className="display mt-3 text-3xl sm:text-4xl">Sunday at 10:45 am</h2>
              <p className="mt-3 max-w-xl text-paper/65">
                The livestream is not active right now. Come back when the church goes live, or choose a recent sermon below.
              </p>
            </div>
            <a
              href={church.youtube}
              target="_blank"
              rel="noreferrer"
              className="carved shrink-0 border border-gold px-6 py-3.5 text-center text-[0.6rem] text-gold transition-colors hover:bg-gold hover:text-stone"
            >
              Open YouTube
            </a>
          </div>
        </section>
      ) : null}

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="carved text-[0.58rem] text-maroon">From the pulpit</p>
              <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">Recent messages</h2>
            </div>
            <p className="max-w-md text-muted">
              New sermons appear here automatically after they are posted to LivingStone’s official channel.
            </p>
          </div>

          {sermons.length ? (
            <SermonLibrary sermons={sermons} />
          ) : (
            <div className="border border-rule p-10 text-center">
              <h2 className="display text-3xl text-ink">Messages are loading soon.</h2>
              <p className="mt-4 text-muted">
                If YouTube is temporarily unavailable, the full sermon archive is still on the church’s channel.
              </p>
              <a href={church.youtube} className="link-gold mt-5 inline-block text-maroon">
                Open LivingStone on YouTube
              </a>
            </div>
          )}

          <div className="mt-16 border-l-2 border-gold py-2 pl-6" data-reveal="0">
            <h2 className="display text-3xl text-ink">Better than listening: be here.</h2>
            <p className="mt-4 max-w-xl text-muted">
              Sunday School begins at 9:30 am and worship at 10:45 am, every Sunday on New Dennison Road.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <VisitButton className="carved border border-stone px-6 py-3.5 text-[0.6rem] text-stone transition-colors hover:bg-stone hover:text-paper">
                Plan a visit
              </VisitButton>
              <Link
                href="/gospel"
                className="carved border border-gold px-6 py-3.5 text-[0.6rem] text-maroon transition-colors hover:bg-gold hover:text-stone"
              >
                What is the Gospel?
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
