# EstateIQ Frontend

Frontend application for EstateIQ, built with Next.js (App Router), React, TypeScript, Tailwind CSS, and shadcn/ui.

## Requirements

- Node.js `v24.7.0` (or compatible Node 24 LTS)
- npm `11.x`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

The About link opens `/about` in English or Arabic. The page describes
EstateIQ’s goals for Assiut and identifies planned valuation and investment tools.

At `/investment`, compare sample properties and expand their details to see
price per square meter and illustrative annual returns. The shortlist resets
when you leave the page. All market figures and listings are demo data.

The `/ai-valuation` demo multiplies area by fixed sample rates. It uses
property type and area to show similar sample listings. Other fields are
for form preview only. The example downloads as a local text file. No
model runs and no form data is submitted to a service.

The public pages share responsive hero styling in
`src/components/layout/page-hero.module.css`. The Properties demo uses
AI-generated illustrations in `public/images/properties`, named by sample
listing ID. They do not depict verified listings.

## Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run test` — Run unit and component tests with Vitest
- `npm run test:e2e` — Run Playwright end-to-end tests
