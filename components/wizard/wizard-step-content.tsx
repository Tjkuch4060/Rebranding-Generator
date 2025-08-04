
'use client'

import { WizardFormData } from "@/lib/types"
import { Step1PLRDetails } from "./steps/step1-plr-details"
import { Step2PlatformSelection } from "./steps/step2-platform-selection"
import { Step3BrandIdentity } from "./steps/step3-brand-identity"
import { Step4ContentAnalysis } from "./steps/step4-content-analysis"
import { Step5ReviewGenerate } from "./steps/step5-review-generate"

interface WizardStepContentProps {
  currentStep: number
  formData: WizardFormData
  updateFormData: (data: Partial<WizardFormData>) => void
}

export function WizardStepContent({ currentStep, formData, updateFormData }: WizardStepContentProps) {
  switch (currentStep) {
    case 1:
      return <Step1PLRDetails formData={formData} updateFormData={updateFormData} />
    case 2:
      return <Step2PlatformSelection formData={formData} updateFormData={updateFormData} />
    case 3:
      return <Step3BrandIdentity formData={formData} updateFormData={updateFormData} />
    case 4:
      return <Step4ContentAnalysis formData={formData} updateFormData={updateFormData} />
    case 5:
      return <Step5ReviewGenerate formData={formData} updateFormData={updateFormData} />
    default:
      return <Step1PLRDetails formData={formData} updateFormData={updateFormData} />
  }
}
