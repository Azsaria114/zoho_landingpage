'use client'

import { useEffect, useRef, useState } from 'react'
import { BadgeCheck, ShieldCheck, GraduationCap, LifeBuoy, Sparkles, ArrowRight } from 'lucide-react'

const primaryHighlights = [
  {
    title: 'Certified Zoho strategists & architects',
    description: 'Multi-cloud squads across CRM, Books, People, Creator, and Analytics.',
    icon: BadgeCheck,
  },
  {
    title: 'Structured change management',
    description: 'Stakeholder playbooks, enablement programmes, and adoption analytics.',
    icon: GraduationCap,
  },
]

const detailHighlights = [
  {
    title: 'Compliance built for India',
    description: 'GST, RBI, and labour-aligned configurations with ISO-hardened runbooks.',
    icon: ShieldCheck,
  },
  {
    title: 'Success-linked hypercare',
    description: 'Command centre support, quarterly value reviews, and co-innovation roadmaps.',
    icon: LifeBuoy,
  },
]

const proofPoints = [
  {
    title: '275+ Zoho go-lives',
    description: 'Multi-cloud programmes across CRM, finance, HR, and analytics delivered end-to-end.',
    icon: BadgeCheck,
  },
  {
    title: '18 localisation playbooks',
    description: 'Regulatory-ready blueprints tailored to Indian tax, payroll, and data controls.',
    icon: GraduationCap,
  },
  {
    title: '98% adoption satisfaction',
    description: 'Stakeholder enablement, SOPs, and governance cadence that keep teams aligned.',
    icon: ShieldCheck,
  },
  {
    title: 'Always-on hypercare',
    description: 'Command centre pods with quarterly value reviews and co-innovation sprints.',
    icon: LifeBuoy,
  },
]

const timelineSteps = [
  {
    title: 'Blueprint & Governance',
    description: 'CxO-aligned KPIs, localisation requirements, and governance cadence designed up front.',
  },
  {
    title: 'Adoption-first Delivery',
    description: 'Role-based enablement, SOPs, and analytics-backed change management for every function.',
  },
  {
    title: 'Continuous Value Expansion',
    description: 'Hypercare squads, quarterly value reviews, and co-innovation backlog for new capabilities.',
  },
]

export default function WhyTriway() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])
  
  return (
    <section ref={sectionRef} id="why-us" className="relative overflow-hidden bg-gradient-to-br from-[#F7FAFF] via-[#FFFFFF] to-[#FFF5ED] py-24">
      <div className="absolute inset-0 -z-10">
        <div className="pattern-grid-light" />
        <div className="absolute left-[-12%] top-0 h-72 w-72 rounded-full bg-[rgba(40,86,163,0.18)] blur-[220px]" />
        <div className="absolute right-[-10%] bottom-10 h-64 w-64 rounded-full bg-[rgba(15,163,107,0.16)] blur-[210px]" />
        <div className="absolute left-1/2 bottom-[-120px] h-72 w-72 -translate-x-1/2 rounded-full bg-[rgba(255,111,31,0.16)] blur-[220px]" />
        <div
          className="absolute left-[4%] top-[22%] h-28 w-60 -rotate-4 rounded-[36px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.16), rgba(255,255,255,0.06)) padding-box, linear-gradient(135deg, rgba(40,86,163,0.5), rgba(15,163,107,0.5)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
        <div
          className="absolute right-[6%] bottom-[18%] h-24 w-52 rotate-6 rounded-[32px] border-2 border-transparent"
        style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.08)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.5), rgba(15,163,107,0.5)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`mx-auto max-w-6xl grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-stretch transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex flex-col gap-8 rounded-[34px] border border-white/70 bg-white/95 p-8 shadow-[0_26px_56px_rgba(15,23,42,0.08)]">
            <div className="space-y-4">
              <span
                className="inline-flex items-center gap-2 rounded-full border-2 border-transparent bg-white px-4 py-1 text-[11px] font-medium uppercase tracking-[0.3em] text-primary-orange"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.92), rgba(255,255,255,0.84)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.5), rgba(15,163,107,0.5), rgba(40,86,163,0.5)) border-box',
                  backgroundClip: 'padding-box, border-box',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              >
                <Sparkles className="h-4 w-4" /> Why Triway
              </span>
              <div className="space-y-3">
                <h2 className="font-heading text-[30px] sm:text-[38px] font-medium leading-tight text-primary-navy">
                  Outcome-led Zoho transformations purpose-built for Indian enterprises
              </h2>
                <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed">
                  We pair certified architects with localisation experts so every rollout stays compliant, adopted, and measurable from day one.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {proofPoints.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="group relative overflow-hidden rounded-[24px] border border-slate-200/80 bg-white px-5 py-6 shadow-[0_18px_36px_rgba(15,23,42,0.08)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="absolute -top-6 -right-6 h-20 w-20 rounded-full bg-primary-blue/5 blur-2xl transition-opacity duration-300 group-hover:opacity-80" />
                  <div className="relative flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-blue/10 text-primary-blue shadow-[0_10px_20px_rgba(40,86,163,0.14)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="space-y-1">
                      <p className="font-heading text-sm font-medium text-primary-navy">{title}</p>
                      <p className="font-sans text-xs text-slate-600 leading-relaxed">{description}</p>
                    </div>
                  </div>
                  </div>
                ))}
              </div>

            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-transparent px-5 py-2 text-sm font-medium text-primary-orange shadow-[0_12px_28px_rgba(255,111,31,0.18)] transition-transform duration-300 hover:-translate-y-0.5"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.96), rgba(255,255,255,0.88)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.55), rgba(15,163,107,0.55), rgba(40,86,163,0.55)) border-box',
                  backgroundClip: 'padding-box, border-box',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              >
                Explore engagement models
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            </div>

          <div className="rounded-[32px] border border-slate-200/40 bg-gradient-to-br from-[rgba(18,44,92,0.08)] via-[rgba(40,86,163,0.18)] to-white px-7 py-9 text-primary-navy shadow-[0_28px_72px_rgba(11,27,50,0.16)]">
            <div className="space-y-6">
              <div className="space-y-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full border-2 border-transparent px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-primary-blue"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(255,255,255,0.92), rgba(246,249,255,0.82)) padding-box, linear-gradient(135deg, rgba(40,86,163,0.55), rgba(15,163,107,0.55), rgba(255,111,31,0.55)) border-box',
                    backgroundClip: 'padding-box, border-box',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude',
                  }}
                >
                  Proven Framework
                </span>
                <h3 className="font-heading text-[22px] font-medium leading-tight">
                  Discovery-to-value in three governed sprints
                </h3>
                <p className="font-sans text-sm text-slate-600 leading-relaxed">
                  Structured phases align KPIs, manage change, and keep adoption measurable across functions.
                </p>
                    </div>

              <div className="space-y-5">
                {timelineSteps.map(({ title, description }, index) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="space-y-1">
                      <p className="font-heading text-sm font-medium text-primary-navy">{title}</p>
                      <p className="font-sans text-xs text-slate-600 leading-relaxed">{description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-2 rounded-2xl border border-primary-blue/20 bg-primary-blue/5 px-4 py-4">
                <p className="font-heading text-sm font-medium text-primary-navy">Included with every programme</p>
                <ul className="mt-2 space-y-2 text-xs text-slate-600">
                  <li>• 24/7 command centre and hypercare pods</li>
                  <li>• Quarterly value reviews with executive scorecards</li>
                  <li>• Compliance-aligned adoption analytics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


