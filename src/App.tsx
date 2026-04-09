import { useEffect, useState } from 'react'
import './App.css'
import { ProgressIndicator } from './components/ProgressIndicator'
import { StepBusinessInfo } from './components/StepBusinessInfo'
import { StepComplete } from './components/StepComplete'
import { StepPayment } from './components/StepPayment'
import { StepReview } from './components/StepReview'
import type { CurrentStep, FormData } from './types'

const emptyForm: FormData = {
  businessName: '',
  ownerName: '',
  email: '',
  address: '',
}

function isFormComplete(data: FormData): boolean {
  return (
    data.businessName.trim() !== '' &&
    data.ownerName.trim() !== '' &&
    data.email.trim() !== '' &&
    data.address.trim() !== ''
  )
}

/** Basic check: non-empty local part, @, and domain with at least one dot (e.g. name@example.com). */
function isValidEmailFormat(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

function App() {
  const [formData, setFormData] = useState<FormData>(emptyForm)
  const [paymentConfirmed, setPaymentConfirmed] = useState(false)
  const [currentStep, setCurrentStep] = useState<CurrentStep>(1)
  const [rejectionState, setRejectionState] = useState(false)
  const [hasSimulatedRejection, setHasSimulatedRejection] = useState(false)
  const [step1ValidationError, setStep1ValidationError] = useState(false)
  const [step1EmailError, setStep1EmailError] = useState(false)

  useEffect(() => {
    if (currentStep === 2 && paymentConfirmed) {
      setTimeout(() => {
        setCurrentStep(3)
      }, 0)
    }
  }, [currentStep, paymentConfirmed])

  function updateField(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setStep1ValidationError(false)
    setStep1EmailError(false)
  }

  function handleBusinessNext() {
    if (!isFormComplete(formData)) {
      setStep1ValidationError(true)
      setStep1EmailError(false)
      return
    }
    if (!isValidEmailFormat(formData.email)) {
      setStep1EmailError(true)
      setStep1ValidationError(false)
      return
    }
    setTimeout(() => {
      setStep1ValidationError(false)
      setStep1EmailError(false)
      setCurrentStep(2)
    }, 0)
  }

  function handlePaymentConfirm() {
    setPaymentConfirmed(true)
    setCurrentStep(3)
  }

  function handleReviewSubmit() {
    if (!hasSimulatedRejection) {
      setHasSimulatedRejection(true)
      setRejectionState(true)
      setCurrentStep(1)
      return
    }
    setCurrentStep(4)
  }

  function renderStep() {
    switch (currentStep) {
      case 1:
        return (
          <StepBusinessInfo
            formData={formData}
            rejectionState={rejectionState}
            validationError={step1ValidationError}
            emailFormatError={step1EmailError}
            onChange={updateField}
            onNext={handleBusinessNext}
          />
        )
      case 2:
        return <StepPayment onConfirm={handlePaymentConfirm} />
      case 3:
        return (
          <StepReview
            formData={formData}
            rejectionState={rejectionState}
            onSubmit={handleReviewSubmit}
          />
        )
      case 4:
        return <StepComplete />
      default:
        return null
    }
  }

  return (
    <main className="app-onboarding">
      <div className="onboarding-card">
        <h1 className="app-title">Canadian business registration</h1>
        <ProgressIndicator currentStep={currentStep} />
        {renderStep()}
      </div>
    </main>
  )
}

export default App
