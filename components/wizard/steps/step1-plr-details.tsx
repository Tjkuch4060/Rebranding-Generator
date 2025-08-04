
'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, X, CheckCircle, BookOpen } from "lucide-react"
import { WizardFormData } from "@/lib/types"

interface Step1PLRDetailsProps {
  formData: WizardFormData
  updateFormData: (data: Partial<WizardFormData>) => void
}

export function Step1PLRDetails({ formData, updateFormData }: Step1PLRDetailsProps) {
  const [isDragOver, setIsDragOver] = useState(false)

  const handleFileUpload = (file: File) => {
    updateFormData({ 
      plrFile: file,
      projectTitle: formData.projectTitle || file.name.replace(/\.[^/.]+$/, "")
    })
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileUpload(files[0])
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFileUpload(files[0])
    }
  }

  const removeFile = () => {
    updateFormData({ plrFile: null })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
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
                Upload your PLR files for analysis (PDF, DOCX, TXT supported)
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!formData.plrFile ? (
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    isDragOver
                      ? 'border-blue-400 bg-blue-50'
                      : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    Drop your PLR files here
                  </p>
                  <p className="text-gray-500 mb-4">
                    or click to browse
                  </p>
                  <input
                    type="file"
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileInputChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <Button asChild variant="outline" className="border-blue-200 hover:bg-blue-50">
                    <label htmlFor="file-upload" className="cursor-pointer">
                      Select Files
                    </label>
                  </Button>
                  <p className="text-xs text-gray-400 mt-3">
                    Supports PDF, DOCX, TXT files up to 10MB
                  </p>
                </div>
              ) : (
                <div className="border rounded-lg p-4 bg-green-50 border-green-200">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {formData.plrFile.name}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={removeFile}
                          className="text-gray-400 hover:text-red-500 flex-shrink-0"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <p className="text-xs text-gray-500">
                          {formatFileSize(formData.plrFile.size)}
                        </p>
                        <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Ready
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              )}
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
