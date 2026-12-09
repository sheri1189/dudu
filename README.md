# Dudu website

Marketing site for Dudu (voice income & expense app). Next.js App Router, Tailwind v4, no admin panel.

## Run
```bash
npm install
cp .env.example .env.local   # then edit
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm test                     # content tests
```

## Env vars
- `NEXT_PUBLIC_SITE_URL` canonical URL (sitemap, OG, JSON-LD)
- `NEXT_PUBLIC_CONTACT_EMAIL` contact email (default placeholder `hello@dudu.app`, change it)
- `NEXT_PUBLIC_PLAY_STORE_URL`, `NEXT_PUBLIC_IOS_URL` store links; empty means buttons show "Soon"

## Content
- Blog posts: `src/lib/blog.ts` (add an object to `POSTS`; blocks: h2, p, ul, ol, note, table)
- FAQ: `src/lib/faq.ts`; facts and site info: `src/lib/site.ts`
- Screenshots: `public/screens/` (settings screenshot is a crop of a squeezed image; replace with a full-size one when available)

## Before launch
- Replace placeholder email and set the store links.
- Have `/privacy` and `/terms` reviewed by a lawyer; verify the voice-data and retention statements match the real app.
- Demo amounts on the home page are illustrative samples.
