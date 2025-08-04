import { WizardFormData } from './types'

interface GoogleDriveConfig {
  clientId: string
  apiKey: string
  scope: string
  discoveryDoc: string
}

class GoogleDriveUploader {
  private gapi: any
  private tokenClient: any
  private isInitialized = false
  
  private config: GoogleDriveConfig = {
    clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '',
    apiKey: process.env.NEXT_PUBLIC_GOOGLE_API_KEY || '',
    scope: 'https://www.googleapis.com/auth/drive.file',
    discoveryDoc: 'https://www.googleapis.com/discovery/v1/apis/drive/v3/rest'
  }

  async initialize(): Promise<void> {
    return new Promise((resolve, reject) => {
      // Load Google API script if not already loaded
      if (!window.gapi) {
        const script = document.createElement('script')
        script.src = 'https://apis.google.com/js/api.js'
        script.onload = () => this.loadGapi().then(resolve).catch(reject)
        script.onerror = () => reject(new Error('Failed to load Google API script'))
        document.head.appendChild(script)
      } else {
        this.loadGapi().then(resolve).catch(reject)
      }
    })
  }

  private async loadGapi(): Promise<void> {
    return new Promise((resolve, reject) => {
      window.gapi.load('api', async () => {
        try {
          await window.gapi.api.init()
          await window.gapi.api.load('drive', 'v3')
          
          // Load Google Identity Services
          if (!window.google?.accounts?.oauth2) {
            const script = document.createElement('script')
            script.src = 'https://accounts.google.com/gsi/client'
            script.onload = () => {
              this.initializeAuth()
              this.isInitialized = true
              resolve()
            }
            script.onerror = () => reject(new Error('Failed to load Google Identity Services'))
            document.head.appendChild(script)
          } else {
            this.initializeAuth()
            this.isInitialized = true
            resolve()
          }
        } catch (error) {
          reject(error)
        }
      })
    })
  }

  private initializeAuth(): void {
    this.tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: this.config.clientId,
      scope: this.config.scope,
      callback: '', // Will be set when requesting access
    })
  }

  async uploadAsGoogleDoc(formData: WizardFormData): Promise<string> {
    if (!this.isInitialized) {
      await this.initialize()
    }

    if (!this.config.clientId || !this.config.apiKey) {
      throw new Error('Google API credentials not configured. Please set NEXT_PUBLIC_GOOGLE_CLIENT_ID and NEXT_PUBLIC_GOOGLE_API_KEY environment variables.')
    }

    // Request access token
    const accessToken = await this.getAccessToken()
    
    // Set the API key and access token
    window.gapi.client.setApiKey(this.config.apiKey)
    window.gapi.client.setToken({ access_token: accessToken })

    // Create document content
    const docContent = this.createDocumentContent(formData)
    const fileName = `${formData.plrTitle || 'PLR-Content'}-Generated-Content`

    try {
      // Upload to Google Drive as a Google Doc
      const fileMetadata = {
        name: fileName,
        mimeType: 'application/vnd.google-apps.document'
      }

      const form = new FormData()
      form.append('metadata', new Blob([JSON.stringify(fileMetadata)], { type: 'application/json' }))
      form.append('file', new Blob([docContent], { type: 'text/plain' }))

      const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`
        },
        body: form
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(`Upload failed: ${errorData.error?.message || response.statusText}`)
      }

      const result = await response.json()
      
      // Make the file accessible (optional - creates a shareable link)
      await this.makeFileShareable(result.id, accessToken)
      
      return `https://docs.google.com/document/d/${result.id}/edit`
    } catch (error) {
      console.error('Google Drive upload error:', error)
      throw new Error(`Failed to upload to Google Drive: ${error.message}`)
    }
  }

  private async getAccessToken(): Promise<string> {
    return new Promise((resolve, reject) => {
      this.tokenClient.callback = (response: any) => {
        if (response.error !== undefined) {
          reject(new Error(`Authentication failed: ${response.error}`))
        } else {
          resolve(response.access_token)
        }
      }
      
      if (window.gapi.client.getToken() === null) {
        this.tokenClient.requestAccessToken({ prompt: 'consent' })
      } else {
        this.tokenClient.requestAccessToken({ prompt: '' })
      }
    })
  }

  private async makeFileShareable(fileId: string, accessToken: string): Promise<void> {
    try {
      await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}/permissions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          role: 'reader',
          type: 'anyone'
        })
      })
    } catch (error) {
      console.warn('Failed to make file shareable:', error)
      // Non-critical error - file is still created
    }
  }

  private createDocumentContent(formData: WizardFormData): string {
    const content = formData.generatedContent!
    let docText = `PLR REBRANDING GENERATOR - GENERATED CONTENT\n`
    docText += `${'='.repeat(50)}\n\n`
    docText += `Generated on: ${new Date().toLocaleDateString()}\n`
    docText += `Project: ${formData.plrTitle}\n`
    docText += `Author: ${formData.authorName}\n`
    docText += `Niche: ${formData.plrNiche}\n\n`

    if (formData.targetPlatforms.includes('amazon_kdp') && content.amazonKdp) {
      docText += `AMAZON KDP CONTENT\n`
      docText += `${'='.repeat(20)}\n\n`
      
      docText += `BOOK TITLES:\n`
      docText += `${'-'.repeat(12)}\n`
      content.amazonKdp.titles?.forEach((titleObj, i) => {
        docText += `${i + 1}. ${titleObj.title}\n`
        if (titleObj.subtitle) docText += `   Subtitle: ${titleObj.subtitle}\n`
        docText += `   Score: ${titleObj.score}/100\n`
        docText += `   Keywords: ${titleObj.keywords?.join(', ')}\n\n`
      })

      docText += `BOOK DESCRIPTIONS:\n`
      docText += `${'-'.repeat(17)}\n`
      content.amazonKdp.descriptions?.forEach((desc, i) => {
        docText += `Description ${i + 1}:\n${desc}\n\n`
      })

      docText += `RECOMMENDED CATEGORIES:\n`
      docText += `${'-'.repeat(22)}\n`
      content.amazonKdp.categories?.forEach((category, i) => {
        docText += `• ${category}\n`
      })
      docText += `\n`

      docText += `KEYWORDS:\n`
      docText += `${'-'.repeat(9)}\n`
      docText += `${content.amazonKdp.keywords?.join(', ')}\n\n\n`
    }

    if (formData.targetPlatforms.includes('etsy') && content.etsy) {
      docText += `ETSY CONTENT\n`
      docText += `${'='.repeat(12)}\n\n`
      
      docText += `LISTING TITLES:\n`
      docText += `${'-'.repeat(14)}\n`
      content.etsy.titles?.forEach((titleObj, i) => {
        docText += `${i + 1}. ${titleObj.title}\n`
        docText += `   Score: ${titleObj.score}/100\n`
        docText += `   Keywords: ${titleObj.keywords?.join(', ')}\n\n`
      })

      docText += `PRODUCT DESCRIPTIONS:\n`
      docText += `${'-'.repeat(20)}\n`
      content.etsy.descriptions?.forEach((desc, i) => {
        docText += `Description ${i + 1}:\n${desc}\n\n`
      })

      docText += `SEO TAGS:\n`
      docText += `${'-'.repeat(9)}\n`
      docText += `${content.etsy.tags?.join(', ')}\n\n`

      docText += `TARGET AUDIENCE:\n`
      docText += `${'-'.repeat(15)}\n`
      content.etsy.targetAudience?.forEach((audience, i) => {
        docText += `• ${audience}\n`
      })
      docText += `\n\n`
    }

    if (content.marketing) {
      docText += `MARKETING MATERIALS\n`
      docText += `${'='.repeat(18)}\n\n`
      
      docText += `SOCIAL MEDIA POSTS:\n`
      docText += `${'-'.repeat(18)}\n`
      content.marketing.socialMediaPosts?.forEach((post, i) => {
        docText += `Post ${i + 1}:\n${post}\n\n`
      })

      docText += `EMAIL TEMPLATES:\n`
      docText += `${'-'.repeat(15)}\n`
      content.marketing.emailTemplates?.forEach((template, i) => {
        docText += `Template ${i + 1}:\n${template}\n\n`
      })

      docText += `PRODUCT DESCRIPTIONS:\n`
      docText += `${'-'.repeat(20)}\n`
      content.marketing.productDescriptions?.forEach((desc, i) => {
        docText += `Description ${i + 1}:\n${desc}\n\n`
      })
    }

    return docText
  }
}

// Export singleton instance
export const googleDriveUploader = new GoogleDriveUploader()

// Type declarations for global objects
declare global {
  interface Window {
    gapi: any
    google: any
  }
}
