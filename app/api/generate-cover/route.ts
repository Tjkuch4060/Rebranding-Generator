import { NextRequest, NextResponse } from 'next/server'

export const dynamic = "force-dynamic"

interface CoverGenerationRequest {
  title: string
  subtitle?: string
  authorName: string
  niche: string
  style: 'professional' | 'modern' | 'creative' | 'minimalist' | 'bold'
  colorScheme: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'neutral'
  template: 'business' | 'self-help' | 'technology' | 'health' | 'finance' | 'creative'
}

export async function POST(request: NextRequest) {
  try {
    const body: CoverGenerationRequest = await request.json()
    const { title, subtitle, authorName, niche, style, colorScheme, template } = body

    console.log('Cover generation request:', body)

    // Check if we have a real image generation API key (like OpenAI DALL-E, Midjourney, etc.)
    const apiKey = process.env.OPENAI_API_KEY || process.env.REPLICATE_API_TOKEN
    
    if (!apiKey || apiKey === 'your_api_key_here') {
      console.log('Image generation API key not configured, returning mock covers')
      return generateMockCovers(body)
    }

    // For now, we'll use mock generation even with API keys
    // You can implement real AI image generation here later
    return generateMockCovers(body)

  } catch (error) {
    console.error('Cover generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate cover' },
      { status: 500 }
    )
  }
}

async function generateMockCovers(request: CoverGenerationRequest) {
  const { title, subtitle, authorName, niche, style, colorScheme, template } = request

  // Color schemes mapping
  const colorSchemes = {
    blue: {
      primary: '#2563eb',
      secondary: '#3b82f6',
      accent: '#60a5fa',
      background: '#eff6ff',
      text: '#1e40af'
    },
    green: {
      primary: '#059669',
      secondary: '#10b981',
      accent: '#34d399',
      background: '#ecfdf5',
      text: '#065f46'
    },
    purple: {
      primary: '#7c3aed',
      secondary: '#8b5cf6',
      accent: '#a78bfa',
      background: '#f3e8ff',
      text: '#5b21b6'
    },
    orange: {
      primary: '#ea580c',
      secondary: '#f97316',
      accent: '#fb923c',
      background: '#fff7ed',
      text: '#c2410c'
    },
    red: {
      primary: '#dc2626',
      secondary: '#ef4444',
      accent: '#f87171',
      background: '#fef2f2',
      text: '#b91c1c'
    },
    neutral: {
      primary: '#374151',
      secondary: '#4b5563',
      accent: '#6b7280',
      background: '#f9fafb',
      text: '#111827'
    }
  }

  const colors = colorSchemes[colorScheme] || colorSchemes.blue

  // Generate multiple cover variations
  const covers = [
    {
      id: 1,
      name: 'Professional Gradient',
      style: 'Modern gradient with clean typography',
      svg: generateProfessionalCover(title, subtitle, authorName, colors),
      downloadUrl: '#'
    },
    {
      id: 2,
      name: 'Minimalist Clean',
      style: 'Clean and simple design',
      svg: generateMinimalistCover(title, subtitle, authorName, colors),
      downloadUrl: '#'
    },
    {
      id: 3,
      name: 'Bold Impact',
      style: 'Bold typography with strong visual impact',
      svg: generateBoldCover(title, subtitle, authorName, colors),
      downloadUrl: '#'
    },
    {
      id: 4,
      name: 'Creative Modern',
      style: 'Creative layout with modern elements',
      svg: generateCreativeCover(title, subtitle, authorName, colors),
      downloadUrl: '#'
    }
  ]

  return NextResponse.json({
    success: true,
    covers,
    message: 'Cover variations generated successfully'
  })
}

function generateProfessionalCover(title: string, subtitle: string | undefined, author: string, colors: any) {
  const titleFontSize = title.length > 30 ? '32' : '38'
  const subtitleFontSize = '18'
  
  return `
    <svg width="400" height="600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${colors.primary};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${colors.secondary};stop-opacity:1" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="rgba(0,0,0,0.25)"/>
        </filter>
      </defs>
      
      <!-- Background -->
      <rect width="400" height="600" fill="url(#grad1)"/>
      
      <!-- Decorative elements -->
      <circle cx="50" cy="50" r="30" fill="${colors.accent}" opacity="0.3"/>
      <circle cx="350" cy="100" r="20" fill="${colors.accent}" opacity="0.2"/>
      <rect x="300" y="500" width="80" height="2" fill="${colors.accent}" opacity="0.4"/>
      
      <!-- Title -->
      <foreignObject x="30" y="150" width="340" height="200">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial', sans-serif;
          font-weight: bold;
          font-size: ${titleFontSize}px;
          line-height: 1.2;
          color: white;
          text-align: center;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
          padding: 20px;
        ">
          ${title}
        </div>
      </foreignObject>
      
      ${subtitle ? `
      <!-- Subtitle -->
      <foreignObject x="30" y="350" width="340" height="80">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial', sans-serif;
          font-weight: normal;
          font-size: ${subtitleFontSize}px;
          line-height: 1.3;
          color: ${colors.background};
          text-align: center;
          padding: 0 20px;
          opacity: 0.9;
        ">
          ${subtitle}
        </div>
      </foreignObject>
      ` : ''}
      
      <!-- Author -->
      <foreignObject x="30" y="520" width="340" height="60">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial', sans-serif;
          font-weight: 600;
          font-size: 16px;
          color: white;
          text-align: center;
          opacity: 0.9;
        ">
          ${author}
        </div>
      </foreignObject>
    </svg>
  `
}

function generateMinimalistCover(title: string, subtitle: string | undefined, author: string, colors: any) {
  return `
    <svg width="400" height="600" xmlns="http://www.w3.org/2000/svg">
      <!-- Background -->
      <rect width="400" height="600" fill="${colors.background}"/>
      
      <!-- Simple line decoration -->
      <line x1="50" y1="100" x2="350" y2="100" stroke="${colors.primary}" stroke-width="3"/>
      
      <!-- Title -->
      <foreignObject x="40" y="150" width="320" height="200">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial', sans-serif;
          font-weight: 300;
          font-size: 36px;
          line-height: 1.1;
          color: ${colors.text};
          text-align: left;
        ">
          ${title}
        </div>
      </foreignObject>
      
      ${subtitle ? `
      <!-- Subtitle -->
      <foreignObject x="40" y="350" width="320" height="100">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial', sans-serif;
          font-weight: normal;
          font-size: 16px;
          line-height: 1.4;
          color: ${colors.secondary};
          text-align: left;
        ">
          ${subtitle}
        </div>
      </foreignObject>
      ` : ''}
      
      <!-- Author -->
      <line x1="50" y1="500" x2="350" y2="500" stroke="${colors.primary}" stroke-width="1"/>
      <foreignObject x="40" y="520" width="320" height="60">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial', sans-serif;
          font-weight: 400;
          font-size: 14px;
          color: ${colors.text};
          text-align: left;
          text-transform: uppercase;
          letter-spacing: 2px;
        ">
          ${author}
        </div>
      </foreignObject>
    </svg>
  `
}

function generateBoldCover(title: string, subtitle: string | undefined, author: string, colors: any) {
  return `
    <svg width="400" height="600" xmlns="http://www.w3.org/2000/svg">
      <!-- Background -->
      <rect width="400" height="600" fill="${colors.text}"/>
      
      <!-- Bold accent shape -->
      <polygon points="0,0 400,0 300,200 0,150" fill="${colors.primary}"/>
      
      <!-- Title -->
      <foreignObject x="30" y="250" width="340" height="180">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial Black', sans-serif;
          font-weight: 900;
          font-size: 42px;
          line-height: 1.0;
          color: white;
          text-align: center;
          text-transform: uppercase;
          letter-spacing: -1px;
        ">
          ${title}
        </div>
      </foreignObject>
      
      ${subtitle ? `
      <!-- Subtitle -->
      <rect x="50" y="450" width="300" height="2" fill="${colors.primary}"/>
      <foreignObject x="30" y="460" width="340" height="80">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial', sans-serif;
          font-weight: normal;
          font-size: 14px;
          line-height: 1.3;
          color: ${colors.accent};
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 3px;
        ">
          ${subtitle}
        </div>
      </foreignObject>
      ` : ''}
      
      <!-- Author -->
      <foreignObject x="30" y="540" width="340" height="50">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial', sans-serif;
          font-weight: bold;
          font-size: 16px;
          color: white;
          text-align: center;
        ">
          ${author}
        </div>
      </foreignObject>
    </svg>
  `
}

function generateCreativeCover(title: string, subtitle: string | undefined, author: string, colors: any) {
  return `
    <svg width="400" height="600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="radial1" cx="50%" cy="30%" r="70%">
          <stop offset="0%" style="stop-color:${colors.background};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${colors.primary};stop-opacity:1" />
        </radialGradient>
      </defs>
      
      <!-- Background -->
      <rect width="400" height="600" fill="url(#radial1)"/>
      
      <!-- Creative shapes -->
      <circle cx="80" cy="120" r="40" fill="${colors.accent}" opacity="0.7"/>
      <rect x="280" y="80" width="60" height="60" fill="${colors.secondary}" opacity="0.5" transform="rotate(45 310 110)"/>
      <circle cx="320" cy="450" r="25" fill="${colors.accent}" opacity="0.6"/>
      
      <!-- Title with creative angle -->
      <foreignObject x="40" y="200" width="320" height="150">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial', sans-serif;
          font-weight: bold;
          font-size: 34px;
          line-height: 1.1;
          color: white;
          text-align: center;
          transform: rotate(-2deg);
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        ">
          ${title}
        </div>
      </foreignObject>
      
      ${subtitle ? `
      <!-- Subtitle -->
      <foreignObject x="50" y="380" width="300" height="80">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial', sans-serif;
          font-weight: normal;
          font-size: 16px;
          line-height: 1.3;
          color: ${colors.background};
          text-align: center;
          font-style: italic;
        ">
          ${subtitle}
        </div>
      </foreignObject>
      ` : ''}
      
      <!-- Author with background -->
      <rect x="60" y="510" width="280" height="40" fill="rgba(255,255,255,0.2)" rx="20"/>
      <foreignObject x="60" y="520" width="280" height="40">
        <div xmlns="http://www.w3.org/1999/xhtml" style="
          font-family: 'Arial', sans-serif;
          font-weight: 600;
          font-size: 14px;
          color: white;
          text-align: center;
          line-height: 20px;
        ">
          ${author}
        </div>
      </foreignObject>
    </svg>
  `
}
