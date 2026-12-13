import { ArrowLeft, Mail } from 'lucide-react'
import { RELEASE_CONFIG } from '../config/release'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">{title}</h2>
      <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] [&>ul]:list-disc [&>ul]:space-y-1.5 [&>ul]:pl-5">
        {children}
      </div>
    </section>
  )
}

export function PrivacyPolicy() {
  return (
    <section className="bg-graph-paper border-b border-[var(--border-paper)] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-pen)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to home</span>
        </a>

        <article className="notebook-sheet notebook-margin-line mt-5 rounded-2xl p-6 pl-14 sm:p-10 sm:pl-20">
          <span className="font-hand text-base font-bold text-[var(--accent-red)]">
            Old School
          </span>
          <h1 className="font-display mt-1 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            Last updated: December 13, 2026. This policy applies to the Old School Android
            application and to this website.
          </p>

          <p className="mt-6 text-sm leading-relaxed text-[var(--ink-secondary)]">
            Old School is a collection of six classic pen-and-paper games designed to work
            offline, with friends in the same room. This page explains what information the
            app and this website handle, and what stays on your own device.
          </p>

          <Section title="Information stored on your device">
            <p>
              When you play Old School, the following is stored locally on your Android
              device so the games work without an internet connection:
            </p>
            <ul>
              <li>Player profiles and display names you create</li>
              <li>Scores, match history, statistics, and achievements</li>
              <li>Settings such as your light/dark theme preference</li>
            </ul>
            <p>
              Local pass-and-play matches and solo games keep this information on your
              device. It is not transmitted to us as part of those features.
            </p>
          </Section>

          <Section title="LAN multiplayer (Wi-Fi and hotspot)">
            <p>
              When you host or join a match over Wi-Fi or a mobile hotspot, your device
              connects directly to the other player&apos;s device on the same local network.
              Your display name and in-game moves for that match are shared with that player
              for the duration of the session. LAN play does not require internet access or
              an account on this website, and the match communication travels over your
              local network rather than through us.
            </p>
          </Section>

          <Section title="Camera">
            <p>
              Old School may request camera access only when you choose to scan a code to
              join a nearby game. Scanning happens on your device at that moment; images are
              not stored or uploaded by Old School. You can decline the camera permission and
              still use the other ways to play.
            </p>
          </Section>

          <Section title="This website">
            <ul>
              <li>
                Downloading the APK from this site does not require creating an account, and
                we do not sell personal information.
              </li>
              <li>
                This site stores your light/dark theme choice in your browser&apos;s local
                storage. We do not use advertising or analytics trackers on this site.
              </li>
              <li>
                Fonts are loaded from Google Fonts; when your browser requests them, Google
                receives your IP address as part of delivering the files, as with any website
                using that service.
              </li>
              <li>
                Like any website, our hosting provider may keep standard server logs (such as
                IP addresses and requested pages) needed to operate and secure the site.
              </li>
            </ul>
          </Section>

          <Section title="Your choices and deleting your information">
            <ul>
              <li>
                Because profiles, scores, and history are stored on your device, you can
                remove them at any time by clearing the app&apos;s data in Android Settings
                (Apps → Old School → Storage → Clear data) or by uninstalling Old School.
              </li>
              <li>
                Information shared during a LAN match exists only on the participating
                devices for that session.
              </li>
              <li>
                If you email us, we use your message and email address only to respond to
                you. Contact us to ask for that correspondence to be deleted.
              </li>
            </ul>
          </Section>

          <Section title="Changes to this policy">
            <p>
              If this policy changes, the updated version will be published on this page with
              a new &ldquo;Last updated&rdquo; date.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about this policy or your information? Email us at{' '}
              {RELEASE_CONFIG.contactEmail ? (
                <a
                  href={`mailto:${RELEASE_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-1 font-medium text-[var(--accent-pen)] underline underline-offset-4"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {RELEASE_CONFIG.contactEmail}
                </a>
              ) : (
                <span>[Contact email placeholder — configure in release.ts]</span>
              )}
              .
            </p>
          </Section>
        </article>
      </div>
    </section>
  )
}
