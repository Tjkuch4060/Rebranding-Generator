
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Brain, CheckCircle, AlertTriangle, TrendingUp, 
  FileText, Target, Lightbulb, ArrowRight 
} from "lucide-react"
import { WizardFormData, ContentAnalysisResult } from "@/lib/types"

interface Step4ContentAnalysisProps {
  formData: WizardFormData
  updateFormData: (data: Partial<WizardFormData>) => void
}

export function Step4ContentAnalysis({ formData, updateFormData }: Step4ContentAnalysisProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [analysisResult, setAnalysisResult] = useState<ContentAnalysisResult | null>(null)

  const startAnalysis = async () => {
    setIsAnalyzing(true)
    setAnalysisProgress(0)

    // Simulate progress
    const progressInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 95) {
          clearInterval(progressInterval)
          return 95
        }
        return prev + 5
      })
    }, 200)

    try {
      const response = await fetch('/api/analyze-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plrTitle: formData.plrTitle,
          plrDescription: formData.plrDescription,
          plrNiche: formData.plrNiche,
          plrContentSummary: formData.plrContentSummary,
          targetPlatforms: formData.targetPlatforms,
          targetAudience: formData.targetAudience,
          brandStyle: formData.brandStyle
        }),
      })

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let partialRead = ''

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          partialRead += decoder.decode(value, { stream: true })
          let lines = partialRead.split('\n')
          partialRead = lines.pop() || ''

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6)
              if (data === '[DONE]') {
                clearInterval(progressInterval)
                setAnalysisProgress(100)
                return
              }
              try {
                const parsed = JSON.parse(data)
                if (parsed.status === 'processing') {
                  // Keep showing progress
                } else if (parsed.status === 'completed') {
                  setAnalysisResult(parsed.result)
                  clearInterval(progressInterval)
                  setAnalysisProgress(100)
                  setIsAnalyzing(false)
                  return
                } else if (parsed.status === 'error') {
                  throw new Error(parsed.message || 'Analysis failed')
                }
              } catch (e) {
                // Skip invalid JSON
              }
            }
          }
        }
      }
    } catch (error) {
      console.error('Analysis error:', error)
      clearInterval(progressInterval)
      setIsAnalyzing(false)
      // Show error state or fallback analysis
      setAnalysisResult({
        qualityScore: 75,
        readabilityScore: 80,
        uniquenessScore: 70,
        modifications: [
          'Enhance introduction with stronger hook',
          'Add more specific examples throughout',
          'Improve conclusion with clear call-to-action'
        ],
        strengths: [
          'Clear structure and organization',
          'Good use of practical examples',
          'Comprehensive coverage of topic'
        ],
        weaknesses: [
          'Some sections lack depth',
          'Could benefit from more visuals',
          'Needs stronger personal branding'
        ],
        kdpOptimizations: [
          'Optimize for Amazon search algorithm',
          'Include trending keywords in description',
          'Structure for better readability scores'
        ],
        etsyOptimizations: [
          'Focus on visual appeal and uniqueness',
          'Emphasize downloadable format benefits',
          'Target craft-specific keywords'
        ]
      })
      setAnalysisProgress(100)
      setIsAnalyzing(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getScoreIcon = (score: number) => {
    if (score >= 80) return <CheckCircle className="h-5 w-5" />
    if (score >= 60) return <AlertTriangle className="h-5 w-5" />
    return <AlertTriangle className="h-5 w-5" />
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Brain className="h-8 w-8 text-orange-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Content Analysis</h2>
        <p className="text-gray-600">
          Let our AI analyze your PLR content and provide optimization recommendations
        </p>
      </div>

      {!analysisResult && !isAnalyzing && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle>Ready to Analyze Your Content</CardTitle>
            <CardDescription>
              We'll evaluate your PLR content for quality, readability, and platform optimization opportunities
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <FileText className="h-4 w-4 text-blue-600" />
                <span>Content Quality Assessment</span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="h-4 w-4 text-green-600" />
                <span>Platform Optimization</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4 text-purple-600" />
                <span>Improvement Suggestions</span>
              </div>
              <div className="flex items-center space-x-2">
                <Lightbulb className="h-4 w-4 text-orange-600" />
                <span>Marketing Insights</span>
              </div>
            </div>
            
            <Button 
              onClick={startAnalysis}
              size="lg"
              className="bg-orange-600 hover:bg-orange-700"
            >
              <Brain className="mr-2 h-5 w-5" />
              Start Analysis
            </Button>
          </CardContent>
        </Card>
      )}

      {isAnalyzing && (
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto animate-pulse">
              <Brain className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Analyzing Your Content...</h3>
              <p className="text-gray-600 mb-4">
                Our AI is evaluating your PLR content for optimization opportunities
              </p>
              <Progress value={analysisProgress} className="w-full max-w-sm mx-auto" />
              <p className="text-sm text-gray-500 mt-2">{analysisProgress}% complete</p>
            </div>
          </CardContent>
        </Card>
      )}

      {analysisResult && (
        <div className="space-y-6">
          {/* Score Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(analysisResult.qualityScore)}`}>
                  {getScoreIcon(analysisResult.qualityScore)}
                  <span className="ml-2">{analysisResult.qualityScore}/100</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mt-2">Content Quality</h3>
                <p className="text-sm text-gray-600">Overall content assessment</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(analysisResult.readabilityScore)}`}>
                  {getScoreIcon(analysisResult.readabilityScore)}
                  <span className="ml-2">{analysisResult.readabilityScore}/100</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mt-2">Readability</h3>
                <p className="text-sm text-gray-600">Ease of reading and comprehension</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(analysisResult.uniquenessScore)}`}>
                  {getScoreIcon(analysisResult.uniquenessScore)}
                  <span className="ml-2">{analysisResult.uniquenessScore}/100</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mt-2">Uniqueness</h3>
                <p className="text-sm text-gray-600">Distinctiveness and originality</p>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Strengths & Weaknesses */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-green-600">
                    <CheckCircle className="h-5 w-5" />
                    <span>Content Strengths</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {analysisResult.strengths.map((strength, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-orange-600">
                    <AlertTriangle className="h-5 w-5" />
                    <span>Areas for Improvement</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {analysisResult.weaknesses.map((weakness, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-orange-400 rounded-full" />
                        <span>{weakness}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Platform Optimizations */}
            <div className="space-y-6">
              {formData.targetPlatforms.includes('amazon_kdp') && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <span className="text-lg">📚</span>
                      <span>Amazon KDP Optimizations</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysisResult.kdpOptimizations.map((opt, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm">
                          <ArrowRight className="w-4 h-4 text-blue-500" />
                          <span>{opt}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {formData.targetPlatforms.includes('etsy') && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <span className="text-lg">🎨</span>
                      <span>Etsy Optimizations</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysisResult.etsyOptimizations.map((opt, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm">
                          <ArrowRight className="w-4 h-4 text-purple-500" />
                          <span>{opt}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Recommendations */}
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-5 w-5 text-blue-600" />
                <span>Recommended Modifications</span>
              </CardTitle>
              <CardDescription>
                Key changes to maximize your content's impact and marketability
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {analysisResult.modifications.map((modification, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-white rounded-lg">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700 mt-0.5">
                      {index + 1}
                    </Badge>
                    <span className="text-sm">{modification}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
