import { DrawLine, Reveal } from "./Reveal";
import { Eyebrow } from "./SectionHeading";

const pillars = [
  { k: "2014", label: "Established", body: "Incorporated in Tokyo on 5 December 2014." },
  { k: "Tokyo", label: "Headquartered", body: "Registered office in Shinjuku-ku, at the centre of the capital." },
  { k: "Global", label: "International outlook", body: "Focused on financial connections between Japan and the wider world." },
  { k: "Care", label: "Dependable operations", body: "A professional, measured approach to every relationship." },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <Eyebrow index="01" label="About Us" jp="私たちについて" />

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <h2 id="about-title" className="display text-[2.2rem] leading-[1.1] text-navy sm:text-5xl lg:text-[3.4rem]">
              Built on Trust.
              <br />
              <span className="text-navy/45">Focused on Global Connections.</span>
            </h2>
          </Reveal>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-3">
            <Reveal delay={0.1}>
              <p className="font-display text-xl leading-[1.6] font-medium text-ink lg:text-[1.375rem]">
                Solomon Capital Japan Co., Ltd. has operated from Tokyo since 2014, working in the field of
                international financial services.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 leading-[1.85] text-slate">
                The company&rsquo;s registered business centres on money transfer, international remittance, foreign
                exchange and foreign currency exchange. We approach this work the way a Japanese company should — with
                care for detail, respect for process, and a long-term view of every relationship we build across
                borders.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 text-line lg:mt-28">
          <DrawLine />
        </div>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <li key={p.label} className="border-line py-10 sm:pr-8 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
              <Reveal delay={i * 0.08}>
                <p className="font-display text-[2rem] leading-none font-semibold tracking-tight text-navy">
                  {p.k}
                  {i === 0 && <span className="text-red">.</span>}
                </p>
                <p className="mt-6 text-[0.7rem] font-semibold tracking-[0.2em] text-slate uppercase">{p.label}</p>
                <p className="mt-3 max-w-[16rem] text-[0.95rem] leading-relaxed text-ink/75">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
