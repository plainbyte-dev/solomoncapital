import { Building2, CalendarCheck2, Eye, Focus, MessagesSquare, Scale } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./SectionHeading";

/**
 * Reasons are limited to what the corporate record supports, plus how the
 * company describes its own way of working. No speed, price or licence claims.
 */
const reasons = [
  {
    Icon: Building2,
    title: "A registered Japanese company",
    body: `Solomon Capital Japan Co., Ltd. is incorporated in Japan, and its details are on public record (corporate no. ${site.registrationNumber}).`,
  },
  {
    Icon: CalendarCheck2,
    title: "In Tokyo since 2014",
    body: "More than a decade of operating from Tokyo, with a registered office in Shinjuku-ku.",
  },
  {
    Icon: Focus,
    title: "A specialist focus",
    body: "Our registered business is dedicated to money transfer, remittance and foreign exchange. It is what we do, not a sideline.",
  },
  {
    Icon: Eye,
    title: "Clarity before commitment",
    body: "Check an indicative rate up front. The applicable rate and fees are confirmed with you before a transaction proceeds.",
  },
  {
    Icon: MessagesSquare,
    title: "People you can talk to",
    body: "Inquiries are handled by our team in Tokyo, who take the time to understand what you need.",
  },
  {
    Icon: Scale,
    title: "Japanese standards of care",
    body: "Attention to detail, respect for process, and a long-term view of every relationship we build.",
  },
];

export function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="relative bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Eyebrow index="03" label="Why Solomon Capital" jp="選ばれる理由" />
            <Reveal delay={0.05}>
              <h2 id="why-title" className="display mt-10 text-[2.2rem] leading-[1.1] text-navy sm:text-5xl">
                Why work
                <br />
                with us<span className="text-red">.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-sm leading-[1.85] text-slate">
                Moving money across borders depends on trust. These are the reasons people and businesses choose a
                Tokyo-based partner like Solomon Capital Japan.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="grid border-t border-l border-line sm:grid-cols-2 lg:col-span-8">
          {reasons.map(({ Icon, title, body }, i) => (
            <li key={title} className="border-r border-b border-line">
              <Reveal delay={(i % 2) * 0.08} className="group relative h-full p-8 transition-colors duration-500 hover:bg-paper lg:p-10">
                <span
                  aria-hidden
                  className="absolute top-0 left-0 h-0.5 w-0 bg-red transition-all duration-700 ease-out-expo group-hover:w-full"
                />
                <div className="flex items-start justify-between">
                  <Icon aria-hidden strokeWidth={1.25} className="size-9 text-navy transition-colors duration-500 group-hover:text-red" />
                  <span className="font-display text-xs font-semibold tabular-nums tracking-[0.2em] text-slate/70">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-10 font-display text-xl font-semibold text-navy">{title}</h3>
                <p className="mt-3 leading-[1.75] text-slate">{body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
