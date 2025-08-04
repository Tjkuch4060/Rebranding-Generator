
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  BookOpen, Target, Zap, Shield, Download, Sparkles, 
  FileText, Search, Users, TrendingUp, CheckCircle, Star 
} from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    icon: BookOpen,
    title: "Smart Intake Form",
    description: "Multi-step wizard collecting PLR content details, target platforms, and brand identity with file upload capability.",
    badge: "Essential",
    color: "blue"
  },
  {
    icon: Target,
    title: "Content Analysis Dashboard",
    description: "AI-powered assessment of your PLR content with quality scoring, modification recommendations, and improvement suggestions.",
    badge: "AI-Powered",
    color: "green"
  },
  {
    icon: Zap,
    title: "Platform-Specific Generation",
    description: "Generate 5 optimized titles, descriptions, and keywords specifically tailored for Amazon KDP and Etsy success.",
    badge: "Optimized",
    color: "purple"
  },
  {
    icon: Shield,
    title: "Compliance Checker",
    description: "Legal compliance guidelines, platform requirements, PLR license verification, and copyright guidance.",
    badge: "Security",
    color: "red"
  },
  {
    icon: FileText,
    title: "Marketing Templates",
    description: "Pre-built templates for product listings, SEO optimization guides, and social media promotion materials.",
    badge: "Templates",
    color: "orange"
  },
  {
    icon: Download,
    title: "Professional Export",
    description: "Download organized PDF/Word packages with platform-specific content, checklists, and action items.",
    badge: "Export",
    color: "indigo"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
}

export function FeatureGrid() {
  return (
    <section id="features" className="py-20 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm bg-blue-100 text-blue-700 border-blue-200">
              <Star className="w-4 h-4 mr-2" />
              Complete PLR Solution
            </Badge>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-900 mb-4"
          >
            Everything You Need to <span className="text-blue-600">Rebrand PLR Content</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            From content analysis to professional export, our comprehensive platform handles every aspect of PLR content transformation
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            const colorClasses = {
              blue: "bg-blue-100 text-blue-600 border-blue-200",
              green: "bg-green-100 text-green-600 border-green-200", 
              purple: "bg-purple-100 text-purple-600 border-purple-200",
              red: "bg-red-100 text-red-600 border-red-200",
              orange: "bg-orange-100 text-orange-600 border-orange-200",
              indigo: "bg-indigo-100 text-indigo-600 border-indigo-200"
            }

            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-gray-200">
                  <CardHeader className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[feature.color as keyof typeof colorClasses]}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {feature.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">5x</div>
              <div className="text-gray-600">Faster Content Creation</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600">Platform Compliance Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">100+</div>
              <div className="text-gray-600">Marketing Templates</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
