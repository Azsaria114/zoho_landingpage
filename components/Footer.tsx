'use client'

import Image from 'next/image'
import { Mail, Phone, Linkedin, Twitter, Facebook } from 'lucide-react'

const socialLinks = [
  { icon: Linkedin, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Facebook, href: '#' },
]

const quickLinks = [
  { label: 'Consulting & Implementation', href: '#services' },
  { label: 'Zoho Product Suite', href: '#products' },
  { label: 'Why Choose Triway', href: '#why-us' },
  { label: 'Client Success Stories', href: '#testimonials' },
  { label: 'FAQs', href: '#faq' },
]

const platforms = ['Zoho CRM', 'Zoho Books', 'Zoho People', 'Zoho Projects', 'Zoho Analytics']

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#F6F9FF] via-[#FFFFFF] to-[#FFF4EB] text-slate-600">
      <div className="absolute inset-0 -z-10">
        <div className="pattern-grid-light" />
        <div className="absolute left-[-18%] top-[-40px] h-72 w-72 rounded-full bg-[rgba(40,86,163,0.16)] blur-[210px]" />
        <div className="absolute right-[-20%] bottom-[-60px] h-80 w-80 rounded-full bg-[rgba(255,111,31,0.18)] blur-[220px]" />
        <div
          className="absolute left-[12%] top-[30%] h-20 w-48 -rotate-4 rounded-[24px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.12)) padding-box, linear-gradient(135deg, rgba(40,86,163,0.5), rgba(15,163,107,0.5)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
        <div
          className="absolute right-[15%] bottom-[26%] h-18 w-40 rotate-5 rounded-[24px] border-2 border-transparent"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1)) padding-box, linear-gradient(135deg, rgba(255,111,31,0.5), rgba(15,163,107,0.5)) border-box',
            backgroundClip: 'padding-box, border-box',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      </div>
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 py-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md space-y-4">
            <Image src="/images/TriwayTechnologies-1536x328.png" alt="Triway Technologies" width={160} height={42} className="h-9 w-auto object-contain" />
            <p className="text-sm leading-relaxed text-slate-600">
              Triway Technologies modernises Indian enterprises on Zoho with certified squads, localisation playbooks, and value-linked programmes.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-primary-orange hover:text-primary-orange"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid flex-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Solutions</h3>
              <ul className="space-y-2 text-sm">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="transition-colors hover:text-primary-orange">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Platforms</h3>
              <ul className="space-y-2 text-sm">
                {platforms.map((platform) => (
                  <li key={platform}>
                    <a href="#products" className="transition-colors hover:text-primary-orange">
                      {platform}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Contact</h3>
              <p className="text-sm leading-relaxed text-slate-600">IndiQube South Wing, Koramangala, Bengaluru 560095</p>
              <div className="flex flex-col gap-2 text-sm">
                <a href="tel:+918061234567" className="flex items-center gap-2 transition-colors hover:text-primary-orange">
                  <Phone className="h-4 w-4 text-primary-orange" /> +91 806 123 4567
                </a>
                <a href="mailto:hello@triwaytechnologies.in" className="flex items-center gap-2 transition-colors hover:text-primary-orange">
                  <Mail className="h-4 w-4 text-primary-orange" /> hello@triwaytechnologies.in
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 py-5 flex flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Triway Technologies. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a href="#" className="transition-colors hover:text-primary-orange">Privacy Policy</a>
            <span className="text-slate-300">|</span>
            <a href="#" className="transition-colors hover:text-primary-orange">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

