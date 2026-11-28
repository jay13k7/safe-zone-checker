# Safe Zone Checker

Static Next.js (App Router) + Tailwind v4 site. No backend.

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev                  # local
npm run build                # static output in ./out
```

Cloudflare Pages: build command `npm run build`, output directory `out`.
Set `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_ADS_ENABLED=true`) in the Pages environment variables.

- Margins: `src/config/platforms.ts`
- Canvas drawing / PNG export: `src/lib/draw.ts`, `src/components/SafeZoneTool.tsx`
- Page copy, FAQs, JSON-LD: `src/data/pages.ts`
- Affiliate links: `src/data/affiliates.ts`
- Ads: `src/components/AdSlot.tsx`
