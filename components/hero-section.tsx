
'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, ArrowRight, BookOpen, Target, Zap, Eye, Copy, Star } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export function HeroSection() {
  const [showSampleModal, setShowSampleModal] = useState(false)
  const [copiedText, setCopiedText] = useState('')

  const handleCopyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedText(text)
      setTimeout(() => setCopiedText(''), 2000)
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  // Sample output data
  const sampleContent = {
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
        }
      ],
      descriptions: [
        "Discover the secret to transforming ordinary PLR content into extraordinary digital products that sell like hotcakes! This comprehensive guide reveals proven strategies used by successful entrepreneurs to generate consistent income from private label rights content. Learn how to identify high-quality PLR, customize it for maximum impact, and create products that stand out in crowded marketplaces.",
        "Are you ready to unlock the hidden potential of PLR content? This step-by-step blueprint shows you exactly how to take basic private label rights materials and turn them into profitable digital products. From content analysis to market positioning, you'll master every aspect of the PLR transformation process."
      ],
      categories: [
        "Business & Money > Marketing & Sales > Marketing", 
        "Business & Money > Entrepreneurship & Small Business > Starting a Business",
        "Self-Help > Success"
      ]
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
          keywords: ["PLR mastery", "online business", "digital course", "training materials"],
          score: 93
        }
      ],
      descriptions: [
        "🚀 TRANSFORM YOUR PLR CONTENT INTO PROFIT! 🚀\n\nThis comprehensive digital guide reveals the secrets to turning Private Label Rights content into a thriving online business. Perfect for entrepreneurs, marketers, and anyone looking to create passive income streams.\n\n✨ WHAT YOU'LL GET:\n• Step-by-step PLR transformation strategies\n• Market research and niche selection guide\n• Content customization techniques\n• Platform-specific optimization tips\n• Legal compliance checklist\n\n📱 INSTANT DOWNLOAD - Start building your PLR empire today!"
      ],
      tags: ["PLR", "private label rights", "digital marketing", "make money online", "passive income", "ebook", "online business", "entrepreneur", "digital products", "instant download", "business guide", "marketing strategy", "content creation"]
    },
    marketing: {
      socialMediaPosts: [
        "🔥 Ready to turn PLR content into PROFIT? Our new guide reveals the exact strategies successful entrepreneurs use to generate passive income from private label rights! Link in bio 👆 #PLR #PassiveIncome #DigitalProducts #Entrepreneur",
        "💡 Stop struggling with content creation! Learn how to transform existing PLR materials into bestselling digital products that sell on autopilot. Get the complete system now! 🚀 #PLRMastery #OnlineBusiness #DigitalMarketing"
      ],
      emailTemplates: [
        "Subject: The PLR Secret That's Making People Rich (Not Clickbait!)\n\nHi [Name],\n\nI discovered something amazing about PLR content that most people completely miss...\n\nWhile everyone else is trying to create content from scratch, smart entrepreneurs are using a simple system to transform existing PLR materials into profitable digital products.\n\nHere's what makes this different:\n\n✅ No writing from scratch required\n✅ Proven market demand already exists\n✅ Can be set up in days, not months\n✅ Creates genuine passive income streams\n\nI've put together a comprehensive guide that reveals exactly how this works...\n\nBest regards,\n[Your Name]"
      ]
    }
  }

  return (
    <section className="pt-20 pb-32 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000" />
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm bg-blue-100 text-blue-700 border-blue-200">
              <Sparkles className="w-4 h-4 mr-2" />
              AI-Powered PLR Transformation
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight"
          >
            Transform PLR Content into
            <span className="block text-blue-600">Professional Digital Products</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            The complete solution for rebranding PLR content into market-ready eBooks and digital products. 
            Generate optimized titles, descriptions, and marketing materials for Amazon KDP and Etsy in minutes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3 group">
              <Link href="/wizard">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-3 border-blue-200 hover:bg-blue-50"
              onClick={() => setShowSampleModal(true)}
            >
              <Eye className="mr-2 h-5 w-5" />
              View Sample Output
            </Button>
          </motion.div>

          {/* Key Features Preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-center space-x-3 text-gray-600">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <span className="font-medium">Smart Content Analysis</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-gray-600">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Target className="h-6 w-6 text-green-600" />
              </div>
              <span className="font-medium">Platform Optimization</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-gray-600">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Zap className="h-6 w-6 text-purple-600" />
              </div>
              <span className="font-medium">One-Click Export</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sample Output Modal */}
      <Dialog open={showSampleModal} onOpenChange={setShowSampleModal}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Sample Generated Content</DialogTitle>
            <DialogDescription>
              See what our AI generates for PLR content transformation
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="amazon_kdp" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="amazon_kdp">📚 Amazon KDP</TabsTrigger>
              <TabsTrigger value="etsy">🎨 Etsy</TabsTrigger>
              <TabsTrigger value="marketing">📱 Marketing</TabsTrigger>
            </TabsList>
            
            <ScrollArea className="h-[500px] w-full">
              <TabsContent value="amazon_kdp" className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-3">Book Titles</h3>
                  {sampleContent.amazonKdp.titles.map((titleObj, index) => (
                    <Card key={index} className="mb-3">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{titleObj.title}</h4>
                            <p className="text-gray-600 text-sm mt-1">{titleObj.subtitle}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <Star className="h-4 w-4 text-yellow-500" />
                              <span className="text-sm text-gray-600">Score: {titleObj.score}/100</span>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {titleObj.keywords.map((keyword, kidx) => (
                                <Badge key={kidx} variant="secondary" className="text-xs">
                                  {keyword}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopyText(titleObj.title + ': ' + titleObj.subtitle)}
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
                  {sampleContent.amazonKdp.descriptions.map((desc, index) => (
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
                    {sampleContent.amazonKdp.categories.map((category, index) => (
                      <Badge key={index} variant="outline" className="p-2">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="etsy" className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-3">Listing Titles</h3>
                  {sampleContent.etsy.titles.map((titleObj, index) => (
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
                              {titleObj.keywords.map((keyword, kidx) => (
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
                  {sampleContent.etsy.descriptions.map((desc, index) => (
                    <Card key={index} className="mb-3">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <p className="text-gray-700 text-sm leading-relaxed flex-1 whitespace-pre-line">{desc}</p>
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
                    {sampleContent.etsy.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="p-2">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="marketing" className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-3">Social Media Posts</h3>
                  {sampleContent.marketing.socialMediaPosts.map((post, index) => (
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
                  {sampleContent.marketing.emailTemplates.map((template, index) => (
                    <Card key={index} className="mb-3">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <p className="text-gray-700 text-sm leading-relaxed flex-1 whitespace-pre-line">{template}</p>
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
        </DialogContent>
      </Dialog>
    </section>
  )
}
