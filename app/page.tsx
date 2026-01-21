'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useResume } from '@/components/providers'
import { ChevronRight, Sparkles, Download, Zap } from 'lucide-react'

const templates = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and contemporary design with bold typography',
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple elegance with focus on content',
    color: 'from-slate-700 to-slate-800',
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Artistic layout for creative professionals',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Traditional corporate style resume',
    color: 'from-amber-600 to-orange-600',
  },
  {
    id: 'tech',
    name: 'Tech',
    description: 'Developer-friendly with code-like styling',
    color: 'from-green-500 to-emerald-600',
  },
  {
    id: 'elegant',
    name: 'Elegant',
    description: 'Sophisticated with subtle luxury touches',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'vibrant',
    name: 'Vibrant',
    description: 'Bold colors and dynamic layout',
    color: 'from-red-500 to-yellow-500',
  },
  {
    id: 'minimal-color',
    name: 'Minimal Color',
    description: 'Minimal design with accent color',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    id: 'academic',
    name: 'Academic',
    description: 'Perfect for academic and research backgrounds',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'bold',
    name: 'Bold',
    description: 'Strong, impactful resume design',
    color: 'from-fuchsia-500 to-purple-600',
  },
  {
    id: 'timeline',
    name: 'Timeline',
    description: 'Chronological layout with visual timeline',
    color: 'from-teal-500 to-green-600',
  },
  {
    id: 'compact',
    name: 'Compact',
    description: 'Efficient design for one-page resume',
    color: 'from-gray-600 to-gray-700',
  },
]

export default function Home() {
  const { setSelectedTemplate } = useResume()
  const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null)

  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplate(templateId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-8 md:py-6 border-b border-border/40 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary animate-pulse" />
          <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            ResumeFlow
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/pricing">
            <Button variant="ghost" size="sm">
              Pricing
            </Button>
          </Link>
          <Link href="/editor">
            <Button size="sm">
              Get Started
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 md:px-8 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Create Your Perfect Resume in Minutes
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
              Choose from 12 professionally designed templates, customize with ease, and download your polished resume. Start with 5 free builds—pay only $1 for every 5 additional exports.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#templates">
                <Button size="lg" className="group">
                  Explore Templates
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline">
                  <Zap className="w-5 h-5 mr-2" />
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            {[
              {
                icon: Sparkles,
                title: 'Beautiful Templates',
                description: '12 professionally designed templates to choose from',
              },
              {
                icon: Download,
                title: 'Easy Export',
                description: 'Download as PDF with a single click',
              },
              {
                icon: Zap,
                title: 'Pay Per Build',
                description: '$1 for every 5 additional builds after free tier',
              },
            ].map((feature, i) => {
              const Icon = feature.icon
              return (
                <Card key={i} className="p-6 text-center hover:shadow-lg transition-shadow duration-300">
                  <div className="flex justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="px-6 md:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Template</h3>
            <p className="text-muted-foreground">Select a design that matches your professional style</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-700 delay-300">
            {templates.map((template, index) => (
              <div
                key={template.id}
                className="group animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Card
                  className="overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 h-full"
                  onMouseEnter={() => setHoveredTemplate(template.id)}
                  onMouseLeave={() => setHoveredTemplate(null)}
                >
                  {/* Template Preview */}
                  <div className={`bg-gradient-to-br ${template.color} h-48 relative overflow-hidden`}>
                    <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                      <div className="absolute top-4 left-4 right-4 h-3 bg-white/30 rounded" />
                      <div className="absolute top-10 left-4 right-4 space-y-2">
                        <div className="h-2 bg-white/20 rounded w-3/4" />
                        <div className="h-2 bg-white/20 rounded w-full" />
                        <div className="h-2 bg-white/20 rounded w-5/6" />
                      </div>
                    </div>
                  </div>

                  {/* Template Info */}
                  <div className="p-6">
                    <h4 className="font-semibold text-lg mb-2">{template.name}</h4>
                    <p className="text-sm text-muted-foreground mb-4">{template.description}</p>

                    <Link href="/editor" onClick={() => handleSelectTemplate(template.id)}>
                      <Button className="w-full group transition-all duration-300">
                        Use Template
                        <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-8 py-16 bg-primary/5 border-t border-border">
        <div className="max-w-3xl mx-auto text-center animate-in fade-in duration-700 delay-500">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Build Your Resume?</h3>
          <p className="text-lg text-muted-foreground mb-8">Get started with 5 free builds today. Upgrade as you grow.</p>
          <Link href="/editor">
            <Button size="lg" className="group">
              Start Building Now
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-8 py-8 border-t border-border/40 text-center text-sm text-muted-foreground">
        <p>&copy; 2024 ResumeFlow. All rights reserved.</p>
      </footer>
    </div>
  )
}
