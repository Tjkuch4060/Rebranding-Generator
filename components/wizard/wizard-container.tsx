
'use client'

import { useState } from 'react'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, BookOpen } from "lucide-react"
import Link from "next/link"
import { WizardProgressBar } from "./wizard-progress-bar"
import { WizardStepContent } from "./wizard-step-content"
import { WizardNavigation } from "./wizard-navigation"
import { WizardFormData } from "@/lib/types"

const TOTAL_STEPS = 5

export function WizardContainer() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<WizardFormData>({
    // PLR Content Details
    plrTitle: '',
    plrDescription: '',
    plrNiche: '',
    plrFile: null,
    plrContentSummary: '',
    
    // Target Platforms
    targetPlatforms: [],
    
    // Brand Identity
    authorName: '',
    brandName: '',
    targetAudience: '',
    brandStyle: '',
    
    // Project Info
    projectTitle: '',
    projectDescription: ''
  })

  const updateFormData = (data: Partial<WizardFormData>) => {
    setFormData(prev => ({ ...prev, ...data }))
  }

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleStepClick = (step: number) => {
    setCurrentStep(step)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/" className="flex items-center space-x-2">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Home</span>
                </Link>
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div className="flex items-center space-x-2">
                <BookOpen className="h-6 w-6 text-blue-600" />
                <span className="font-semibold text-gray-900">PLR Content Wizard</span>
              </div>
            </div>
            <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200">
              Step {currentStep} of {TOTAL_STEPS}
            </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <WizardProgressBar 
          currentStep={currentStep} 
          totalSteps={TOTAL_STEPS}
          onStepClick={handleStepClick}
        />

        {/* Main Content */}
        <Card className="mt-8 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-8">
            <WizardStepContent
              currentStep={currentStep}
              formData={formData}
              updateFormData={updateFormData}
            />
          </CardContent>
        </Card>

        {/* Navigation */}
        <WizardNavigation
          currentStep={currentStep}
          totalSteps={TOTAL_STEPS}
          onNext={handleNext}
          onPrevious={handlePrevious}
          formData={formData}
        />
      </div>
    </div>
  )
}
