
'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  CheckCircle, Sparkles, Download, Eye, 
  BookOpen, ShoppingBag, User, Target, Palette, Star, Copy
} from "lucide-react"
import { WizardFormData } from "@/lib/types"
import { exportContent } from "@/lib/export-utils"
import { CoverGenerator } from "../cover-generator"
import { GoogleDocsUploader } from "../google-docs-uploader"
import ContentAnalytics from '@/components/analytics/ContentAnalytics'
import ContentHistory from '@/components/content/ContentHistory'

interface Step5ReviewGenerateProps {
  formData: WizardFormData
  updateFormData: (data: Partial<WizardFormData>) => void
}

export function Step5ReviewGenerate({ formData, updateFormData }: Step5ReviewGenerateProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [isGenerated, setIsGenerated] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [copiedText, setCopiedText] = useState('')

  const startGeneration = async () => {
    setIsGenerating(true)
    setGenerationProgress(0)

    // Simulate progress
    const progressInterval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 95) {
          clearInterval(progressInterval)
          return 95
        }
        return prev + 3
      })
    }, 150)

    try {
      console.log('Starting content generation with formData:', formData)
      
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      console.log('API response status:', response.status)
      
      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`)
      }

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let partialRead = ''
      let buffer = ''

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          partialRead += decoder.decode(value, { stream: true })
          let lines = partialRead.split('\n')
          partialRead = lines.pop() || ''

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6).trim()
              console.log('Received data:', data)
              
              if (data === '[DONE]') {
                console.log('Stream completed')
                clearInterval(progressInterval)
                setGenerationProgress(100)
                setIsGenerating(false)
                setIsGenerated(true)
                return
              }
              
              try {
                const parsed = JSON.parse(data)
                console.log('Parsed data:', parsed)
                
                if (parsed.status === 'completed' && parsed.result) {
                  console.log('Content generation completed:', parsed.result)
                  updateFormData({ generatedContent: parsed.result })
                  clearInterval(progressInterval)
                  setGenerationProgress(100)
                  setIsGenerating(false)
                  setIsGenerated(true)
                  return
                }
                
                if (parsed.status === 'error') {
                  throw new Error(parsed.message || 'Content generation failed')
                }
              } catch (parseError) {
                console.log('JSON parse error (this is normal for streaming):', parseError)
                // Continue processing - this is normal for streaming responses
              }
            }
          }
        }
      }
      
      // If we get here, something went wrong
      throw new Error('Stream ended without completion')
      
    } catch (error) {
      console.error('Generation error:', error)
      clearInterval(progressInterval)
      setIsGenerating(false)
      
      // Show error message and suggest using mock content
      alert(`Content generation failed: ${error.message}\n\nPlease try using the "Generate Mock Content" button instead, or check your internet connection and API configuration.`)
    }
  }

  const getPlatformName = (platformId: string) => {
    const platforms = {
      'amazon_kdp': 'Amazon KDP',
      'etsy': 'Etsy'
    }
    return platforms[platformId as keyof typeof platforms] || platformId
  }

  const getPlatformIcon = (platformId: string) => {
    if (platformId === 'amazon_kdp') return '📚'
    if (platformId === 'etsy') return '🎨'
    return '📱'
  }

  const handleCopyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedText(text)
      setTimeout(() => setCopiedText(''), 2000)
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  const handleDownloadPackage = async () => {
    if (!formData.generatedContent) {
      console.error('No generated content available')
      alert('No generated content available. Please generate content first.')
      return
    }
    
    try {
      console.log('Starting export with formData:', formData)
      await exportContent(formData)
      console.log('Export completed successfully')
    } catch (error) {
      console.error('Export failed:', error)
      
      // Fallback: try simple download method
      try {
        console.log('Attempting fallback download method...')
        const simpleContent = createSimpleExport(formData)
        downloadAsFile(simpleContent, `${formData.plrTitle || 'PLR-Content'}-export.txt`)
        console.log('Fallback download successful')
      } catch (fallbackError) {
        console.error('Fallback download also failed:', fallbackError)
        alert('Download failed. Please check the console for details or try refreshing the page.')
      }
    }
  }

  const createSimpleExport = (data: WizardFormData) => {
    const content = data.generatedContent!
    let text = `PLR REBRANDING GENERATOR - EXPORT\n`
    text += `Generated on: ${new Date().toLocaleDateString()}\n`
    text += `Project: ${data.plrTitle}\n\n`
    
    if (data.targetPlatforms.includes('amazon_kdp') && content.amazonKdp) {
      text += `AMAZON KDP CONTENT:\n`
      text += `===================\n\n`
      content.amazonKdp.titles?.forEach((titleObj, i) => {
        text += `Title ${i + 1}: ${titleObj.title}\n`
        if (titleObj.subtitle) text += `Subtitle: ${titleObj.subtitle}\n`
        text += `\n`
      })
      content.amazonKdp.descriptions?.forEach((desc, i) => {
        text += `Description ${i + 1}:\n${desc}\n\n`
      })
    }
    
    if (data.targetPlatforms.includes('etsy') && content.etsy) {
      text += `ETSY CONTENT:\n`
      text += `=============\n\n`
      content.etsy.titles?.forEach((titleObj, i) => {
        text += `Title ${i + 1}: ${titleObj.title}\n`
      })
      text += `\n`
      content.etsy.descriptions?.forEach((desc, i) => {
        text += `Description ${i + 1}:\n${desc}\n\n`
      })
    }
    
    return text
  }

  const downloadAsFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handlePreviewContent = () => {
    setShowPreview(true)
  }

  const generateMockContent = () => {
    console.log('Generating mock content for testing...')
    
    const mockContent = {
      amazonKdp: {
        titles: [
          {
            title: "Complete Guide to PLR Content Success",
            subtitle: "Transform Private Label Rights into Profitable Digital Products",
            keywords: ["PLR", "private label rights", "digital products", "make money online", "passive income"],
            score: 95
          },
          {
            title: "PLR Mastery Blueprint",
            subtitle: "Step-by-Step System for Creating Bestselling eBooks",
            keywords: ["PLR mastery", "ebook creation", "bestseller", "content marketing"],
            score: 92
          },
          {
            title: "Private Label Rights Empire",
            subtitle: "Build Your Digital Product Business from Scratch",
            keywords: ["digital empire", "online business", "PLR business", "entrepreneur"],
            score: 88
          },
          {
            title: "PLR Content Revolution",
            subtitle: "Modern Strategies for Maximum Profit",
            keywords: ["content strategy", "profit maximization", "PLR revolution"],
            score: 90
          },
          {
            title: "Ultimate PLR Transformation",
            subtitle: "Convert Rights into Recurring Revenue Streams",
            keywords: ["recurring revenue", "PLR transformation", "passive income streams"],
            score: 94
          }
        ],
        descriptions: [
          "Discover the secret to transforming ordinary PLR content into extraordinary digital products that sell like hotcakes! This comprehensive guide reveals proven strategies used by successful entrepreneurs to generate consistent income from private label rights content. Learn how to identify high-quality PLR, customize it for maximum impact, and create products that stand out in crowded marketplaces.",
          "Are you ready to unlock the hidden potential of PLR content? This step-by-step blueprint shows you exactly how to take basic private label rights materials and turn them into profitable digital products. From content analysis to market positioning, you'll master every aspect of the PLR transformation process.",
          "Transform your approach to PLR content with this revolutionary guide that combines traditional wisdom with cutting-edge digital marketing strategies. Perfect for entrepreneurs, content creators, and anyone looking to build a sustainable online business using private label rights content."
        ],
        categories: [
          "Business & Money > Marketing & Sales > Marketing",
          "Business & Money > Entrepreneurship & Small Business > Starting a Business",
          "Self-Help > Success",
          "Computers & Technology > Internet & Social Media > Online Marketing"
        ],
        keywords: ["PLR", "private label rights", "digital products", "make money online", "passive income", "ebook creation", "content marketing", "online business", "entrepreneur", "recurring revenue"]
      },
      etsy: {
        titles: [
          {
            title: "PLR Content Transformation Guide - Digital Marketing eBook Bundle - Instant Download",
            keywords: ["PLR", "digital marketing", "ebook bundle", "business guide", "instant download"],
            score: 96
          },
          {
            title: "Private Label Rights Mastery Course - Online Business Training - Digital Product Creation",
            keywords: ["PLR mastery", "online business", "digital course", "training materials", "entrepreneurship"],
            score: 93
          },
          {
            title: "Complete PLR Business System - Make Money Online Guide - Digital Entrepreneur Toolkit",
            keywords: ["PLR business", "make money online", "entrepreneur toolkit", "digital business"],
            score: 91
          },
          {
            title: "PLR Content Empire Builder - Passive Income Strategies - Digital Product Blueprint",
            keywords: ["PLR empire", "passive income", "digital blueprint", "content strategies"],
            score: 89
          },
          {
            title: "Ultimate PLR Profit System - Digital Marketing Bundle - Online Business Starter Pack",
            keywords: ["PLR profit", "digital marketing bundle", "business starter", "online success"],
            score: 94
          }
        ],
        descriptions: [
          "🚀 TRANSFORM YOUR PLR CONTENT INTO PROFIT! 🚀\n\nThis comprehensive digital guide reveals the secrets to turning Private Label Rights content into a thriving online business. Perfect for entrepreneurs, marketers, and anyone looking to create passive income streams.\n\n✨ WHAT YOU'LL GET:\n• Step-by-step PLR transformation strategies\n• Market research and niche selection guide\n• Content customization techniques\n• Platform-specific optimization tips\n• Legal compliance checklist\n\n📱 INSTANT DOWNLOAD - Start building your PLR empire today!",
          "💎 MASTER THE ART OF PLR CONTENT CREATION! 💎\n\nUnlock the potential of Private Label Rights content with this comprehensive business guide. Learn proven strategies used by successful digital entrepreneurs to generate consistent online income.\n\n🎯 PERFECT FOR:\n• New entrepreneurs\n• Content creators\n• Digital marketers\n• Online business owners\n• Anyone seeking passive income\n\n📚 BONUS: Includes templates, checklists, and action plans!\n\n⚡ DIGITAL DOWNLOAD - Get instant access after purchase!"
        ],
        tags: ["PLR", "private label rights", "digital marketing", "make money online", "passive income", "ebook", "online business", "entrepreneur", "digital products", "instant download", "business guide", "marketing strategy", "content creation"],
        targetAudience: ["Aspiring entrepreneurs", "Digital marketers", "Content creators", "Online business owners", "People seeking passive income", "Small business owners"]
      },
      marketing: {
        socialMediaPosts: [
          "🔥 Ready to turn PLR content into PROFIT? Our new guide reveals the exact strategies successful entrepreneurs use to generate passive income from private label rights! Link in bio 👆 #PLR #PassiveIncome #DigitalProducts #Entrepreneur",
          "💡 Stop struggling with content creation! Learn how to transform existing PLR materials into bestselling digital products that sell on autopilot. Get the complete system now! 🚀 #PLRMastery #OnlineBusiness #DigitalMarketing",
          "✨ From PLR to PROFIT in 30 days! Discover the step-by-step blueprint that's helping everyday people build successful online businesses using private label rights content. #PLRSuccess #MakeMoneyOnline #DigitalEntrepreneur"
        ],
        emailTemplates: [
          "Subject: The PLR Secret That's Making People Rich (Not Clickbait!)\n\nHi [Name],\n\nI discovered something amazing about PLR content that most people completely miss...\n\nWhile everyone else is trying to create content from scratch, smart entrepreneurs are using a simple system to transform existing PLR materials into profitable digital products.\n\nHere's what makes this different:\n\n✅ No writing from scratch required\n✅ Proven market demand already exists\n✅ Can be set up in days, not months\n✅ Creates genuine passive income streams\n\nI've put together a comprehensive guide that reveals exactly how this works, including the specific steps, tools, and strategies you need.\n\n[GET THE COMPLETE SYSTEM HERE]\n\nThis isn't theory - it's a proven system that real people are using to build sustainable online businesses.\n\nBest regards,\n[Your Name]",
          "Subject: Your PLR Content is Worth More Than You Think\n\nHi [Name],\n\nDid you know that the PLR content sitting on your hard drive could be your ticket to financial freedom?\n\nMost people buy PLR and never do anything with it. But what if I told you there's a systematic way to transform that content into products that sell consistently?\n\nI'm talking about:\n\n→ Turning a $7 PLR package into a $497 product\n→ Creating multiple income streams from single PLR items\n→ Building an automated business that works while you sleep\n\nThe difference between success and failure isn't the PLR itself - it's knowing how to transform it properly.\n\n[LEARN THE TRANSFORMATION SYSTEM]\n\nStop letting valuable content collect digital dust. Start building your PLR empire today!\n\n[Your Name]"
        ],
        productDescriptions: [
          "Unlock the Hidden Potential of PLR Content with Our Comprehensive Transformation System! This complete guide teaches you how to take ordinary Private Label Rights materials and turn them into extraordinary digital products that generate consistent revenue. Perfect for entrepreneurs, marketers, and anyone looking to build a sustainable online business without starting from scratch.",
          "Transform Your PLR Content Into Profit-Generating Digital Products! Our step-by-step system reveals the exact strategies successful online entrepreneurs use to create bestselling products from PLR materials. Includes market research techniques, content optimization strategies, platform-specific guidelines, and legal compliance checklists. Start building your digital product empire today!"
        ]
      }
    }

    // Update form data with mock content
    updateFormData({ generatedContent: mockContent })
    setIsGenerated(true)
    
    alert('Mock content generated successfully! You can now preview and download the content.')
    console.log('Mock content generated and saved to form data')
  }

  const handleTestDownload = () => {
    // Create mock data to test download functionality
    const mockFormData = {
      ...formData,
      plrTitle: "Test PLR Content",
      plrDescription: "Test description",
      plrNiche: "Test niche",
      authorName: "Test Author",
      brandName: "Test Brand",
      targetAudience: "Test audience",
      brandStyle: "Professional",
      targetPlatforms: ["amazon_kdp", "etsy"],
      generatedContent: {
        amazonKdp: {
          titles: [
            {
              title: "Test Amazon KDP Title",
              subtitle: "Test Subtitle",
              keywords: ["test", "keyword", "amazon"],
              score: 95
            }
          ],
          descriptions: [
            "This is a test Amazon KDP description for testing download functionality."
          ],
          categories: ["Test Category"],
          keywords: ["test", "keywords"]
        },
        etsy: {
          titles: [
            {
              title: "Test Etsy Title",
              keywords: ["etsy", "test"],
              score: 92
            }
          ],
          descriptions: [
            "This is a test Etsy description for testing download functionality."
          ],
          tags: ["test", "etsy", "download"],
          targetAudience: ["test audience"]
        },
        marketing: {
          socialMediaPosts: [
            "Test social media post for download testing."
          ],
          emailTemplates: [
            "Test email template for download testing."
          ],
          productDescriptions: [
            "Test product description for download testing."
          ]
        }
      }
    }

    console.log('Testing download with mock data...')
    try {
      const simpleContent = createSimpleExport(mockFormData)
      downloadAsFile(simpleContent, `test-download-${Date.now()}.txt`)
      console.log('Test download successful')
      alert('Test download initiated! Check your downloads folder.')
    } catch (error) {
      console.error('Test download failed:', error)
      alert('Test download failed: ' + (error instanceof Error ? error.message : String(error)))
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Sparkles className="h-8 w-8 text-indigo-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Generate</h2>
        <p className="text-gray-600">
          Review your project details and generate professional, platform-optimized content
        </p>
      </div>

      {!isGenerated && !isGenerating && (
        <div className="space-y-6">
          {/* Project Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-blue-600" />
                <span>Project Summary</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">PLR Content Details</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="text-gray-600">Title:</span> {formData.plrTitle}</div>
                    <div><span className="text-gray-600">Niche:</span> {formData.plrNiche}</div>
                    {formData.plrFile && (
                      <div><span className="text-gray-600">File:</span> {formData.plrFile.name}</div>
                    )}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Target Platforms</h4>
                  <div className="flex flex-wrap gap-2">
                    {formData.targetPlatforms.map((platform) => (
                      <Badge key={platform} variant="secondary" className="bg-blue-100 text-blue-700">
                        {getPlatformIcon(platform)} {getPlatformName(platform)}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Author Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="text-gray-600">Author:</span> {formData.authorName}</div>
                    {formData.brandName && (
                      <div><span className="text-gray-600">Brand:</span> {formData.brandName}</div>
                    )}
                    {formData.brandStyle && (
                      <div><span className="text-gray-600">Style:</span> {formData.brandStyle}</div>
                    )}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Target Audience</h4>
                  <p className="text-sm text-gray-600 line-clamp-3">
                    {formData.targetAudience}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What Will Be Generated */}
          <Card>
            <CardHeader>
              <CardTitle>What We'll Generate for You</CardTitle>
              <CardDescription>
                Platform-specific content optimized for maximum impact
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {formData.targetPlatforms.includes('amazon_kdp') && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900 flex items-center space-x-2">
                      <span>📚</span>
                      <span>Amazon KDP Package</span>
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>5 optimized book titles with subtitles</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Professional book descriptions</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Keyword research and suggestions</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Category recommendations</span>
                      </li>
                    </ul>
                  </div>
                )}

                {formData.targetPlatforms.includes('etsy') && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900 flex items-center space-x-2">
                      <span>🎨</span>
                      <span>Etsy Package</span>
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>5 SEO-optimized listing titles</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Compelling product descriptions</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Strategic tags (13 maximum)</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Target audience insights</span>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
              
              <Separator className="my-6" />
              
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Bonus Marketing Materials</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Social media templates</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Email marketing copy</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Compliance checklist</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Generate Button */}
          <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
            <CardContent className="p-8 text-center">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">
                  Ready to Transform Your PLR Content?
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  Click below to generate professional, platform-optimized content for your digital products.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                  <Button
                    onClick={startGeneration}
                    size="lg"
                    className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3"
                  >
                    <Sparkles className="mr-2 h-5 w-5" />
                    Generate Content Now
                  </Button>
                  <Button
                    onClick={generateMockContent}
                    variant="outline"
                    size="lg"
                    className="border-indigo-200 hover:bg-indigo-50 px-8 py-3"
                  >
                    <Sparkles className="mr-2 h-5 w-5" />
                    Generate Mock Content (Testing)
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {isGenerating && (
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto animate-pulse">
              <Sparkles className="h-8 w-8 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Generating Your Content...</h3>
              <p className="text-gray-600 mb-4">
                Creating platform-optimized titles, descriptions, and marketing materials
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2 max-w-sm mx-auto">
                <div 
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${generationProgress}%` }}
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">{generationProgress}% complete</p>
            </div>
          </CardContent>
        </Card>
      )}

      {isGenerated && (
        <div className="space-y-6">
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Content Generated Successfully!
              </h3>
              <p className="text-gray-600 mb-4">
                Your professional, platform-optimized content is ready for review and download.
              </p>
              <div className="flex items-center justify-center space-x-4">
                <Button 
                  variant="outline" 
                  className="border-green-200 hover:bg-green-50"
                  onClick={handlePreviewContent}
                  disabled={!formData.generatedContent}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  Preview Content
                </Button>
                <Button 
                  className="bg-green-600 hover:bg-green-700"
                  onClick={handleDownloadPackage}
                  disabled={!formData.generatedContent}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Package
                </Button>
                <Button 
                  variant="outline"
                  className="bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
                  onClick={handleTestDownload}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Test Download
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Content Analytics Section */}
          <ContentAnalytics 
            content={
              formData.generatedContent && formData.targetPlatforms?.[0] && formData.generatedContent[formData.targetPlatforms[0]]
                ? Object.values(formData.generatedContent[formData.targetPlatforms[0]]).join('\n\n')
                : ''
            } 
            platform={formData.targetPlatforms?.[0]} 
          />

          {/* Content History Section */}
          <ContentHistory currentContent={formData.generatedContent} currentPlatform={formData.targetPlatforms?.[0]} />

          {/* Google Docs Upload Section */}
          <GoogleDocsUploader formData={formData} />

          {/* Cover Generation Section */}
          <CoverGenerator formData={formData} />
        </div>
      )}

      {/* Preview Modal */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Generated Content Preview</DialogTitle>
            <DialogDescription>
              Review your platform-optimized content before downloading
            </DialogDescription>
          </DialogHeader>
          
          {formData.generatedContent && (
            <Tabs defaultValue={formData.targetPlatforms[0]} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                {formData.targetPlatforms.includes('amazon_kdp') && (
                  <TabsTrigger value="amazon_kdp">📚 Amazon KDP</TabsTrigger>
                )}
                {formData.targetPlatforms.includes('etsy') && (
                  <TabsTrigger value="etsy">🎨 Etsy</TabsTrigger>
                )}
                <TabsTrigger value="marketing">📱 Marketing</TabsTrigger>
              </TabsList>
              
              <ScrollArea className="h-[500px] w-full">
                {formData.targetPlatforms.includes('amazon_kdp') && (
                  <TabsContent value="amazon_kdp" className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-3">Book Titles</h3>
                      {formData.generatedContent.amazonKdp?.titles?.map((titleObj, index) => (
                        <Card key={index} className="mb-3">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900">{titleObj.title}</h4>
                                {titleObj.subtitle && (
                                  <p className="text-gray-600 text-sm mt-1">{titleObj.subtitle}</p>
                                )}
                                <div className="flex items-center space-x-2 mt-2">
                                  <Star className="h-4 w-4 text-yellow-500" />
                                  <span className="text-sm text-gray-600">Score: {titleObj.score}/100</span>
                                </div>
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {titleObj.keywords?.map((keyword, kidx) => (
                                    <Badge key={kidx} variant="secondary" className="text-xs">
                                      {keyword}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleCopyText(titleObj.title + (titleObj.subtitle ? ': ' + titleObj.subtitle : ''))}
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-lg mb-3">Book Descriptions</h3>
                      {formData.generatedContent.amazonKdp?.descriptions?.map((desc, index) => (
                        <Card key={index} className="mb-3">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <p className="text-gray-700 text-sm leading-relaxed flex-1">{desc}</p>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleCopyText(desc)}
                                className="ml-2"
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-lg mb-3">Recommended Categories</h3>
                      <div className="flex flex-wrap gap-2">
                        {formData.generatedContent.amazonKdp?.categories?.map((category, index) => (
                          <Badge key={index} variant="outline" className="p-2">
                            {category}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                )}
                
                {formData.targetPlatforms.includes('etsy') && (
                  <TabsContent value="etsy" className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-3">Listing Titles</h3>
                      {formData.generatedContent.etsy?.titles?.map((titleObj, index) => (
                        <Card key={index} className="mb-3">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900">{titleObj.title}</h4>
                                <div className="flex items-center space-x-2 mt-2">
                                  <Star className="h-4 w-4 text-yellow-500" />
                                  <span className="text-sm text-gray-600">Score: {titleObj.score}/100</span>
                                </div>
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {titleObj.keywords?.map((keyword, kidx) => (
                                    <Badge key={kidx} variant="secondary" className="text-xs">
                                      {keyword}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleCopyText(titleObj.title)}
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-lg mb-3">Product Descriptions</h3>
                      {formData.generatedContent.etsy?.descriptions?.map((desc, index) => (
                        <Card key={index} className="mb-3">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <p className="text-gray-700 text-sm leading-relaxed flex-1">{desc}</p>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleCopyText(desc)}
                                className="ml-2"
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-lg mb-3">SEO Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {formData.generatedContent.etsy?.tags?.map((tag, index) => (
                          <Badge key={index} variant="outline" className="p-2">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                )}
                
                <TabsContent value="marketing" className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Social Media Posts</h3>
                    {formData.generatedContent.marketing?.socialMediaPosts?.map((post, index) => (
                      <Card key={index} className="mb-3">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <p className="text-gray-700 text-sm leading-relaxed flex-1">{post}</p>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleCopyText(post)}
                              className="ml-2"
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Email Templates</h3>
                    {formData.generatedContent.marketing?.emailTemplates?.map((template, index) => (
                      <Card key={index} className="mb-3">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <p className="text-gray-700 text-sm leading-relaxed flex-1">{template}</p>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleCopyText(template)}
                              className="ml-2"
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </ScrollArea>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
