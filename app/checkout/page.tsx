'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useResume } from '@/components/providers'
import { ChevronLeft, Check, Zap, AlertCircle } from 'lucide-react'

const packages = [
  {
    builds: 5,
    price: 1,
    popular: false,
    description: 'Perfect for testing',
  },
  {
    builds: 30,
    price: 5,
    popular: true,
    description: 'Most popular',
  },
  {
    builds: 100,
    price: 15,
    popular: false,
    description: 'Best value',
  },
  {
    builds: 250,
    price: 30,
    popular: false,
    description: 'For power users',
  },
]

export default function CheckoutPage() {
  const { credits, setCredits } = useResume()
  const [selectedPackage, setSelectedPackage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [completed, setCompleted] = useState(false)

  const handlePurchase = async (packageIdx: number) => {
    setLoading(true)
    // Simulate payment processing
    setTimeout(() => {
      const newCredits = credits + packages[packageIdx].builds
      setCredits(newCredits)
      setCompleted(true)
      setLoading(false)
      // Reset after 2 seconds
      setTimeout(() => {
        setCompleted(false)
      }, 2000)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 border-b border-border/40 bg-background/95 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <Link href="/editor" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ChevronLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Editor</span>
          </Link>

          <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">{credits} builds left</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get More Builds</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible pricing that grows with you. One payment, unlimited creativity. Each package includes unlimited resume edits—pay only when you download.
          </p>
        </div>

        {/* Info Box */}
        <Card className="mb-12 p-6 bg-blue-50 border-blue-200">
          <div className="flex gap-4">
            <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">How it works</h3>
              <p className="text-sm text-blue-800">
                You get 5 free builds when you sign up. Each purchase gives you more builds. A &quot;build&quot; is one download of your resume. Edit as many times as you want, then download when ready!
              </p>
            </div>
          </div>
        </Card>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className="group animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <Card
                className={`h-full transition-all duration-300 hover:shadow-xl ${
                  pkg.popular ? 'ring-2 ring-primary scale-105 md:scale-110' : 'hover:scale-105'
                }`}
              >
                <div className="p-6 h-full flex flex-col">
                  {pkg.popular && (
                    <div className="mb-3 inline-block">
                      <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                        POPULAR
                      </span>
                    </div>
                  )}

                  <div className="mb-6 flex-1">
                    <div className="mb-3">
                      <p className="text-muted-foreground text-sm">{pkg.description}</p>
                    </div>
                    <div className="mb-4">
                      <span className="text-4xl font-bold">${pkg.price}</span>
                      <span className="text-muted-foreground ml-2">/one time</span>
                    </div>
                    <div className="text-3xl font-bold text-primary mb-6">
                      {pkg.builds} builds
                    </div>
                    <p className="text-xs text-muted-foreground">
                      ${(pkg.price / pkg.builds * 5).toFixed(2)} per 5 downloads
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="mb-6 space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      Unlimited edits
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      All 12 templates
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      PDF downloads
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      Lifetime access
                    </li>
                  </ul>

                  <Button
                    onClick={() => {
                      setSelectedPackage(idx)
                      handlePurchase(idx)
                    }}
                    disabled={loading && selectedPackage === idx}
                    className="w-full group transition-all duration-300"
                    variant={pkg.popular ? 'default' : 'outline'}
                  >
                    {completed && selectedPackage === idx ? (
                      <span className="flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        Purchased!
                      </span>
                    ) : loading && selectedPackage === idx ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 group-hover:translate-x-0.5 transition-transform">
                        Get {pkg.builds} Builds
                        <Zap className="w-4 h-4" />
                      </span>
                    )}
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto animate-in fade-in duration-700 delay-500">
          <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: 'What exactly is a "build"?',
                a: 'A build is one download of your resume. You can edit your resume unlimited times, but each time you download it as a PDF, it uses one build. Edit as much as you need, then download when ready!',
              },
              {
                q: 'Do my unused builds expire?',
                a: 'No! Your builds never expire. Once purchased, they are yours forever and can be used anytime.',
              },
              {
                q: 'Can I change templates after starting?',
                a: 'Absolutely! You can switch between all 12 templates anytime while editing. Your data is preserved.',
              },
              {
                q: 'Is there a limit to how many resumes I can create?',
                a: 'You can create as many different resumes as you want. Each uses builds only when you download.',
              },
            ].map((item, i) => (
              <Card key={i} className="p-6">
                <h3 className="font-semibold mb-2">{item.q}</h3>
                <p className="text-sm text-muted-foreground">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center animate-in fade-in duration-700 delay-700">
          <Link href="/editor">
            <Button size="lg" variant="outline">
              Continue Editing with Current Builds ({credits})
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
