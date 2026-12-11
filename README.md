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
Optional: copy the variables in `.env.example` (search-engine verification, Yandex Metrika, Google Analytics, Meta Pixel) into Vercel → Settings → Environment Variables, then redeploy. Each stays off while empty.
Check whether you need a cookie consent banner before turning it on, especially for visitors from the EU and UK.

## Languages

- English: `/`, written in `content/site.ts`
- Russian: `/ru`, written in `content/site.ru.ts` (tours are matched by `id`; photos, phone and links come from the English file)

Each page tells Google and Yandex about the other (hreflang), and both are in `sitemap.xml`.

## Connecting the domain (zeilankatours.com)

1. Buy `zeilankatours.com` (any registrar: Namecheap, Cloudflare, GoDaddy…).
2. Vercel → Project → Settings → Domains → add `zeilankatours.com` and `www.zeilankatours.com`,
   and set `www` to redirect to `zeilankatours.com` (the address the site tells Google and Yandex to use). Add the DNS records Vercel shows at your registrar.
3. If you choose a different domain, change `url` at the top of `content/site.ts`. Everything else follows.

## After the site is live (this is what brings bookings)

1. **Google Search Console** (search.google.com/search-console): add the site, verify with the
   HTML tag code (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`), then submit `https://zeilankatours.com/sitemap.xml`.
2. **Yandex Webmaster** (webmaster.yandex.com): the same, with `NEXT_PUBLIC_YANDEX_VERIFICATION`.
   Set the region to Sri Lanka under "Regional settings".
3. **Google Business Profile** (business.google.com): create "Zeilanka Tours" as a tour agency.
   This is what puts you on Google Maps and in "tours near me" results. Ask every guest for a review.
4. **Yandex Business** (business.yandex.ru) and **2GIS**: the same, for Russian travellers.
5. **TripAdvisor**: list the business and the tours, then paste the links into `social` and `reviews.links`.
6. Paste real reviews into `reviews.items` in both language files. The section appears on its own.

## Before going live (all in `content/site.ts`)

- [ ] `url`: your real domain (set to zeilankatours.com). The canonical link, sitemap, sharing image and structured data all use it.
- [ ] Full name or business name, SLTDA licence number, years, languages and bio
- [ ] Every tour's duration, stops and "How the day goes" steps
- [ ] WhatsApp, phone, email, town and postcode
- [ ] Facebook, Instagram, Google and TripAdvisor links (`""` hides one)
- [ ] The three reviews, replaced with real ones
- [ ] Guide photo, then your own photos. Delete a photo's `credit` only when you replace the photo: the licences require it.
- [ ] If you change the hero, also replace `hero-mobile.jpg` (upright crop) or set `mobilePhotoSrc` to `""`
