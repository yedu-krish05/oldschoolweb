# Old School — Official Website

The official landing page for **Old School**, an Android collection of six classic
pen-and-paper games (Tic-Tac-Toe, SOS, Dots and Boxes, Hangman,
Name Place Animal Thing, and Battleship) with local pass-and-play, Wi-Fi/hotspot
LAN multiplayer, player profiles, match history, and light/dark themes.

Built with **React 19 + TypeScript + Vite + Tailwind CSS v4**. The visual identity
is a premium notebook aesthetic: cream paper surfaces, ruled/graph paper textures,
hand-drawn game-board illustrations (inline SVG), and Fraunces / Kalam /
Plus Jakarta Sans typography.

## Develop

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run lint       # oxlint
npm test           # vitest (release-config guards + download states)
```

## Configure the APK download (single file)

All release information lives in **`src/config/release.ts`** — the only file you
need to edit when publishing a new APK:

| Field | Meaning |
| --- | --- |
| `apkUrl` | HTTPS URL of the hosted APK. Currently the GitHub Release asset `https://github.com/yedu-krish05/oldschoolweb/releases/download/v1.0.0/old-school.apk` (release page: `releases/tag/v1.0.0`). For a new version: create a new GitHub Release (e.g. `v1.0.1`), upload the new APK asset, and update this URL + `version`/`apkSize`. Leave `null` to disable the button. |
| `version` | e.g. `"1.0.0"` — displayed in the download card and button. |
| `apkSize` | e.g. `"18.4 MB"` — displayed in the download card. |
| `apkSha256` | SHA-256 of the hosted APK as 64 lowercase hex characters (no `sha256:` prefix), copied from the GitHub Release asset metadata (`digest` field). |
| `releasePageUrl` | HTTPS GitHub release-page URL (`https://github.com/<owner>/<repo>/releases/tag/vX.Y.Z`) — the fallback if the direct asset download misbehaves. |
| `contactEmail` | Support email shown in the footer. |
| — | The Privacy Policy is built in (`src/components/PrivacyPolicy.tsx`, served at `#privacy`) — edit that component to update its text. |
| `SCREENSHOT_SLOTS[].imageSrc` | Real screenshots later: drop captures in `public/screenshots/` and set paths like `/screenshots/home-hub.png`. |

Safety behaviour, by design:

- The **Download APK button stays disabled** ("Release Pending") unless `apkUrl`
  is a valid, non-placeholder **HTTPS** URL or the bundled `/downloads/*.apk`
  path — the site never links to a nonexistent file. Placeholders
  (`example.com`, `your-domain`, `changeme`, …) are rejected automatically
  (`isValidApkUrl`).
- Version and file size show clearly marked placeholders while unset.
- **Publishing a new release:** update `apkUrl`, `releasePageUrl`, `apkSha256`,
  `version`, and `apkSize` **together** in `release.ts` (all five describe the
  same release), then run `npm test && npm run build` and smoke-test the exact
  published URL before deploying. `apkSha256`/`releasePageUrl` are format-checked
  by `isValidSha256`/`isValidReleasePageUrl` (tests in `src/config/release.test.ts`);
  they do not change the existing `apkUrl` validation or download behavior.
- The APK is hosted **outside the repo** as a GitHub Release asset, so builds
  from a fresh clone always link to a working download. Do not commit the APK
  binary (git-ignored under `public/downloads/`) or signing keys, passwords,
  or Firebase/private credentials to this repository. (An earlier bundled-copy
  setup caused a published-site 404 — external hosting avoids that.)

## Deploy

This is a fully static single-page site — `npm run build` emits plain files in
`dist/`. Deploy `dist/` to any static host (Netlify, Vercel, Cloudflare Pages,
GitHub Pages, or any web server). Notes:

- No SPA routing or server rewrites are required; navigation uses in-page anchors.
- When you attach a production domain, set absolute URLs for `og:image` /
  `twitter:image` in `index.html` (social crawlers require absolute URLs), e.g.
  `https://your-domain.com/og-preview.svg`.
- Keep `dist/` out of version control (already in `.gitignore`).

## Project structure

```
src/
  config/release.ts        # APK URL, version, size, screenshots — EDIT FOR RELEASES
  data/games.ts            # the six games shown in the Games section
  data/features.ts         # Features section content
  data/faq.ts              # FAQ content
  components/
    Navbar.tsx             # sticky nav, theme toggle, mobile menu
    Hero.tsx               # headline + interactive notebook Tic-Tac-Toe sketch
    GamesSection.tsx       # six game cards
    GameIllustrations.tsx  # hand-drawn SVG board previews per game
    FeaturesSection.tsx
    ScreenshotsSection.tsx # phone-frame slots, ready for real captures
    DownloadSection.tsx    # APK card, install steps, signature note
    FaqSection.tsx         # accessible accordion
    PrivacyPolicy.tsx      # full Privacy Policy page (hash route `#privacy`)
    Footer.tsx             # links, contact email, copyright
    BrandLogo.tsx
```

Theme: light paper is the default; the toggle (and `prefers-color-scheme`)
switches to dark ink. The choice persists in `localStorage` under
`old-school-theme` and is applied before first paint by an inline script in
`index.html` to avoid flashes.
"# oldschoolweb" 
