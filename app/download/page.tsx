'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useResume } from '@/components/providers'
import { TemplateRenderer } from '@/components/templates'
import { ChevronLeft, Download, CheckCircle, AlertCircle } from 'lucide-react'
import { exportResumeToPDF } from '@/lib/pdf-export'

export default function DownloadPage() {
  const { resumeData, selectedTemplate, credits, setCredits } = useResume()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    // Validate that user has credits
    if (credits <= 0) {
      setError('You need builds to download your resume. Please purchase more.')
    }
  }, [credits])

  const handleDownloadPDF = async () => {
    if (credits <= 0) {
      setError('You need builds to download. Please purchase more builds.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Create a temporary container for rendering
      const tempContainer = document.createElement('div')
      tempContainer.id = 'temp-resume-pdf'
      tempContainer.style.position = 'absolute'
      tempContainer.style.left = '-9999px'
      tempContainer.style.width = '8.5in'
      tempContainer.innerHTML = `
        <div style="width: 8.5in; height: 11in; background: white;">
          ${document.getElementById('resume-preview')?.innerHTML || ''}
        </div>
      `
      document.body.appendChild(tempContainer)

      // Export to PDF
      const fileName = `${resumeData.fullName || 'resume'}-${new Date().toISOString().split('T')[0]}.pdf`
      await exportResumeToPDF('temp-resume-pdf', fileName)

      // Deduct one build
      setCredits(credits - 1)

      // Clean up
      document.body.removeChild(tempContainer)

      setSuccess(true)
      setTimeout(() => {
        setSuccess(false)
      }, 3000)
    } catch (err) {
      console.error(err)
      setError('Failed to generate PDF. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 border-b border-border/40 bg-background/95 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/editor" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ChevronLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Editor</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Preview */}
          <div className="lg:col-span-2 animate-in fade-in slide-in-from-left-4 duration-700">
            <Card className="p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-4">Resume Preview</h2>
              <div
                id="resume-preview"
                className="bg-white rounded-lg border border-border overflow-hidden shadow-lg"
              >
                <div className="scale-75 origin-top-left">
                  <TemplateRenderer templateId={selectedTemplate} data={resumeData} />
                </div>
              </div>
            </Card>
          </div>

          {/* Right: Download Details */}
          <div className="animate-in fade-in slide-in-from-right-4 duration-700">
            <Card className="p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Download Resume</h2>

              {/* Credits Info */}
              <div className="mb-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm text-muted-foreground mb-2">Builds Available</p>
                <p className="text-3xl font-bold text-primary">{credits}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  This download will use 1 build
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-4 bg-destructive/10 rounded-lg border border-destructive/20 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-destructive mb-1">Unable to Download</p>
                    <p className="text-xs text-destructive/80">{error}</p>
                    {credits <= 0 && (
                      <Link href="/checkout" className="text-xs font-semibold text-destructive hover:underline mt-2 block">
                        Purchase Builds →
                      </Link>
                    )}
                  </div>
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200 flex gap-3 animate-in fade-in duration-300">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-green-900">Download Complete!</p>
                    <p className="text-xs text-green-800 mt-1">Your resume has been saved as PDF</p>
                  </div>
                </div>
              )}

              {/* Download Button */}
              <Button
                onClick={handleDownloadPDF}
                disabled={loading || error !== null}
                size="lg"
                className="w-full gap-2 mb-4"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Preparing PDF...
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    Download as PDF
                  </>
                )}
              </Button>

              {/* Info */}
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold mb-2">File Format</p>
                  <p className="text-muted-foreground text-xs">
                    High-quality PDF compatible with all devices and ATS systems
                  </p>
                </div>

                <div>
                  <p className="font-semibold mb-2">File Name</p>
                  <p className="text-muted-foreground text-xs font-mono">
                    {resumeData.fullName || 'resume'}-{new Date().toISOString().split('T')[0]}.pdf
                  </p>
                </div>

                <div>
                  <p className="font-semibold mb-2">Template</p>
                  <p className="text-muted-foreground text-xs capitalize">{selectedTemplate}</p>
                </div>
              </div>

              {/* Continue Button */}
              <div className="mt-6 pt-6 border-t border-border">
                <Link href="/editor" className="block">
                  <Button variant="outline" className="w-full bg-transparent">
                    Continue Editing
                  </Button>
                </Link>
              </div>

              {/* Get More Builds */}
              {credits <= 2 && (
                <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-xs font-semibold text-amber-900 mb-2">Running Low on Builds?</p>
                  <p className="text-xs text-amber-800 mb-3">
                    Get more builds to continue downloading resumes
                  </p>
                  <Link href="/checkout" className="block">
                    <Button size="sm" variant="outline" className="w-full bg-transparent">
                      Get More Builds
                    </Button>
                  </Link>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
