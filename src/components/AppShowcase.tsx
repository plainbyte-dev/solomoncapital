import { BellRing, ChartLine, History, Smartphone, Users } from "lucide-react";
import { site } from "@/lib/site";
import { PhoneMockup } from "./PhoneMockup";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./SectionHeading";

const features = [
  { Icon: Users, title: "Saved receivers", body: "Keep the details of the people you send to in one place." },
  { Icon: ChartLine, title: "Indicative rates", body: "Check today’s rate before you start a transfer." },
  { Icon: History, title: "Transfer history", body: "Look back over past transfers whenever you need to." },
  { Icon: BellRing, title: "Status updates", body: "Follow the progress of a transfer from your phone." },
];

function StoreButton({ href, top, label }: { href: string | null; top: string; label: string }) {
  const inner = (
    <>
      <Smartphone aria-hidden className="size-6 shrink-0" strokeWidth={1.4} />
      <span className="leading-tight">
        <span className="block text-[0.62rem] tracking-wide opacity-70">{top}</span>
        <span className="block font-display text-[0.98rem] font-semibold">{label}</span>
      </span>
    </>
  );
  const cls = "inline-flex h-14 min-w-[180px] items-center gap-3 px-5 transition-colors";
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${cls} bg-navy-night text-white hover:bg-navy`}>
      {inner}
    </a>
  ) : (
    <span aria-disabled="true" className={`${cls} cursor-not-allowed border border-navy/15 bg-white text-navy/50`}>
      {inner}
    </span>
  );
}

export function AppShowcase() {
  const { appStoreUrl, googlePlayUrl } = site.app;
  const pending = !appStoreUrl || !googlePlayUrl;

  return (
    <section id="app" aria-labelledby="app-title" className="relative overflow-hidden bg-paper py-24 sm:py-32 lg:py-40">
      <div aria-hidden className="hairline-grid absolute inset-0 opacity-60" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 xl:col-span-5">
          <Eyebrow index="04" label="Mobile App" jp="モバイルアプリ" />
          <Reveal delay={0.05}>
            <h2 id="app-title" className="display mt-10 text-[2.2rem] leading-[1.1] text-navy sm:text-5xl">
              Solomon Capital,
              <br />
              in your pocket<span className="text-red">.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md leading-[1.85] text-slate">
              The Solomon Capital app brings everyday remittance tasks together in one place, with the same care and
              clarity you can expect from our team in Tokyo.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-x-8 border-t border-navy/15 sm:grid-cols-2">
            {features.map(({ Icon, title, body }, i) => (
              <li key={title} className="border-b border-navy/15 py-6">
                <Reveal delay={0.1 + i * 0.06} y={12} className="flex gap-4">
                  <Icon aria-hidden strokeWidth={1.4} className="mt-0.5 size-5 shrink-0 text-red" />
                  <div>
                    <h3 className="font-display font-semibold text-navy">{title}</h3>
                    <p className="mt-1 text-[0.92rem] leading-relaxed text-slate">{body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-3">
              <StoreButton href={appStoreUrl} top="Download on the" label="App Store" />
              <StoreButton href={googlePlayUrl} top="Get it on" label="Google Play" />
            </div>
            {pending && (
              <p className="mt-4 text-xs text-slate">
                <span className="placeholder-tbc">Store links to be confirmed</span>
              </p>
            )}
          </Reveal>
        </div>

        <div className="relative flex justify-center lg:col-span-6 xl:col-span-6 xl:col-start-7">
          {/* backdrop: navy block with the S-curve tracks */}
          <div aria-hidden className="absolute inset-y-10 right-0 left-[12%] bg-navy-deep sm:left-[18%]">
            <svg viewBox="0 0 400 600" preserveAspectRatio="none" className="h-full w-full text-white/10" fill="none">
              <path d="M-20 520 C 120 520, 160 360, 260 320 S 400 220, 420 60" stroke="currentColor" />
              <path d="M-20 560 C 140 560, 190 390, 290 350 S 420 250, 440 90" stroke="currentColor" />
              <path d="M-20 540 C 130 540, 175 375, 275 335 S 410 235, 430 75" stroke="#df0712" strokeOpacity="0.6" />
            </svg>
          </div>

          <Reveal y={60} className="relative py-4">
            <PhoneMockup />

            {/* floating confirmation card */}
            <div
              aria-hidden
              className="absolute bottom-44 hidden w-56 bg-white p-4 shadow-[0_24px_60px_-24px_rgba(8,20,41,0.45)] sm:-left-40 sm:block xl:-left-48"
            >
              <p className="flex items-center gap-2 text-[0.62rem] font-semibold tracking-[0.16em] text-slate uppercase">
                <span className="size-1.5 rounded-full bg-red" /> Rate confirmed
              </p>
              <p className="mt-2 font-display text-lg font-semibold tabular-nums text-navy">¥100,000 → NPR</p>
              <p className="mt-1 text-[0.72rem] text-slate">Reviewed and ready to send</p>
            </div>
          </Reveal>
        </div>
      </div>

      <p className="container-x relative mt-10 text-right text-[0.7rem] text-slate/70">Illustrative app screens. Figures are sample data.</p>
    </section>
  );
}
