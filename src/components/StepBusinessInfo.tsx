import type { FormData } from '../types'

type StepBusinessInfoProps = {
  formData: FormData
  rejectionState: boolean
  validationError: boolean
  emailFormatError: boolean
  onChange: (field: keyof FormData, value: string) => void
  onNext: () => void
}

export function StepBusinessInfo({
  formData,
  rejectionState,
  validationError,
  emailFormatError,
  onChange,
  onNext,
}: StepBusinessInfoProps) {
  return (
    <div className="step step-business">
      <h2>Business information</h2>
      {rejectionState ? (
        <div className="rejection-banner" role="alert">
          Registration rejected: business name conflicts with an existing registration.
        </div>
      ) : null}
      {validationError ? (
        <p className="field-error" role="alert">
          Please fill in all fields before continuing.
        </p>
      ) : null}
      <div className="field">
        <label htmlFor="businessName">Business name</label>
        <input
          id="businessName"
          type="text"
          value={formData.businessName}
          onChange={(e) => onChange('businessName', e.target.value)}
          autoComplete="organization"
        />
      </div>
      <div className="field">
        <label htmlFor="ownerName">Owner full name</label>
        <input
          id="ownerName"
          type="text"
          value={formData.ownerName}
          onChange={(e) => onChange('ownerName', e.target.value)}
          autoComplete="name"
        />
      </div>
      <div className="field">
        <label htmlFor="email">Owner email</label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => onChange('email', e.target.value)}
          autoComplete="email"
          aria-invalid={emailFormatError}
          aria-describedby={emailFormatError ? 'email-format-error' : undefined}
        />
        {emailFormatError ? (
          <p className="field-error field-error-inline" id="email-format-error" role="alert">
            Enter a valid email with @ and a domain (for example name@company.ca).
          </p>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor="address">Business address</label>
        <textarea
          id="address"
          rows={3}
          value={formData.address}
          onChange={(e) => onChange('address', e.target.value)}
          autoComplete="street-address"
        />
      </div>
      <button type="button" className="btn-primary" onClick={onNext}>
        Next
      </button>
    </div>
  )
}
