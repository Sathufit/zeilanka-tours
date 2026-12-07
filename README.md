# Tour guide website

One page, static export, no backend. Next.js (App Router) and Tailwind.

    npm install
    npm run dev       # http://localhost:3000
    npm run build     # optimises photos, then writes the site to /out
    npm run preview   # serves /out

## Editing

All text, tours, photos and contact details are in `content/site.ts`. Photos go in `public/images`.

## Deploying to Vercel

Import the repo in Vercel. It detects Next.js, and no settings need changing.
Optional: add `NEXT_PUBLIC_META_PIXEL_ID` under Environment Variables, then redeploy. The pixel stays off without it.
Check whether you need a cookie consent banner before turning it on, especially for visitors from the EU and UK.

## Before going live (all in `content/site.ts`)

- [ ] `url`: your real domain. The canonical link, sitemap, sharing image and structured data all use it.
- [ ] Full name or business name, SLTDA licence number, years, languages and bio
- [ ] Every tour's duration, stops and "How the day goes" steps
- [ ] WhatsApp, phone, email, town and postcode
- [ ] Facebook, Instagram, Google and TripAdvisor links (`""` hides one)
- [ ] The three reviews, replaced with real ones
- [ ] Guide photo, then your own photos. Delete a photo's `credit` only when you replace the photo: the licences require it.
- [ ] If you change the hero, also replace `hero-mobile.jpg` (upright crop) or set `mobilePhotoSrc` to `""`
