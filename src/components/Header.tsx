"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
        scrolled
          ? "border-b border-line/80 bg-white/92 shadow-[0_1px_24px_-12px_rgba(10,45,110,0.18)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className={`container-x flex items-center justify-between transition-[height] duration-500 ${
          scrolled ? "h-[68px]" : "h-[84px] lg:h-[96px]"
        }`}
      >
        <a href="#top" aria-label="Solomon Capital Japan — home" className="shrink-0">
          <Logo height={scrolled ? 26 : 30} preload className="transition-[width] duration-500" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex xl:gap-10">
          <ul className="flex items-center gap-6 xl:gap-8">
            {nav.slice(0, -1).map((item) => (
              <li key={item.href} className={"wideOnly" in item ? "hidden xl:block" : undefined}>
                <a
                  href={item.href}
                  aria-current={active === item.href ? "location" : undefined}
                  className="group relative py-2 font-display text-[0.86rem] font-medium text-ink/80 transition-colors hover:text-navy aria-[current]:text-navy"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 left-0 h-px bg-red transition-all duration-500 ease-out-expo ${
                      active === item.href ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-primary h-11 px-5">
            Contact Us
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-navy-deep text-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex min-h-full flex-col justify-between py-10">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-white/10"
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5 font-display text-2xl font-medium"
                    >
                      {item.label}
                      <span className="text-xs tracking-[0.2em] text-white/40">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-12 space-y-6">
                <a href="#contact" onClick={() => setOpen(false)} className="btn-accent w-full">
                  Contact Us <ArrowUpRight aria-hidden className="size-4" />
                </a>
                <p className="text-sm leading-relaxed text-white/50">
                  Solomon Capital Japan Co., Ltd.
                  <br />
                  Shinjuku-ku, Tokyo
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
