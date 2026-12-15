/**
 * Official Old School Android Release & Site Configuration.
 *
 * Update this single file whenever you publish a new Android APK release
 * or supply official screenshots, contact email, or policy links.
 *
 * IMPORTANT:
 * - Preferred: host the APK at an external HTTPS URL (e.g. GitHub Releases or
 *   object storage). A bundled copy under `public/downloads/` also works and
 *   is served with the site build (that folder is git-ignored — see README).
 * - Do NOT commit private signing keys or Firebase credentials anywhere near here.
 * - The UI automatically displays clear placeholders and keeps the Download
 *   button disabled unless `apkUrl` passes `isValidApkUrl` below.
 */

export interface ScreenshotSlot {
  id: string
  title: string
  caption: string
  /** Relative path in `public/screenshots/` or HTTPS URL once real screenshots are added. */
  imageSrc: string | null
  /** Optional aspect-ratio label for placeholder guidance. */
  recommendedSize: string
}

export interface ReleaseConfig {
  appName: string
  packagePlatform: string
  /** e.g. "1.0.0" — leave null until an official release is published */
  version: string | null
  /** e.g. "18.4 MB" — leave null until an official release is built */
  apkSize: string | null
  /** Full HTTPS URL to the hosted APK (e.g. "https://github.com/org/repo/releases/download/v1.0.0/old-school-v1.0.0.apk") */
  apkUrl: string | null
  /** SHA-256 of the hosted APK as 64 lowercase hex characters, exactly as published in the hosting release's asset metadata. Null until a digest is recorded. */
  apkSha256: string | null
  /** HTTPS URL of the GitHub release page for this version — the fallback if the direct asset download misbehaves. Null until published. */
  releasePageUrl: string | null
  /** Optional release date string, e.g. "2026-12-15" */
  releasedAt: string | null
  /** Contact placeholder — replace with your official support email */
  contactEmail: string | null
}

export const RELEASE_CONFIG: ReleaseConfig = {
  appName: 'Old School',
  packagePlatform: 'Android (APK)',
  version: '1.1.0',
  apkSize: '78.1 MB',
  // Hosted as a GitHub Release asset on this repo, so every publish
  // (build-from-repo hosts included) serves the APK. The release page is
  // https://github.com/yedu-krish05/oldschoolweb/releases/tag/v1.1.0
  apkUrl:
    'https://github.com/yedu-krish05/oldschoolweb/releases/download/v1.1.0/old-school.apk',
  // GitHub Release asset metadata digest for v1.1.0 (verified at publish):
  // "sha256:8d615bf1…b1c1c" — stored without the "sha256:" prefix.
  apkSha256: '8d615bf10c6f90c8dd0521e5a162e44bcf9930b745d0e8fb20527646ef6b1c1c',
  releasePageUrl: 'https://github.com/yedu-krish05/oldschoolweb/releases/tag/v1.1.0',
  releasedAt: '2026-12-15',
  contactEmail: 'yedukrish88@gmail.com',
}

/**
 * Screenshot showcase slots.
 * To add real screenshots later:
 * 1. Place PNG/WebP captures in `public/screenshots/` (e.g., `home-hub.png`).
 * 2. Set `imageSrc: '/screenshots/home-hub.png'` on the matching slot below.
 */
export const SCREENSHOT_SLOTS: ScreenshotSlot[] = [
  {
    id: 'home-hub',
    title: 'Notebook Game Hub',
    caption: 'Pick any of the six classic pen-and-paper games from a clean paper-styled home screen.',
    imageSrc: null,
    recommendedSize: '1080 × 2400 px',
  },
  {
    id: 'match-board',
    title: 'Active Game Board',
    caption: 'Crisp ink strokes, turn indicators, and live scores in both light paper and dark ink themes.',
    imageSrc: null,
    recommendedSize: '1080 × 2400 px',
  },
  {
    id: 'lan-lobby',
    title: 'Wi-Fi & Hotspot Lobby',
    caption: 'Host or join nearby Android players on the same Wi-Fi network or mobile hotspot.',
    imageSrc: null,
    recommendedSize: '1080 × 2400 px',
  },
  {
    id: 'profile-history',
    title: 'Profiles & Match History',
    caption: 'Track player profiles, win records, scores, and unlocked achievements offline.',
    imageSrc: null,
    recommendedSize: '1080 × 2400 px',
  },
]

const PLACEHOLDER_MARKERS = ['example.com', 'placeholder', 'your-domain', 'changeme', 'todo']

/**
 * Bundled-APK path served from `public/downloads/` with the site build,
 * e.g. `/downloads/old-school.apk`. Same-origin absolute path only:
 * no protocol-relative URLs, no traversal, no bare relative paths.
 */
const BUNDLED_APK_PATH = /^\/downloads\/[a-zA-Z0-9._-]+\.apk$/

/**
 * Returns true only when `url` is a usable APK location:
 * - a real, non-placeholder HTTPS URL (externally hosted release), or
 * - the bundled same-origin path under `/downloads/` (see above).
 * Prevents dead links to nonexistent or placeholder locations.
 */
export function isValidApkUrl(url: string | null | undefined): url is string {
  if (!url) return false
  const trimmed = url.trim()
  if (BUNDLED_APK_PATH.test(trimmed)) return true
  if (!trimmed.startsWith('https://')) return false
  const lower = trimmed.toLowerCase()
  if (PLACEHOLDER_MARKERS.some((marker) => lower.includes(marker))) {
    return false
  }
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' && parsed.hostname.includes('.')
  } catch {
    return false
  }
}

const SHA256_HEX = /^[0-9a-fA-F]{64}$/

/**
 * Returns true only for a well-formed SHA-256 digest: exactly 64
 * hexadecimal characters. Accepts surrounding whitespace (trimmed);
 * does not accept the `sha256:` prefix or any other decoration.
 */
export function isValidSha256(value: string | null | undefined): value is string {
  return typeof value === 'string' && SHA256_HEX.test(value.trim())
}

const GITHUB_RELEASE_PAGE_PATH = /^\/[^/]+\/[^/]+\/releases\/tag\/[^/]+$/

/**
 * Returns true only for a real GitHub release-page URL:
 * `https://github.com/<owner>/<repo>/releases/tag/<tag>`.
 * Plain HTTP, placeholder markers, look-alike hosts (subdomains or
 * suffix tricks), and non-release GitHub paths are all rejected.
 */
export function isValidReleasePageUrl(url: string | null | undefined): url is string {
  if (!url) return false
  const trimmed = url.trim()
  if (!trimmed.startsWith('https://')) return false
  const lower = trimmed.toLowerCase()
  if (PLACEHOLDER_MARKERS.some((marker) => lower.includes(marker))) {
    return false
  }
  try {
    const parsed = new URL(trimmed)
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'github.com' &&
      GITHUB_RELEASE_PAGE_PATH.test(parsed.pathname)
    )
  } catch {
    return false
  }
}
