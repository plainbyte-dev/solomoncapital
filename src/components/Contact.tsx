import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./SectionHeading";

function Tbc({ label }: { label: string }) {
  return (
    <span className="placeholder-tbc" title={`${label} to be confirmed`}>
      To be confirmed
    </span>
  );
}

export function Contact() {
  const { email, phone } = site.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Eyebrow index="06" label="Contact" jp="お問い合わせ" />
          <Reveal delay={0.05}>
            <h2 id="contact-title" className="display mt-10 text-[2.4rem] leading-[1.06] text-navy sm:text-5xl lg:text-[3.6rem]">
              Let&rsquo;s start
              <br />a conversation<span className="text-red">.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md leading-[1.85] text-slate">
              We welcome business inquiries and questions about our company and services. Send us a message and a
              member of our team will be in touch.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-14 space-y-8 border-t border-line pt-10 text-[0.95rem]">
              <div>
                <dt className="text-[0.7rem] font-semibold tracking-[0.2em] text-slate uppercase">Registered Office</dt>
                <dd className="mt-2 leading-relaxed text-ink">
                  <address className="not-italic">
                    {site.name}
                    {site.address.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <dt className="text-[0.7rem] font-semibold tracking-[0.2em] text-slate uppercase">Email</dt>
                  <dd className="mt-2 text-ink">
                    {email ? (
                      <a href={`mailto:${email}`} className="underline decoration-line underline-offset-4 hover:decoration-red">
                        {email}
                      </a>
                    ) : (
                      <Tbc label="Email" />
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-semibold tracking-[0.2em] text-slate uppercase">Telephone</dt>
                  <dd className="mt-2 text-ink">
                    {phone ? (
                      <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hover:text-navy">
                        {phone}
                      </a>
                    ) : (
                      <Tbc label="Telephone" />
                    )}
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
