import { Globe } from "./Globe";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./SectionHeading";

const points = [
  {
    title: "A Japanese foundation",
    body: "Incorporated and headquartered in Tokyo, the company works to the standards of conduct expected of a Japanese business.",
  },
  {
    title: "An international outlook",
    body: "Remittance and foreign exchange are, by nature, about connecting people and businesses across borders.",
  },
  {
    title: "A bridge between the two",
    body: "We aim to make the journey between Japan and the rest of the world feel orderly, clear, and dependable.",
  },
];

export function GlobalPerspective() {
  return (
    <section
      id="global"
      aria-labelledby="global-title"
      className="relative overflow-hidden bg-navy-deep py-24 text-white sm:py-32 lg:py-40"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px)] [background-size:calc(100%/12)_100%]"
      />
      <span
        aria-hidden
        lang="ja"
        className="pointer-events-none absolute -top-8 right-0 font-jp text-[16rem] leading-none font-medium text-white/[0.025] select-none lg:text-[22rem]"
      >
        世界
      </span>

      <div className="container-x relative">
        <Eyebrow index="05" label="Global Perspective" jp="グローバルな視点" tone="dark" />

        <div className="mt-12 grid items-center gap-16 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <Reveal className="order-2 lg:order-1 lg:col-span-6" y={40}>
            <div className="mx-auto aspect-square w-full max-w-[560px]">
              <Globe />
            </div>
          </Reveal>

          <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <Reveal>
              <h2 id="global-title" className="display text-[2.2rem] leading-[1.1] sm:text-5xl lg:text-[3.2rem]">
                Rooted in Japan.
                <br />
                <span className="text-white/50">Oriented Toward the World.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 leading-[1.85] text-white/65">
                Tokyo is where Solomon Capital Japan was founded and where it is based. From here, our work is defined
                by connections — the flow of funds and currencies between Japan and other countries.
              </p>
            </Reveal>

            <ol className="mt-12 border-t border-white/12">
              {points.map((p, i) => (
                <li key={p.title} className="border-b border-white/12 py-6">
                  <Reveal delay={0.15 + i * 0.08} y={12}>
                    <div className="flex gap-6">
                      <span className="pt-0.5 font-display text-xs font-semibold tabular-nums text-red">0{i + 1}</span>
                      <div>
                        <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                        <p className="mt-2 text-[0.95rem] leading-relaxed text-white/55">{p.body}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
