'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { 
  FileText, Upload, ExternalLink, CheckCircle, AlertCircle, Loader2
} from "lucide-react"
import { WizardFormData } from "@/lib/types"
import { googleDriveUploader } from "@/lib/google-drive"

interface GoogleDocsUploaderProps {
  formData: WizardFormData
}

export function GoogleDocsUploader({ formData }: GoogleDocsUploaderProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadedDocUrl, setUploadedDocUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showSetupInfo, setShowSetupInfo] = useState(false)

  const handleUploadToGoogleDocs = async () => {
    if (!formData.generatedContent) {
      setError('No generated content available to upload')
      return
    }

    setIsUploading(true)
    setError(null)
    setUploadedDocUrl(null)

    try {
      const docUrl = await googleDriveUploader.uploadAsGoogleDoc(formData)
      setUploadedDocUrl(docUrl)
      console.log('Document uploaded successfully:', docUrl)
    } catch (error) {
      console.error('Upload to Google Docs failed:', error)
      
      if (error.message.includes('credentials not configured')) {
        setShowSetupInfo(true)
        setError('Google API credentials are not configured. Please see setup instructions below.')
      } else if (error.message.includes('Authentication failed')) {
        setError('Google authentication failed. Please try again and make sure to allow the required permissions.')
      } else {
        setError(`Upload failed: ${error.message}`)
      }
    } finally {
      setIsUploading(false)
    }
  }

  const getDocumentSummary = () => {
    const content = formData.generatedContent!
    let sections = []
    
    if (formData.targetPlatforms.includes('amazon_kdp') && content.amazonKdp) {
      sections.push(`Amazon KDP (${content.amazonKdp.titles?.length || 0} titles, ${content.amazonKdp.descriptions?.length || 0} descriptions)`)
    }
    
    if (formData.targetPlatforms.includes('etsy') && content.etsy) {
      sections.push(`Etsy (${content.etsy.titles?.length || 0} titles, ${content.etsy.descriptions?.length || 0} descriptions)`)
    }
    
    if (content.marketing) {
      const marketingCount = (content.marketing.socialMediaPosts?.length || 0) + 
                           (content.marketing.emailTemplates?.length || 0) + 
                           (content.marketing.productDescriptions?.length || 0)
      sections.push(`Marketing Materials (${marketingCount} items)`)
    }
    
    return sections
  }

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-blue-600" />
          <span>Upload to Google Docs</span>
        </CardTitle>
        <CardDescription>
          Create a Google Doc with all your generated content for easy editing and collaboration
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Document Preview */}
        <div className="bg-white rounded-lg p-4 border">
          <h4 className="font-medium text-gray-900 mb-2">Document Preview</h4>
          <div className="space-y-2 text-sm text-gray-600">
            <div><strong>Title:</strong> {formData.plrTitle || 'PLR Content'} - Generated Content</div>
            <div><strong>Content Sections:</strong></div>
            <div className="flex flex-wrap gap-1 ml-4">
              {getDocumentSummary().map((section, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {section}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Success Display */}
        {uploadedDocUrl && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              <div className="flex items-center justify-between">
                <span>Document uploaded successfully to Google Docs!</span>
                <Button
                  size="sm"
                  variant="outline"
                  className="ml-2 border-green-300 text-green-700 hover:bg-green-100"
                  onClick={() => window.open(uploadedDocUrl, '_blank')}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Open Document
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        )}

        {/* Setup Instructions */}
        {showSetupInfo && (
          <Alert className="border-yellow-200 bg-yellow-50">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              <div className="space-y-2">
                <p><strong>Google API Setup Required:</strong></p>
                <ol className="list-decimal list-inside space-y-1 text-sm">
                  <li>Create a project in the <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Google Cloud Console</a></li>
                  <li>Enable the Google Drive API</li>
                  <li>Create credentials (OAuth 2.0 Client ID)</li>
                  <li>Add your domain to authorized origins</li>
                  <li>Set environment variables:
                    <code className="block bg-gray-100 p-2 mt-1 text-xs">
                      NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_client_id<br/>
                      NEXT_PUBLIC_GOOGLE_API_KEY=your_api_key
                    </code>
                  </li>
                </ol>
              </div>
            </AlertDescription>
          </Alert>
        )}

        {/* Upload Button */}
        <div className="text-center">
          <Button
            onClick={handleUploadToGoogleDocs}
            disabled={isUploading || !formData.generatedContent}
            className="bg-blue-600 hover:bg-blue-700"
            size="lg"
          >
            {isUploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading to Google Docs...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Upload to Google Docs
              </>
            )}
          </Button>
          
          {!formData.generatedContent && (
            <p className="text-sm text-gray-500 mt-2">
              Generate content first to enable Google Docs upload
            </p>
          )}
        </div>

        {/* Features List */}
        <div className="bg-white rounded-lg p-4 border">
          <h4 className="font-medium text-gray-900 mb-3">What you'll get:</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Formatted Google Doc with all generated content</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Organized sections for easy navigation</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Editable format for customization</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Shareable link for collaboration</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>Automatic backup in your Google Drive</span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
