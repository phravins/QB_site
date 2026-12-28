# QuantumBilling website

The marketing site for [QuantumBilling](https://github.com/phravins/QuantumBilling), the free, open-source GST billing app for Indian businesses.

It is a static site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). It is dark by default, with a light theme the visitor can switch to. There is no backend, no analytics and no cookies.

| Page | Path |
|---|---|
| Home | `/` |
| Documentation | `/docs/` |
| Contributing | `/contributing/` |
| Code of Conduct | `/code-of-conduct/` |
| License | `/license/` |
| Accessibility | `/accessibility/` |
| Security | `/security/` |
| Not found | `404.html` |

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
├─ data/
│  ├─ site.ts              every link, the contact address and every list of copy: nav, features, steps, FAQ,
│  │                       footer, the site's pages
│  ├─ contributors.ts      fetches the contributors at build time, with a saved list if GitHub can't be reached
│  ├─ contributor-rules.ts who counts as a contributor, shared by the build and the browser
│  └─ stars.ts, github.ts  star and fork counts, and the GitHub request itself
├─ pages/                  index.astro (the home page), one file per page above, and 404.astro
├─ layouts/
│  ├─ Base.astro           <head>, SEO and social meta tags, the theme script
│  └─ DocPage.astro        the long-form pages: header, "On this page" list, article, "Keep reading" cards
├─ components/             shared pieces: Nav, Button, SectionHeading, Silk, Marquee, DemoDialog, ...
│  │                       and for the long-form pages: A, CodeBlock, TableCard, LinkCard, InfoCard
│  └─ sections/            one file per section of the home page, in page order in index.astro
├─ scripts/                the silk background, live GitHub numbers and contributors
├─ styles/global.css       Tailwind, colour tokens for both themes, type scale, buttons, animations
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
- **Top contributors** need no editing. The build fetches them from the GitHub API ([`src/data/contributors.ts`](src/data/contributors.ts)), and the browser refreshes them when the page opens or a visitor comes back to the tab, at most once every 10 minutes ([`src/scripts/contributors.ts`](src/scripts/contributors.ts)). They are shown as bars that step down from left to right, with the most commits on the left. A bar's height follows the place in the ranking, and the number of commits is written on it. GitHub can take a few hours to count new commits.
- **Leaving an account out:** the rules are in [`src/data/contributor-rules.ts`](src/data/contributor-rules.ts). The maintainer, every account GitHub marks as a bot, and names ending in "bot" or "agent" are left out already. An automated account registered as a normal user has to be added by hand: find its ID with `gh api users/<login> --jq .id` and add it to `AUTOMATED_IDS`.
- **Star and fork counts** need no editing either ([`src/data/stars.ts`](src/data/stars.ts), [`src/scripts/stars.ts`](src/scripts/stars.ts)). If GitHub can't be reached during a build, the build still succeeds and the counts show once the page loads them. Clicking Star opens the repository on GitHub; the site never stars anything itself.
- **Screenshots** come from the main repository's `docs/assets/screenshots/`. Replace a PNG in `src/assets/screenshots/` with the same name and rebuild.
- **Colours** for both themes are the `--qb-*` variables at the top of [`src/styles/global.css`](src/styles/global.css). Components use the semantic names (`bg-page`, `text-muted`, `border-line`, ...), so a change there reaches every section.
- **Type** uses a small set of classes in `global.css` (`t-hero`, `t-h1`, `t-h3`, `t-panel`, `t-statement`, `t-lead`, `t-eyebrow`, `t-card-title`, ...). Each class carries its own sizes for every screen width, so sections only pick a class.

### Long-form pages

Documentation, Contributing, Code of Conduct, License, Accessibility and Security all use [`src/layouts/DocPage.astro`](src/layouts/DocPage.astro). Write the article as plain HTML inside it:

- Each `<h2 id="...">` becomes an entry in the "On this page" list. Add `data-toc="Short label"` when the heading is too long for the list.
- Use `<A href="...">` for links (external ones open in a new tab and say so to screen readers), `<CodeBlock code={...} />` for commands with a copy button, `<TableCard label="...">` around a table, `<ol class="steps">` for numbered steps, and `<div class="callout">` for a note.
- Astro drops the space between a line of text and a component that starts the next line. End the text line with `{" "}` before a line that starts with `<A ...>`.
- The contact address is `contact` in `site.ts`; use it rather than typing the address.

### Fonts

- Body text uses the font stack `"Aspekta", "Inter Variable", system-ui, sans-serif`. Inter is self-hosted through `@fontsource-variable/inter` and is what visitors see unless Aspekta is added.
- To use [Aspekta](https://github.com/ivodolenc/aspekta) (SIL Open Font License), put its WOFF2 files in `public/fonts/` and add an `@font-face` rule for each weight at the top of `global.css`. Nothing else needs to change.
- Headings, buttons and labels use [Poppins](https://fonts.google.com/specimen/Poppins), self-hosted through `@fontsource/poppins`.

### Icons

Icons are [Heroicons](https://heroicons.com) and [Simple Icons](https://simpleicons.org), through `astro-icon`. Use them as `heroicons:<name>` or `simple-icons:<name>`. The Simple Icons set only includes the brands listed in `astro.config.mjs`, so add a name there before you use a new one.

### Accessibility and motion

- Sliding rows pause on hover and on keyboard focus. Their repeated copies are hidden from screen readers and the keyboard.
- Three things on the home page follow the scroll ([`src/scripts/scroll-effects.ts`](src/scripts/scroll-effects.ts)): the dashboard in the hero stands up, the sentence below it colours in letter by letter, and "Every contribution counts" rises into view. Everything else stays still.
- The demo opens in a native `<dialog>`. Esc closes it, and focus goes back to the button that opened it.
- With *reduce motion* turned on in the operating system, nothing animates. The silk stands still, the scroll effects show finished, the rows stop sliding, and the video does not autoplay.

## Deploying

The site is published to GitHub Pages at [quantumbilling.online](https://quantumbilling.online) by the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Every push to `main` builds the site with `SITE_URL=https://quantumbilling.online` and deploys `dist/`. You can also run it by hand from the Actions tab. In the repository settings, **Pages → Source** must be set to **GitHub Actions**. [`public/CNAME`](public/CNAME) holds the custom domain.

`npm run build` writes plain static files to `dist/`, so any other static host can serve them too.

Two environment variables set the public address at build time. It is used for the canonical link and the social-sharing image:

| Variable | Default | Example |
|---|---|---|
| `SITE_URL` | `https://quantumbilling.online` | `https://phravins.github.io` |
| `BASE_PATH` | `/` | `/QB_site/` |

- **GitHub Pages, project site** (`https://phravins.github.io/QB_site/`):
  `SITE_URL=https://phravins.github.io BASE_PATH=/QB_site/ npm run build`
- **Custom domain** served from the root:
  `SITE_URL=https://your-domain npm run build`
- **Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output folder `dist`, Node version 24.

`dist/404.html` is picked up as the not-found page by GitHub Pages, Netlify and Cloudflare Pages.

## Contributing

Issues and pull requests are welcome, for this site and for the app: stars, forks, feature ideas, bug and security reports, documentation and testing all help. The [Contributing page](https://quantumbilling.online/contributing/) lists every way to take part. Report security problems privately, as the [Security page](https://quantumbilling.online/security/) explains.

Questions? Email [hello@quantumbilling.info](mailto:hello@quantumbilling.info).

## License

[MIT](LICENSE). QuantumBilling is a community project by [OSWORKS](https://osworks.in).
