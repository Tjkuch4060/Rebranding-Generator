
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()
    const { 
      plrTitle, 
      plrDescription, 
      plrNiche, 
      plrContentSummary, 
      targetPlatforms, 
      targetAudience, 
      authorName,
      brandName,
      brandStyle 
    } = formData
    
    // Check if API key is properly configured
    const apiKey = process.env.ABACUSAI_API_KEY
    if (!apiKey || apiKey === 'your_api_key_here') {
      console.log('API key not configured, returning mock content')
      return generateMockContentResponse(formData)
    }

    const prompt = `
    As an expert digital marketing strategist and copywriter, generate comprehensive platform-specific content for the following PLR content transformation:

    Project Details:
    - PLR Title: ${plrTitle}
    - PLR Description: ${plrDescription}
    - Niche: ${plrNiche}
    - Content Summary: ${plrContentSummary || 'Not provided'}
    - Author Name: ${authorName}
    - Brand Name: ${brandName || 'Not provided'}
    - Brand Style: ${brandStyle}
    - Target Audience: ${targetAudience}
    - Target Platforms: ${targetPlatforms?.join(', ') || 'Not specified'}

    Generate optimized content for each selected platform. Provide the response in JSON format with the following structure:

    {
      "amazonKdp": {
        "titles": [
          {
            "title": "Main title (up to 200 characters)",
            "subtitle": "Subtitle (up to 200 characters)", 
            "keywords": ["keyword1", "keyword2", "keyword3"],
            "score": 95
          }
        ],
        "descriptions": [
          "Professional book description 1",
          "Professional book description 2"
        ],
        "categories": [
          "Business & Money > Marketing & Sales",
          "Self-Help > Personal Transformation"
        ],
        "keywords": ["keyword1", "keyword2", "long-tail keyword"]
      },
      "etsy": {
        "titles": [
          {
            "title": "SEO-optimized listing title",
            "keywords": ["etsy-keyword1", "etsy-keyword2"],
            "score": 92
          }
        ],
        "descriptions": [
          "Compelling product description 1",
          "Compelling product description 2"
        ],
        "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
        "targetAudience": ["audience segment 1", "audience segment 2"]
      },
      "marketing": {
        "socialMediaPosts": [
          "Engaging social media post 1",
          "Engaging social media post 2"
        ],
        "emailTemplates": [
          "Email marketing template 1",
          "Email marketing template 2"
        ],
        "productDescriptions": [
          "General product description 1",
          "General product description 2"
        ]
      }
    }

    Requirements:
    - Generate exactly 5 titles for each platform
    - Amazon KDP titles should be professional and keyword-rich
    - Etsy titles should be creative and SEO-focused
    - Include relevant keywords and categories
    - Descriptions should be compelling and conversion-focused
    - Consider the brand style and target audience in all content
    - Only include sections for selected platforms

    Respond with raw JSON only. Do not include code blocks, markdown, or any other formatting.
    `

    const response = await fetch('https://apps.abacus.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ABACUSAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        messages: [{ role: 'user', content: prompt }],
        stream: true,
        max_tokens: 4000,
        response_format: { type: "json_object" }
      }),
    })

    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader()
        const decoder = new TextDecoder()
        const encoder = new TextEncoder()
        
        let buffer = ''
        let partialRead = ''
        
        try {
          while (true) {
            const { done, value } = await reader?.read() || { done: true, value: null }
            if (done) break
            
            partialRead += decoder.decode(value, { stream: true })
            let lines = partialRead.split('\n')
            partialRead = lines.pop() || ''
            
            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6)
                if (data === '[DONE]') {
                  try {
                    const finalResult = JSON.parse(buffer)
                    const finalData = JSON.stringify({
                      status: 'completed',
                      result: finalResult
                    })
                    controller.enqueue(encoder.encode(`data: ${finalData}\n\n`))
                  } catch (e) {
                    console.error('Error parsing final result:', e)
                  }
                  return
                }
                try {
                  const parsed = JSON.parse(data)
                  buffer += parsed.choices?.[0]?.delta?.content || ''
                  const progressData = JSON.stringify({
                    status: 'processing',
                    message: 'Generating content...'
                  })
                  controller.enqueue(encoder.encode(`data: ${progressData}\n\n`))
                } catch (e) {
                  // Skip invalid JSON
                }
              }
            }
          }
        } catch (error) {
          console.error('Stream error:', error)
          const errorData = JSON.stringify({
            status: 'error',
            message: 'Content generation failed'
          })
          controller.enqueue(encoder.encode(`data: ${errorData}\n\n`))
        } finally {
          controller.close()
        }
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  } catch (error) {
    console.error('Generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}

function generateMockContentResponse(formData: any) {
  const mockContent = {
    amazonKdp: {
      titles: [
        {
          title: `Complete Guide to ${formData.plrNiche || 'PLR Content'} Success`,
          subtitle: `Transform ${formData.plrNiche || 'Private Label Rights'} into Profitable Digital Products`,
          keywords: [formData.plrNiche?.toLowerCase() || "PLR", "private label rights", "digital products", "make money online", "passive income"],
          score: 95
        },
        {
          title: `${formData.plrNiche || 'PLR'} Mastery Blueprint`,
          subtitle: "Step-by-Step System for Creating Bestselling eBooks",
          keywords: [`${formData.plrNiche?.toLowerCase()} mastery` || "PLR mastery", "ebook creation", "bestseller", "content marketing"],
          score: 92
        },
        {
          title: `Ultimate ${formData.plrNiche || 'PLR'} Transformation`,
          subtitle: "Build Your Digital Product Business from Scratch",
          keywords: ["digital empire", "online business", `${formData.plrNiche?.toLowerCase()} business` || "PLR business", "entrepreneur"],
          score: 88
        },
        {
          title: `${formData.plrNiche || 'PLR'} Content Revolution`,
          subtitle: "Modern Strategies for Maximum Profit",
          keywords: ["content strategy", "profit maximization", `${formData.plrNiche?.toLowerCase()} revolution` || "PLR revolution"],
          score: 90
        },
        {
          title: `Professional ${formData.plrNiche || 'PLR'} System`,
          subtitle: "Convert Rights into Recurring Revenue Streams",
          keywords: ["recurring revenue", `${formData.plrNiche?.toLowerCase()} transformation` || "PLR transformation", "passive income streams"],
          score: 94
        }
      ],
      descriptions: [
        `Discover the secret to transforming ordinary ${formData.plrNiche?.toLowerCase() || 'PLR'} content into extraordinary digital products that sell like hotcakes! This comprehensive guide reveals proven strategies used by successful entrepreneurs to generate consistent income from private label rights content. Perfect for ${formData.targetAudience || 'entrepreneurs and content creators'}.`,
        `Are you ready to unlock the hidden potential of ${formData.plrNiche?.toLowerCase() || 'PLR'} content? This step-by-step blueprint shows you exactly how to take basic private label rights materials and turn them into profitable digital products. From content analysis to market positioning, you'll master every aspect of the transformation process.`,
        `Transform your approach to ${formData.plrNiche?.toLowerCase() || 'PLR'} content with this revolutionary guide that combines traditional wisdom with cutting-edge digital marketing strategies. Perfect for ${formData.targetAudience || 'entrepreneurs, content creators, and anyone looking to build a sustainable online business'}.`
      ],
      categories: [
        "Business & Money > Marketing & Sales > Marketing",
        "Business & Money > Entrepreneurship & Small Business > Starting a Business",
        "Self-Help > Success",
        "Computers & Technology > Internet & Social Media > Online Marketing"
      ],
      keywords: [formData.plrNiche?.toLowerCase() || "PLR", "private label rights", "digital products", "make money online", "passive income", "ebook creation", "content marketing", "online business", "entrepreneur", "recurring revenue"]
    },
    etsy: {
      titles: [
        {
          title: `${formData.plrNiche || 'PLR'} Content Transformation Guide - Digital Marketing eBook Bundle - Instant Download`,
          keywords: [formData.plrNiche?.toLowerCase() || "PLR", "digital marketing", "ebook bundle", "business guide", "instant download"],
          score: 96
        },
        {
          title: `${formData.plrNiche || 'Private Label Rights'} Mastery Course - Online Business Training - Digital Product Creation`,
          keywords: [`${formData.plrNiche?.toLowerCase()} mastery` || "PLR mastery", "online business", "digital course", "training materials", "entrepreneurship"],
          score: 93
        },
        {
          title: `Complete ${formData.plrNiche || 'PLR'} Business System - Make Money Online Guide - Digital Entrepreneur Toolkit`,
          keywords: [`${formData.plrNiche?.toLowerCase()} business` || "PLR business", "make money online", "entrepreneur toolkit", "digital business"],
          score: 91
        },
        {
          title: `${formData.plrNiche || 'PLR'} Content Empire Builder - Passive Income Strategies - Digital Product Blueprint`,
          keywords: [`${formData.plrNiche?.toLowerCase()} empire` || "PLR empire", "passive income", "digital blueprint", "content strategies"],
          score: 89
        },
        {
          title: `Ultimate ${formData.plrNiche || 'PLR'} Profit System - Digital Marketing Bundle - Online Business Starter Pack`,
          keywords: [`${formData.plrNiche?.toLowerCase()} profit` || "PLR profit", "digital marketing bundle", "business starter", "online success"],
          score: 94
        }
      ],
      descriptions: [
        `🚀 TRANSFORM YOUR ${formData.plrNiche?.toUpperCase() || 'PLR'} CONTENT INTO PROFIT! 🚀\n\nThis comprehensive digital guide reveals the secrets to turning ${formData.plrNiche || 'Private Label Rights'} content into a thriving online business. Perfect for ${formData.targetAudience || 'entrepreneurs, marketers, and anyone looking to create passive income streams'}.\n\n✨ WHAT YOU'LL GET:\n• Step-by-step transformation strategies\n• Market research and niche selection guide\n• Content customization techniques\n• Platform-specific optimization tips\n• Legal compliance checklist\n\n📱 INSTANT DOWNLOAD - Start building your empire today!`,
        `💎 MASTER THE ART OF ${formData.plrNiche?.toUpperCase() || 'PLR'} CONTENT CREATION! 💎\n\nUnlock the potential of ${formData.plrNiche || 'Private Label Rights'} content with this comprehensive business guide. Learn proven strategies used by successful digital entrepreneurs to generate consistent online income.\n\n🎯 PERFECT FOR:\n• ${formData.targetAudience || 'New entrepreneurs'}\n• Content creators\n• Digital marketers\n• Online business owners\n• Anyone seeking passive income\n\n📚 BONUS: Includes templates, checklists, and action plans!\n\n⚡ DIGITAL DOWNLOAD - Get instant access after purchase!`
      ],
      tags: [formData.plrNiche?.toLowerCase() || "PLR", "private label rights", "digital marketing", "make money online", "passive income", "ebook", "online business", "entrepreneur", "digital products", "instant download", "business guide", "marketing strategy", "content creation"],
      targetAudience: [formData.targetAudience || "Aspiring entrepreneurs", "Digital marketers", "Content creators", "Online business owners", "People seeking passive income", "Small business owners"]
    },
    marketing: {
      socialMediaPosts: [
        `🔥 Ready to turn ${formData.plrNiche?.toLowerCase() || 'PLR'} content into PROFIT? Our new guide reveals the exact strategies successful entrepreneurs use to generate passive income from ${formData.plrNiche?.toLowerCase() || 'private label rights'}! Link in bio 👆 #${formData.plrNiche?.replace(/\s+/g, '') || 'PLR'} #PassiveIncome #DigitalProducts #Entrepreneur`,
        `💡 Stop struggling with ${formData.plrNiche?.toLowerCase() || 'content'} creation! Learn how to transform existing ${formData.plrNiche?.toLowerCase() || 'PLR'} materials into bestselling digital products that sell on autopilot. Get the complete system now! 🚀 #${formData.plrNiche?.replace(/\s+/g, '') || 'PLR'}Mastery #OnlineBusiness #DigitalMarketing`,
        `✨ From ${formData.plrNiche?.toLowerCase() || 'PLR'} to PROFIT in 30 days! Discover the step-by-step blueprint that's helping ${formData.targetAudience?.toLowerCase() || 'everyday people'} build successful online businesses using ${formData.plrNiche?.toLowerCase() || 'private label rights'} content. #${formData.plrNiche?.replace(/\s+/g, '') || 'PLR'}Success #MakeMoneyOnline #DigitalEntrepreneur`
      ],
      emailTemplates: [
        `Subject: The ${formData.plrNiche || 'PLR'} Secret That's Making People Rich (Not Clickbait!)\n\nHi [Name],\n\nI discovered something amazing about ${formData.plrNiche?.toLowerCase() || 'PLR'} content that most people completely miss...\n\nWhile everyone else is trying to create ${formData.plrNiche?.toLowerCase() || 'content'} from scratch, smart entrepreneurs are using a simple system to transform existing ${formData.plrNiche?.toLowerCase() || 'PLR'} materials into profitable digital products.\n\nHere's what makes this different:\n\n✅ No writing from scratch required\n✅ Proven market demand already exists\n✅ Can be set up in days, not months\n✅ Creates genuine passive income streams\n\nI've put together a comprehensive guide that reveals exactly how this works for ${formData.plrNiche?.toLowerCase() || 'PLR content'}.\n\n[GET THE COMPLETE SYSTEM HERE]\n\nBest regards,\n${formData.authorName || '[Your Name]'}`,
        `Subject: Your ${formData.plrNiche || 'PLR'} Content is Worth More Than You Think\n\nHi [Name],\n\nDid you know that the ${formData.plrNiche?.toLowerCase() || 'PLR'} content sitting on your hard drive could be your ticket to financial freedom?\n\nMost people buy ${formData.plrNiche?.toLowerCase() || 'PLR'} and never do anything with it. But what if I told you there's a systematic way to transform that content into products that sell consistently?\n\nI'm talking about:\n\n→ Turning a $7 ${formData.plrNiche?.toLowerCase() || 'PLR'} package into a $497 product\n→ Creating multiple income streams from single ${formData.plrNiche?.toLowerCase() || 'PLR'} items\n→ Building an automated ${formData.plrNiche?.toLowerCase() || 'content'} business that works while you sleep\n\nStop letting valuable ${formData.plrNiche?.toLowerCase() || 'content'} collect digital dust!\n\n${formData.authorName || '[Your Name]'}`
      ],
      productDescriptions: [
        `Unlock the Hidden Potential of ${formData.plrNiche || 'PLR'} Content with Our Comprehensive Transformation System! This complete guide teaches you how to take ordinary ${formData.plrNiche || 'Private Label Rights'} materials and turn them into extraordinary digital products that generate consistent revenue. Perfect for ${formData.targetAudience?.toLowerCase() || 'entrepreneurs, marketers, and anyone looking to build a sustainable online business'} without starting from scratch.`,
        `Transform Your ${formData.plrNiche || 'PLR'} Content Into Profit-Generating Digital Products! Our step-by-step system reveals the exact strategies successful online entrepreneurs use to create bestselling products from ${formData.plrNiche?.toLowerCase() || 'PLR'} materials. Includes market research techniques, content optimization strategies, platform-specific guidelines, and legal compliance checklists. Start building your ${formData.plrNiche?.toLowerCase() || 'digital product'} empire today!`
      ]
    }
  }

  // Create a streaming response similar to the real API
  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder()
      
      // Send progress updates
      const progressData = JSON.stringify({
        status: 'processing',
        message: 'Generating mock content...'
      })
      controller.enqueue(encoder.encode(`data: ${progressData}\n\n`))
      
      // Wait a bit to simulate processing
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Send completion
      const finalData = JSON.stringify({
        status: 'completed',
        result: mockContent
      })
      controller.enqueue(encoder.encode(`data: ${finalData}\n\n`))
      
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}
