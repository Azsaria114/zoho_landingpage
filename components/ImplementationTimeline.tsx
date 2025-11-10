'use client'

import { useEffect, useRef, useState } from 'react'
import { Search, Map, Plug, Rocket, BookOpen, LifeBuoy } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Diagnostic Immersion',
    description: 'Deep-dive workshops that map growth goals, compliance mandates, and existing tech to frame the Zoho outcome charter.',
    icon: Search,
    accent: 'linear-gradient(135deg, #2856A3, #0FA36B)',
  },
  {
    number: '02',
    title: 'Blueprint Architecture',
    description: 'Craft cross-functional reference designs covering integrations, security, data residency, and change charters for every unit.',
    icon: Map,
    accent: 'linear-gradient(135deg, #0FA36B, #FF6F1F)',
  },
  {
    number: '03',
    title: 'Integration Fabric',
    description: 'Engineer secured connectors across ERPs, banking rails, GSTN, and custom apps with audit-first governance baked in.',
    icon: Plug,
    accent: 'linear-gradient(135deg, #2856A3, #FF6F1F)',
  },
  {
    number: '04',
    title: 'Governed Launch',
    description: 'Phased rollouts with rehearsal cutovers, risk playbooks, and launch control rooms to safeguard adoption.',
    icon: Rocket,
    accent: 'linear-gradient(135deg, #FF6F1F, #0FA36B)',
  },
  {
    number: '05',
    title: 'Capability Uplift',
    description: 'Role-based academies, SOP libraries, and adoption telemetry dashboards that fast-track user confidence.',
    icon: BookOpen,
    accent: 'linear-gradient(135deg, #2856A3, #0FA36B)',
  },
  {
    number: '06',
    title: 'Value Expansion',
    description: 'Quarterly value reviews, automation sprints, and hypercare pods that keep the Zoho stack compounding ROI.',
    icon: LifeBuoy,
    accent: 'linear-gradient(135deg, #0FA36B, #2856A3)',
  },
]

export default function ImplementationTimeline() {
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
    <section ref={sectionRef} id="process" className="relative overflow-hidden bg-gradient-to-br from-[#F9FBFF] via-[#FFFFFF] to-[#FFF8F1] py-24">
      <div className="absolute inset-0 -z-10">
        <div className="pattern-grid-light opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(40,86,163,0.45),transparent_60%),radial-gradient(circle_at_bottom_right,rgba(255,111,31,0.38),transparent_62%),radial-gradient(circle_at_center,rgba(15,163,107,0.32),transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[rgba(255,111,31,0.5)] to-transparent" />
        <div
          className="absolute left-[6%] top-[24%] h-24 w-52 -rotate-4 rounded-[28px] border-2 border-transparent"
          style={{ borderColor: 'rgba(255,255,255,0.22)', borderWidth: '1px', backgroundColor: 'rgba(12,36,68,0.2)' }}
        />
        <div
          className="absolute right-[8%] bottom-[22%] h-24 w-48 rotate-5 rounded-[28px] border-2 border-transparent"
          style={{ borderColor: 'rgba(255,255,255,0.2)', borderWidth: '1px', backgroundColor: 'rgba(9,23,45,0.18)' }}
        />
        <div className="pattern-dots-light opacity-15" />
        <div className="absolute left-[-16%] top-[-40px] h-72 w-72 rounded-full bg-[rgba(40,86,163,0.14)] blur-[200px] animate-gradient-shift" />
        <div className="absolute right-[-18%] bottom-[-80px] h-80 w-80 rounded-full bg-[rgba(15,163,107,0.16)] blur-[210px] animate-gradient-shift delay-300" />
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[rgba(255,111,31,0.18)] to-transparent" />
        <div className="absolute inset-x-[-14%] top-[42%] h-[220px] rotate-1 rounded-[150px] bg-[linear-gradient(125deg,rgba(40,86,163,0.18),rgba(15,163,107,0.15),rgba(255,111,31,0.18))] opacity-40 blur-[160px]" />
 
         {/* Zoho-inspired hollow rectangle */}
         <div className="absolute left-[10%] top-[100px] h-[100px] w-[200px] rounded-[30px] border border-white/40 bg-white/40 shadow-lg backdrop-blur-sm animate-float-slow" />
         <div className="absolute right-[8%] bottom-[120px] h-[80px] w-[160px] rounded-[26px] border border-white/40 bg-white/35 shadow-lg backdrop-blur-sm animate-float-slow delay-300" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`mx-auto max-w-4xl text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <span
            className="inline-flex items-center gap-3 rounded-full border border-transparent px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.32em] text-primary-blue shadow-[0_12px_24px_rgba(15,23,42,0.12)]"
            style={{
              background:
                'linear-gradient(#ffffff,#ffffff) padding-box, linear-gradient(135deg, rgba(40,86,163,0.5), rgba(15,163,107,0.45), rgba(255,111,31,0.5)) border-box',
              border: '1px solid transparent',
              backgroundOrigin: 'border-box',
              backgroundClip: 'padding-box, border-box',
            }}
          >
            Proven 6-Step Blueprint
          </span>
          <h2 className="mt-5 font-heading text-3xl sm:text-4xl md:text-[44px] font-medium text-primary-navy">
            Our Zoho Transformation Journey
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base sm:text-lg text-slate-600">
            A proven 6-step approach that guides discovery, blueprinting, launch, and optimisation so your Zoho programme delivers measurable outcomes.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 xl:grid-cols-6">
            {steps.map(({ title, description, icon: Icon, accent }, index) => (
              <article
                key={title}
                className={`group relative flex flex-col items-center rounded-[28px] border border-white/30 bg-gradient-to-br from-white via-[#FBFEFF] to-white px-7 pb-10 pt-14 text-center text-slate-900 shadow-[0_28px_70px_rgba(5,16,33,0.28)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_34px_86px_rgba(5,16,33,0.38)] ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <span
                  className="absolute -top-8 flex h-16 w-16 items-center justify-center rounded-[20px] border border-white/60 shadow-[0_16px_40px_rgba(12,28,51,0.2)] animate-float-slow"
                  style={{ background: accent, animationDelay: `${index * 0.6}s` }}
                >
                  <Icon className="h-7 w-7 text-white" />
                </span>
                <h3 className="mt-6 font-heading text-lg font-medium text-primary-navy">{title}</h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-slate-600">{description}</p>
                <div className="mt-6 h-0.5 w-2/3 bg-gradient-to-r from-primary-blue via-primary-green to-primary-orange transition-all group-hover:scale-105" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

