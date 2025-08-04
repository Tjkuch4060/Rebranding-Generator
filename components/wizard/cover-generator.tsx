'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { 
  Image, RefreshCw, Download, Copy
} from "lucide-react"
import { WizardFormData } from "@/lib/types"

interface CoverGeneratorProps {
  formData: WizardFormData
}

interface GeneratedCover {
  id: number
  name: string
  style: string
  svg: string
  downloadUrl: string
}

export function CoverGenerator({ formData }: CoverGeneratorProps) {
  const [isGeneratingCovers, setIsGeneratingCovers] = useState(false)
  const [generatedCovers, setGeneratedCovers] = useState<GeneratedCover[]>([])
  const [showCoverModal, setShowCoverModal] = useState(false)
  const [copiedText, setCopiedText] = useState('')
  const [coverSettings, setCoverSettings] = useState({
    style: 'professional' as const,
    colorScheme: 'blue' as const,
    template: 'business' as const
  })

  const generateBookCovers = async () => {
    setIsGeneratingCovers(true)
    
    try {
      const requestData = {
        title: formData.plrTitle,
        subtitle: formData.plrDescription?.slice(0, 100), // Truncate for subtitle
        authorName: formData.authorName,
        niche: formData.plrNiche,
        style: coverSettings.style,
        colorScheme: coverSettings.colorScheme,
        template: coverSettings.template
      }

      console.log('Generating covers with:', requestData)

      const response = await fetch('/api/generate-cover', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData)
      })

      if (!response.ok) {
        throw new Error(`Cover generation failed: ${response.status}`)
      }

      const result = await response.json()
      console.log('Cover generation result:', result)

      if (result.success && result.covers) {
        setGeneratedCovers(result.covers)
        setShowCoverModal(true)
      } else {
        throw new Error('No covers returned from API')
      }
    } catch (error) {
      console.error('Cover generation error:', error)
      alert(`Cover generation failed: ${error.message}\n\nPlease try again or check your internet connection.`)
    } finally {
      setIsGeneratingCovers(false)
    }
  }

  const downloadCoverAsSVG = (cover: GeneratedCover) => {
    const blob = new Blob([cover.svg], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${formData.plrTitle || 'cover'}-${cover.name.replace(/\s+/g, '-').toLowerCase()}.svg`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <>
      {/* Cover Generation Section */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Image className="h-5 w-5 text-purple-600" />
            <span>Generate eBook Covers</span>
          </CardTitle>
          <CardDescription>
            Create professional book covers for your PLR content
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="style" className="text-sm font-medium">
                Cover Style
              </Label>
              <Select value={coverSettings.style} onValueChange={(value: any) => setCoverSettings(prev => ({ ...prev, style: value }))}>
                <SelectTrigger id="style">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="modern">Modern</SelectItem>
                  <SelectItem value="creative">Creative</SelectItem>
                  <SelectItem value="minimalist">Minimalist</SelectItem>
                  <SelectItem value="bold">Bold</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="colorScheme" className="text-sm font-medium">
                Color Scheme
              </Label>
              <Select value={coverSettings.colorScheme} onValueChange={(value: any) => setCoverSettings(prev => ({ ...prev, colorScheme: value }))}>
                <SelectTrigger id="colorScheme">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="blue">Blue</SelectItem>
                  <SelectItem value="green">Green</SelectItem>
                  <SelectItem value="purple">Purple</SelectItem>
                  <SelectItem value="orange">Orange</SelectItem>
                  <SelectItem value="red">Red</SelectItem>
                  <SelectItem value="neutral">Neutral</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="template" className="text-sm font-medium">
                Template
              </Label>
              <Select value={coverSettings.template} onValueChange={(value: any) => setCoverSettings(prev => ({ ...prev, template: value }))}>
                <SelectTrigger id="template">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="self-help">Self-Help</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="health">Health</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="creative">Creative</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="text-center">
            <Button 
              onClick={generateBookCovers}
              disabled={isGeneratingCovers || !formData.plrTitle || !formData.authorName}
              className="bg-purple-600 hover:bg-purple-700"
            >
              {isGeneratingCovers ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Generating Covers...
                </>
              ) : (
                <>
                  <Image className="mr-2 h-4 w-4" />
                  Generate Book Covers
                </>
              )}
            </Button>
            {(!formData.plrTitle || !formData.authorName) && (
              <p className="text-sm text-gray-500 mt-2">
                Please ensure you have entered a title and author name to generate covers
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Cover Generation Modal */}
      <Dialog open={showCoverModal} onOpenChange={setShowCoverModal}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Generated Book Covers</DialogTitle>
            <DialogDescription>
              Choose from these professionally designed covers for your eBook
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="h-[70vh] w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
              {generatedCovers.map((cover) => (
                <Card key={cover.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="aspect-[2/3] bg-gray-100 flex items-center justify-center">
                      <div 
                        dangerouslySetInnerHTML={{ __html: cover.svg }}
                        className="w-full h-full"
                        style={{ maxWidth: '300px', maxHeight: '450px' }}
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-lg mb-2">{cover.name}</h4>
                      <p className="text-sm text-gray-600 mb-4">{cover.style}</p>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          onClick={() => downloadCoverAsSVG(cover)}
                          className="flex-1"
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download SVG
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => {
                            // Copy SVG to clipboard
                            navigator.clipboard.writeText(cover.svg)
                            setCopiedText('Cover SVG copied!')
                            setTimeout(() => setCopiedText(''), 2000)
                          }}
                        >
                          <Copy className="mr-2 h-4 w-4" />
                          Copy SVG
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
          
          <div className="flex justify-between items-center pt-4 border-t">
            <p className="text-sm text-gray-600">
              {generatedCovers.length} covers generated
            </p>
            <div className="space-x-2">
              <Button variant="outline" onClick={() => setShowCoverModal(false)}>
                Close
              </Button>
              <Button onClick={generateBookCovers} disabled={isGeneratingCovers}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Generate New Covers
              </Button>
            </div>
          </div>

          {copiedText && (
            <div className="absolute top-4 right-4 bg-green-100 text-green-800 px-3 py-1 rounded-md text-sm">
              {copiedText}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
