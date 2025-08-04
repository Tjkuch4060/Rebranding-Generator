
'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen } from "lucide-react"
import { WizardFormData } from "@/lib/types"
import { FileUpload } from "@/components/ui/file-upload"

interface Step1PLRDetailsProps {
  formData: WizardFormData
  updateFormData: (data: Partial<WizardFormData>) => void
}

export function Step1PLRDetails({ formData, updateFormData }: Step1PLRDetailsProps) {
  const handleFileSelect = (file: File | null) => {
    updateFormData({ 
      plrFile: file,
      projectTitle: (file && !formData.projectTitle) ? file.name.replace(/\.[^/.]+$/, "") : formData.projectTitle
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <BookOpen className="h-8 w-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">PLR Content Details</h2>
        <p className="text-gray-600">
          Tell us about your PLR content so we can analyze and optimize it for your target platforms
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Basic Details */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
              <CardDescription>
                Provide the key details about your PLR content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="projectTitle" className="text-sm font-medium">
                  Project Title *
                </Label>
                <Input
                  id="projectTitle"
                  value={formData.projectTitle}
                  onChange={(e) => updateFormData({ projectTitle: e.target.value })}
                  placeholder="e.g., Digital Marketing Mastery eBook"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="plrTitle" className="text-sm font-medium">
                  Original PLR Title *
                </Label>
                <Input
                  id="plrTitle"
                  value={formData.plrTitle}
                  onChange={(e) => updateFormData({ plrTitle: e.target.value })}
                  placeholder="e.g., The Complete Guide to Online Marketing"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="plrNiche" className="text-sm font-medium">
                  Content Niche *
                </Label>
                <Input
                  id="plrNiche"
                  value={formData.plrNiche}
                  onChange={(e) => updateFormData({ plrNiche: e.target.value })}
                  placeholder="e.g., Digital Marketing, Self-Help, Cooking"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="plrDescription" className="text-sm font-medium">
                  Content Description *
                </Label>
                <Textarea
                  id="plrDescription"
                  value={formData.plrDescription}
                  onChange={(e) => updateFormData({ plrDescription: e.target.value })}
                  placeholder="Describe what your PLR content covers, main topics, target audience, etc."
                  className="mt-1 min-h-24"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - File Upload */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Upload PLR Content</CardTitle>
              <CardDescription>
                Upload your PLR files for analysis (PDF, DOCX, TXT, RTF supported)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FileUpload
                onFileSelect={handleFileSelect}
                currentFile={formData.plrFile}
                acceptedTypes={['.pdf', '.doc', '.docx', '.txt', '.rtf']}
                maxSize={10}
              />
            </CardContent>
          </Card>

          {/* Content Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Content Summary</CardTitle>
              <CardDescription>
                Optional: Provide additional context about your PLR content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={formData.plrContentSummary}
                onChange={(e) => updateFormData({ plrContentSummary: e.target.value })}
                placeholder="Key points, unique selling propositions, special features..."
                className="min-h-24"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
