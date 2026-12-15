import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { ReleaseConfig } from '../config/release'
import { DownloadSection } from './DownloadSection'

const UNCONFIGURED: ReleaseConfig = {
  appName: 'Old School',
  packagePlatform: 'Android (APK)',
  version: null,
  apkSize: null,
  apkUrl: null,
  apkSha256: null,
  releasePageUrl: null,
  releasedAt: null,
  contactEmail: null,
}

const CONFIGURED: ReleaseConfig = {
  ...UNCONFIGURED,
  version: '1.0.0',
  apkSize: '18.4 MB',
  apkUrl: 'https://github.com/old-school/app/releases/download/v1.0.0/old-school-v1.0.0.apk',
  apkSha256: '9bdd77c67a8cd03f02dd1b5f3e30d5ab5d3a99956481f573aa28c34ab4380c38',
  releasePageUrl: 'https://github.com/old-school/app/releases/tag/v1.0.0',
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

  it('shows the GitHub release-page fallback for a valid releasePageUrl', () => {
    render(<DownloadSection config={CONFIGURED} />)

    const fallback = screen.getByRole('link', {
      name: /open the github release page/i,
    })
    expect(fallback).toHaveTextContent(
      'Direct download not working? Open GitHub Release Page',
    )
    expect(fallback).toHaveAttribute('href', CONFIGURED.releasePageUrl)
    expect(fallback).toHaveAttribute('target', '_blank')
    expect(fallback).toHaveAttribute('rel', expect.stringContaining('noopener'))
    expect(fallback).toHaveAttribute('rel', expect.stringContaining('noreferrer'))
  })

  it('hides the fallback for invalid or missing releasePageUrl', () => {
    const { rerender } = render(
      <DownloadSection
        config={{
          ...CONFIGURED,
          releasePageUrl:
            'http://github.com/old-school/app/releases/tag/v1.0.0',
        }}
      />,
    )
    expect(
      screen.queryByRole('link', { name: /open the github release page/i }),
    ).not.toBeInTheDocument()

    rerender(
      <DownloadSection config={{ ...CONFIGURED, releasePageUrl: null }} />,
    )
    expect(
      screen.queryByRole('link', { name: /open the github release page/i }),
    ).not.toBeInTheDocument()
    // The primary direct APK link is unaffected.
    expect(
      screen.getByRole('link', { name: /download apk \(v1\.0\.0\)/i }),
    ).toBeInTheDocument()
  })

  it('displays filename, size, and the full valid SHA-256 in details', () => {
    render(<DownloadSection config={CONFIGURED} />)

    // Filename appears in both the guidance text and the details block.
    expect(screen.getAllByText('old-school-v1.0.0.apk').length).toBeGreaterThan(0)
    expect(screen.getAllByText(/18\.4 MB/).length).toBeGreaterThan(0)
    expect(
      screen.getByText(
        '9bdd77c67a8cd03f02dd1b5f3e30d5ab5d3a99956481f573aa28c34ab4380c38',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /copy sha-256 checksum/i }),
    ).toBeInTheDocument()
  })

  it('hides the checksum and copy action for an invalid digest', () => {
    render(
      <DownloadSection config={{ ...CONFIGURED, apkSha256: 'not-a-digest' }} />,
    )

    expect(
      screen.queryByRole('button', { name: /copy sha-256 checksum/i }),
    ).not.toBeInTheDocument()
    expect(screen.queryByText('not-a-digest')).not.toBeInTheDocument()
    // Filename/size details remain available.
    expect(screen.getAllByText('old-school-v1.0.0.apk').length).toBeGreaterThan(0)
  })

  describe('copy SHA-256', () => {
    afterEach(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: undefined,
        configurable: true,
      })
      vi.restoreAllMocks()
    })

    it('copies the complete digest and announces success', async () => {
      const writeText = vi.fn().mockResolvedValue(undefined)
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText },
        configurable: true,
      })
      render(<DownloadSection config={CONFIGURED} />)

      fireEvent.click(
        screen.getByRole('button', { name: /copy sha-256 checksum/i }),
      )

      expect(await screen.findByText('SHA-256 copied to clipboard.')).toBeInTheDocument()
      expect(writeText).toHaveBeenCalledTimes(1)
      expect(writeText).toHaveBeenCalledWith(
        '9bdd77c67a8cd03f02dd1b5f3e30d5ab5d3a99956481f573aa28c34ab4380c38',
      )
    })

    it('reports failure honestly when the clipboard write rejects', async () => {
      const writeText = vi.fn().mockRejectedValue(new Error('denied'))
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText },
        configurable: true,
      })
      render(<DownloadSection config={CONFIGURED} />)

      fireEvent.click(
        screen.getByRole('button', { name: /copy sha-256 checksum/i }),
      )

      expect(
        await screen.findByText(/copy failed/i),
      ).toBeInTheDocument()
      expect(
        screen.queryByText('SHA-256 copied to clipboard.'),
      ).not.toBeInTheDocument()
    })

    it('handles an unavailable Clipboard API gracefully', async () => {
      Object.defineProperty(navigator, 'clipboard', {
        value: undefined,
        configurable: true,
      })
      render(<DownloadSection config={CONFIGURED} />)

      fireEvent.click(
        screen.getByRole('button', { name: /copy sha-256 checksum/i }),
      )

      expect(
        await screen.findByText(/copy failed/i),
      ).toBeInTheDocument()
      expect(
        screen.queryByText('SHA-256 copied to clipboard.'),
      ).not.toBeInTheDocument()
    })
  })

  it('shows no fallback or checksum in the unconfigured state', () => {
    render(<DownloadSection config={UNCONFIGURED} />)

    expect(
      screen.queryByRole('link', { name: /open the github release page/i }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: /copy sha-256 checksum/i }),
    ).not.toBeInTheDocument()
  })
})
