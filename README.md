# Solomon Capital Japan — corporate website

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion · Lucide.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Before launch

| Item | Where |
| --- | --- |
| Production domain (used for SEO, Open Graph, sitemap) | `NEXT_PUBLIC_SITE_URL` env var |
| Contact email / telephone (email shows info@; phone is hidden while `null`) | `src/lib/site.ts` → `contact` |
| Contact form delivery: emails inquiries via Google Workspace SMTP relay (allow the server's static IP in Google Admin → Gmail → Routing → SMTP relay). Set `SMTP_HOST=smtp-relay.gmail.com`, `SMTP_PORT=587`, `CONTACT_TO`, `CONTACT_FROM` in `.env.production`. Until set, the form says it is not yet available. | `src/app/api/contact/route.ts` |
| Remittance calculator: receiving currencies and transfer fee (fee shows "Confirmed at transfer" while `null`) | `src/lib/site.ts` → `remittance` |
| Calculator rates: currently indicative market rates from ExchangeRate-API's free feed (attribution link required, cached 1 hour). Swap for the company's own rate feed if it has one. | `src/lib/rates.ts` |
| Security section: confirm each measure with the company (written around Japanese legal obligations; no licence/encryption/insurance claims added) | `src/components/Security.tsx` |
| Mobile app: App Store / Google Play links (buttons stay inactive with a "to be confirmed" note while `null`); check the mockup matches the real app | `src/lib/site.ts` → `app`, `src/components/PhoneMockup.tsx` |
| Legal review of service wording and the regulatory note under Services | `src/components/Services.tsx` |

All company facts come from the corporate registry and live in `src/lib/site.ts`.

## Brand assets

`public/brand/solomon-capital-logo.png` and `-reverse.png` are made from the supplied logo
file: the white background is removed, and the navy is turned white for dark backgrounds. The colours are
sampled from the logo: navy `#01276E`, red `#DF0712`. The favicon and Open Graph image in `src/app/`
are made from the same file.
