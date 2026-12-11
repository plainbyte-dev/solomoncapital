import { cacheLife } from "next/cache";
import { site } from "./site";

export type RatesPayload = {
  base: string;
  rates: Record<string, number>;
  updatedAt: string;
  source: { name: string; url: string };
};

/**
 * Indicative market rates for the calculator, from ExchangeRate-API's free
 * open endpoint (attribution required, shown under the calculator).
 * Cached for an hour; the feed itself updates daily.
 */
export async function getRates(): Promise<RatesPayload | null> {
  "use cache";
  cacheLife("hours");

  const { sendCurrency, receiveCurrencies } = site.remittance;
  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${sendCurrency}`);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      result: string;
      time_last_update_utc: string;
      rates: Record<string, number>;
    };
    if (data.result !== "success") return null;

    const rates: Record<string, number> = {};
    for (const code of receiveCurrencies) {
      if (typeof data.rates[code] === "number") rates[code] = data.rates[code];
    }
    return {
      base: sendCurrency,
      rates,
      updatedAt: new Date(data.time_last_update_utc).toISOString(),
      source: { name: "Exchange Rate API", url: "https://www.exchangerate-api.com" },
    };
  } catch {
    return null;
  }
}
