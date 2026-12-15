import { describe, expect, it } from 'vitest'
import {
  RELEASE_CONFIG,
  isValidApkUrl,
  isValidReleasePageUrl,
  isValidSha256,
} from './release'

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

describe('isValidSha256', () => {
  const VALID =
    '8d615bf10c6f90c8dd0521e5a162e44bcf9930b745d0e8fb20527646ef6b1c1c'

  it('accepts a well-formed 64-character hex digest', () => {
    expect(isValidSha256(VALID)).toBe(true)
    expect(isValidSha256(VALID.toUpperCase())).toBe(true)
    expect(isValidSha256(`  ${VALID}  `)).toBe(true)
  })

  it('rejects digests of the wrong length', () => {
    expect(isValidSha256(VALID.slice(0, 63))).toBe(false)
    expect(isValidSha256(`${VALID}0`)).toBe(false)
    expect(isValidSha256('')).toBe(false)
  })

  it('rejects non-hexadecimal digests', () => {
    expect(isValidSha256(`${VALID.slice(0, 63)}g`)).toBe(false)
    expect(isValidSha256('z'.repeat(64))).toBe(false)
    expect(isValidSha256(`sha256:${VALID}`)).toBe(false)
  })

  it('rejects missing values', () => {
    expect(isValidSha256(null)).toBe(false)
    expect(isValidSha256(undefined)).toBe(false)
  })

  it('the published release config carries a valid digest', () => {
    expect(isValidSha256(RELEASE_CONFIG.apkSha256)).toBe(true)
    expect(RELEASE_CONFIG.apkSha256).toBe(VALID)
  })
})

describe('isValidReleasePageUrl', () => {
  it('accepts a real HTTPS GitHub release page', () => {
    expect(
      isValidReleasePageUrl(
        'https://github.com/yedu-krish05/oldschoolweb/releases/tag/v1.0.0',
      ),
    ).toBe(true)
    expect(isValidReleasePageUrl(RELEASE_CONFIG.releasePageUrl)).toBe(true)
  })

  it('rejects plain HTTP', () => {
    expect(
      isValidReleasePageUrl(
        'http://github.com/yedu-krish05/oldschoolweb/releases/tag/v1.0.0',
      ),
    ).toBe(false)
  })

  it('rejects placeholder URLs', () => {
    expect(
      isValidReleasePageUrl('https://example.com/yedu-krish05/oldschoolweb/releases/tag/v1.0.0'),
    ).toBe(false)
    expect(
      isValidReleasePageUrl('https://your-domain.com/releases/tag/v1.0.0'),
    ).toBe(false)
  })

  it('rejects invalid and look-alike hosts', () => {
    expect(
      isValidReleasePageUrl(
        'https://github.example.com/yedu-krish05/oldschoolweb/releases/tag/v1.0.0',
      ),
    ).toBe(false)
    expect(
      isValidReleasePageUrl(
        'https://notgithub.com/yedu-krish05/oldschoolweb/releases/tag/v1.0.0',
      ),
    ).toBe(false)
    expect(
      isValidReleasePageUrl(
        'https://evil.example.org/yedu-krish05/oldschoolweb/releases/tag/v1.0.0',
      ),
    ).toBe(false)
  })

  it('rejects missing values and non-release GitHub paths', () => {
    expect(isValidReleasePageUrl(null)).toBe(false)
    expect(isValidReleasePageUrl(undefined)).toBe(false)
    expect(isValidReleasePageUrl('')).toBe(false)
    expect(
      isValidReleasePageUrl(
        'https://github.com/yedu-krish05/oldschoolweb/releases/download/v1.0.0/old-school.apk',
      ),
    ).toBe(false)
    expect(isValidReleasePageUrl(RELEASE_CONFIG.apkUrl)).toBe(false)
  })
})
