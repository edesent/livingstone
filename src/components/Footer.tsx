import Link from "next/link";
import Phone from "@/components/Phone";
import Seal from "@/components/Seal";
import { church, nav } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="stone-ground border-t border-gold/25 text-paper/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 md:grid-cols-[auto_1fr_auto]">
        <div className="flex items-start gap-4">
          <Seal uid="ftr" className="h-20 w-20 shrink-0" />
          <div>
            <p className="font-[family-name:var(--font-carved)] text-base font-semibold tracking-[0.12em] text-paper">
              LIVING<span className="text-gold">STONE</span>
            </p>
            <p className="font-[family-name:var(--font-carved)] mt-1 text-[0.6rem] tracking-[0.26em] text-paper/55">
              COMMUNITY CHURCH
            </p>
            <p className="mt-4 max-w-xs text-sm">{church.welcome}</p>
          </div>
        </div>

        <div className="md:px-8">
          <p className="carved text-[0.6rem] text-gold">Find us</p>
          <address className="time mt-3 not-italic text-sm leading-relaxed">
            {church.streetNumber} {church.street}
            <br />
            {church.city}, {church.stateCode} {church.zip}
          </address>
          <p className="time mt-4 text-sm">
            Sunday School <span className="text-paper">9:30 am</span>
            <br />
            Worship Service <span className="text-paper">10:45 am</span>
          </p>
          <p className="mt-4 text-sm">
            <Phone className="link-gold time" fallback="Call the church" />
          </p>
          <p className="mt-2 text-sm">
            <Link href="/contact" className="link-gold">
              Send us a message
            </Link>
          </p>
        </div>

        <div>
          <p className="carved text-[0.6rem] text-gold">Pages</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-1.5 text-sm md:grid-cols-1 md:gap-y-1.5">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={church.facebook}
            className="carved mt-5 inline-block text-[0.6rem] text-paper/60 transition-colors hover:text-gold"
          >
            Facebook
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="carved mx-auto max-w-6xl px-5 py-5 text-center text-[0.58rem] text-paper/45 sm:px-6">
          Know Christ · Preach Christ · Glorify Christ
        </p>
      </div>
    </footer>
  );
}
