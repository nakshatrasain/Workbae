# Workbae: landing page

A single-page lead-capture site for **Workbae**, a premium coworking space on Tonk Road, Malviya Nagar, Jaipur. Its one job: make people want to work here and fill in the enquiry form.

Next.js (App Router) · TypeScript · Tailwind · three.js / React Three Fiber · GSAP + Lenis · react-hook-form + zod. Deploys to Vercel as-is.

- Design brief, tokens and reasoning: [`DESIGN.md`](DESIGN.md)
- Photos to shoot: [`PHOTO_SHOTLIST.md`](PHOTO_SHOTLIST.md)

---

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. Without `LEADS_WEBHOOK_URL` set, form submissions are accepted and printed to the terminal, so you can try the form straight away.

Production build:

```bash
npm run build && npm start
```

## Edit content

**Everything you'll want to change is in [`content/site.ts`](content/site.ts)**: headline (three options; pick one with `headlineIndex`), prices, hours, address, phone/WhatsApp, Instagram, floors, plans, amenities, the "day at Workbae" moments, community events, testimonials, landmarks and FAQ. Components only read from this file.

- **Photos:** put files in `/public/photos/`, then set `src: "/photos/your-file.jpg"` on the matching photo in `site.ts`. Until then a warm placeholder shows which shot goes there. Every photo gets the same warm grade automatically. Ratios are fixed (4:5, 16:9, 1:1); adjust the crop with `position`.
- **Testimonials:** the section stays hidden while `testimonials` is empty. Add real quotes only.
- **Logo:** put an SVG in `/public/` and set `logo: "/logo.svg"`. Until then a typeset wordmark is used.
- **Design tokens** (colours, type scale, spacing, radius, shadows, motion) are in [`styles/tokens.css`](styles/tokens.css). Tailwind is wired to them only, so off-system values can't creep in.

### Personalised links

Every enquiry records `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` and `ref` from the URL, plus the page URL, referrer, device type and timestamps. Send people links like:

```
https://your-domain/?ref=vipul-insta
https://your-domain/?utm_source=whatsapp&utm_campaign=diwali&ref=broadcast-1
```

The `ref` column in the sheet then shows who brought each lead.

## Connect Google Sheets (≈5 minutes)

1. Create a new Google Sheet, e.g. **Workbae Leads**.
2. **Extensions → Apps Script.** Delete the sample code, paste everything from [`scripts/google-apps-script.js`](scripts/google-apps-script.js), and click **Save**.
3. Optional but recommended: set `SECRET` at the top of the script to a long random string. Use the same value for `LEADS_WEBHOOK_SECRET` in step 6.
4. **Deploy → New deployment →** gear icon → **Web app**. Set *Execute as*: **Me**, and *Who has access*: **Anyone**. Click **Deploy** and authorise.
5. Copy the **Web app URL** (it ends in `/exec`).
6. In Vercel: **Project → Settings → Environment Variables**, add `LEADS_WEBHOOK_URL` (the URL) and `LEADS_WEBHOOK_SECRET` (if you set one), then **redeploy**.

A "Leads" tab with a header row is created on the first submission. If you edit the script later, use **Deploy → Manage deployments → Edit → Version: New version**; the URL stays the same.

### Instant lead pings (optional)

Set `LEADS_NOTIFY_WEBHOOK_URL` to a **Slack incoming webhook** or a **Discord webhook** URL. Every new lead then posts a one-line summary (name, phone, interest, team size, visit date, ref). It's skipped when the variable is empty, and a failed ping never blocks the lead.

### Spam protection

- A hidden honeypot field: bots that fill it get a fake "success" and nothing is saved.
- A rate limit of 5 enquiries per IP per 10 minutes. It's kept in memory per server instance, which is enough to stop casual abuse.
- No CAPTCHA.

### Test the lead flow locally

```bash
node scripts/mock-webhook.mjs
```

Run that in one terminal. In a second terminal, start the site pointed at the mock:

```bash
LEADS_WEBHOOK_URL=http://localhost:4000 LEADS_NOTIFY_WEBHOOK_URL=http://localhost:4000/notify npm run dev
```

Submit the form and the exact payload appears in the first terminal. To test the error state, run the mock as `MOCK_FAIL=1 node scripts/mock-webhook.mjs`: the form shows a retry message and keeps everything the visitor typed.

## Analytics (optional)

Set `NEXT_PUBLIC_META_PIXEL_ID` and/or `NEXT_PUBLIC_GA4_ID`. Each loads only when its variable is set. On a successful enquiry the site fires Meta `Lead` and GA4 `generate_lead` (with interest and team size).

## Deploy on Vercel

1. Push this repo to GitHub, then in Vercel choose **Add New → Project** and import it. The framework is detected as Next.js; keep the defaults.
2. Add the environment variables (see [`.env.example`](.env.example)):
   - `LEADS_WEBHOOK_URL`: required to save leads to Sheets.
   - `LEADS_WEBHOOK_SECRET`, `LEADS_NOTIFY_WEBHOOK_URL`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GA4_ID`: optional.
   - `NEXT_PUBLIC_SITE_URL`: your final domain (used for the share image and the search listing).
3. Deploy. Then paste your URL into WhatsApp to check the link preview.

## GitHub Pages preview

A static design preview lives at **https://nakshatrasain.github.io/Workbae/** and is served from the `gh-pages` branch. GitHub Pages has no server, so the enquiry form there says it's a preview and points people to WhatsApp. Use the Vercel deploy for real leads.

To update the preview, build it:

```bash
./scripts/build-pages.sh
```

Then publish the contents of `out/` to the `gh-pages` branch.

## The 3D building and its posters

The building is built in code (`components/three/`), with no model file. It's a white maquette with instanced furniture, warm interior lights and glass. It loads **after** the page has painted, on top of a static poster image, and fades in. On reduced-motion, data-saver, very low-end devices or no WebGL, only the posters are shown and nothing breaks. On phones the DPR is capped at 1.5, the floors use fewer instances, and rendering pauses when the canvas is off-screen.

If you change the building, re-render the posters and the share image with the dev server running:

```bash
node scripts/render-posters.mjs
```

This writes `public/poster/*.webp`, `public/og.jpg` and `public/apple-icon.png`. It needs Playwright with Chromium installed.

## Quality checks done

At 375 / 768 / 1280, measured on a production build with mobile emulation (4× CPU slowdown, ~1.6 Mbps):

| Check | Result |
|---|---|
| FCP | ~0.85 s (headline and CTA, before any 3D) |
| LCP | ~1.8 s (the static building poster; target < 2.5 s) |
| CLS | 0.001 (load + scroll through the whole page) |
| Horizontal scroll at 375 | none |
| Text contrast | all body/label pairs ≥ 4.5:1 (checked per token pair) |
| Keyboard | form fully keyboard-operable; terracotta focus rings |

These are lab numbers from Playwright. Lighthouse itself has not been run; run it from Chrome DevTools on the deployed URL to confirm.

## Everything still to fill in (`// TODO` in `content/site.ts`)

- [ ] **Logo** (`logo`)
- [ ] **Final domain** (`url`, or the `NEXT_PUBLIC_SITE_URL` env var)
- [ ] **WhatsApp number** (`contact.whatsapp`, digits with 91) and **display phone** (`contact.phoneDisplay`)
- [ ] **Email** (`contact.email`)
- [ ] **Instagram handle** (`contact.instagram`)
- [ ] **Google Maps link** (`address.mapsUrl`) and **exact coordinates** (`address.geo`)
- [ ] **Floor details:** confirm the copy for the 3rd, 2nd and 1st floors (`floors`)
- [ ] **Prices:** private cabin, team floor, meeting room (hourly), day pass (`plans`)
- [ ] **Community copy and real events** (`community`)
- [ ] **Testimonials** (`testimonials`, real members only; the section is hidden until then)
- [ ] **Landmark distances** (`landmarks`; distances marked TODO are hidden on the page)
- [ ] **Minimum term** FAQ answer (`faq`; hidden until filled)
- [ ] **Photos:** 9 placeholders on the page, see `PHOTO_SHOTLIST.md`
- [ ] **Map illustration** (`components/sections/Location.tsx`): stylised and not to scale. Check which side of Tonk Road the pin should sit on.
- [ ] Env vars in Vercel: `LEADS_WEBHOOK_URL` (+ optional secret, notify webhook, Pixel, GA4)
