import Link from "next/link";
import Image from "next/image";
import { NAV, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="aurora relative mt-28 overflow-hidden pb-[calc(clamp(2rem,10vw,8rem)+4.5rem)] pt-20 text-white/80 md:pb-[clamp(2rem,10vw,8rem)]">
      <div className="imigongo pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
        <div>
          <Image src="/logo.png" alt="NOVA Supermarket" width={1000} height={673} className="h-20 w-auto" />
          <p className="mt-3 max-w-xs text-sm">Fresh food and everyday essentials, priced in RWF and ready when you are.</p>
        </div>
        <ul className="space-y-2 text-sm">
          {NAV.map((l) => (
            <li key={l.href}><Link className="transition hover:text-[#ffb347]" href={l.href}>{l.label}</Link></li>
          ))}
        </ul>
        <div className="space-y-2 text-sm">
          <p>{SITE.address}</p><p>{SITE.hours}</p><p>{SITE.phone}</p><p>{SITE.email}</p>
        </div>
      </div>
      <p className="relative mx-auto mt-12 max-w-6xl border-t border-white/10 px-6 pt-5 text-center text-xs text-white/70">© {new Date().getFullYear()} NOVA Supermarket</p>
      <p aria-hidden className="mirror text-outline relative mt-6 select-none text-center font-display text-[clamp(5rem,22vw,16rem)] font-bold leading-[0.85]">NOVA</p>
    </footer>
  );
}
