import Link from "next/link";
import Seal from "@/components/Seal";

export default function NotFound() {
  return (
    <section className="stone-ground">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-28 text-center sm:py-36">
        <Seal uid="nf" ring={false} className="h-20 w-20" />
        <h1 className="display mt-9 text-4xl text-paper sm:text-5xl">This page isn’t here.</h1>
        <p className="mt-5 text-paper/65">
          It may have been an event that has already come and gone. Everything that is on now is on the
          calendar.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/"
            className="carved bg-gold px-8 py-4 text-[0.65rem] text-stone transition-colors hover:bg-gold-light"
          >
            Home
          </Link>
          <Link
            href="/calendar"
            className="carved border border-paper/35 px-8 py-4 text-[0.65rem] text-paper transition-colors hover:border-gold hover:text-gold"
          >
            Calendar
          </Link>
        </div>
      </div>
    </section>
  );
}
