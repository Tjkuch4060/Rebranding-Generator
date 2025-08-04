
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Target, ShoppingBag } from "lucide-react"
import { WizardFormData } from "@/lib/types"
import { cn } from "@/lib/utils"

interface Step2PlatformSelectionProps {
  formData: WizardFormData
  updateFormData: (data: Partial<WizardFormData>) => void
}

const platforms = [
  {
    id: 'amazon_kdp',
    name: 'Amazon KDP',
    description: 'Kindle Direct Publishing for eBooks and paperbacks',
    icon: '📚',
    features: [
      'Optimized book titles and subtitles',
      'Professional book descriptions',
      'Keyword research and suggestions',
      'Category recommendations',
      'Cover design guidelines'
    ],
    audience: 'Global readers on Amazon marketplace',
    requirements: 'ISBN, book cover, formatted manuscript'
  },
  {
    id: 'etsy',
    name: 'Etsy',
    description: 'Creative marketplace for digital products',
    icon: '🎨',
    features: [
      'SEO-optimized listing titles',
      'Compelling product descriptions',
      'Strategic tag selection (13 max)',
      'Target audience analysis',
      'Pricing strategies'
    ],
    audience: 'Creative consumers seeking unique digital products',
    requirements: 'Product images, digital files, shop policies'
  }
]

export function Step2PlatformSelection({ formData, updateFormData }: Step2PlatformSelectionProps) {
  const togglePlatform = (platformId: string) => {
    const currentPlatforms = formData.targetPlatforms
    const updatedPlatforms = currentPlatforms.includes(platformId)
      ? currentPlatforms.filter(id => id !== platformId)
      : [...currentPlatforms, platformId]
    
    updateFormData({ targetPlatforms: updatedPlatforms })
  }

  const isSelected = (platformId: string) => {
    return formData.targetPlatforms.includes(platformId)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Target className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Target Platforms</h2>
        <p className="text-gray-600">
          Choose the platforms where you want to publish your rebranded PLR content
        </p>
      </div>

      {/* Platform Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {platforms.map((platform) => (
          <Card 
            key={platform.id} 
            className={cn(
              "cursor-pointer transition-all duration-200 hover:shadow-lg",
              isSelected(platform.id) 
                ? "ring-2 ring-blue-500 bg-blue-50 border-blue-200" 
                : "hover:bg-gray-50"
            )}
            onClick={() => togglePlatform(platform.id)}
          >
            <CardHeader className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{platform.icon}</div>
                  <div>
                    <CardTitle className="text-xl">{platform.name}</CardTitle>
                    <CardDescription className="mt-1">
                      {platform.description}
                    </CardDescription>
                  </div>
                </div>
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                  isSelected(platform.id)
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-400"
                )}>
                  <CheckCircle className="h-5 w-5" />
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Features */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">What we'll generate:</h4>
                <ul className="space-y-2">
                  {platform.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Audience */}
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Target Audience:</h4>
                <p className="text-sm text-gray-600">{platform.audience}</p>
              </div>

              {/* Requirements */}
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Platform Requirements:</h4>
                <p className="text-sm text-gray-600">{platform.requirements}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Selection Summary */}
      {formData.targetPlatforms.length > 0 && (
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Great choice! You've selected {formData.targetPlatforms.length} platform{formData.targetPlatforms.length > 1 ? 's' : ''}
                </h3>
                <div className="flex items-center space-x-2">
                  {formData.targetPlatforms.map((platformId) => {
                    const platform = platforms.find(p => p.id === platformId)
                    return (
                      <Badge key={platformId} variant="secondary" className="bg-blue-100 text-blue-700">
                        {platform?.name}
                      </Badge>
                    )
                  })}
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  We'll create platform-specific content optimized for each marketplace's requirements and best practices.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Multi-platform Benefits */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardContent className="p-6">
          <div className="text-center">
            <ShoppingBag className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              💡 Pro Tip: Multi-Platform Strategy
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Publishing on multiple platforms increases your reach and revenue potential. 
              Each platform has unique audiences and discovery algorithms - we'll optimize your content for both!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
