# LivingStone Community Church — Marion, Illinois

Website concept for LivingStone Community Church, 16443 New Dennison Rd, Marion, IL 62959.
Pastor Matt Cirre. Requested through the Small Church Grant (November 2026). He asked for
an "Events Calendar, Recent Sermons, SBC Beliefs, 'What Is The Gospel?' / Pastor/Elders,
& Resources", with a Christmas Eve service and his own first anniversary coming up.

Preview: https://livingstone.elijahdesent.com (hidden from search engines; see "Going live").

## Read this before editing (for people and AI assistants)

- **Next.js 16.2 (App Router) + React 19 + Tailwind CSS v4.** This is NOT Next 13/14:
  - Page `params` and `searchParams` are **Promises**. Write `({ params }: { params: Promise<{ slug: string }> })` and `await` it.
  - Never name a component prop `ref`; it is reserved in React 19.
  - Tailwind v4 has no `tailwind.config.js`. Colours and fonts live in `src/app/globals.css` under `:root` and `@theme inline`. Custom classes go inside `@layer components`.
- **Type curly quotes and apostrophes as the characters themselves (’ “ ”), not as `&rsquo;` / `&ldquo;`.**
- **Deploys:** every push to `main` auto-deploys on Vercel. Run `npm run build` first. If the type-check fails, the live site does not update.
- **Commit email** must be `Elimark1611@gmail.com`, or Vercel blocks the deploy.
- **Fonts are self-hosted** in `src/fonts/` (`bash scripts/get-font.sh "<Family>" <weight>`). Don’t switch to `next/font/google`.
- **Times are set in the sans** (`.time` class), never in a display serif.

## The concept: their seal, opened out

LivingStone’s own mark is **a cross set into a stone**, ringed by three phrases that
appear on every flyer they post: **Know Christ · Preach Christ · Glorify Christ.**

Those three verbs turned out to be exactly the three things Pastor Matt asked this site
to do, so the home page is the seal taken apart — the ring becomes the spine of the
page, and each verb opens into what he asked for:

| Their verb | What he asked for | Where it lives |
| --- | --- | --- |
| **Know Christ** | “What Is The Gospel?”, SBC Beliefs, Resources | `/gospel`, `/beliefs`, `/resources` |
| **Preach Christ** | Recent Sermons | `/sermons` |
| **Glorify Christ** | Events Calendar, Christmas Eve | `/calendar`, `/christmas-eve` |

- The seal is **redrawn as vector** in `src/components/Seal.tsx` — same concept and
  colours as their mark, sharp at any size. It takes a `uid` prop: two copies on one
  page must have different ids, or the second one renders blank.
- Colours in `src/app/globals.css` come from their own graphics: gold on near-black,
  bone-white type, plus the deep maroon of their Evangelism & Prayer Night flyer.
  Type is Playfair Display (headlines), Cinzel (the carved caps of the seal) and Inter
  (body and every time).
- **The calendar at `/calendar` fills itself in** — two months at a time, generated from
  the service rules and `events[]`, forever. Nobody retypes Sundays.
- **Events expire by themselves.** Each event has `endsOn`; the pages re-render hourly
  (`revalidate = 3600` in `layout.tsx`). Keep that line. `/christmas-eve` and
  `/prayer-initiative` start returning a 404 the day after their event ends.
- **Forms** post to `/api/form`, which sends to the Slack/Teams webhook in
  `FORM_WEBHOOK_URL`. Until that env var is set, the form tells people to call the
  church. Spam defences: signed load-time token, honeypot, rate limit, no links in free text.

## Where things live

| To change… | Edit |
| --- | --- |
| Service times | `services` in `src/lib/site.ts` (`nth: [1, 3]` limits the Wednesday prayer night to the 1st and 3rd week) |
| A special event (drops off by itself after `endsOn`) | `events` in `src/lib/site.ts` |
| Online giving | `giving.url` in `src/lib/site.ts` — add a Cash App / Givelify / Tithe.ly link and `/give` grows a button on its own |
| Address, phone, Facebook, YouTube | `church` in `src/lib/site.ts` |
| Pastor (name, photo) | `pastor` in `src/lib/site.ts`; the home-page paragraph is in the “The pastor” section of `src/app/page.tsx` |
| The three verbs | `creed` in `src/lib/site.ts` |
| Navigation | `nav` in `src/lib/site.ts` |
| Sermons and livestream | YouTube channel details in `church` inside `src/lib/site.ts`; `/sermons` updates automatically from the official feed |
| Photos | `public/photos/`. Alt text sits beside each image where it is used |

## Confirm with the church

Pastor Matt’s grant form had no address, no website and no city, and the phone on it is
an Arizona mobile. Everything below was reconstructed from the church’s own Facebook
page, its flyers and its Google listing — so it needs his eye.

1. **Service times — confirmed.** Sunday School 9:30 am and Worship 10:45 am are on the
   full “Join Us!” graphic Pastor Matt sent on 17 Nov 2026.
2. **Evangelism & Prayer Night — the flyers disagree.** An older one says *every 3rd
   Wednesday*; the newer one says *1st & 3rd Wednesday*. Both say 6:30 pm. The site
   follows the newer one (`nth: [1, 3]`).
3. **The phone number.** The site uses **(928) 853-2057**, the number he gave on the
   form — but that is his personal mobile, not a church line. YellowPages lists
   **(618) 889-9834** for the church, unverified. Decide which should be public and set
   `church.phoneB64` (base64 so scrapers can’t read it: `printf 6188899834 | base64`).
4. **The photographs are his own** (sent 17 Nov 2026): `building.jpg` (the outside, with
   the playground), `sanctuary.jpg` (the room from behind the pulpit) and
   `pastor-matt-family.jpg` (Matt, his wife and daughter at the Easter backdrop). The two
   building photos were dusk/low-light shots, brightened with ChatGPT — exposure only,
   nothing added. `hero-sunset.jpg` (home page hero and link preview) is the same exterior
   photo relit by ChatGPT with a sunset sky: the building is real, the sky is not. Both exterior photos were also tidied (rust spot
   on the door removed, walls, walk and grass cleaned up). Eli asked
   for it; swap in a real sunset photo if the church ever takes one. The untouched originals are in `photo-sources/`. The AI-styled “Join
   Us!” graphic is deliberately not used on the site. His wife and daughter are not named
   anywhere because we do not have their names.
5. **Christmas Eve has no time.** The form said it is coming, not when. Set `when` (or
   `time24`) on the `christmas-eve` event in `site.ts`.
6. **The pastor’s anniversary date** is a placeholder of 27 December 2026 — the form
   said only “Pastor’s 1 year anniversary”. Fix `start` / `endsOn` on that event.
7. **The Men’s Ministry breakfast date** is a placeholder of 5 December. The standing
   details (7:00–8:30 am, Fellowship Hall, select Saturdays) are from their own flyer,
   but the dates change month to month.
8. **YouTube — confirmed.** Eli supplied `@livingstonecommunitychurch618` on 24 Nov
   2026. Its channel id is `UCWpG4kpllXWsKi1Mr4HA2Fg`; the channel name and sermon
   details match LivingStone in Marion. `/sermons` checks the channel for a live
   broadcast and fills its sermon archive from the public YouTube feed automatically.
9. **The Mark sermon summaries.** The two titles and references are theirs, from
   Facebook. The one-line notes under them were written here from the passages — reword
   freely.
10. **Pastor Matt’s bio.** The paragraphs on `/` and `/about` are assembled from his
    Facebook activity: came at the end of 2025, preaches expositionally through Mark,
    records Sunday previews from the front seat of his truck. He should reword freely.

**Deliberately left blank** because nothing anywhere supported it: a founding year, the
size of the congregation, any staff or elders beyond the pastor (he asked for a
“Pastor/Elders” page — `/about` covers the pastor and is ready for elders when he sends
names). Livestream support is now limited to verified YouTube broadcasts: the page
shows a live player only when YouTube reports a genuine active stream.

## Rules that keep the site honest

- Real church photos only. No stock photos and no AI images.
- Never label a prerecorded upload as live. The live player requires YouTube’s active
  HLS signal and otherwise shows the honest offline state.
- The phone number is stored base64 (`phoneB64`) and assembled in the browser by
  `src/components/Phone.tsx`. Never type the digits into a page.
- No raw email addresses on the site. Link to `/contact`.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Going live

1. Point **LivingstoneChurchOnline.org** (they already own it) at the Vercel project.
2. Set `NEXT_PUBLIC_SITE_URL` to the real domain in Vercel. That turns off the noindex
   robots rule and fixes canonicals and JSON-LD in one move.
3. Set `FORM_WEBHOOK_URL` so the prayer and contact forms actually deliver.
4. **Delete the two demo-tracking lines in `src/app/layout.tsx`** (the comment and the
   `demo.js` script).
