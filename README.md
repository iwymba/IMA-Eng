# IMA English with Ruwan Wickramasinghe — Website

Next.js 16 · React 19 · Tailwind CSS 4 · Motion

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Edit content

- **Batches, fees and student stories:** edit them in a Google Sheet, with no code. See **[docs/UPDATING-THE-SITE.md](docs/UPDATING-THE-SITE.md)**. Until the sheet is connected, the values in `src/lib/site.ts` are used.
- **Everything else:** change it in **`src/lib/site.ts`**. That covers the phone number, course text, class times, FAQ, vocabulary words, quiz, social links and gallery captions.

## Add photos

Put photos in **`public/images/`** using the names listed in `public/images/PUT-PHOTOS-HERE.txt`
(for example `ruwan-hero.jpg`). The site uses them automatically. Until a photo is added, its place shows a styled placeholder.

## Settings

All settings are optional. Copy `.env.example` to `.env.local` locally, or add them in Vercel → Settings → Environment Variables and redeploy.

| Setting | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Real domain, used for SEO, the sitemap and social previews |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4: visitors, sources and button clicks |
| `SHEET_BATCHES_CSV_URL`, `SHEET_FEES_CSV_URL`, `SHEET_TESTIMONIALS_CSV_URL` | Google Sheet tabs published as CSV |
| `ENQUIRY_WEBHOOK_URL`, `ENQUIRY_WEBHOOK_SECRET` | Saves each enquiry to the sheet through Google Apps Script |

## Before going live

- Set `NEXT_PUBLIC_SITE_URL` to the real domain.
- Fill in the fees and the next batch dates, in the sheet or in `src/lib/site.ts`.
- Add real testimonials only with the student's permission. The section stays hidden while there are none.
- Set up Google Analytics and the enquiry sheet (docs/UPDATING-THE-SITE.md).
- Check the YouTube and TikTok links in `src/lib/site.ts`.
- Deploy to Vercel (or any Node host): `npm run build`.

## Pages and sections

**Home (`/`):** Hero · Highlights · About · Courses (with fees) · Method & curriculum · Schedule (tabs) ·
Upcoming batches (register, early-bird price, waiting list) · Student stories · Free seminar · Try a lesson (vocabulary + quiz) ·
Seminars & schools · Gallery · FAQ · Contact (register or enquire; opens WhatsApp and can also save to the sheet) · Footer.

**Course pages (`/courses/<slug>`):** one page per course, with its fee, class times, curriculum, upcoming batches,
FAQ and enquiry form. Each page has its own SEO title and description, and structured data for Google.

**API (`/api/enquiry`):** passes enquiries on to the Google Apps Script web app.
