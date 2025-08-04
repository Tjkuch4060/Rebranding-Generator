
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      plrTitle, 
      plrDescription, 
      plrNiche, 
      plrContentSummary, 
      targetPlatforms, 
      targetAudience, 
      brandStyle 
    } = body

    const prompt = `
    As an expert content analyst and digital marketing strategist, analyze the following PLR content and provide detailed recommendations for optimization.

    PLR Content Details:
    - Title: ${plrTitle}
    - Description: ${plrDescription}
    - Niche: ${plrNiche}
    - Content Summary: ${plrContentSummary || 'Not provided'}
    - Target Audience: ${targetAudience}
    - Brand Style: ${brandStyle}
    - Target Platforms: ${targetPlatforms?.join(', ') || 'Not specified'}

    Please provide a comprehensive analysis in JSON format with the following structure:
    {
      "qualityScore": 75,
      "readabilityScore": 80,
      "uniquenessScore": 70,
      "modifications": [
        "List of specific suggested modifications"
      ],
      "strengths": [
        "List of content strengths"
      ],
      "weaknesses": [
        "List of areas for improvement"
      ],
      "kdpOptimizations": [
        "Amazon KDP specific optimizations"
      ],
      "etsyOptimizations": [
        "Etsy specific optimizations"
      ]
    }

    Provide specific, actionable recommendations. Scores should be realistic (60-95 range). Include 3-5 items in each array.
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
        max_tokens: 2000,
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
                    message: 'Analyzing content...'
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
            message: 'Analysis failed'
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
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze content' },
      { status: 500 }
    )
  }
}
