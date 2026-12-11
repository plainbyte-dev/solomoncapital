"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Info } from "lucide-react";
import { site } from "@/lib/site";
import type { RatesPayload } from "@/lib/rates";

const { sendCurrency, receiveCurrencies, defaultReceive, defaultAmount, fee } = site.remittance;
const MAX_DIGITS = 10;

const names = new Intl.DisplayNames(["en"], { type: "currency" });
const decimalsFor = (code: string) =>
  new Intl.NumberFormat("en", { style: "currency", currency: code }).resolvedOptions().maximumFractionDigits ?? 2;
const fmt = (n: number, code: string) =>
  new Intl.NumberFormat("en", { minimumFractionDigits: decimalsFor(code), maximumFractionDigits: decimalsFor(code) }).format(n);
const fmtRate = (n: number) =>
  new Intl.NumberFormat("en", { maximumSignificantDigits: 5, minimumSignificantDigits: 4 }).format(n);

/** Event the contact form listens for, so an inquiry can be prefilled from here. */
export const PREFILL_EVENT = "solomon:prefill-inquiry";

export function RemittanceCalculator() {
  const uid = useId();
  const [raw, setRaw] = useState(String(defaultAmount));
  const [to, setTo] = useState<string>(defaultReceive);
  const [data, setData] = useState<RatesPayload | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let alive = true;
    fetch("/api/rates")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: RatesPayload) => {
        if (!alive) return;
        setData(d);
        setState("ready");
      })
      .catch(() => alive && setState("error"));
    return () => {
      alive = false;
    };
  }, []);

  const amount = Number(raw) || 0;
  const rate = data?.rates[to];
  const received = rate ? amount * rate : null;
  const total = fee == null ? amount : amount + fee;
  const available = useMemo(
    () => receiveCurrencies.filter((c) => !data || c in data.rates),
    [data],
  );
  const updated = data
    ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Tokyo" }).format(
        new Date(data.updatedAt),
      )
    : null;

  function onAmount(e: React.ChangeEvent<HTMLInputElement>) {
    const digits = e.target.value.replace(/[^\d]/g, "").replace(/^0+(?=\d)/, "").slice(0, MAX_DIGITS);
    setRaw(digits);
  }

  function startInquiry() {
    window.dispatchEvent(
      new CustomEvent(PREFILL_EVENT, {
        detail: { subject: `Remittance inquiry: ${fmt(amount, sendCurrency)} ${sendCurrency} to ${to}` },
      }),
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      aria-labelledby={`${uid}-title`}
      className="relative w-full max-w-[460px] bg-white shadow-[0_30px_80px_-30px_rgba(8,20,41,0.55)]"
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-navy">
        <span className="absolute inset-y-0 left-0 w-1/4 bg-red" />
      </span>

      <div className="p-6 sm:p-8">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h2 id={`${uid}-title`} className="font-display text-lg font-semibold text-navy">
              Remittance Calculator
            </h2>
            <p lang="ja" className="mt-0.5 font-jp text-[0.7rem] tracking-[0.15em] text-slate/70">
              送金シミュレーション
            </p>
          </div>
          <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 border border-navy/15 bg-paper px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.14em] text-navy uppercase">
            <span aria-hidden className="size-1.5 rounded-full bg-red" />
            Indicative rate
          </span>
        </header>

        {/* You send */}
        <div className="mt-6 border border-line bg-paper/60 px-4 pt-3 pb-3 transition-colors focus-within:border-navy">
          <label htmlFor={`${uid}-send`} className="text-[0.66rem] font-semibold tracking-[0.18em] text-slate uppercase">
            You send
          </label>
          <div className="mt-1 flex items-center justify-between gap-4">
            <input
              id={`${uid}-send`}
              inputMode="numeric"
              autoComplete="off"
              value={raw ? new Intl.NumberFormat("en").format(Number(raw)) : ""}
              onChange={onAmount}
              placeholder="0"
              className="w-full min-w-0 bg-transparent font-display text-[1.7rem] font-semibold tabular-nums text-ink outline-none placeholder:text-slate/40"
            />
            <span className="flex shrink-0 items-center gap-2 border border-line bg-white px-3 py-1.5 font-display text-sm font-semibold text-navy">
              <CurrencyMark code={sendCurrency} />
              {sendCurrency}
            </span>
          </div>
        </div>

        {/* Fee + total */}
        <dl className="mt-4 space-y-2.5 px-1 text-[0.86rem]">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-slate">Transfer fee</dt>
            <dd className="text-right font-medium text-ink">
              {fee == null ? <span className="text-slate">Confirmed at transfer</span> : `${fmt(fee, sendCurrency)} ${sendCurrency}`}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-slate">Total to pay</dt>
            <dd className="text-right font-display font-semibold tabular-nums text-ink">
              {fmt(total, sendCurrency)} {sendCurrency}
              {fee == null && <span className="font-sans font-normal text-slate"> + fee</span>}
            </dd>
          </div>
        </dl>

        {/* Rate */}
        <div className="mt-4 flex items-center justify-between gap-4 border-y border-dashed border-navy/20 px-1 py-3 text-[0.86rem]">
          <span className="text-slate">Exchange rate</span>
          <span aria-live="polite" className="font-display font-semibold tabular-nums text-navy">
            {state === "loading" && <span className="inline-block h-4 w-32 animate-pulse bg-mist align-middle" />}
            {state === "error" && <span className="font-sans font-normal text-slate">Currently unavailable</span>}
            {state === "ready" && rate && (
              <>
                1 {sendCurrency} = {fmtRate(rate)} {to}
              </>
            )}
          </span>
        </div>

        {/* Recipient receives */}
        <div className="mt-4 border border-line px-4 pt-3 pb-3">
          <p id={`${uid}-recv-label`} className="text-[0.66rem] font-semibold tracking-[0.18em] text-slate uppercase">
            Recipient receives (approx.)
          </p>
          <div className="mt-1 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <output
                aria-labelledby={`${uid}-recv-label`}
                aria-live="polite"
                className="block truncate font-display text-[1.7rem] font-semibold tabular-nums text-ink"
              >
                {received == null ? "—" : fmt(received, to)}
              </output>
              <p className="truncate text-[0.72rem] text-slate">{names.of(to)}</p>
            </div>
            {/* Native select (full names in the list) laid over a compact code-only display */}
            <div className="group relative shrink-0 has-[select:focus-visible]:outline-2 has-[select:focus-visible]:outline-offset-2 has-[select:focus-visible]:outline-red">
              <span
                aria-hidden
                className="flex h-9 items-center gap-2 border border-line bg-white pr-8 pl-3 font-display text-sm font-semibold text-navy transition-colors group-hover:border-navy/40"
              >
                <CurrencyMark code={to} />
                {to}
              </span>
              <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-navy" />
              <label htmlFor={`${uid}-to`} className="sr-only">
                Receiving currency
              </label>
              <select
                id={`${uid}-to`}
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="absolute inset-0 w-full cursor-pointer opacity-0"
              >
                {available.map((c) => (
                  <option key={c} value={c}>
                    {c} — {names.of(c)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <button type="button" onClick={startInquiry} disabled={!amount} className="btn-primary group mt-6 w-full disabled:opacity-60">
          Start a Transfer Inquiry
          <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
        </button>

        <p className="mt-4 flex gap-2 text-[0.7rem] leading-relaxed text-slate">
          <Info aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          <span>
            Indicative market rate{updated ? `, updated ${updated}` : ""}. Not an offer: the applicable rate and fees are
            confirmed at the time of transaction.{" "}
            {data && (
              <a href={data.source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-navy">
                Rates by {data.source.name}
              </a>
            )}
          </span>
        </p>
      </div>
    </section>
  );
}

/** Small square monogram for a currency (avoids emoji flags, which don't render on every OS). */
function CurrencyMark({ code }: { code: string }) {
  const accent = code === sendCurrency;
  return (
    <span
      className={`grid size-5 place-items-center text-[0.55rem] font-bold tracking-tight ${
        accent ? "bg-red text-white" : "bg-navy text-white"
      }`}
    >
      {code.slice(0, 2)}
    </span>
  );
}
