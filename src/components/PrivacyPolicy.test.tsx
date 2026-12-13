import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RELEASE_CONFIG } from '../config/release'
import { PrivacyPolicy } from './PrivacyPolicy'

describe('PrivacyPolicy', () => {
  it('renders the policy heading, date, and key sections', () => {
    render(<PrivacyPolicy />)

    expect(
      screen.getByRole('heading', { level: 1, name: /privacy policy/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/last updated: december 13, 2026/i)).toBeInTheDocument()
    expect(screen.getByText(/information stored on your device/i)).toBeInTheDocument()
    expect(screen.getByText(/lan multiplayer \(wi-fi and hotspot\)/i)).toBeInTheDocument()
    expect(screen.queryByText(/placeholder/i)).not.toBeInTheDocument()
  })

  it('links to the configured contact email', () => {
    render(<PrivacyPolicy />)

    if (RELEASE_CONFIG.contactEmail) {
      expect(
        screen.getByRole('link', { name: RELEASE_CONFIG.contactEmail }),
      ).toHaveAttribute('href', `mailto:${RELEASE_CONFIG.contactEmail}`)
    }
  })
})
