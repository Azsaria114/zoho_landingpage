'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    question: 'Is my data secure with Zoho?',
    answer: 'Zoho operates ISO 27001, SOC 2, and GDPR compliant data centres with 99.9% uptime SLAs. Triway configures MFA, audit trails, and retention policies aligned to the Digital Personal Data Protection Act and your internal governance.',
  },
  {
    question: 'How long does onboarding take?',
    answer: 'Typical engagements run 4–8 weeks depending on scope. We follow a six-stage framework covering discovery, blueprinting, build, testing, go-live, and hypercare with minimal disruption to operations.',
  },
  {
    question: 'Can Zoho be customized for my business?',
    answer: 'Yes. We tailor workflows, approvals, and automations in Zoho CRM, Creator, and Flow, and integrate with ERPs, banking systems, GST portals, and bespoke applications via APIs and middleware.',
  },
  {
    question: 'Can Zoho handle Indian tax and compliance?',
    answer: 'Zoho Books, Payroll, and related apps support GST, e-invoicing, TDS, PF/ESI, and state-wise labour requirements. Triway configures statutory templates, automated filings, and audit-ready documentation for finance and HR teams.',
  },
  {
    question: 'What kind of support do you provide?',
    answer: 'We provide 24/7 India-based support via phone, email, and managed Slack/Teams channels. Packages include a dedicated success manager, quarterly optimisation reviews, and rapid-response war rooms for critical releases.',
  },
]

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="relative overflow-hidden bg-gradient-to-br from-[#0F1B35] via-[#142B4A] to-[#0A2035] py-16 lg:py-24 text-white">
      <div className="absolute inset-0 -z-10">
        <div className="pattern-grid-light opacity-30" />
        <div className="absolute left-[-12%] top-[-40px] h-72 w-72 rounded-full bg-[rgba(40,86,163,0.45)] blur-[220px]" />
        <div className="absolute right-[-16%] bottom-[-60px] h-80 w-80 rounded-full bg-[rgba(255,111,31,0.42)] blur-[240px]" />
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[rgba(255,111,31,0.45)] to-transparent" />
        <div
          className="absolute left-[8%] top-[30%] h-24 w-56 -rotate-4 rounded-[28px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(18,44,92,0.3), rgba(18,44,92,0.18)) padding-box, linear-gradient(135deg, rgba(40,86,163,0.55), rgba(15,163,107,0.55)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
        <div
          className="absolute right-[10%] bottom-[22%] h-22 w-52 rotate-6 rounded-[28px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(18,44,92,0.28), rgba(18,44,92,0.14)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.5), rgba(15,163,107,0.5)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      </div>
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-12 text-center lg:mb-16">
            <span
              className="inline-flex items-center justify-center rounded-full border-2 border-transparent bg-white/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-primary-green"
              style={{
                background:
                  'linear-gradient(135deg, rgba(14,34,66,0.5), rgba(14,34,66,0.34)) padding-box, linear-gradient(135deg, rgba(40,86,163,0.55), rgba(15,163,107,0.55), rgba(255,111,31,0.55)) border-box',
                backgroundClip: 'padding-box, border-box',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            >
              FAQs
            </span>
            <h2 className="mt-5 font-heading text-3xl sm:text-4xl md:text-[46px] font-medium text-white">
              Frequently Asked <span className="text-primary-orange">Questions</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg text-slate-200">
              Everything you need to know about Zoho and our services.
            </p>
          </div>

          {/* Minimalist FAQ List */}
          <div className="space-y-0">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              const isLast = index === faqs.length - 1
              
              return (
                <div key={index}>
                  <button
                    onClick={() => toggleFAQ(index)}
                    className={`group flex w-full items-start gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-5 text-left transition-colors hover:bg-white/10`}
                  >
                    {/* Plus/Minus Icon */}
                    <div className="flex-shrink-0 mt-0.5">
                      {isOpen ? (
                        <Minus className="w-5 h-5 text-primary-green" />
                      ) : (
                        <Plus className="w-5 h-5 text-primary-green" />
                      )}
                    </div>
                    
                    {/* Question and Answer */}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-lg font-medium text-white sm:text-xl">
                        {faq.question}
                      </h3>
                      
                      {/* Answer - Animated */}
                      <div className={`overflow-hidden pt-1 transition-all duration-300 ${
                        isOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
                      }`}>
                        <p className="text-sm text-slate-200 leading-relaxed sm:text-base">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </button>
                  
                  {/* Divider */}
                  {!isLast && (
                    <div className="h-px bg-white/10"></div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

