import { NextRequest, NextResponse } from 'next/server'
import { GeneratedContent } from '@/lib/types'

export const dynamic = "force-dynamic"

interface ExportRequest {
  projectTitle: string
  authorName: string
  generatedContent: GeneratedContent
  exportFormat: 'json' | 'pdf' | 'docx'
  selectedPlatforms: string[]
}

export async function POST(request: NextRequest) {
  try {
    const body: ExportRequest = await request.json()
    const { 
      projectTitle, 
      authorName, 
      generatedContent, 
      exportFormat,
      selectedPlatforms 
    } = body

    // Generate export data based on format
    switch (exportFormat) {
      case 'json':
        return handleJSONExport(projectTitle, authorName, generatedContent, selectedPlatforms)
      
      case 'pdf':
        return handlePDFExport(projectTitle, authorName, generatedContent, selectedPlatforms)
      
      case 'docx':
        return handleDOCXExport(projectTitle, authorName, generatedContent, selectedPlatforms)
      
      default:
        return NextResponse.json({ error: 'Invalid export format' }, { status: 400 })
    }
  } catch (error) {
    console.error('Export error:', error)
    return NextResponse.json({ error: 'Failed to export content' }, { status: 500 })
  }
}

async function handleJSONExport(
  projectTitle: string, 
  authorName: string, 
  generatedContent: GeneratedContent,
  selectedPlatforms: string[]
) {
  const exportData = {
    projectInfo: {
      title: projectTitle,
      author: authorName,
      exportDate: new Date().toISOString(),
      platforms: selectedPlatforms
    },
    content: {}
  }

  // Include only selected platforms
  selectedPlatforms.forEach(platform => {
    if (platform === 'amazon_kdp' && generatedContent.amazonKdp) {
      exportData.content['amazonKdp'] = generatedContent.amazonKdp
    }
    if (platform === 'etsy' && generatedContent.etsy) {
      exportData.content['etsy'] = generatedContent.etsy
    }
  })

  // Always include marketing content if available
  if (generatedContent.marketing) {
    exportData.content['marketing'] = generatedContent.marketing
  }

  const jsonString = JSON.stringify(exportData, null, 2)
  
  return new Response(jsonString, {
    headers: {
      'Content-Type': 'application/json',
      'Content-Disposition': `attachment; filename="${projectTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_export.json"`
    }
  })
}

async function handlePDFExport(
  projectTitle: string, 
  authorName: string, 
  generatedContent: GeneratedContent,
  selectedPlatforms: string[]
) {
  // For now, return HTML that can be converted to PDF on the client side
  let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>${projectTitle} - PLR Content Export</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; margin: 40px; }
        h1 { color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px; }
        h2 { color: #1e40af; margin-top: 30px; }
        h3 { color: #1e3a8a; margin-top: 20px; }
        .project-info { background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 30px; }
        .platform-section { margin-bottom: 40px; padding: 20px; border: 1px solid #d1d5db; border-radius: 8px; }
        .title-item { background: #f1f5f9; padding: 15px; margin: 10px 0; border-radius: 6px; }
        .keywords { color: #6b7280; font-size: 0.9em; }
        .score { color: #059669; font-weight: bold; }
        .description { background: #fefefe; padding: 15px; border-left: 4px solid #2563eb; margin: 10px 0; }
        .marketing-post { background: #eff6ff; padding: 12px; margin: 8px 0; border-radius: 4px; }
        @media print { body { margin: 20px; } }
      </style>
    </head>
    <body>
      <div class="project-info">
        <h1>${projectTitle}</h1>
        <p><strong>Author:</strong> ${authorName}</p>
        <p><strong>Export Date:</strong> ${new Date().toLocaleDateString()}</p>
        <p><strong>Platforms:</strong> ${selectedPlatforms.join(', ')}</p>
      </div>
  `

  // Amazon KDP Section
  if (selectedPlatforms.includes('amazon_kdp') && generatedContent.amazonKdp) {
    htmlContent += `
      <div class="platform-section">
        <h2>📚 Amazon KDP Content</h2>
        
        <h3>Book Titles</h3>
        ${generatedContent.amazonKdp.titles.map(titleObj => `
          <div class="title-item">
            <h4>${titleObj.title}</h4>
            ${titleObj.subtitle ? `<p><strong>Subtitle:</strong> ${titleObj.subtitle}</p>` : ''}
            <p class="keywords"><strong>Keywords:</strong> ${titleObj.keywords.join(', ')}</p>
            <p class="score">Score: ${titleObj.score}/100</p>
          </div>
        `).join('')}
        
        <h3>Book Descriptions</h3>
        ${generatedContent.amazonKdp.descriptions.map((desc, index) => `
          <div class="description">
            <h4>Description ${index + 1}</h4>
            <p>${desc}</p>
          </div>
        `).join('')}
        
        <h3>Recommended Categories</h3>
        <ul>
          ${generatedContent.amazonKdp.categories.map(cat => `<li>${cat}</li>`).join('')}
        </ul>
        
        <h3>SEO Keywords</h3>
        <p class="keywords">${generatedContent.amazonKdp.keywords.join(', ')}</p>
      </div>
    `
  }

  // Etsy Section
  if (selectedPlatforms.includes('etsy') && generatedContent.etsy) {
    htmlContent += `
      <div class="platform-section">
        <h2>🎨 Etsy Content</h2>
        
        <h3>Listing Titles</h3>
        ${generatedContent.etsy.titles.map(titleObj => `
          <div class="title-item">
            <h4>${titleObj.title}</h4>
            <p class="keywords"><strong>Keywords:</strong> ${titleObj.keywords.join(', ')}</p>
            <p class="score">Score: ${titleObj.score}/100</p>
          </div>
        `).join('')}
        
        <h3>Product Descriptions</h3>
        ${generatedContent.etsy.descriptions.map((desc, index) => `
          <div class="description">
            <h4>Description ${index + 1}</h4>
            <p style="white-space: pre-line;">${desc}</p>
          </div>
        `).join('')}
        
        <h3>SEO Tags</h3>
        <p class="keywords">${generatedContent.etsy.tags.join(', ')}</p>
        
        <h3>Target Audience</h3>
        <ul>
          ${generatedContent.etsy.targetAudience.map(audience => `<li>${audience}</li>`).join('')}
        </ul>
      </div>
    `
  }

  // Marketing Section
  if (generatedContent.marketing) {
    htmlContent += `
      <div class="platform-section">
        <h2>📱 Marketing Content</h2>
        
        <h3>Social Media Posts</h3>
        ${generatedContent.marketing.socialMediaPosts.map((post, index) => `
          <div class="marketing-post">
            <h4>Post ${index + 1}</h4>
            <p>${post}</p>
          </div>
        `).join('')}
        
        <h3>Email Templates</h3>
        ${generatedContent.marketing.emailTemplates.map((template, index) => `
          <div class="description">
            <h4>Email Template ${index + 1}</h4>
            <p style="white-space: pre-line;">${template}</p>
          </div>
        `).join('')}
        
        <h3>Product Descriptions</h3>
        ${generatedContent.marketing.productDescriptions.map((desc, index) => `
          <div class="description">
            <h4>Product Description ${index + 1}</h4>
            <p>${desc}</p>
          </div>
        `).join('')}
      </div>
    `
  }

  htmlContent += `
    </body>
    </html>
  `

  return new Response(htmlContent, {
    headers: {
      'Content-Type': 'text/html',
      'Content-Disposition': `attachment; filename="${projectTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_export.html"`
    }
  })
}

async function handleDOCXExport(
  projectTitle: string, 
  authorName: string, 
  generatedContent: GeneratedContent,
  selectedPlatforms: string[]
) {
  // For DOCX, we'll return formatted text that can be imported into Word
  let docContent = `${projectTitle}\nPLR Content Export\n\n`
  docContent += `Author: ${authorName}\n`
  docContent += `Export Date: ${new Date().toLocaleDateString()}\n`
  docContent += `Platforms: ${selectedPlatforms.join(', ')}\n\n`
  docContent += `${'='.repeat(50)}\n\n`

  // Amazon KDP Section
  if (selectedPlatforms.includes('amazon_kdp') && generatedContent.amazonKdp) {
    docContent += `AMAZON KDP CONTENT\n${'='.repeat(20)}\n\n`
    
    docContent += `BOOK TITLES:\n${'-'.repeat(12)}\n`
    generatedContent.amazonKdp.titles.forEach((titleObj, index) => {
      docContent += `${index + 1}. ${titleObj.title}\n`
      if (titleObj.subtitle) docContent += `   Subtitle: ${titleObj.subtitle}\n`
      docContent += `   Keywords: ${titleObj.keywords.join(', ')}\n`
      docContent += `   Score: ${titleObj.score}/100\n\n`
    })
    
    docContent += `BOOK DESCRIPTIONS:\n${'-'.repeat(17)}\n`
    generatedContent.amazonKdp.descriptions.forEach((desc, index) => {
      docContent += `Description ${index + 1}:\n${desc}\n\n`
    })
    
    docContent += `CATEGORIES:\n${'-'.repeat(11)}\n`
    generatedContent.amazonKdp.categories.forEach(cat => {
      docContent += `• ${cat}\n`
    })
    docContent += `\n`
    
    docContent += `SEO KEYWORDS:\n${'-'.repeat(13)}\n`
    docContent += `${generatedContent.amazonKdp.keywords.join(', ')}\n\n`
  }

  // Etsy Section
  if (selectedPlatforms.includes('etsy') && generatedContent.etsy) {
    docContent += `ETSY CONTENT\n${'='.repeat(12)}\n\n`
    
    docContent += `LISTING TITLES:\n${'-'.repeat(15)}\n`
    generatedContent.etsy.titles.forEach((titleObj, index) => {
      docContent += `${index + 1}. ${titleObj.title}\n`
      docContent += `   Keywords: ${titleObj.keywords.join(', ')}\n`
      docContent += `   Score: ${titleObj.score}/100\n\n`
    })
    
    docContent += `PRODUCT DESCRIPTIONS:\n${'-'.repeat(20)}\n`
    generatedContent.etsy.descriptions.forEach((desc, index) => {
      docContent += `Description ${index + 1}:\n${desc}\n\n`
    })
    
    docContent += `SEO TAGS:\n${'-'.repeat(9)}\n`
    docContent += `${generatedContent.etsy.tags.join(', ')}\n\n`
    
    docContent += `TARGET AUDIENCE:\n${'-'.repeat(16)}\n`
    generatedContent.etsy.targetAudience.forEach(audience => {
      docContent += `• ${audience}\n`
    })
    docContent += `\n`
  }

  // Marketing Section
  if (generatedContent.marketing) {
    docContent += `MARKETING CONTENT\n${'='.repeat(17)}\n\n`
    
    docContent += `SOCIAL MEDIA POSTS:\n${'-'.repeat(19)}\n`
    generatedContent.marketing.socialMediaPosts.forEach((post, index) => {
      docContent += `Post ${index + 1}:\n${post}\n\n`
    })
    
    docContent += `EMAIL TEMPLATES:\n${'-'.repeat(16)}\n`
    generatedContent.marketing.emailTemplates.forEach((template, index) => {
      docContent += `Template ${index + 1}:\n${template}\n\n`
    })
    
    docContent += `PRODUCT DESCRIPTIONS:\n${'-'.repeat(20)}\n`
    generatedContent.marketing.productDescriptions.forEach((desc, index) => {
      docContent += `Description ${index + 1}:\n${desc}\n\n`
    })
  }

  return new Response(docContent, {
    headers: {
      'Content-Type': 'text/plain',
      'Content-Disposition': `attachment; filename="${projectTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_export.txt"`
    }
  })
}
