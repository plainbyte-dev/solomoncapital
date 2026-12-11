"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { RemittanceCalculator } from "./RemittanceCalculator";
import { TokyoVisual } from "./TokyoVisual";

const ease = [0.16, 1, 0.3, 1] as const;

const line = {
  hidden: { y: "105%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 1.1, delay: 0.15 + i * 0.1, ease } }),
};

const headline = ["Connecting", "Financial Opportunities", "Across Borders."];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-paper">
      {/* Background: hairline columns + a single sweeping track that mirrors the S mark */}
      <div aria-hidden className="hairline-grid absolute inset-0 opacity-70" />
      <svg aria-hidden className="absolute -left-40 bottom-0 h-[70%] w-[90%] text-navy/[0.07]" viewBox="0 0 900 500" fill="none">
        <path d="M0 470 C 260 470, 360 300, 560 260 S 860 180, 900 40" stroke="currentColor" strokeWidth="1" />
        <path d="M0 490 C 280 490, 390 330, 590 290 S 880 210, 920 70" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="container-x relative grid min-h-[100svh] grid-cols-1 gap-12 pt-32 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-36 lg:pb-16">
        <div className="flex flex-col justify-center lg:col-span-6 lg:pr-8 xl:col-span-7">
          <motion.p
            lang="ja"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="mb-8 flex items-center gap-4 font-jp text-sm tracking-[0.18em] text-navy/70"
          >
            <span aria-hidden className="h-px w-10 bg-red" />
            国境を越え、信頼をつなぐ。
          </motion.p>

          <h1
            id="hero-title"
            className="display text-[2.6rem] leading-[1.04] text-navy sm:text-[3.6rem] lg:text-[3.9rem] xl:text-[4.5rem] 2xl:text-[5.4rem]"
          >
            {headline.map((text, i) => (
              <span key={text} className="block overflow-hidden pb-[0.06em]">
                <motion.span className="block" variants={line} initial="hidden" animate="show" custom={i}>
                  {i === 2 ? (
                    <>
                      Across Borders<span className="text-red">.</span>
                    </>
                  ) : (
                    text
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.65, ease }}
          >
            <p className="mt-8 max-w-[34rem] text-[1.075rem] leading-[1.75] text-slate lg:text-lg">
              Solomon Capital Japan delivers international financial services built around trust, precision, and
              global connectivity.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a href="#about" className="btn-primary group">
                Discover Our Company
                <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.75} />
              </a>
              <a href="#contact" className="btn-ghost">
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="relative -mx-6 sm:-mx-10 lg:col-span-6 lg:mx-0 lg:-mr-16 xl:col-span-5 2xl:-mr-24"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.4, delay: 0.25, ease }}
        >
          <div className="relative h-full lg:min-h-[560px] 2xl:min-h-[640px]">
            <div className="absolute inset-0">
              <TokyoVisual showFooterCaption={false} />
            </div>
            <div className="relative flex h-full items-center justify-center px-5 pt-16 pb-10 sm:px-10 sm:pt-20 sm:pb-14 lg:px-10 xl:px-14">
              <motion.div
                className="w-full max-w-[460px]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.9, ease }}
              >
                <RemittanceCalculator />
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Fact rail */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="grid grid-cols-1 border-t border-navy/15 pt-6 text-sm sm:grid-cols-3 lg:col-span-12 lg:mt-4"
        >
          {[
            ["Established", "December 2014"],
            ["Registered Office", "Shinjuku-ku, Tokyo"],
            ["Business Areas", "Remittance · Foreign Exchange"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline gap-4 py-2 sm:block sm:py-0">
              <dt className="w-36 shrink-0 text-[0.7rem] font-semibold tracking-[0.2em] text-slate uppercase sm:mb-1.5 sm:w-auto">{k}</dt>
              <dd className="font-display font-medium text-navy">{v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute right-6 bottom-16 hidden [writing-mode:vertical-rl] items-center gap-3 text-[0.68rem] font-semibold tracking-[0.25em] text-slate uppercase xl:flex"
      >
        Scroll
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ArrowDown className="size-3.5 text-red" />
        </motion.span>
      </a>
    </section>
  );
}
