'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Aditi Sharma',
    role: 'Chief Financial Officer · Vistara Logistics',
    location: 'Mumbai, India',
    photo: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=200',
    content:
      'Triway modernised our order-to-cash cycle on Zoho. GST reconciliations that previously took days now run unattended, and month-end close is 40% faster.',
    rating: 5,
  },
  {
    name: 'Rakesh Menon',
    role: 'Chief Operating Officer · Innova Digital Services',
    location: 'Bengaluru, India',
    photo: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=200',
    content:
      'Triway’s governance model ensured every location adopted Zoho Projects and Desk smoothly. The rollout playbooks and training cadence kept teams aligned end-to-end.',
    rating: 5,
  },
  {
    name: 'Priya Singh',
    role: 'Director – IT & Transformation · Nexon Pharma',
    location: 'Hyderabad, India',
    photo: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=200',
    content:
      'Quality, regulatory, and sales now collaborate on Zoho Creator and Analytics. Leadership receives governed dashboards with real-time plant visibility.',
    rating: 5,
  },
  {
    name: 'Anil Kumar',
    role: 'Head of Sales · Skyline Infrastructure',
    location: 'Delhi NCR, India',
    photo: 'https://images.pexels.com/photos/3771091/pexels-photo-3771091.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=200',
    content:
      'Zoho CRM now powers our territory playbooks, WhatsApp engagement, and compliance-ready approvals. Pipeline velocity improved immediately and win rates are up 28%.',
    rating: 5,
  },
  {
    name: 'Shreya Patel',
    role: 'VP Customer Experience · Horizon Retail',
    location: 'Ahmedabad, India',
    photo: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=200',
    content:
      'Unified Zoho CX and analytics stacks helped us standardise SLAs across 60 stores. Customer satisfaction has climbed quarter over quarter.',
    rating: 5,
  },
  {
    name: 'Neeraj Desai',
    role: 'Head of Technology · Summit Logistics',
    location: 'Pune, India',
    photo: 'https://images.pexels.com/photos/3775539/pexels-photo-3775539.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=200',
    content:
      'Triway rolled out Zoho Inventory and Creator in record time. Fleet visibility and reconciliations are now real-time across 18 hubs.',
    rating: 5,
  },
  {
    name: 'Divya Rao',
    role: 'Customer Success Director · Nimbus Tech',
    location: 'Chennai, India',
    photo: 'https://images.pexels.com/photos/1181435/pexels-photo-1181435.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=200',
    content:
      'Our customer desks across 5 regions now run on Zoho Desk and Analytics. CSAT dashboards refreshed every hour keep leadership aligned.',
    rating: 5,
  },
  {
    name: 'Imran Sheikh',
    role: 'Chief Operating Officer · Stellar Manufacturing',
    location: 'Coimbatore, India',
    photo: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=200',
    content:
      'Production, quality, and finance run on one Zoho stack now. The Triway playbook shaved 22% off our month-end closing time.',
    rating: 5,
  },
  {
    name: 'Sonal Kapur',
    role: 'VP Finance · Phoenix Retail Group',
    location: 'New Delhi, India',
    photo: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=200',
    content:
      'With Zoho Books and Analytics tuned by Triway, we now close quarterly numbers 30% faster and have one source of truth for leadership.',
    rating: 5,
  },
]

const renderRating = (count: number) => (
  <div className="flex items-center gap-1 text-primary-orange">
    {Array.from({ length: count }).map((_, idx) => (
      <Star key={idx} className="h-4 w-4 fill-current" />
    ))}
  </div>
)

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5500)
    return () => clearInterval(interval)
  }, [])

  const getOffset = (index: number) => {
    const total = testimonials.length
    const rawOffset = index - activeIndex
    if (rawOffset > total / 2) return rawOffset - total
    if (rawOffset < -total / 2) return rawOffset + total
    return rawOffset
  }

  return (
    <section id="testimonials" className="relative overflow-hidden bg-gradient-to-br from-[#F5F9FF] via-[#FFFFFF] to-[#FFF4EC] py-24">
      <div className="absolute inset-0 -z-10">
        <div className="pattern-grid-light" />
        <div className="absolute left-[-12%] top-10 h-64 w-64 rounded-full bg-[rgba(40,86,163,0.18)] blur-[210px]" />
        <div className="absolute right-[-14%] bottom-6 h-72 w-72 rounded-full bg-[rgba(255,111,31,0.2)] blur-[230px]" />
        <div
          className="absolute left-[10%] bottom-[16%] h-24 w-48 -rotate-3 rounded-[28px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.12)) padding-box, linear-gradient(135deg, rgba(40,86,163,0.5), rgba(15,163,107,0.5)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
        <div
          className="absolute right-[12%] top-[28%] h-20 w-44 rotate-6 rounded-[26px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.1)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.5), rgba(15,163,107,0.5)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center space-y-4">
          <span
            className="inline-flex items-center justify-center rounded-full border-2 border-transparent bg-white/90 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.32em] text-primary-blue"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.92), rgba(255,255,255,0.84)) padding-box, linear-gradient(135deg, rgba(40,86,163,0.5), rgba(15,163,107,0.5), rgba(255,111,31,0.5)) border-box',
              backgroundClip: 'padding-box, border-box',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          >
            Testimonials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[42px] font-medium text-primary-navy">
            What Our Clients Say
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-600">
            Stories from enterprises who scaled on Zoho with Triway’s localisation, governance, and enablement teams.
          </p>
        </div>

        <div className="relative mt-16 flex min-h-[420px] items-center justify-center overflow-hidden">
          <div className="relative flex w-full max-w-6xl items-center justify-center">
            {testimonials.map((testimonial, index) => {
              const offset = getOffset(index)
              const scale = offset === 0 ? 1 : 0.9
              const opacity = offset === 0 ? 1 : 0.3
              const blur = Math.abs(offset) === 1 ? 'blur-[2px]' : Math.abs(offset) > 1 ? 'blur-[5px]' : 'blur-0'

              return (
                <article
                  key={testimonial.name}
                  className={`absolute flex w-[420px] flex-col gap-6 rounded-[30px] bg-white px-10 py-10 text-left shadow-[0_32px_90px_rgba(15,23,42,0.15)] transition-all duration-500 ease-out ${blur}`}
                  style={{
                    transform: `translateX(${offset * 340}px) scale(${scale})`,
                    opacity,
                    zIndex: 10 - Math.abs(offset),
                  }}
                >
                  <div className={`absolute inset-0 rounded-[30px] border ${offset === 0 ? 'border-transparent' : 'border-slate-200/70'}`}
                    style={offset === 0 ? {
                      background: 'linear-gradient(135deg, rgba(40,86,163,0.4), rgba(255,111,31,0.4))',
                      WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                      WebkitMaskComposite: 'xor',
                      maskComposite: 'exclude',
                    } : undefined}
                  />
                  <div className="flex items-center justify-between">
                    {renderRating(testimonial.rating)}
                  </div>
                  <Quote className="h-6 w-6 text-primary-blue" />
                  <p className="font-sans text-[15px] leading-relaxed text-slate-600">
                    “{testimonial.content}”
                  </p>
                  <div className="h-px bg-slate-200/70" />
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/80 shadow-[0_10px_22px_rgba(15,23,42,0.12)]">
                      <Image
                        src={testimonial.photo}
                        alt={testimonial.name}
                        width={48}
                        height={48}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-medium text-primary-navy">{testimonial.name}</p>
                      <p className="text-xs text-slate-500">{testimonial.role}</p>
                      <p className="text-xs text-slate-400">{testimonial.location}</p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? 'w-8 bg-gradient-to-r from-primary-blue to-primary-green'
                  : 'w-3 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

