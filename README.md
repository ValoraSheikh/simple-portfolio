# Aman — a local portfolio build

A static personal site built with **Astro 5**. It is a design study of the
[lelouch.dev](https://lelouch.dev) layout: one narrow column, IBM Plex Mono,
hairline rules, a pixelated comic masthead, a blog, project write-ups, and RSS.
All copy and the persona are **placeholders** — nothing from the original site
is copied into this repo.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve the build locally
```

## What is in here

| Path | What it does |
| --- | --- |
| `src/data/site.ts` | Name, domain, intro, social URLs — **start here** |
| `src/data/themes.ts` | The two Gotham modes and the pre-paint theme script |
| `src/styles/global.css` | The whole design system, in one file |
| `src/content/blog/` | Markdown posts |
| `src/content/projects/` | Markdown project write-ups |
| `src/components/ThemeToggle.astro` | Dark/light toggle |
| `src/assets/batman-banner.png` | Supplied cover used to generate the Gotham masthead |
| `public/images/batman-pixel.png` | Pixelated Gotham banner (generated) |
| `scripts/make_pixel_image.py` | Rebuild the pixelated Gotham banner from the cover |
| `src/pages/` | Home, blog, posts, projects, about, 404, RSS endpoints |

## Themes

Two modes, both **Gotham**:

- **Gotham** — dark, the default
- **Gotham Light** — warm newsprint for daylight reading

The toggle sits at the end of the nav, remembers your choice in `localStorage`,
and a first visit always starts dark. Both modes use the same comic-red accent
and the same pixelated masthead.

![Gotham dark and light](screenshots/gotham-modes.png)

The masthead is the supplied cover, cropped to 4:1 from the top (the BATMAN
logo is never touched), downsampled to 200×50, dithered to a 20-colour palette,
and upscaled with `image-rendering: pixelated`.

## Making it yours

1. **Details** — edit `src/data/site.ts` (name, domain, handle, intro, socials).
2. **Posts and projects** — replace the Markdown in `src/content/blog/` and
   `src/content/projects/`, or delete the files and add your own. The schemas
   live in `src/content.config.ts`. For an optional photo, put the file in
   `public/images/projects/` and insert `![Description](/images/projects/photo.webp)`
   anywhere in the article body. The listings show only titles and descriptions.
3. **About page** — rewrite `src/pages/about.astro`.
4. **Masthead** — replace `src/assets/batman-banner.png`, then run
   `python3 scripts/make_pixel_image.py`. The crop/size/palette are at the top of
   the script. Only the bottom is cropped, so the BATMAN logo stays safe.
5. **Colours** — edit `src/data/themes.ts`. There are two modes, `gotham` and
   `gotham-light`; the toggle uses those IDs.

## Deploying

The site is fully static. Point Vercel, Netlify, Cloudflare Pages, or GitHub
Pages at the repo, build with `npm run build`, and publish `dist/`. Update
`site` in `astro.config.mjs` and `site.url` in `src/data/site.ts` to the real
domain before going live.

## Credits

- Layout and interaction inspired by [lelouch.dev](https://lelouch.dev); this is
  an independent rebuild with placeholder content.
- Gotham's dark and light palettes are derived from the supplied cover.
- **Banner rights:** `src/assets/batman-banner.png` is a user-supplied
  Batman #702 cover used here as a local design placeholder. It is not part of
  the template's license and should be replaced with art you have the rights to
  use before publishing the site publicly.
- [IBM Plex Mono](https://github.com/IBM/plex) is licensed under the SIL Open
  Font License 1.1.
- Built with [Astro](https://astro.build).
# simple-portfolio
