'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const heroHighlights = [
  'Official Zoho Partner',
  '50+ Zoho Apps',
  'UAE-Based Support',
  '24/7 Assistance',
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF7F0] via-white to-[#F3FBF7] pt-[128px] pb-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,111,31,0.14),transparent_52%),radial-gradient(circle_at_top_right,rgba(15,163,107,0.18),transparent_55%),radial-gradient(circle_at_bottom,rgba(40,86,163,0.18),transparent_60%)]" />
        <div className="pattern-grid-light" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(40,86,163,0.25)] to-transparent" />
        <div className="absolute left-[8%] top-[18%] h-24 w-24 rounded-full border border-white/70 bg-white/50 shadow-[0_16px_42px_rgba(11,27,50,0.08)]" />
        <div className="absolute right-[12%] bottom-[22%] h-28 w-28 rounded-full border border-[rgba(111,150,209,0.35)] bg-white/45" />
        <div className="absolute left-1/2 top-[58%] h-[240px] w-[420px] -translate-x-1/2 rounded-full bg-[rgba(11,27,50,0.16)] blur-[120px] opacity-80" />
        <div className="absolute left-[6%] bottom-[-120px] h-[260px] w-[260px] rounded-full bg-[rgba(255,111,31,0.08)] blur-[120px]" />
        <div
          className="absolute left-[12%] top-[34%] h-24 w-48 -rotate-6 rounded-[26px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.04)) padding-box, linear-gradient(135deg, rgba(40,86,163,0.6), rgba(15,163,107,0.6)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
        <div
          className="absolute right-[8%] top-[46%] h-20 w-40 rotate-6 rounded-[26px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(15,163,107,0.1), rgba(40,86,163,0.18)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.6), rgba(40,86,163,0.6)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[880px] flex-col items-center text-center gap-6">
          <div
            className="inline-flex items-center gap-3 rounded-full border-2 border-transparent bg-white/90 px-5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500 shadow-[0_14px_32px_rgba(15,23,42,0.08)]"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.6)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.45), rgba(15,163,107,0.45), rgba(40,86,163,0.45)) border-box',
              backgroundClip: 'padding-box, border-box',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          >
            <Image src="https://www.zohowebstatic.com/sites/zweb/images/commonroot/zoho-logo.png" alt="Zoho" width={96} height={32} className="h-6 w-auto object-contain" />
            <span>Enterprise Partner</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-heading text-[42px] sm:text-[56px] md:text-[64px] font-medium leading-[1.05] text-primary-navy">
              Drive Digital
              <br />
              Transformation with <span className="text-primary-green">Zoho</span>
              <br />
              UAE&apos;s Trusted Partner
            </h1>
           </div>

          <p className="font-sans text-base sm:text-lg md:text-xl leading-relaxed text-slate-600">
            Automate workflows, scale efficiently, and transform your business with Triway&apos;s expert Zoho team.
          </p>

          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-primary-orange px-8 py-3 text-base font-semibold text-white shadow-[0_20px_42px_rgba(255,111,31,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_54px_rgba(255,111,31,0.38)]"
            >
              Get Started Today
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-primary-orange/55 bg-white/90 px-8 py-3 text-base font-semibold text-primary-orange shadow-[0_12px_28px_rgba(15,23,42,0.08)] transition-all duration-300 hover:bg-primary-orange/10"
            >
              Learn More
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[13px] text-slate-600">
            {heroHighlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/90 px-4 py-2 shadow-[0_12px_26px_rgba(15,23,42,0.08)]"
              >
                <span className="h-2 w-2 rounded-full bg-primary-green" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

