'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Gift, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react'

export default function SpecialOffer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you! We will contact you shortly.')
    setFormData({ name: '', email: '', company: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-[#F7FAFF] via-[#FFFFFF] to-[#FFF6EE] py-16 lg:py-24">
      <div className="absolute inset-0 -z-10">
        <div className="pattern-dots-light" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(40,86,163,0.07)] to-transparent" />
        <div className="absolute left-[-12%] top-12 h-64 w-64 rounded-full bg-[rgba(15,163,107,0.18)] blur-[200px]" />
        <div className="absolute right-[-14%] bottom-0 h-72 w-72 rounded-full bg-[rgba(255,111,31,0.18)] blur-[220px]" />
        <div
          className="absolute left-[10%] top-[32%] h-24 w-48 -rotate-4 rounded-[28px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.24), rgba(255,255,255,0.12)) padding-box, linear-gradient(135deg, rgba(40,86,163,0.5), rgba(15,163,107,0.5)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
        <div
          className="absolute right-[12%] bottom-[18%] h-24 w-52 rotate-5 rounded-[30px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.1)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.5), rgba(15,163,107,0.5)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      </div>
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[26px] border border-slate-200 bg-white p-8 shadow-[0_18px_46px_rgba(15,23,42,0.08)] lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <span
                className="inline-flex items-center gap-2 rounded-full border-2 border-transparent bg-primary-orange/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-primary-orange animate-float-slow"
                style={{
                  animationDelay: '0.4s',
                  background:
                    'linear-gradient(135deg, rgba(255,247,242,0.9), rgba(255,241,232,0.8)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.5), rgba(15,163,107,0.5), rgba(40,86,163,0.5)) border-box',
                  backgroundClip: 'padding-box, border-box',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              >
                <Sparkles className="h-4 w-4" /> Free Consultation
              </span>
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl md:text-[44px] font-semibold leading-tight text-primary-navy">
                  Free Zoho Strategy Session
                </h2>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  Book a complimentary consultation with our Zoho experts and discover how to transform your operations with a unified Zoho stack tailored to Indian enterprises.
                </p>
              </div>
              <div className="flex items-center gap-3 rounded-[18px] border border-slate-200 bg-white px-5 py-4 shadow-[0_12px_32px_rgba(15,23,42,0.08)]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-orange to-primary-green text-white shadow-md animate-float-slow" style={{ animationDelay: '0.8s' }}>
                  <Gift className="h-5 w-5" />
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-primary-navy">Exclusive Offer</p>
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Zoho One Roadmap</p>
                  <p className="text-xs text-slate-600">
                    Complimentary GST health check & Zoho One deployment plan when you book this session.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[22px] border border-slate-200 bg-white px-6 py-6 shadow-[0_18px_40px_rgba(15,23,42,0.1)] lg:px-8 lg:py-8">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-orange via-primary-green to-primary-blue" />
              <div className="mb-6 space-y-1">
                <h3 className="text-xl font-semibold text-primary-navy">Get Started Today</h3>
                <p className="text-sm text-slate-500">Fill in your details and we’ll schedule your session within 24 hours.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-primary-orange focus:outline-none focus:ring-2 focus:ring-primary-orange/20"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@company.com"
                    required
                    className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-primary-orange focus:outline-none focus:ring-2 focus:ring-primary-orange/20"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    required
                    className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-primary-orange focus:outline-none focus:ring-2 focus:ring-primary-orange/20"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-lg bg-primary-orange px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_32px_rgba(255,111,31,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-orange/90 animate-float-slow"
                  style={{ animationDelay: '1.2s' }}
                >
                  Submit & Get Started
                </button>
              </form>
              <div className="mt-5 space-y-2 text-xs text-slate-500">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 text-primary-green" />
                  <p>Data secured on Zoho’s trusted cloud with ISO, SOC, and GDPR compliance.</p>
                </div>
                <div className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 h-4 w-4 text-primary-blue" />
                  <p>Bonus: Access to our India-focused automation templates library.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

