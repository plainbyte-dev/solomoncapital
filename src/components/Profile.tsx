import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./SectionHeading";

const rows: { en: string; jp: string; value: React.ReactNode }[] = [
  { en: "Company Name", jp: "商号", value: site.name },
  {
    en: "Established",
    jp: "設立",
    value: <time dateTime={site.incorporated.iso}>{site.incorporated.display}</time>,
  },
  {
    en: "Registered Office",
    jp: "本店所在地",
    value: (
      <address className="not-italic">
        {site.address.lines.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </address>
    ),
  },
  { en: "Capital", jp: "資本金", value: site.capital },
  {
    en: "Representative Directors",
    jp: "代表取締役",
    value: (
      <ul>
        {site.representatives.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    ),
  },
  {
    en: "Business Activities",
    jp: "事業内容",
    value: (
      <ol className="space-y-2">
        {site.objectives.map((o, i) => (
          <li key={o} className="flex gap-4">
            <span className="w-4 shrink-0 tabular-nums text-slate">{i + 1}.</span>
            {o}
          </li>
        ))}
      </ol>
    ),
  },
  { en: "Corporate Number", jp: "会社法人等番号", value: <span className="tabular-nums">{site.registrationNumber}</span> },
];

export function Profile() {
  return (
    <section id="profile" aria-labelledby="profile-title" className="bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Eyebrow index="04" label="Corporate Profile" jp="会社概要" />
            <Reveal delay={0.05}>
              <h2 id="profile-title" className="display mt-10 text-[2.2rem] leading-[1.1] text-navy sm:text-5xl">
                Company
                <br />
                at a glance.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-slate">
                Details as recorded in the company&rsquo;s certificate of registered matters.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="lg:col-span-8" delay={0.1}>
          <dl className="border-t-2 border-navy">
            {rows.map((r) => (
              <div
                key={r.en}
                className="grid gap-2 border-b border-line py-6 transition-colors hover:bg-paper/70 sm:grid-cols-[14rem_1fr] sm:gap-8 sm:px-2 lg:py-7"
              >
                <dt>
                  <span className="block font-display text-[0.92rem] font-semibold text-navy">{r.en}</span>
                  <span lang="ja" className="mt-0.5 block font-jp text-xs tracking-[0.15em] text-slate/70">
                    {r.jp}
                  </span>
                </dt>
                <dd className="leading-[1.75] text-ink/85">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
