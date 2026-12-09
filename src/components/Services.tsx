import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./SectionHeading";
import { IconCurrency, IconExchange, IconRelated, IconTransfer } from "./ServiceIcons";

const services = [
  {
    id: "transfers",
    title: "International Money Transfers",
    jp: "送金",
    Icon: IconTransfer,
    scope: ["Money transfer services", "International remittance"],
    body: "Moving funds between Japan and other countries, handled with the care and attention to detail that cross-border transfers require.",
  },
  {
    id: "fx",
    title: "Foreign Exchange",
    jp: "外国為替",
    Icon: IconExchange,
    scope: ["Foreign exchange transactions", "Related entrusted services"],
    body: "Foreign exchange transactions and the related services entrusted to the company, conducted in a disciplined, orderly way.",
  },
  {
    id: "currency",
    title: "Currency Exchange",
    jp: "両替",
    Icon: IconCurrency,
    scope: ["Foreign currency exchange services"],
    body: "Foreign currency exchange, provided with clear communication and careful handling at every step.",
  },
  {
    id: "related",
    title: "Related Financial Services",
    jp: "付帯業務",
    Icon: IconRelated,
    scope: ["Ancillary services"],
    body: "Supporting services connected to the company’s principal activities, so that each relationship is looked after as a whole.",
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-paper py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Eyebrow index="02" label="Services" jp="事業内容" />
            <Reveal delay={0.05}>
              <h2 id="services-title" className="display mt-10 text-[2.2rem] leading-[1.1] text-navy sm:text-5xl">
                Four areas of work,
                <br />
                one standard of care.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="leading-[1.85] text-slate">
              Our services follow the business areas registered for Solomon Capital Japan. To discuss whether a
              particular service is available to you, please get in touch with our team directly.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 border-t border-navy/15 lg:mt-24">
          {services.map(({ id, title, jp, Icon, scope, body }, i) => (
            <li key={id} className="border-b border-navy/15">
              <Reveal delay={i * 0.06}>
                <article className="group relative isolate grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 py-10 sm:gap-x-10 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-12">
                  {/* hover wash */}
                  <span
                    aria-hidden
                    className="absolute inset-y-0 -inset-x-6 -z-10 origin-bottom scale-y-0 bg-white transition-transform duration-700 ease-out-expo group-hover:scale-y-100 sm:-inset-x-10"
                  />
                  <span className="pt-1 font-display text-sm font-semibold tabular-nums text-slate lg:col-span-1 lg:pt-0">
                    0{i + 1}
                  </span>

                  <div className="flex items-center gap-5 lg:col-span-4">
                    <Icon className="size-11 shrink-0 text-navy transition-colors duration-500 group-hover:text-red" />
                    <h3 className="font-display text-xl leading-tight font-semibold text-navy sm:text-2xl">
                      {title}
                      <span lang="ja" className="mt-1 block font-jp text-xs font-normal tracking-[0.2em] text-slate/70">
                        {jp}
                      </span>
                    </h3>
                  </div>

                  <p className="col-start-2 text-[0.97rem] leading-[1.8] text-slate lg:col-span-4 lg:col-start-auto">{body}</p>

                  <div className="col-start-2 flex items-end justify-between gap-6 lg:col-span-3 lg:col-start-auto lg:block lg:pr-12">
                    <ul className="space-y-1.5 text-[0.8rem] text-ink/70">
                      {scope.map((s) => (
                        <li key={s} className="flex items-center gap-2.5">
                          <span aria-hidden className="size-1 bg-red" />
                          {s}
                        </li>
                      ))}
                    </ul>
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1.25}
                      className="size-6 shrink-0 text-navy/30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red lg:absolute lg:top-1/2 lg:right-0 lg:-translate-y-1/2 lg:group-hover:-translate-y-[60%]"
                    />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-slate/80">
          Service descriptions reflect the business objectives recorded in the company&rsquo;s corporate registration.
          Availability of any specific service is subject to applicable laws and regulations.
        </p>
      </div>
    </section>
  );
}
