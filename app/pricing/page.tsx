'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ChevronLeft, Check, Zap, Download, Sparkles } from 'lucide-react'

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 border-b border-border/40 bg-background/95 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ChevronLeft className="w-5 h-5" />
            <span className="font-semibold">Back Home</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Start with 5 free builds. Pay only when you download. No hidden fees, no subscriptions.
          </p>

          {/* Free Tier Highlight */}
          <Card className="inline-block p-6 bg-primary/5 border-primary/20 mb-8">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="font-semibold">Get 5 free builds when you sign up</span>
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
          </Card>
        </div>

        {/* Pricing Model Explanation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: Download,
              title: 'Pay Per Download',
              description: 'Only pay when you download your resume. Edit unlimited times for free.',
            },
            {
              icon: Zap,
              title: 'Flexible Builds',
              description: '$1 for every 5 builds. Buy what you need, builds never expire.',
            },
            {
              icon: Sparkles,
              title: 'No Subscriptions',
              description: 'One-time payments. No monthly fees, no lock-in, complete freedom.',
            },
          ].map((item, i) => {
            const Icon = item.icon
            return (
              <Card
                key={i}
                className="p-6 text-center hover:shadow-lg transition-shadow duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            )
          })}
        </div>

        {/* Build Packages */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Get More Builds</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { builds: 5, price: 1, badge: 'Free Starter' },
              { builds: 30, price: 5, badge: 'Popular' },
              { builds: 100, price: 15, badge: 'Best Value' },
              { builds: 250, price: 30, badge: 'Professional' },
            ].map((pkg, i) => (
              <Card
                key={i}
                className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span className="text-xs font-bold text-primary uppercase tracking-widest">{pkg.badge}</span>
                <div className="mt-4 mb-6">
                  <div className="text-4xl font-bold mb-2">${pkg.price}</div>
                  <div className="text-3xl font-bold text-primary mb-2">{pkg.builds}</div>
                  <p className="text-xs text-muted-foreground">
                    ${(pkg.price / pkg.builds * 5).toFixed(2)} per 5 builds
                  </p>
                </div>
                <Link href="/editor">
                  <Button className="w-full mb-4">Choose Plan</Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">What's Included</h2>
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted">
                    <th className="px-6 py-4 text-left font-semibold">Feature</th>
                    <th className="px-6 py-4 text-center font-semibold">Free</th>
                    <th className="px-6 py-4 text-center font-semibold">All Plans</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: 'Resume Editor', free: true, paid: true },
                    { feature: 'Template Access', free: '1', paid: '12+ Templates' },
                    { feature: 'Unlimited Edits', free: true, paid: true },
                    { feature: 'PDF Download', free: false, paid: '✓' },
                    { feature: 'Builds Included', free: '5', paid: 'Your Plan' },
                    { feature: 'Lifetime Access', free: false, paid: '✓' },
                    { feature: 'No Watermarks', free: false, paid: '✓' },
                    { feature: 'Email Support', free: false, paid: '✓' },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4">{row.feature}</td>
                      <td className="px-6 py-4 text-center">
                        {row.free === true ? (
                          <Check className="w-5 h-5 text-primary mx-auto" />
                        ) : row.free === false ? (
                          <span className="text-muted-foreground">—</span>
                        ) : (
                          row.free
                        )}
                      </td>
                      <td className="px-6 py-4 text-center font-semibold">{row.paid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">FAQ</h2>
          <div className="space-y-6">
            {[
              {
                q: 'How many resumes can I create?',
                a: 'You can create unlimited resumes. Use your builds only when you download.',
              },
              {
                q: 'Do builds expire?',
                a: 'No! Your builds never expire. Once purchased, they\'re yours forever.',
              },
              {
                q: 'Can I switch templates?',
                a: 'Yes! Switch between all 12 templates anytime. Your data is always preserved.',
              },
              {
                q: 'Is there a daily limit?',
                a: 'No limits. Download as many times as you want, as long as you have builds.',
              },
              {
                q: 'What if I run out of builds?',
                a: 'Just purchase more! You can get more builds anytime from the checkout page.',
              },
              {
                q: 'Do you offer refunds?',
                a: 'Yes, if you\'re not satisfied within 30 days. Contact us at support@resumeflow.com',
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
        <div className="mt-16 text-center animate-in fade-in duration-700 delay-500">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Your Resume?</h2>
          <Link href="/editor">
            <Button size="lg" className="gap-2">
              Start for Free
              <Sparkles className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
