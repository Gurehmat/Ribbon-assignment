type StepPaymentProps = {
  onConfirm: () => void
}

export function StepPayment({ onConfirm }: StepPaymentProps) {
  return (
    <div className="step step-payment">
      <h2>Payment</h2>
      <p className="step-intro">
        Confirm your registration fee to continue to review.
      </p>
      <button type="button" className="btn-primary" onClick={onConfirm}>
        Confirm Payment
      </button>
    </div>
  )
}
