import { describe, expect, it } from 'vitest'
import { RELEASE_CONFIG, isValidApkUrl } from './release'

describe('isValidApkUrl', () => {
  it('rejects missing values', () => {
    expect(isValidApkUrl(null)).toBe(false)
    expect(isValidApkUrl(undefined)).toBe(false)
    expect(isValidApkUrl('')).toBe(false)
  })

  it('rejects non-HTTPS and placeholder URLs', () => {
    expect(isValidApkUrl('http://example.com/app.apk')).toBe(false)
    expect(isValidApkUrl('https://example.com/old-school.apk')).toBe(false)
    expect(isValidApkUrl('https://your-domain.com/app.apk')).toBe(false)
    expect(isValidApkUrl('//evil.example.com/app.apk')).toBe(false)
    expect(isValidApkUrl('/downloads/../secret.apk')).toBe(false)
    expect(isValidApkUrl('downloads/old-school.apk')).toBe(false)
  })

  it('accepts a real HTTPS release URL', () => {
    expect(
      isValidApkUrl('https://github.com/old-school/app/releases/download/v1.0.0/old-school.apk'),
    ).toBe(true)
  })

  it('accepts the bundled same-origin downloads path', () => {
    expect(isValidApkUrl('/downloads/old-school.apk')).toBe(true)
    expect(isValidApkUrl(RELEASE_CONFIG.apkUrl)).toBe(true)
    expect(RELEASE_CONFIG.version).toBeTruthy()
  })
})
