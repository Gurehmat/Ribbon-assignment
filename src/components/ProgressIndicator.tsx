import type { CurrentStep } from '../types'

type ProgressIndicatorProps = {
  currentStep: CurrentStep
}

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const pct = (currentStep / 4) * 100
  return (
    <div className="progress-indicator" role="status" aria-live="polite">
      <p className="progress-label">
        Step {currentStep} of 4
      </p>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
