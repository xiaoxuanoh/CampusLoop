import type { MemberType } from '../../types/member'

export const MOCK_CODE = '246810'
export const MOCK_CODE_DURATION_MS = 5 * 60 * 1000

type EmailValidation =
  | { ok: true; memberType: MemberType }
  | { ok: false; error: string }

export function recogniseXjtluEmail(value: string): EmailValidation {
  const email = value.trim().toLowerCase()

  if (!email) {
    return { ok: false, error: 'Enter an XJTLU-format email address.' }
  }

  if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
    return {
      ok: false,
      error: 'Enter a complete email address, including the name and domain.',
    }
  }

  if (email.endsWith('@student.xjtlu.edu.cn')) {
    return { ok: true, memberType: 'student' }
  }

  if (email.endsWith('@xjtlu.edu.cn')) {
    return { ok: true, memberType: 'staff' }
  }

  return {
    ok: false,
    error:
      'This prototype recognises @student.xjtlu.edu.cn and @xjtlu.edu.cn addresses only.',
  }
}

export function validateMockCode(
  value: string,
  issuedAt: number,
  now = Date.now(),
): string | null {
  const code = value.trim()

  if (!code) {
    return 'Enter the six-digit demonstration code.'
  }

  if (!/^\d{6}$/.test(code)) {
    return 'The demonstration code must contain exactly six digits.'
  }

  if (now - issuedAt > MOCK_CODE_DURATION_MS) {
    return 'That demonstration code has expired. Request a new code below.'
  }

  if (code !== MOCK_CODE) {
    return 'That code does not match. Use the demonstration code shown above.'
  }

  return null
}
