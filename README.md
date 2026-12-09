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
| Contact email / telephone (currently shown as "To be confirmed") | `src/lib/site.ts` → `contact` |
| Contact form delivery | `CONTACT_WEBHOOK_URL` env var (JSON POST). Until it is set, the form tells visitors it is not yet available. |
| Legal review of service wording and the regulatory note under Services | `src/components/Services.tsx` |

All company facts come from the corporate registry and live in `src/lib/site.ts`.

## Brand assets

`public/brand/solomon-capital-logo.png` and `-reverse.png` are made from the supplied logo
file: the white background is removed, and the navy is turned white for dark backgrounds. The colours are
sampled from the logo: navy `#01276E`, red `#DF0712`. The favicon and Open Graph image in `src/app/`
are made from the same file.
