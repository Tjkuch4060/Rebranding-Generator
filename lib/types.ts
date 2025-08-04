
export interface WizardFormData {
  // PLR Content Details
  plrTitle: string
  plrDescription: string
  plrNiche: string
  plrFile: File | null
  plrContentSummary: string
  
  // Target Platforms
  targetPlatforms: string[]
  
  // Brand Identity
  authorName: string
  brandName: string
  targetAudience: string
  brandStyle: string
  
  // Project Info
  projectTitle: string
  projectDescription: string
  
  // Generated Content
  generatedContent?: GeneratedContent
}

export interface ContentAnalysisResult {
  qualityScore: number
  readabilityScore: number
  uniquenessScore: number
  modifications: string[]
  strengths: string[]
  weaknesses: string[]
  kdpOptimizations: string[]
  etsyOptimizations: string[]
}

export interface GeneratedContent {
  amazonKdp: {
    titles: Array<{
      title: string
      subtitle?: string
      keywords: string[]
      score: number
    }>
    descriptions: string[]
    categories: string[]
    keywords: string[]
  }
  etsy: {
    titles: Array<{
      title: string
      keywords: string[]
      score: number
    }>
    descriptions: string[]
    tags: string[]
    targetAudience: string[]
  }
  marketing: {
    socialMediaPosts: string[]
    emailTemplates: string[]
    productDescriptions: string[]
  }
}

export interface Project {
  id: string
  title: string
  description?: string
  status: 'draft' | 'in_progress' | 'completed'
  plrTitle?: string
  plrDescription?: string
  plrNiche?: string
  plrFileName?: string
  plrFileSize?: number
  plrContentSummary?: string
  targetPlatforms: string[]
  authorName?: string
  brandName?: string
  targetAudience?: string
  brandStyle?: string
  generatedContent?: GeneratedContent
  createdAt: Date
  updatedAt: Date
}
