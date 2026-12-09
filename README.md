# QuantumBilling website

The marketing site for [QuantumBilling](https://github.com/phravins/QuantumBilling), the free, open-source GST billing app for Indian businesses.

It is a single static page plus a 404 page, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). It is dark by default, with a light theme the visitor can switch to. There is no backend, no analytics and no cookies.

## Requirements

- **Node.js 24** (the version in [`.nvmrc`](.nvmrc); Astro 7 needs at least 22.23.4)
- npm 10 or newer

With [nvm](https://github.com/nvm-sh/nvm), `nvm use` in this folder picks the right version.

## Commands

```sh
npm install        # install dependencies
npm run dev        # dev server at http://localhost:4321
npm run check      # type-check .astro and .ts files
npm run build      # check, then build the static site into dist/
npm run preview    # serve dist/ locally (runs in the background; stop it with: npx astro preview stop)
```

## Where things live

```
src/
├─ data/site.ts            every link and every list of copy: nav, features, FAQ, install options, contributors
├─ pages/                  index.astro (the home page) and 404.astro
├─ layouts/Base.astro      <head>, SEO and social meta tags, the theme script
├─ components/             shared pieces: Nav, Button, BrowserFrame, ThemeToggle, DemoDialog, ...
│  └─ sections/            one file per section of the home page, in page order in index.astro
├─ scripts/                reveal on scroll, feature tabs, open-letter highlight
├─ styles/global.css       Tailwind, colour tokens for both themes, shared effects
├─ icons/                  local SVG icons (the QuantumBilling mark)
└─ assets/screenshots/     app screenshots, resized and converted to WebP at build time
public/
├─ brand/                  logo files, unchanged
├─ demo/                   the demo video (MP4 + WebM) and its poster
├─ favicon.svg
└─ og-image.png            the 1200×630 image shown when the link is shared
```

### Changing content

- **Text, links and lists** are almost all in [`src/data/site.ts`](src/data/site.ts). A link changed there changes everywhere it is used.
- **Contributors** shown in the "Join us" section are a static list in `site.ts`. Add a person with their GitHub login and avatar URL.
- **Screenshots** come from the main repository's `docs/assets/screenshots/`. Replace a PNG in `src/assets/screenshots/` with the same name and rebuild.
- **Colours** for both themes are the `--qb-*` variables at the top of [`src/styles/global.css`](src/styles/global.css). Components use the semantic names (`bg-page`, `text-muted`, `border-line`, ...), so a change there reaches every section.

### Icons

Icons are [Heroicons](https://heroicons.com) and [Simple Icons](https://simpleicons.org), through `astro-icon`. Use them as `heroicons:<name>` or `simple-icons:<name>`. The Simple Icons set only includes the brands listed in `astro.config.mjs`, so add a name there before you use a new one.

### Accessibility and motion

- The feature tabs follow the WAI-ARIA tabs pattern: arrow keys, Home and End move between them. They rotate on their own, but stop as soon as someone uses them, and pause on hover, on focus and when off screen.
- The demo opens in a native `<dialog>`. Esc closes it, and focus goes back to the button that opened it.
- With *reduce motion* turned on in the operating system, nothing animates. Sections appear at once, the tabs do not rotate, and the video does not autoplay.

## Deploying

`npm run build` writes plain static files to `dist/`. Any static host can serve them.

Two environment variables set the public address at build time. It is used for the canonical link and the social-sharing image:

| Variable | Default | Example |
|---|---|---|
| `SITE_URL` | `https://phravins.github.io` | `https://quantumbilling.example.org` |
| `BASE_PATH` | `/` | `/QB_site/` |

- **GitHub Pages, project site** (`https://phravins.github.io/QB_site/`):
  `BASE_PATH=/QB_site/ npm run build`
- **Custom domain** served from the root:
  `SITE_URL=https://your-domain npm run build`
- **Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output folder `dist`, Node version 24.

`dist/404.html` is picked up as the not-found page by GitHub Pages, Netlify and Cloudflare Pages.

## Contributing

Issues and pull requests are welcome. For the app itself, see the main repository's [contributing guide](https://github.com/phravins/QuantumBilling/blob/main/CONTRIBUTING.md), and come and say hello on [Discord](https://discord.gg/MSTNyRSPYW).

## License

[MIT](LICENSE). QuantumBilling is a community project by [OSWORKS](https://osworks.in).
