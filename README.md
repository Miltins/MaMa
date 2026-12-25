# MaMa

Website for a family-owned boutique hotel MaMa.
Seven rooms, three languages (Latvian, English, Russian), static HTML, no cookies.

> Search the project for `TODO(owner)` to see them all. Until `launched` is `true` in `src/config/site.ts`, search engines are told not to index the site.

## Stack

| Part | Choice | Why |
| --- | --- | --- |
| Framework | [Astro](https://astro.build) | Builds plain HTML pages, which suits a content site and any static host |
| Language | TypeScript (strict) | A missing translation or a mistyped room number fails the build |
| Styling | One plain CSS file | Nothing extra to learn or install |
| Fonts | Cormorant and Commissioner, self-hosted | Cover Latvian and Cyrillic, with no requests to Google |
| Hosting | Cloudflare Pages | Free static hosting that deploys on every push |

## Run it

You need Git and [Node.js 22](https://nodejs.org/en/download) (22.23.4 or later). Node 24 and 26 need macOS 13.5 or newer.

```bash
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run check     # TypeScript and translation check
npm run build     # check, then build into dist/
npm run preview   # serve the finished build
```

VS Code offers the recommended extensions when you open the folder: Astro, EditorConfig and Code Spell Checker.

`npm audit` may list issues in Astro's build tools. Do not run `npm audit fix --force`, because it can downgrade Astro. Use `npm update` instead.

## Structure

```
src/
  config/site.ts       phone, email, Booking.com link, social links, logo, launch switch
  data/rooms.ts        the seven rooms: amenities and guest numbers
  data/room-copy/      room descriptions, one file per language
  i18n/                all other text, one file per language
  pages/[...lang]/     one file per page, built once per language
  components/          header, footer, room grid, booking button, event form
  layouts/Base.astro   <head>, SEO tags, header and footer
  lib/photos.ts        finds photos in public/images at build time
  styles/global.css    colours, type and layout
public/
  branding/            logo files and damask pattern
  images/              resized photos (committed)
photos-inbox/          full-size originals (ignored by Git)
scripts/photos.mjs     resizes the originals
```

## Languages

Latvian has no prefix. The others do: `/rooms/111/`, `/en/rooms/111/`, `/ru/rooms/111/`.

The folder `[...lang]` matches nothing (Latvian), `en` or `ru`, so each page is written once. `src/i18n/lv.ts` sets the shape, and `en.ts` and `ru.ts` must match it. Every page links to its other two versions with `hreflang`, and the sitemap is generated on build.

## Add a room description

In `src/data/room-copy/lv.ts`, `en.ts` and `ru.ts`, change the text of the room:

```ts
'111': {
  summary: 'One sentence for the room card.',
  description: ['First paragraph.', 'Second paragraph.'],
},
```

Room facts go in `src/data/rooms.ts`:

```ts
{ id: '111', amenities: [...standard, 'riverView', 'balcony'], maxGuests: 2 },
```

## Add photos

1. Originals in `photos-inbox/rooms/111/`. Name them in any order: `01-bed.jpg`, `02-window.jpg`. The first one is the large photo on the room page, and fades in on the room card when a mouse is over it.
2. Run `npm run photos`. Writes small WebP copies to `public/images/rooms/111/` and removes location data.
3. Refresh the page. No code changes are needed. A room without photos shows the MaMa ornament.

To remove a photo, delete it from both folders. General photos work the same way in `photos-inbox/site/`; keep the existing file names, because the pages look them up by name.

## Keep out of Git

`.gitignore` covers `photos-inbox/`, `.env`, `private/`, PDFs and Word files.

## Rights

The code is a portfolio project. The MaMa name, logo and photographs belong to their owners and may not be reused.

##
