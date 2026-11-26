import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { MemberType } from '../../types/member'
import {
  MOCK_CODE,
  MOCK_CODE_DURATION_MS,
  recogniseXjtluEmail,
  validateMockCode,
} from './verification'

type MockVerificationProps = {
  onVerified: (memberType: MemberType) => void
}

type Step = 'email' | 'code'

export function MockVerification({ onVerified }: MockVerificationProps) {
  const [step, setStep] = useState<Step>('email')
  const [email, setEmail] = useState('')
  const [memberType, setMemberType] = useState<MemberType | null>(null)
  const [code, setCode] = useState('')
  const [issuedAt, setIssuedAt] = useState(0)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const headingRef = useRef<HTMLHeadingElement>(null)
  const previousStep = useRef(step)

  useEffect(() => {
    if (previousStep.current !== step) {
      headingRef.current?.focus({ preventScroll: true })
      previousStep.current = step
    }
  }, [step])

  const handleEmailSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = recogniseXjtluEmail(email)

    if (!result.ok) {
      setError(result.error)
      setNotice('')
      return
    }

    setMemberType(result.memberType)
    setIssuedAt(Date.now())
    setCode('')
    setError('')
    setNotice('No email was sent. Use the demonstration code shown below.')
    setStep('code')
  }

  const handleCodeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationError = validateMockCode(code, issuedAt)

    if (validationError || !memberType) {
      setError(validationError ?? 'Return to the email step and try again.')
      return
    }

    setError('')
    onVerified(memberType)
  }

  const handleBack = () => {
    setStep('email')
    setCode('')
    setError('')
    setNotice('')
    setMemberType(null)
  }

  const handleResend = () => {
    setIssuedAt(Date.now())
    setCode('')
    setError('')
    setNotice('A new demonstration code is ready. No email was sent.')
  }

  return (
    <section className="verification-card" aria-labelledby="verification-title">
      <p className="eyebrow">Prototype verification</p>
      <h2 id="verification-title" ref={headingRef} tabIndex={-1}>
        {step === 'email' ? 'Join the XEC preview' : 'Enter your mock code'}
      </h2>

      {step === 'email' ? (
        <>
          <p className="verification-card__intro">
            Try the student or staff preview with an XJTLU-format address. This
            is not connected to XJTLU SSO.
          </p>
          <form onSubmit={handleEmailSubmit} noValidate>
            <label htmlFor="verification-email">XJTLU email address</label>
            <input
              id="verification-email"
              name="email"
              type="email"
              autoComplete="off"
              placeholder="name@student.xjtlu.edu.cn"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setError('')
              }}
              aria-describedby="email-help verification-error"
              aria-invalid={Boolean(error)}
            />
            <p className="field-help" id="email-help">
              Student: @student.xjtlu.edu.cn · Staff: @xjtlu.edu.cn
            </p>
            <VerificationError message={error} />
            <button className="primary-action" type="submit">
              Send mock code
            </button>
          </form>
        </>
      ) : (
        <>
          <p className="verification-card__intro">
            Mock {memberType} verification for <strong>{email}</strong>
          </p>
          <p className="mock-code">
            <span>Demonstration code</span>
            <strong>{MOCK_CODE}</strong>
          </p>
          <form onSubmit={handleCodeSubmit} noValidate>
            <label htmlFor="verification-code">Six-digit code</label>
            <input
              id="verification-code"
              name="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={code}
              onChange={(event) => {
                setCode(event.target.value)
                setError('')
              }}
              aria-describedby="code-help verification-error verification-notice"
              aria-invalid={Boolean(error)}
            />
            <p className="field-help" id="code-help">
              Valid for {MOCK_CODE_DURATION_MS / 60_000} minutes in this preview.
            </p>
            <VerificationError message={error} />
            <button className="primary-action" type="submit">
              Enter prototype
            </button>
          </form>
          <div className="verification-actions">
            <button type="button" onClick={handleResend}>
              New mock code
            </button>
            <button type="button" onClick={handleBack}>
              Change email
            </button>
          </div>
        </>
      )}

      <p className="sr-status" id="verification-notice" role="status">
        {notice}
      </p>
      <p className="verification-card__privacy">
        No password is requested, no real email is sent, and this local preview
        session resets on refresh.
      </p>
    </section>
  )
}

function VerificationError({ message }: { message: string }) {
  return (
    <p className="field-error" id="verification-error" role="alert">
      {message}
    </p>
  )
}
