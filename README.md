# אתר מכורים אנונימיים ישראל – Astro

The new www.naisrael.org.il, rebuilt from WordPress as a fast static site with
[Astro](https://astro.build). Every page keeps its old address
(`/meetings/`, `/about-na/faq/`, `/תקנון-האתר/` …), so Google results, shared
links and printed QR codes keep working.

## What's inside

| Where | What |
|---|---|
| `src/content/pages/` | All 62 pages and posts from the old site, one Markdown file each (`page-85.md` = "מה זה מכורים אנונימיים?"). Edit the text directly. |
| `src/data/meetings.csv` | **All 520 meetings.** Open in Excel / Google Sheets / LibreOffice, edit, save as CSV (UTF-8). |
| `src/data/notices.ts` | The "הודעות חשובות" box on the meetings page. |
| `src/content/jft/` | "רק להיום" daily readings, one file per day (`12-16.md`). |
| `src/data/navigation.ts` | Top menu and footer links. |
| `src/config.ts` | Phone number, emails, logo, Google Ads tag. |
| `src/data/redirects.js` | Old addresses that should forward to new ones. |
| `src/styles/global.css` | Colours and design (tokens at the top). |
| `src/pages/` | Page templates: home, meetings finder, daily reading, events, and `[...slug].astro` for every other page. |

## First-time setup

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run copy-files     # copies images/PDFs (~120 MB) from the old site into public/
npm run dev            # preview at http://localhost:4321
```

### Copy the files – do this before the old site is switched off

Images, PDFs, presentations and audio still live on the WordPress server. The
new site expects them at the same paths, inside `public/`:

- `npm run copy-files` – images, PDFs, presentations (about 120 MB).
- `npm run copy-audio` – the same, plus the 366 daily-reading MP3s in `/jft/` (about 1.8 GB).

Or copy the folders `wp-content/uploads` and `jft` from your hosting file
manager / FTP straight into `public/` (so you get `public/wp-content/uploads/…`
and `public/jft/…`).

13 files are already missing on the old server (some audio stories and a few
PDFs). The script lists them; those links were already broken.

## Publish (Netlify – recommended)

1. Put this folder in a GitHub repository.
2. In Netlify: **Add new site → Import from Git**, pick the repository. The build
   settings come from `netlify.toml` automatically.
3. Point the domain `www.naisrael.org.il` to Netlify (Domain settings).
4. **Forms:** every form on the site is picked up automatically. In Netlify →
   **Forms → Form notifications**, add an email notification so submissions reach
   you (e.g. web@naisrael.org.il). Free plan: 100 submissions a month.

Large audio: Git hosts limit repository size. If you copied the 1.8 GB of MP3s,
upload the `jft` folder elsewhere (e.g. a storage bucket or keep it on the old
host under another domain) and set `jftAudioBase` in `src/config.ts` to that
address.

### Other hosts (Cloudflare Pages, Vercel, any web server)

`npm run build` creates the finished site in `dist/` – upload that folder.
For forms, create a free account at [Web3Forms](https://web3forms.com) (or
Formspree), then set in the host's environment variables (or a `.env` file):

```
PUBLIC_FORM_ENDPOINT=https://api.web3forms.com/submit
PUBLIC_FORM_ACCESS_KEY=your-key
```

## Everyday editing

**Change a page's text** – open its file in `src/content/pages/` and edit.
`## ` starts a heading, `**bold**`, `[link text](/meetings/)`, `- ` a bullet.
To find a page's file, search the folder for its title.

**Add a page** – copy any page file, change `title`, `path` (the address,
without slashes at the ends) and the text. Add it to `src/data/navigation.ts`
if it should be in the menu.

**Publish an announcement** – add a file like `src/content/pages/post-2027-01-01.md`:

```markdown
---
title: "כותרת ההודעה"
path: "הודעה-חדשה"
type: post
date: 2027-01-01
---
טקסט ההודעה…
```

It appears automatically on "הודעות ואירועים". Add `draft: true` to hide a page
without deleting it.

**Meetings** – edit `src/data/meetings.csv`. Columns:
`קטגוריה` (פיזית / אונליין / פתוחה / פתוחה אונליין), `יום` (א–ש), `שעה`, `סיום`,
`ישוב`, `מידע` (several lines allowed; `**bold**` and `[text](https://…)` work),
`שפה`, `עישון`, `מפה`, `ניווט` (Waze link), `קישור לפגישה` (Zoom), and up to two
contacts. Save as **CSV UTF-8**. The meetings page builds its tabs, day buttons,
town and language filters from this file by itself.

**Forms** are short blocks inside page files, for example:

````markdown
```form
name: צרו קשר
text* half: שם פרטי
tel* half: טלפון
email: אימייל ~ לא חובה
select*: נושא הפנייה ~ בחרו | אני מכור | אני בן משפחה
textarea*: תוכן ההודעה
submit: שלח
```
````

`*` = required, `half` = half width, text after `~` = grey hint, options after
`|`. Types: text, email, tel, number, date, time, url, file, textarea, select,
checkbox, radio; `## …` adds a small heading. Keep each form's `name` unique.

**Daily reading ("רק להיום")** – the old site generated the text from a
database on the WordPress server that isn't reachable from outside, so only 15
and 16 December are included. Add the rest as `src/content/jft/MM-DD.md`
(copy `12-16.md` as a template). Until a day exists, the page shows the most
recent reading available. The page always switches to today's reading in
Israel time, even without rebuilding.

## Not included (yet)

- **English (`/en/`) and Russian (`/rus/`) sections** – separate WordPress
  installations on the same domain. Keep them running on the old server, or
  migrate them the same way before moving the domain. The Arabic link
  forwards to another address and is unaffected.
- **SMS updates sign-up** (WordPress plugin) – dropped; Netlify/Web3Forms
  can't send SMS.
- **Shop** – `shop.naisrael.org.il` is a separate site and is linked as-is.
- **Old WooCommerce / SMS / editor-only pages** (cart, my-account, sms,
  global widgets, empty pages) – intentionally left out.
