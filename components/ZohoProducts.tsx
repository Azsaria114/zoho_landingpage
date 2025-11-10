'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

type Product = {
  name: string
  summary: string
  focus: string[]
  icon: string
  accent: string
}

const products: Product[] = [
  {
    name: 'Zoho CRM',
    summary: 'Territory-aware CRM tuned for India with omnichannel playbooks, forecasting, and approval governance.',
    focus: ['Pipeline acceleration', 'Territory intelligence', 'WhatsApp-first outreach'],
    icon: 'https://www.zohowebstatic.com/sites/zweb/images/productlogos/crm.svg',
    accent: 'from-primary-blue via-primary-green to-primary-orange',
  },
  {
    name: 'Zoho Books',
    summary: 'GST-ready ledgers, automated reconciliations, and statutory dashboards for finance teams.',
    focus: ['Compliance automation', 'Controllership guardrails', 'CFO analytics'],
    icon: 'https://www.zohowebstatic.com/sites/zweb/images/productlogos/books.svg',
    accent: 'from-primary-green via-primary-blue to-primary-orange',
  },
  {
    name: 'Zoho People',
    summary: 'Attendance, payroll, and employee lifecycle automation aligned to Indian labour codes.',
    focus: ['HR digitisation', 'Workforce insights', 'Self-service adoption'],
    icon: 'https://www.zohowebstatic.com/sites/zweb/images/productlogos/people.svg',
    accent: 'from-primary-orange via-primary-green to-primary-blue',
  },
  {
    name: 'Zoho Projects',
    summary: 'Execution control with Kanban, capacity planning, billing automation, and client collaboration.',
    focus: ['Delivery governance', 'Resource leverage', 'SLA compliance'],
    icon: 'https://www.zohowebstatic.com/sites/zweb/images/productlogos/projects.svg',
    accent: 'from-primary-blue via-primary-orange to-primary-green',
  },
  {
    name: 'Zoho Analytics',
    summary: 'Governed dashboards blending Zoho, ERP, and legacy data with predictive insights.',
    focus: ['Executive intelligence', 'KPI alignment', 'Proactive alerts'],
    icon: 'https://www.zohowebstatic.com/sites/zweb/images/productlogos/analytics.svg',
    accent: 'from-primary-green via-primary-blue to-primary-orange',
  },
  {
    name: 'Zoho One',
    summary: 'Unified suite of 50+ applications to scale finance, CX, HR, and operations together.',
    focus: ['Full-stack automation', 'Unified governance', 'Enterprise scale'],
    icon: 'https://www.zohowebstatic.com/sites/zweb/images/productlogos/one.svg',
    accent: 'from-primary-orange via-primary-blue to-primary-green',
  },
]

export default function ZohoProducts() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15 }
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
    <section ref={sectionRef} id="products" className="relative overflow-hidden bg-gradient-to-br from-[#0F1B35] via-[#132B4A] to-[#0A1F33] py-16 text-white">
      <div className="absolute inset-0 -z-10">
        <div className="pattern-grid-light opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(40,86,163,0.5),transparent_58%),radial-gradient(circle_at_bottom_right,rgba(255,111,31,0.45),transparent_62%),radial-gradient(circle_at_center,rgba(15,163,107,0.38),transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[rgba(255,111,31,0.5)] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[160px] bg-[radial-gradient(circle_at_bottom,rgba(4,10,20,0.55),transparent_70%)]" />
        <div
           className="absolute left-[6%] top-[18%] h-28 w-56 -rotate-3 rounded-[30px] border-2 border-transparent"
           style={{
             padding: '1px',
             background: 'linear-gradient(135deg, rgba(11,27,50,0.25), rgba(11,27,50,0.12)) padding-box, linear-gradient(135deg, rgba(40,86,163,0.55), rgba(15,163,107,0.55)) border-box',
             backgroundClip: 'padding-box, border-box',
             WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
             WebkitMaskComposite: 'xor',
             maskComposite: 'exclude',
           }}
         />
        <div
          className="absolute right-[8%] bottom-[20%] h-24 w-48 rotate-6 rounded-[30px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(12,32,64,0.3), rgba(12,32,64,0.18)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.55), rgba(15,163,107,0.55)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
        <div
          className="absolute right-[8%] bottom-[20%] h-24 w-48 rotate-6 rounded-[30px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(12,32,64,0.3), rgba(12,32,64,0.18)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.55), rgba(15,163,107,0.55)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`mx-auto max-w-4xl text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <span
            className="inline-flex items-center gap-3 rounded-full border-2 border-transparent bg-white/10 px-5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-primary-green"
            style={{
              background:
                'linear-gradient(135deg, rgba(8,18,36,0.75), rgba(8,18,36,0.55)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.5), rgba(15,163,107,0.5), rgba(40,86,163,0.5)) border-box',
              backgroundClip: 'padding-box, border-box',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          >
            <Image src="https://www.zohowebstatic.com/sites/zweb/images/commonroot/zoho-logo.png" alt="Zoho" width={96} height={32} className="h-5 w-auto object-contain" />
            Product Suite
          </span>
          <h2 className="mt-5 font-heading text-3xl sm:text-[40px] font-medium text-white">
            Curated Zoho Platforms for Indian Enterprises
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-sm sm:text-base text-slate-200">
            Six integrated platforms we configure, localise, and govern—so finance, sales, HR, and leadership run on the same Zoho backbone.
          </p>
        </div>

        <div className={`mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {products.map((product, index) => (
            <article
              key={product.name}
              className="group relative flex h-full flex-col gap-5 rounded-[22px] border border-white/10 bg-white/95 px-6 py-7 text-left text-slate-900 shadow-[0_24px_44px_rgba(3,12,27,0.28)] transition-transform duration-500 ease-in-out hover:-translate-y-1 hover:shadow-[0_32px_70px_rgba(3,12,27,0.35)]"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-[0_12px_30px_rgba(17,23,46,0.18)] animate-float-slow" style={{ animationDelay: `${index * 0.6}s` }}>
                  <Image src={product.icon} alt={product.name} width={44} height={44} className="h-9 w-9 object-contain" />
                </div>
                <h3 className="font-heading text-lg font-medium text-primary-navy">{product.name}</h3>
              </div>

              <p className="font-sans text-[13px] leading-relaxed text-slate-600">{product.summary}</p>
              <div className="flex flex-wrap gap-2">
                {product.focus.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-[14px] border border-primary-green/50 bg-primary-green/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-green"
                  >
                    <span className="h-2 w-2 rounded-full bg-primary-green"></span>
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-1 flex items-center gap-2 text-primary-blue text-sm font-medium opacity-0 transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:translate-x-1">
                Learn how it fits
                <ArrowRight className="h-4 w-4" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


