import { Reveal } from "./Reveal";
import { Eyebrow } from "./SectionHeading";

const values = [
  {
    kanji: "信",
    word: "信頼",
    title: "Trust",
    body: "Building confidence through dependable business practices — doing what we say, in the way we said we would.",
  },
  {
    kanji: "精",
    word: "精確",
    title: "Precision",
    body: "Maintaining a disciplined and professional approach, where careful attention to detail is the norm rather than the exception.",
  },
  {
    kanji: "際",
    word: "国際",
    title: "Global Perspective",
    body: "Understanding the importance of international financial connections, and the people and businesses that depend on them.",
  },
];

export function Values() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="relative bg-paper py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Eyebrow index="05" label="Our Approach" jp="私たちの姿勢" />
            <Reveal delay={0.05}>
              <h2 id="approach-title" className="display mt-10 text-[2.2rem] leading-[1.1] text-navy sm:text-5xl">
                The principles behind
                <br />
                how we work.
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid border-t border-navy/15 md:grid-cols-3 lg:mt-24">
          {values.map((v, i) => (
            <Reveal
              key={v.title}
              delay={i * 0.1}
              className="group relative border-b border-navy/15 py-12 md:border-b-0 md:border-l md:px-8 md:py-14 md:first:border-l-0 md:first:pl-0 lg:px-12"
            >
              <span
                aria-hidden
                className={`absolute top-0 left-0 h-0.5 w-0 bg-red transition-all duration-700 ease-out-expo group-hover:w-16 ${i > 0 ? "md:left-8 lg:left-12" : ""}`}
              />
              <div className="flex items-start justify-between">
                <span
                  lang="ja"
                  aria-hidden
                  className="font-jp text-[5.5rem] leading-none font-medium text-navy transition-colors duration-500 group-hover:text-navy-ink lg:text-[7rem]"
                >
                  {v.kanji}
                </span>
                <span className="font-display text-xs font-semibold tabular-nums tracking-[0.2em] text-slate">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-10 font-display text-2xl font-semibold text-navy">
                {v.title}
                <span lang="ja" className="ml-3 font-jp text-sm font-normal tracking-[0.2em] text-slate/70">
                  {v.word}
                </span>
              </h3>
              <p className="mt-4 max-w-sm leading-[1.8] text-slate">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
