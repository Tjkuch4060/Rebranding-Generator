

import { WizardFormData } from './types'

export const exportContent = async (formData: WizardFormData) => {
  if (!formData.generatedContent) {
    throw new Error('No generated content to export')
  }

  console.log('Export function called with:', { 
    hasContent: !!formData.generatedContent,
    platforms: formData.targetPlatforms,
    title: formData.plrTitle 
  })

  const content = formData.generatedContent
  const timestamp = new Date().toISOString().split('T')[0]
  const projectName = formData.plrTitle || 'PLR-Rebranding-Project'
  
  // Create comprehensive export content
  let exportText = `PLR REBRANDING GENERATOR - EXPORT PACKAGE
Generated on: ${new Date().toLocaleDateString()}
Project: ${projectName}

═══════════════════════════════════════════════════════════════

PROJECT SUMMARY
═══════════════════════════════════════════════════════════════

PLR Content Details:
• Title: ${formData.plrTitle}
• Description: ${formData.plrDescription}
• Niche: ${formData.plrNiche}
• Content Summary: ${formData.plrContentSummary || 'Not provided'}

Brand Information:
• Author Name: ${formData.authorName}
• Brand Name: ${formData.brandName || 'Not provided'}
• Brand Style: ${formData.brandStyle}
• Target Audience: ${formData.targetAudience}

Target Platforms: ${formData.targetPlatforms.join(', ')}

═══════════════════════════════════════════════════════════════`

  // Amazon KDP Section
  if (formData.targetPlatforms.includes('amazon_kdp') && content.amazonKdp) {
    exportText += `

AMAZON KDP PACKAGE
═══════════════════════════════════════════════════════════════

📚 BOOK TITLES & SUBTITLES
-------------------------------------------------------------------`
    
    content.amazonKdp.titles?.forEach((titleObj, index) => {
      exportText += `

${index + 1}. ${titleObj.title}`
      if (titleObj.subtitle) {
        exportText += `
   Subtitle: ${titleObj.subtitle}`
      }
      exportText += `
   Keywords: ${titleObj.keywords?.join(', ') || 'N/A'}
   Score: ${titleObj.score}/100`
    })

    exportText += `

📖 BOOK DESCRIPTIONS
-------------------------------------------------------------------`
    
    content.amazonKdp.descriptions?.forEach((desc, index) => {
      exportText += `

Description ${index + 1}:
${desc}`
    })

    exportText += `

📂 RECOMMENDED CATEGORIES
-------------------------------------------------------------------
${content.amazonKdp.categories?.map(cat => `• ${cat}`).join('\n') || 'No categories provided'}`

    exportText += `

🔍 SEO KEYWORDS
-------------------------------------------------------------------
${content.amazonKdp.keywords?.join(', ') || 'No keywords provided'}`
  }

  // Etsy Section
  if (formData.targetPlatforms.includes('etsy') && content.etsy) {
    exportText += `

ETSY PACKAGE
═══════════════════════════════════════════════════════════════

🎨 LISTING TITLES
-------------------------------------------------------------------`
    
    content.etsy.titles?.forEach((titleObj, index) => {
      exportText += `

${index + 1}. ${titleObj.title}
   Keywords: ${titleObj.keywords?.join(', ') || 'N/A'}
   Score: ${titleObj.score}/100`
    })

    exportText += `

📝 PRODUCT DESCRIPTIONS
-------------------------------------------------------------------`
    
    content.etsy.descriptions?.forEach((desc, index) => {
      exportText += `

Description ${index + 1}:
${desc}`
    })

    exportText += `

🏷️ SEO TAGS (Maximum 13)
-------------------------------------------------------------------
${content.etsy.tags?.join(', ') || 'No tags provided'}`

    exportText += `

👥 TARGET AUDIENCE SEGMENTS
-------------------------------------------------------------------
${content.etsy.targetAudience?.map(audience => `• ${audience}`).join('\n') || 'No audience segments provided'}`
  }

  // Marketing Section
  if (content.marketing) {
    exportText += `

MARKETING MATERIALS
═══════════════════════════════════════════════════════════════

📱 SOCIAL MEDIA POSTS
-------------------------------------------------------------------`
    
    content.marketing.socialMediaPosts?.forEach((post, index) => {
      exportText += `

Post ${index + 1}:
${post}

-------------------------------------------------------------------`
    })

    exportText += `

📧 EMAIL MARKETING TEMPLATES
-------------------------------------------------------------------`
    
    content.marketing.emailTemplates?.forEach((template, index) => {
      exportText += `

Email Template ${index + 1}:
${template}

-------------------------------------------------------------------`
    })

    exportText += `

📄 PRODUCT DESCRIPTIONS (General)
-------------------------------------------------------------------`
    
    content.marketing.productDescriptions?.forEach((desc, index) => {
      exportText += `

Product Description ${index + 1}:
${desc}

-------------------------------------------------------------------`
    })
  }

  exportText += `

═══════════════════════════════════════════════════════════════
COMPLIANCE CHECKLIST
═══════════════════════════════════════════════════════════════

□ Remove all original author references from PLR content
□ Modify at least 30% of the original content
□ Check for trademark/copyright violations
□ Ensure proper attribution if required by PLR license
□ Validate fair use of any quoted material
□ Add platform-appropriate disclaimers
□ Review content for compliance with platform guidelines
□ Test all titles and descriptions for readability
□ Verify keyword density is appropriate (1-2%)
□ Ensure all content aligns with your brand voice

═══════════════════════════════════════════════════════════════
NEXT STEPS
═══════════════════════════════════════════════════════════════

1. Review and customize the generated content to match your brand
2. Implement the recommended modifications to your PLR content
3. Create professional cover designs for each platform
4. Set up your product listings using the optimized titles and descriptions
5. Monitor performance and adjust keywords based on results
6. Consider creating a content calendar for social media posts
7. Set up email marketing campaigns using the provided templates

═══════════════════════════════════════════════════════════════

Generated by PLR Rebranding Generator
© ${new Date().getFullYear()} - Professional PLR Content Transformation
`

  // Create and download text file
  try {
    console.log('Creating text file blob...')
    const blob = new Blob([exportText], { type: 'text/plain;charset=utf-8' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    const fileName = `${projectName.replace(/[^a-z0-9]/gi, '-')}-${timestamp}.txt`
    
    link.href = url
    link.download = fileName
    link.style.display = 'none'
    
    console.log('Downloading text file:', fileName)
    document.body.appendChild(link)
    link.click()
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    }, 100)
    
    console.log('Text file download initiated')
  } catch (error) {
    console.error('Failed to download text file:', error)
    throw new Error('Failed to create text file download')
  }

  // Also create a JSON export for programmatic use
  try {
    console.log('Creating JSON file blob...')
    const jsonData = {
      projectInfo: {
        title: formData.plrTitle,
        description: formData.plrDescription,
        niche: formData.plrNiche,
        authorName: formData.authorName,
        brandName: formData.brandName,
        brandStyle: formData.brandStyle,
        targetAudience: formData.targetAudience,
        targetPlatforms: formData.targetPlatforms,
        exportDate: new Date().toISOString()
      },
      generatedContent: content
    }

    const jsonBlob = new Blob([JSON.stringify(jsonData, null, 2)], { type: 'application/json' })
    const jsonUrl = window.URL.createObjectURL(jsonBlob)
    const jsonLink = document.createElement('a')
    const jsonFileName = `${projectName.replace(/[^a-z0-9]/gi, '-')}-${timestamp}.json`
    
    jsonLink.href = jsonUrl
    jsonLink.download = jsonFileName
    jsonLink.style.display = 'none'
    
    console.log('Downloading JSON file:', jsonFileName)
    document.body.appendChild(jsonLink)
    jsonLink.click()
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(jsonLink)
      window.URL.revokeObjectURL(jsonUrl)
    }, 200)
    
    console.log('JSON file download initiated')
  } catch (error) {
    console.error('Failed to download JSON file:', error)
    // Don't throw here, as text file might have worked
  }
}
