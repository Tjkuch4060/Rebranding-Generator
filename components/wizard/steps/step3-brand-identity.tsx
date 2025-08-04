
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { User, Users, Palette, Target } from "lucide-react"
import { WizardFormData } from "@/lib/types"
import { cn } from "@/lib/utils"

interface Step3BrandIdentityProps {
  formData: WizardFormData
  updateFormData: (data: Partial<WizardFormData>) => void
}

const brandStyles = [
  {
    id: 'professional',
    name: 'Professional',
    description: 'Clean, authoritative, business-focused',
    color: 'blue',
    examples: ['Corporate training', 'Business guides', 'Technical manuals']
  },
  {
    id: 'friendly',
    name: 'Friendly & Approachable',
    description: 'Warm, conversational, relatable',
    color: 'green',
    examples: ['Self-help', 'Lifestyle guides', 'Personal development']
  },
  {
    id: 'creative',
    name: 'Creative & Artistic',
    description: 'Inspiring, imaginative, unique',
    color: 'purple',
    examples: ['Art tutorials', 'Creative writing', 'Design guides']
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Simple, clean, focused',
    color: 'gray',
    examples: ['Productivity', 'Wellness', 'Meditation']
  }
]

const targetAudiences = [
  'Entrepreneurs & Business Owners',
  'Students & Academics',
  'Creative Professionals',
  'Parents & Families',
  'Health & Wellness Enthusiasts',
  'Retirees & Seniors',
  'Young Adults (18-30)',
  'Working Professionals',
  'Hobbyists & DIY Enthusiasts',
  'Technology Enthusiasts'
]

export function Step3BrandIdentity({ formData, updateFormData }: Step3BrandIdentityProps) {
  const selectBrandStyle = (styleId: string) => {
    updateFormData({ brandStyle: styleId })
  }

  const isStyleSelected = (styleId: string) => {
    return formData.brandStyle === styleId
  }

  const getColorClasses = (color: string, isSelected: boolean) => {
    const baseClasses = {
      blue: isSelected ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-200' : 'border-blue-200 hover:bg-blue-50',
      green: isSelected ? 'bg-green-50 border-green-500 ring-2 ring-green-200' : 'border-green-200 hover:bg-green-50',
      purple: isSelected ? 'bg-purple-50 border-purple-500 ring-2 ring-purple-200' : 'border-purple-200 hover:bg-purple-50',
      gray: isSelected ? 'bg-gray-50 border-gray-500 ring-2 ring-gray-200' : 'border-gray-200 hover:bg-gray-50'
    }
    return baseClasses[color as keyof typeof baseClasses] || baseClasses.blue
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Palette className="h-8 w-8 text-purple-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Define Your Brand Identity</h2>
        <p className="text-gray-600">
          Help us understand your brand voice and target audience to create compelling, personalized content
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Author & Brand Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5 text-blue-600" />
                <span>Author Information</span>
              </CardTitle>
              <CardDescription>
                Your author name and brand details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="authorName" className="text-sm font-medium">
                  Author Name *
                </Label>
                <Input
                  id="authorName"
                  value={formData.authorName}
                  onChange={(e) => updateFormData({ authorName: e.target.value })}
                  placeholder="e.g., John Smith or Your Pen Name"
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  This will appear on your book covers and listings
                </p>
              </div>

              <div>
                <Label htmlFor="brandName" className="text-sm font-medium">
                  Brand Name (Optional)
                </Label>
                <Input
                  id="brandName"
                  value={formData.brandName}
                  onChange={(e) => updateFormData({ brandName: e.target.value })}
                  placeholder="e.g., Smith Publishing, Creative Solutions"
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Leave blank if publishing under personal name
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-green-600" />
                <span>Target Audience</span>
              </CardTitle>
              <CardDescription>
                Who is your ideal reader or customer?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="targetAudience" className="text-sm font-medium">
                  Primary Target Audience *
                </Label>
                <Textarea
                  id="targetAudience"
                  value={formData.targetAudience}
                  onChange={(e) => updateFormData({ targetAudience: e.target.value })}
                  placeholder="Describe your ideal customer: demographics, interests, pain points, goals..."
                  className="mt-1 min-h-24"
                />
              </div>

              <div>
                <Label className="text-sm font-medium mb-3 block">
                  Quick Select (Optional)
                </Label>
                <div className="grid grid-cols-1 gap-2">
                  {targetAudiences.map((audience) => (
                    <button
                      key={audience}
                      onClick={() => updateFormData({ 
                        targetAudience: formData.targetAudience 
                          ? `${formData.targetAudience}, ${audience}` 
                          : audience 
                      })}
                      className="text-left text-sm px-3 py-2 rounded-md bg-gray-50 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      + {audience}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Brand Style */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5 text-purple-600" />
                <span>Brand Style & Voice</span>
              </CardTitle>
              <CardDescription>
                Choose the style that best represents your brand
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4">
                {brandStyles.map((style) => (
                  <div
                    key={style.id}
                    onClick={() => selectBrandStyle(style.id)}
                    className={cn(
                      "cursor-pointer p-4 rounded-lg border-2 transition-all duration-200",
                      getColorClasses(style.color, isStyleSelected(style.id))
                    )}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{style.name}</h4>
                      <div className={cn(
                        "w-5 h-5 rounded-full border-2 transition-colors",
                        isStyleSelected(style.id)
                          ? "bg-blue-600 border-blue-600"
                          : "border-gray-300"
                      )}>
                        {isStyleSelected(style.id) && (
                          <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5" />
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{style.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {style.examples.map((example, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Preview */}
          {(formData.authorName || formData.brandStyle) && (
            <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
              <CardHeader>
                <CardTitle className="text-lg">Brand Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {formData.authorName && (
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Author</Label>
                      <p className="text-lg font-semibold text-gray-900">{formData.authorName}</p>
                    </div>
                  )}
                  {formData.brandName && (
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Brand</Label>
                      <p className="text-lg font-semibold text-gray-900">{formData.brandName}</p>
                    </div>
                  )}
                  {formData.brandStyle && (
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Style</Label>
                      <p className="text-lg font-semibold text-gray-900">
                        {brandStyles.find(s => s.id === formData.brandStyle)?.name}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
