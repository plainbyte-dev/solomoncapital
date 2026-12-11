import { FileLock2, IdCard, Lock, ReceiptText, ShieldAlert, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./SectionHeading";

/**
 * TODO (confirm with the company before launch): each measure below is
 * written around obligations that apply to remittance businesses in Japan,
 * or to this website itself. Do not add licence numbers, encryption standards,
 * insurance or fund-safeguarding claims unless they are verified.
 */
const measures = [
  {
    Icon: IdCard,
    title: "Identity verification",
    body: "Customers are verified in line with Japan’s Act on Prevention of Transfer of Criminal Proceeds before transactions are carried out.",
  },
  {
    Icon: ShieldCheck,
    title: "Anti-money-laundering checks",
    body: "Transactions are reviewed against anti-money-laundering and counter-terrorist-financing requirements.",
  },
  {
    Icon: FileLock2,
    title: "Personal information protection",
    body: "Personal data is handled in accordance with Japan’s Act on the Protection of Personal Information.",
  },
  {
    Icon: ReceiptText,
    title: "Confirmed before you commit",
    body: "The applicable rate and fees are confirmed with you before any transaction proceeds.",
  },
  {
    Icon: Lock,
    title: "Encrypted connections",
    body: "This website and its inquiry form are served over encrypted HTTPS connections.",
  },
];

export function Security() {
  return (
    <section
      id="security"
      aria-labelledby="security-title"
      className="relative overflow-hidden bg-navy-night py-24 text-white sm:py-32 lg:py-40"
    >
      {/* Concentric "seal" motif */}
      <svg aria-hidden viewBox="0 0 600 600" className="pointer-events-none absolute -right-40 -bottom-40 size-[720px] text-white/[0.04]">
        {[80, 140, 200, 260, 299].map((r) => (
          <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="currentColor" />
        ))}
        <circle cx="300" cy="300" r="230" fill="none" stroke="currentColor" strokeDasharray="2 10" />
      </svg>

      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Eyebrow index="06" label="Security" jp="安全への取り組み" tone="dark" />
          <Reveal delay={0.05}>
            <h2 id="security-title" className="display mt-10 text-[2.2rem] leading-[1.1] sm:text-5xl">
              Your security,
              <br />
              <span className="text-white/50">handled with care.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md leading-[1.85] text-white/65">
              Protecting our customers starts with doing things properly: knowing who we work with,
              following Japanese law, and being clear at every step.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <aside aria-labelledby="scam-title" className="mt-12 border-l-2 border-red bg-white/[0.04] p-6 sm:p-7">
              <p id="scam-title" className="flex items-center gap-3 font-display text-sm font-semibold tracking-wide">
                <ShieldAlert aria-hidden className="size-5 text-red" strokeWidth={1.5} />
                Protect yourself from impersonation
              </p>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-white/65">
                Never share passwords, PINs or one-time codes with anyone. If you receive a message claiming to be from
                Solomon Capital Japan that seems unusual, check the company details against our{" "}
                <a href="#profile" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-red">
                  corporate profile
                </a>{" "}
                (corporate no. <span className="tabular-nums">{site.registrationNumber}</span>) and contact us
                directly.
              </p>
            </aside>
          </Reveal>
        </div>

        <ul className="border-t border-white/12 lg:col-span-6 lg:col-start-7">
          {measures.map(({ Icon, title, body }, i) => (
            <li key={title} className="border-b border-white/12">
              <Reveal delay={i * 0.07} y={14} className="group flex gap-6 py-7 sm:gap-8 lg:py-8">
                <span className="grid size-12 shrink-0 place-items-center border border-white/15 transition-colors duration-500 group-hover:border-red group-hover:bg-red/10">
                  <Icon aria-hidden strokeWidth={1.25} className="size-5 text-white" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-white/60">{body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
