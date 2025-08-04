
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
