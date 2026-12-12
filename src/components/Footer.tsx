import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

const serviceLinks = [
  "International Money Transfers",
  "Foreign Exchange",
  "Currency Exchange",
  "Related Financial Services",
];

export function Footer() {
  return (
    <footer className="relative bg-navy-night text-white">
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-red via-red/40 to-transparent" />
      <div className="container-x pt-20 pb-10 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo variant="reverse" height={32} />
            <p className="mt-8 max-w-xs text-[0.95rem] leading-relaxed text-white/55">
              A Tokyo-based company working in international remittance, foreign exchange and currency exchange since
              2014.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="text-[0.7rem] font-semibold tracking-[0.2em] text-white/40 uppercase">Company</h2>
              <ul className="mt-6 space-y-3 text-[0.92rem]">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-white/75 transition-colors hover:text-white">
                      {n.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#profile" className="text-white/75 transition-colors hover:text-white">
                    Corporate Profile
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-[0.7rem] font-semibold tracking-[0.2em] text-white/40 uppercase">Services</h2>
              <ul className="mt-6 space-y-3 text-[0.92rem]">
                {serviceLinks.map((s) => (
                  <li key={s}>
                    <a href="#services" className="text-white/75 transition-colors hover:text-white">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-[0.7rem] font-semibold tracking-[0.2em] text-white/40 uppercase">Registered Office</h2>
              <address className="mt-6 text-[0.92rem] leading-relaxed text-white/75 not-italic">
                {site.name}
                {site.address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              {site.contact.email && (
                <a
                  href={`mailto:${site.contact.email}`}
                  className="mt-4 block text-[0.92rem] text-white/75 transition-colors hover:text-white"
                >
                  {site.contact.email}
                </a>
              )}
              <p className="mt-4 text-xs text-white/40">
                Corporate No. <span className="tabular-nums">{site.registrationNumber}</span>
              </p>
            </div>
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {site.name} All rights reserved.
          </p>
          <p lang="ja" className="font-jp tracking-[0.15em]">
            東京都新宿区
          </p>
        </div>
      </div>
    </footer>
  );
}
