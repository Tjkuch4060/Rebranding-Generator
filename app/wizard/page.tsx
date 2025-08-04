
import { WizardContainer } from "@/components/wizard/wizard-container"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: 'PLR Content Wizard | eBook Rebranding Generator',
  description: 'Transform your PLR content into professional, market-ready digital products',
}

export default function WizardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <WizardContainer />
    </div>
  )
}
