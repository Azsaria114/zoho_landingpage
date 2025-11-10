'use client'

import { useState } from 'react'
import { ArrowRight, Mail, CheckCircle2 } from 'lucide-react'

export default function FooterCTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Newsletter signup:', email)
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="relative overflow-hidden py-16 lg:py-24 bg-gradient-to-br from-white via-white to-slate-50 border-t border-gray-200">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(37,99,235,0.06)_0%,rgba(5,150,105,0.05)_40%,rgba(234,88,12,0.06)_100%)]"></div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-blue/30 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div
              className="inline-flex items-center gap-3 px-6 py-1.5 rounded-full border border-transparent text-primary-blue mb-6"
              style={{
                background:
                  'linear-gradient(0deg, rgba(255,255,255,0.97), rgba(255,255,255,0.97)) padding-box, linear-gradient(135deg, rgba(40,86,163,0.65), rgba(15,163,107,0.65), rgba(255,111,31,0.65)) border-box',
                backgroundClip: 'padding-box, border-box',
                boxShadow: '0 16px 36px rgba(15,23,42,0.12)',
              }}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.28em]">Zoho Insights</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4 leading-tight">
              Stay Updated with Zoho India Insights
            </h2>
            
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Get the latest Zoho updates, GST compliance alerts, and India-focused playbooks delivered to your inbox.
            </p>
          </div>

          {/* Newsletter Form - Centered */}
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full pl-12 pr-5 py-4 rounded-xl border-2 border-transparent outline-none transition-all bg-white text-base focus:ring-2 focus:ring-primary-orange/20"
                    style={{
                      background:
                        'linear-gradient(#ffffff,#ffffff) padding-box, linear-gradient(135deg, rgba(40,86,163,0.65), rgba(15,163,107,0.65), rgba(255,111,31,0.65)) border-box',
                    }}
                  />
                </div>
                <button
                  type="submit"
                  className="bg-primary-orange text-white px-8 py-4 rounded-xl font-semibold text-base hover:bg-primary-orange/90 transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-lg hover:shadow-xl"
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Subscribed!
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-gray-500 text-center">
                We respect your privacy. Unsubscribe at any time. No spam, ever.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

