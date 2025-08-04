
'use client'

import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react"
import { WizardFormData } from "@/lib/types"

interface WizardNavigationProps {
  currentStep: number
  totalSteps: number
  onNext: () => void
  onPrevious: () => void
  formData: WizardFormData
}

export function WizardNavigation({ 
  currentStep, 
  totalSteps, 
  onNext, 
  onPrevious, 
  formData 
}: WizardNavigationProps) {
  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.plrTitle && formData.plrDescription && formData.plrNiche
      case 2:
        return formData.targetPlatforms.length > 0
      case 3:
        return formData.authorName && formData.targetAudience
      default:
        return true
    }
  }

  const getNextButtonText = () => {
    if (currentStep === totalSteps) {
      return "Generate Content"
    }
    if (currentStep === 4) {
      return "Analyze Content"
    }
    return "Continue"
  }

  const getNextButtonIcon = () => {
    if (currentStep === totalSteps) {
      return <Sparkles className="ml-2 h-4 w-4" />
    }
    return <ArrowRight className="ml-2 h-4 w-4" />
  }

  return (
    <div className="flex items-center justify-between mt-8">
      <Button
        variant="outline"
        onClick={onPrevious}
        disabled={currentStep === 1}
        className="border-blue-200 hover:bg-blue-50"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Previous
      </Button>

      <div className="flex items-center space-x-2 text-sm text-gray-500">
        <span>Step {currentStep} of {totalSteps}</span>
        <div className="w-32 bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <Button
        onClick={onNext}
        disabled={!canProceed()}
        className="bg-blue-600 hover:bg-blue-700"
      >
        {getNextButtonText()}
        {getNextButtonIcon()}
      </Button>
    </div>
  )
}
