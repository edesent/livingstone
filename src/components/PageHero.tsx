/** The dark band every interior page opens with, so they all feel like one site. */
export default function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <section className="stone-ground">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6 sm:py-20">
        <p className="carved text-[0.6rem] text-gold">{eyebrow}</p>
        <h1 className="display mt-5 text-[2.5rem] leading-[1.02] text-paper sm:text-6xl">{title}</h1>
        {lead && <p className="mt-7 max-w-2xl text-lg text-paper/70">{lead}</p>}
      </div>
    </section>
  );
}
