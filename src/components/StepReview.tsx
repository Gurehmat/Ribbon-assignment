import type { FormData } from '../types'

type StepReviewProps = {
  formData: FormData
  rejectionState: boolean
  onSubmit: () => void
}

export function StepReview({
  formData,
  rejectionState,
  onSubmit,
}: StepReviewProps) {
  return (
    <div className="step step-review">
      <h2>Review &amp; submit</h2>
      <p className="step-intro">
        Verify your details before submitting your registration.
      </p>
      <dl className="review-list">
        <dt>Business name</dt>
        <dd>{formData.businessName}</dd>
        <dt>Owner full name</dt>
        <dd>{formData.ownerName}</dd>
        <dt>Owner email</dt>
        <dd>{formData.email}</dd>
        <dt>Business address</dt>
        <dd>{formData.address}</dd>
      </dl>
      <button type="button" className="btn-primary" onClick={onSubmit}>
        {rejectionState ? 'Resubmit' : 'Submit'}
      </button>
    </div>
  )
}
