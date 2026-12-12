/**
 * Single source of truth for company facts shown on the site.
 *
 * Everything here is taken from the Certificate of Registered Matters
 * (corporate registry) for Solomon Capital Japan Co., Ltd., except where a
 * value is marked `null` — those are unverified and render as a visible
 * "to be confirmed" placeholder until filled in.
 */

export const site = {
  name: "Solomon Capital Japan Co., Ltd.",
  shortName: "Solomon Capital Japan",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com", // TODO: set the production domain
  description:
    "Solomon Capital Japan Co., Ltd. is a Tokyo-based company established in 2014, working in money transfer, international remittance, foreign exchange and currency exchange.",

  registrationNumber: "0111-01-071892",
  incorporated: { iso: "2014-12-05", display: "5 December 2014", year: 2014 },
  capital: "JPY 30,000,000",
  issuedShares: "3,000 shares",

  address: {
    lines: ["Room 101, Hoshino Building", "1-20-17 Hyakunincho", "Shinjuku-ku, Tokyo", "Japan"],
    oneLine: "Room 101, Hoshino Building, 1-20-17 Hyakunincho, Shinjuku-ku, Tokyo, Japan",
    locality: "Shinjuku-ku",
    region: "Tokyo",
    country: "JP",
    street: "Room 101, Hoshino Building, 1-20-17 Hyakunincho",
  },

  representatives: ["Atsushi Tokuhira", "Navin Niure"],

  /** Registered business objectives, as listed in the corporate registry. */
  objectives: [
    "Money transfer services under the Japanese Payment Services Act",
    "International remittance services",
    "Foreign exchange transactions and all related entrusted services",
    "Foreign currency exchange services",
    "All ancillary businesses related to the above",
  ],

  /** Public contact details. Leave a value `null` to hide it. */
  contact: {
    email: "info@solomoncapital.jp" as string | null,
    phone: null as string | null,
    hours: null as string | null,
  },

  /**
   * Remittance calculator settings. Rates shown are indicative market rates
   * from a public feed, not the company's own rates.
   * TODO: confirm the receiving currencies and fee with the company.
   */
  remittance: {
    sendCurrency: "JPY",
    receiveCurrencies: ["NPR", "USD", "PHP", "VND", "INR", "BDT", "LKR", "IDR", "CNY", "KRW", "THB", "EUR", "GBP"],
    defaultReceive: "NPR",
    defaultAmount: 100000,
    /** Fee in JPY once confirmed, e.g. 990. `null` shows "Confirmed at transfer". */
    fee: null as number | null,
  },

  /** Mobile app store links. While `null`, the store buttons render inactive with a "to be confirmed" note. */
  app: {
    appStoreUrl: null as string | null,
    googlePlayUrl: null as string | null,
  },
} as const;

export const nav = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why", wideOnly: true },
  { label: "App", href: "#app", wideOnly: true },
  { label: "Security", href: "#security", wideOnly: true },
  { label: "Our Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
] as const;
