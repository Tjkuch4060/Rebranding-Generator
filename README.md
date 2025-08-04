# PLR Rebranding Generator

A comprehensive AI-powered platform for transforming Private Label Rights (PLR) content into professional, market-ready digital products optimized for Amazon KDP, Etsy, and Shopify.

![PLR Rebranding Generator](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🚀 Features

### Core Functionality
- **AI-Powered Content Generation** - Transform PLR content using OpenAI/Claude APIs
- **Multi-Platform Optimization** - Amazon KDP, Etsy, Shopify-specific content
- **Professional Cover Design** - AI-generated ebook covers with multiple variations
- **Content Analytics** - Real-time readability, SEO, and optimization analysis
- **Version Control** - Save, manage, and compare content iterations
- **Export & Integration** - Google Docs upload, file downloads, and more

### Advanced Features
- **Content Analytics Dashboard** - Flesch readability scores, keyword density analysis
- **Smart Suggestions** - AI-powered improvement recommendations
- **Template System** - Reusable content templates and formats
- **Batch Processing** - Handle multiple PLR projects efficiently
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile

## 🛠 Tech Stack

- **Frontend:** Next.js 14, React 18, TypeScript
- **Styling:** Tailwind CSS, Radix UI Components
- **Backend:** Next.js API Routes, Server Actions
- **Database:** Prisma ORM (PostgreSQL/SQLite)
- **AI Integration:** OpenAI GPT, Anthropic Claude
- **Cloud Services:** Google Drive API, Google Docs API
- **Authentication:** NextAuth.js (optional)

## 📋 User Workflow

### Step-by-Step Process
1. **Upload PLR Content** - Drag & drop files or paste content directly
2. **Select Target Platforms** - Choose Amazon KDP, Etsy, Shopify, or multiple
3. **Configure Brand Details** - Set author info, brand style, target audience
4. **Customize Preferences** - Adjust tone, keywords, content structure
5. **Generate & Optimize** - AI creates platform-specific content with analytics
6. **Design Covers** - Generate professional ebook covers with customization
7. **Export & Share** - Download packages or upload to Google Docs

## 🎯 Platform-Specific Optimization

### Amazon KDP
- Optimized book titles and subtitles
- Professional descriptions with keywords
- Category recommendations
- Compliance guidelines

### Etsy
- SEO-optimized listing titles
- Compelling product descriptions
- Strategic tag recommendations (13 max)
- Target audience insights

### Shopify
- E-commerce focused content
- Product descriptions and marketing copy
- Customer-focused messaging
- Conversion optimization

## 📊 Analytics & Insights

- **Readability Analysis** - Flesch Reading Ease scoring
- **Keyword Optimization** - Density analysis and suggestions
- **SEO Scoring** - Content optimization recommendations
- **Platform Scoring** - Marketplace-specific optimization metrics
- **Performance Tracking** - Version comparison and improvement tracking

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/Rebranding-Generator.git
   cd Rebranding-Generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure your API keys** (see Environment Variables section)

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 🔧 Environment Variables

Create a `.env.local` file with the following variables:

```env
# Required for AI content generation
OPENAI_API_KEY=your_openai_api_key
# OR
CLAUDE_API_KEY=your_anthropic_api_key

# Optional: Google Docs Integration
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_oauth_client_id
NEXT_PUBLIC_GOOGLE_API_KEY=your_google_api_key

# Optional: Enhanced Image Generation
REPLICATE_API_TOKEN=your_replicate_token
IMAGE_GENERATION_API_KEY=your_image_api_key

# Optional: Database (for user accounts)
DATABASE_URL=your_database_url
```

### API Key Setup Instructions

#### OpenAI API
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a new API key
3. Add to your `.env.local` as `OPENAI_API_KEY`

#### Google Docs Integration
1. Visit [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Google Drive API and Google Docs API
4. Create OAuth 2.0 credentials and API key
5. Add your domain to authorized origins

#### Anthropic Claude (Alternative)
1. Get API key from [Anthropic Console](https://console.anthropic.com)
2. Add as `CLAUDE_API_KEY`

## 📁 Project Structure

```
├── app/                     # Next.js 14 App Router
│   ├── api/                # API routes
│   │   ├── analytics/      # Content analysis endpoints
│   │   ├── content-versions/ # Version management
│   │   ├── generate-content/ # AI content generation
│   │   ├── generate-cover/ # Cover design generation
│   │   └── export-content/ # Export functionality
│   ├── dashboard/          # Dashboard pages
│   └── globals.css         # Global styles
├── components/             # React components
│   ├── analytics/          # Analytics dashboard
│   ├── content/           # Content management
│   ├── covers/            # Cover generation
│   ├── dashboard/         # Dashboard components
│   ├── integrations/      # Third-party integrations
│   ├── ui/               # Reusable UI components
│   └── wizard/           # Multi-step wizard
├── lib/                   # Utility functions
│   ├── types.ts          # TypeScript definitions
│   ├── google-drive.ts   # Google API integration
│   └── export-utils.ts   # Export functionality
├── prisma/               # Database schema
└── public/              # Static assets
```

## 🎨 UI Components

Built with **Radix UI** and **Tailwind CSS** for:
- Fully accessible components
- Consistent design system
- Dark/light theme support
- Mobile-responsive layouts
- Professional styling

## 📈 Content Analytics

### Real-Time Analysis
- **Readability Scoring** - Flesch Reading Ease algorithm
- **Keyword Density** - Automatic extraction and optimization
- **SEO Analysis** - Content structure and optimization tips
- **Platform Scoring** - Marketplace-specific recommendations

### Performance Insights
- Content statistics (word count, sentences, paragraphs)
- Improvement suggestions with actionable steps
- Platform optimization scores
- Historical performance tracking

## 🔄 Version Management

- **Save Content Versions** - Keep track of iterations
- **Search & Filter** - Find versions by tags, platform, date
- **Compare Versions** - Side-by-side content comparison
- **Rollback Capability** - Restore previous versions
- **Metadata Tracking** - Analytics, tags, descriptions

## 🎨 Cover Generation

### Design Features
- **4 Professional Templates** - Various styles and layouts
- **Color Customization** - 6 color schemes available
- **Typography Optimization** - Automatic font sizing and layout
- **SVG-Based** - Scalable, high-quality graphics
- **Instant Download** - PNG/SVG export options

### Templates
- **Professional Gradient** - Modern with clean typography
- **Minimalist Clean** - Simple, elegant design
- **Bold Impact** - Strong visual presence
- **Creative Modern** - Contemporary layouts

## 📤 Export Options

### File Formats
- **Organized ZIP Package** - Complete content bundle
- **Individual Text Files** - Platform-specific content
- **Google Docs** - Direct upload with formatting
- **CSV/Excel** - Data export for analysis

### Integration Options
- **Google Drive** - Automatic cloud storage
- **Direct Download** - Local file management
- **Clipboard Copy** - Quick content copying
- **Shareable Links** - Collaboration-ready

## 🔒 Security & Privacy

- **API Key Protection** - Environment variable security
- **Content Privacy** - No data stored without permission
- **Secure Authentication** - OAuth 2.0 implementation
- **HTTPS Enforced** - Encrypted data transmission
- **GDPR Compliant** - Privacy-first approach

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Docker
```bash
# Build the image
docker build -t plr-generator .

# Run the container
docker run -p 3000:3000 plr-generator
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run E2E tests
npm run test:e2e
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation:** Check the `/docs` folder for detailed guides
- **Issues:** Report bugs via GitHub Issues
- **Discussions:** Use GitHub Discussions for questions
- **Email:** support@plr-generator.com

## 🎉 Acknowledgments

- **OpenAI** for GPT API
- **Anthropic** for Claude API
- **Vercel** for hosting platform
- **Radix UI** for accessible components
- **Tailwind CSS** for styling system

---

**Made with ❤️ for content creators and digital entrepreneurs**
