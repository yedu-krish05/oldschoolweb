import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { ReleaseConfig } from '../config/release'
import { DownloadSection } from './DownloadSection'

const UNCONFIGURED: ReleaseConfig = {
  appName: 'Old School',
  packagePlatform: 'Android (APK)',
  version: null,
  apkSize: null,
  apkUrl: null,
  releasedAt: null,
  contactEmail: null,
}

const CONFIGURED: ReleaseConfig = {
  ...UNCONFIGURED,
  version: '1.0.0',
  apkSize: '18.4 MB',
  apkUrl: 'https://github.com/old-school/app/releases/download/v1.0.0/old-school-v1.0.0.apk',
}

describe('DownloadSection', () => {
  it('keeps the download disabled with clear placeholders when unconfigured', () => {
    render(<DownloadSection config={UNCONFIGURED} />)

    const button = screen.getByRole('button', { name: /download apk \(release pending\)/i })
    expect(button).toBeDisabled()
    expect(screen.getByText(/pending release/i)).toBeInTheDocument()
    expect(screen.getByText(/pending build/i)).toBeInTheDocument()
    // No anchor download link should be rendered against a nonexistent file.
    expect(screen.queryByRole('link', { name: /download apk/i })).not.toBeInTheDocument()
  })

  it('renders a working download link when configured', () => {
    render(<DownloadSection config={CONFIGURED} />)

    const link = screen.getByRole('link', { name: /download apk \(v1\.0\.0\)/i })
    expect(link).toHaveAttribute('href', CONFIGURED.apkUrl)
    // Cross-origin release asset: open in a new tab as a clean top-level
    // navigation (the `download` attribute is ignored cross-origin).
    expect(link).toHaveAttribute('target', '_blank')
    expect(screen.getByText('1.0.0')).toBeInTheDocument()
    expect(screen.getByText('18.4 MB')).toBeInTheDocument()
  })
})
