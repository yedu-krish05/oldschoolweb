import { useState } from 'react'
import { AlertCircle, Copy, Download, ShieldCheck, Smartphone } from 'lucide-react'
import {
  RELEASE_CONFIG,
  isValidApkUrl,
  isValidReleasePageUrl,
  isValidSha256,
  type ReleaseConfig,
} from '../config/release'
import { BrandLogo } from './BrandLogo'
import { Reveal } from './Reveal'

interface DownloadSectionProps {
  config?: ReleaseConfig
}

const INSTALL_STEPS = [
  {
    step: 1,
    title: 'Download the APK',
    detail: 'Tap the Download APK button on your Android phone or transfer the file to your device.',
  },
  {
    step: 2,
    title: 'Open the downloaded file on Android',
    detail: 'Locate the Old School APK in your browser downloads or Android Files app and tap it.',
  },
  {
    step: 3,
    title: 'Allow installation if Android requests it',
    detail:
      'If prompted, allow your browser or file manager to install apps from this source in Android settings.',
  },
  {
    step: 4,
    title: 'Install and open Old School',
    detail: 'Confirm the installation prompt, then launch Old School and set up your player profile.',
  },
]

export function DownloadSection({ config = RELEASE_CONFIG }: DownloadSectionProps) {
  const hasValidUrl = isValidApkUrl(config.apkUrl)
  const hasValidReleasePage = isValidReleasePageUrl(config.releasePageUrl)
  const hasValidChecksum = isValidSha256(config.apkSha256)
  const [copyStatus, setCopyStatus] = useState('')

  const apkFileName = (() => {
    const apkUrl = config.apkUrl
    if (!hasValidUrl || !apkUrl) return 'old-school.apk'
    try {
      const pathname = new URL(apkUrl, 'https://placeholder.invalid').pathname
      return pathname.split('/').filter(Boolean).pop() ?? 'old-school.apk'
    } catch {
      return 'old-school.apk'
    }
  })()

  const copyChecksum = async () => {
    const digest = config.apkSha256?.trim()
    if (!digest || !isValidSha256(digest)) return
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable')
      }
      await navigator.clipboard.writeText(digest)
      setCopyStatus('SHA-256 copied to clipboard.')
    } catch {
      setCopyStatus(
        'Copy failed — select the checksum text above and copy it manually.',
      )
    }
  }

  return (
    <section id="download" className="border-b border-[var(--border-paper)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="font-hand text-base font-bold text-[var(--accent-pen)]">
            Official Android Release
          </span>
          <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Download Old School for Android
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            Get the official APK release and verify its integrity before installing. Release details
            are managed cleanly in a single configuration file.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Official APK Release Card */}
          <Reveal className="h-full lg:col-span-7">
          <div className="notebook-sheet h-full rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-paper)] pb-6">
              <BrandLogo showSubtitle />

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-green)]/35 bg-[var(--accent-green)]/10 px-3 py-1 text-xs font-semibold text-[var(--accent-green)]">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{config.packagePlatform}</span>
              </span>
            </div>

            {/* Release metadata grid */}
            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--border-paper)] bg-[var(--paper-bg)] p-4">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">Current Version</dt>
                <dd className="font-mono-code mt-1.5 text-sm font-semibold text-[var(--ink-primary)]">
                  {config.version ?? (
                    <span className="text-[var(--ink-muted)]">[Pending release]</span>
                  )}
                </dd>
              </div>

              <div className="rounded-xl border border-[var(--border-paper)] bg-[var(--paper-bg)] p-4">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">APK File Size</dt>
                <dd className="font-mono-code mt-1.5 text-sm font-semibold text-[var(--ink-primary)]">
                  {config.apkSize ?? (
                    <span className="text-[var(--ink-muted)]">[Pending build]</span>
                  )}
                </dd>
              </div>

              <div className="rounded-xl border border-[var(--border-paper)] bg-[var(--paper-bg)] p-4">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">Platform</dt>
                <dd className="mt-1.5 text-sm font-semibold text-[var(--ink-primary)]">Android</dd>
              </div>
            </dl>

            {/* Download action */}
            <div className="mt-6">
              {hasValidUrl ? (
                // Direct navigation to the GitHub Release asset (302 -> signed
                // Azure Blob URL, Content-Disposition: attachment). No Vercel
                // proxy/function is involved. target=_blank keeps the download
                // isolated from this page; the cross-origin `download` attr is
                // ignored by browsers, so it is intentionally omitted.
                <a
                  href={config.apkUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine animate-os-pulse-glow inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[var(--accent-pen)] px-6 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-pen-hover)] sm:w-auto"
                >
                  <Download className="h-5 w-5" aria-hidden="true" />
                  <span>
                    Download APK{config.version ? ` (v${config.version})` : ''}
                  </span>
                </a>
              ) : (
                <div className="space-y-3">
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--paper-alt)] px-6 py-4 text-base font-semibold text-[var(--ink-muted)] sm:w-auto"
                  >
                    <Download className="h-5 w-5" aria-hidden="true" />
                    <span>Download APK (Release Pending)</span>
                  </button>

                  <p className="flex items-start gap-2 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--paper-alt)]/70 p-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-amber)]"
                      aria-hidden="true"
                    />
                    <span>
                      The official APK download link is not yet configured. Once you host your signed
                      APK over HTTPS, add its URL, version, and file size in{' '}
                      <code className="font-mono-code font-semibold text-[var(--ink-primary)]">
                        src/config/release.ts
                      </code>{' '}
                      to activate this button.
                    </span>
                  </p>
                </div>
              )}
              {hasValidUrl && (
                <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  The download opens through GitHub (github.com) and is
                  approximately {config.apkSize ?? '78.1 MiB'}. If it stalls
                  or fails, open the GitHub release page below and select{' '}
                  <span className="font-mono-code">{apkFileName}</span> there.
                  Install only after the download has fully finished.
                </p>
              )}
              {hasValidReleasePage && (
                <p className="mt-2 text-xs leading-relaxed">
                  <a
                    href={config.releasePageUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Direct download not working? Open the GitHub release page for Old School"
                    className="font-semibold text-[var(--accent-pen)] underline decoration-[var(--accent-pen)]/40 underline-offset-2 hover:decoration-[var(--accent-pen)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-pen)]"
                  >
                    Direct download not working? Open GitHub Release Page
                  </a>
                </p>
              )}
            </div>
            {(hasValidUrl || hasValidChecksum) && (
              <details className="mt-4 rounded-xl border border-[var(--border-paper)] bg-[var(--paper-bg)] p-4">
                <summary className="cursor-pointer text-sm font-semibold text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-pen)]">
                  APK details and SHA-256 checksum
                </summary>
                <div className="mt-3 space-y-2 text-sm text-[var(--ink-secondary)]">
                  <p>
                    File:{' '}
                    <span className="font-mono-code font-semibold text-[var(--ink-primary)]">
                      {apkFileName}
                    </span>
                  </p>
                  {config.apkSize && <p>Size: {config.apkSize}</p>}
                  {hasValidChecksum && (
                    <>
                      <p>SHA-256:</p>
                      <code className="block break-all rounded-lg border border-[var(--border-paper)] bg-[var(--paper-alt)] p-3 font-mono-code text-xs leading-relaxed text-[var(--ink-primary)]">
                        {config.apkSha256!.trim()}
                      </code>
                      <button
                        type="button"
                        onClick={() => void copyChecksum()}
                        aria-label="Copy SHA-256 checksum"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--paper-alt)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--paper-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-pen)]"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy SHA-256
                      </button>
                      <p role="status" aria-live="polite" className="text-xs">
                        {copyStatus}
                      </p>
                    </>
                  )}
                </div>
              </details>
            )}
          </div>
          </Reveal>

          {/* Right: Installation Instructions & Signature Verification Note */}
          <Reveal delay={140} className="h-full lg:col-span-5">
          <div className="bg-ruled-paper flex h-full flex-col justify-between rounded-2xl border border-[var(--border-paper)] p-6 shadow-[var(--card-shadow)] sm:p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                How to install on Android
              </h3>
              <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                Follow these four steps after downloading the official APK.
              </p>

              <ol className="mt-6 space-y-4">
                {INSTALL_STEPS.map((item) => (
                  <li key={item.step} className="flex gap-3.5">
                    <span className="font-mono-code flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--paper-bg)] text-xs font-bold text-[var(--accent-pen)]">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--ink-primary)]">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-7 rounded-xl border border-[var(--accent-green)]/30 bg-[var(--paper-bg)]/95 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-green)]"
                  aria-hidden="true"
                />
                <div>
                  <h4 className="text-xs font-bold tracking-wide text-[var(--ink-primary)] uppercase">
                    Android Signature Verification
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Android automatically verifies the app&apos;s cryptographic digital signature
                    during installation and updates, ensuring the package has not been tampered with
                    and matches the publisher&apos;s signing key.
                  </p>
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
