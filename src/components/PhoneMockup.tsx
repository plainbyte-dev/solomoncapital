import Image from "next/image";
import {
  ArrowUpRight,
  Bell,
  Calculator,
  ChartLine,
  History,
  House,
  Headset,
  Send,
  Settings,
  Users,
} from "lucide-react";

/**
 * The Solomon Capital app home screen, drawn in HTML/CSS so it stays sharp and
 * on-brand. All figures are illustrative sample data.
 */

const actions = [
  { Icon: Send, label: "Send" },
  { Icon: Users, label: "Receivers" },
  { Icon: ChartLine, label: "Rates" },
  { Icon: History, label: "History" },
  { Icon: Calculator, label: "Calculator" },
  { Icon: Headset, label: "Support" },
];

export function PhoneMockup() {
  return (
    <div
      aria-hidden
      className="relative w-[300px] rounded-[48px] bg-[#0b1220] p-[10px] shadow-[0_50px_100px_-30px_rgba(8,20,41,0.55),inset_0_0_0_1.5px_rgba(255,255,255,0.08)] select-none sm:w-[320px]"
    >
      {/* side buttons */}
      <span className="absolute top-28 -left-[3px] h-10 w-[3px] rounded-l bg-[#1a2333]" />
      <span className="absolute top-44 -left-[3px] h-16 w-[3px] rounded-l bg-[#1a2333]" />
      <span className="absolute top-36 -right-[3px] h-20 w-[3px] rounded-r bg-[#1a2333]" />

      <div className="relative flex h-[620px] flex-col overflow-hidden rounded-[38px] bg-paper font-sans sm:h-[660px]">
        {/* status bar */}
        <div className="flex items-center justify-between px-7 pt-3.5 pb-2 text-[11px] font-semibold text-ink">
          <span>9:41</span>
          <span className="absolute top-2.5 left-1/2 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-[#0b1220]" />
          <span className="flex items-center gap-1">
            <span className="flex items-end gap-[2px]">
              {[4, 6, 8, 10].map((h) => (
                <span key={h} className="w-[3px] rounded-sm bg-ink" style={{ height: h }} />
              ))}
            </span>
            <span className="ml-1 h-[10px] w-[20px] rounded-[3px] border border-ink/70 p-[1.5px]">
              <span className="block h-full w-3/4 rounded-[1px] bg-ink" />
            </span>
          </span>
        </div>

        {/* header */}
        <div className="flex items-center justify-between px-5 pt-3">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-white shadow-sm ring-1 ring-line">
              <Image src="/icon.png" alt="" width={26} height={26} />
            </span>
            <div className="leading-tight">
              <p className="text-[10px] text-slate">Good morning</p>
              <p className="font-display text-[13px] font-semibold text-navy">Welcome back</p>
            </div>
          </div>
          <span className="relative grid size-9 place-items-center rounded-full bg-white ring-1 ring-line">
            <Bell className="size-4 text-navy" strokeWidth={1.75} />
            <span className="absolute top-1.5 right-2 size-1.5 rounded-full bg-red" />
          </span>
        </div>

        {/* rate card */}
        <div className="relative mx-5 mt-5 overflow-hidden rounded-2xl bg-navy p-4 text-white">
          <svg viewBox="0 0 200 80" className="absolute -right-4 -bottom-3 w-40 text-white/15" fill="none">
            <path d="M0 60 C 30 55, 40 40, 70 42 S 110 20, 140 26 S 180 10, 200 6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <p className="text-[10px] tracking-[0.14em] text-white/60 uppercase">Today&rsquo;s indicative rate</p>
          <p className="mt-2 font-display text-[22px] font-semibold tabular-nums">
            1 JPY <span className="text-white/50">=</span> 0.918 NPR
          </p>
          <div className="mt-3 flex items-center justify-between text-[10px] text-white/60">
            <span>Updated today</span>
            <span className="flex items-center gap-1 text-white">
              View rates <ArrowUpRight className="size-3" />
            </span>
          </div>
          <span className="absolute top-0 left-0 h-[3px] w-14 bg-red" />
        </div>

        {/* quick actions */}
        <div className="mx-5 mt-5 grid grid-cols-3 gap-y-4 rounded-2xl bg-white p-4 ring-1 ring-line/70">
          {actions.map(({ Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1.5">
              <span className="grid size-10 place-items-center rounded-xl bg-paper text-navy ring-1 ring-line/70">
                <Icon className="size-[18px]" strokeWidth={1.6} />
              </span>
              <span className="text-[10px] font-medium text-ink/80">{label}</span>
            </div>
          ))}
        </div>

        {/* recent */}
        <div className="mx-5 mt-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-[12px] font-semibold text-navy">Recent transfer</p>
            <p className="text-[10px] text-slate">See all</p>
          </div>
          <div className="mt-2.5 flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-line/70">
            <span className="grid size-9 place-items-center rounded-full bg-mist font-display text-[11px] font-semibold text-navy">
              NP
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[11px] font-semibold text-ink">To saved receiver</p>
              <p className="text-[10px] text-slate">¥100,000 · JPY → NPR</p>
            </div>
            <span className="rounded-full bg-[#e7f4ec] px-2 py-0.5 text-[9px] font-semibold text-[#1d7a46]">Completed</span>
          </div>
        </div>

        {/* bottom nav */}
        <div className="relative mt-auto flex items-end justify-between border-t border-line bg-white px-6 pt-2 pb-5">
          {[
            { Icon: House, label: "Home", active: true },
            { Icon: Users, label: "Receivers" },
          ].map(({ Icon, label, active }) => (
            <span key={label} className={`flex flex-col items-center gap-1 text-[9px] ${active ? "text-navy" : "text-slate/70"}`}>
              <Icon className="size-[18px]" strokeWidth={1.75} />
              {label}
            </span>
          ))}
          <span className="-mt-7 grid size-14 place-items-center rounded-full bg-red text-white shadow-[0_10px_24px_-8px_rgba(223,7,18,0.7)] ring-4 ring-white">
            <Send className="size-5 -translate-x-px translate-y-px" strokeWidth={1.75} />
          </span>
          {[
            { Icon: History, label: "History" },
            { Icon: Settings, label: "Settings" },
          ].map(({ Icon, label }) => (
            <span key={label} className="flex flex-col items-center gap-1 text-[9px] text-slate/70">
              <Icon className="size-[18px]" strokeWidth={1.75} />
              {label}
            </span>
          ))}
          <span className="absolute bottom-1.5 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-ink/80" />
        </div>
      </div>
    </div>
  );
}
