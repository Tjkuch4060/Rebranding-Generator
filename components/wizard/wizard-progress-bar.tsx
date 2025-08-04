
'use client'

import { Check, Circle } from "lucide-react"
import { cn } from "@/lib/utils"

interface WizardProgressBarProps {
  currentStep: number
  totalSteps: number
  onStepClick?: (step: number) => void
}

const stepTitles = [
  "PLR Content Details",
  "Platform Selection", 
  "Brand Identity",
  "Content Analysis",
  "Review & Generate"
]

export function WizardProgressBar({ currentStep, totalSteps, onStepClick }: WizardProgressBarProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        {Array.from({ length: totalSteps }, (_, index) => {
          const step = index + 1
          const isCompleted = step < currentStep
          const isCurrent = step === currentStep
          const isClickable = step <= currentStep

          return (
            <div key={step} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <button
                  onClick={() => isClickable && onStepClick?.(step)}
                  disabled={!isClickable}
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-medium text-xs transition-all duration-200",
                    isCompleted && "bg-green-500 text-white",
                    isCurrent && "bg-blue-600 text-white ring-4 ring-blue-200",
                    !isCompleted && !isCurrent && "bg-gray-200 text-gray-600",
                    isClickable && "hover:bg-opacity-80 cursor-pointer",
                    !isClickable && "cursor-not-allowed"
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Circle className="h-5 w-5 fill-current" />
                  )}
                </button>
                <span className={cn(
                  "mt-2 text-xs font-medium text-center max-w-20",
                  isCurrent && "text-blue-600",
                  isCompleted && "text-green-600",
                  !isCompleted && !isCurrent && "text-gray-500"
                )}>
                  {stepTitles[index]}
                </span>
              </div>
              
              {step < totalSteps && (
                <div className={cn(
                  "flex-1 h-0.5 mx-4 transition-colors duration-200",
                  step < currentStep ? "bg-green-500" : "bg-gray-200"
                )} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
