'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#products', label: 'Products' },
  { href: '#why-us', label: 'Why Triway' },
  { href: '#process', label: 'Process' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#faq', label: 'FAQ' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-xl shadow-[0_12px_32px_rgba(11,27,50,0.08)]' : 'bg-white/80 backdrop-blur-md'
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[84px]">
          <div className="flex items-center gap-10">
            <a href="#" className="flex items-center gap-4">
              <div className="relative h-8 lg:h-10 w-auto">
                <Image
                  src="/images/TriwayTechnologies-1536x328.png"
                  alt="Triway Technologies"
                  width={180}
                  height={48}
                  className="h-full w-auto object-contain"
                  priority
                />
              </div>
            </a>
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="relative text-sm lg:text-base font-medium text-slate-600 transition-colors duration-200 hover:text-primary-orange focus-visible:outline-none focus-visible:text-primary-orange group"
                >
                  <span>{label}</span>
                  <span className="pointer-events-none absolute inset-x-0 -bottom-1 h-0.5 origin-center scale-x-0 bg-gradient-to-r from-primary-orange via-primary-green to-primary-blue transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a
              href="#contact"
              className="relative inline-flex items-center gap-2 rounded-full bg-primary-orange px-6 py-2.5 font-semibold text-white shadow-[0_14px_32px_rgba(255,111,31,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(255,111,31,0.36)]"
            >
              Book Strategy Session
            </a>
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/90 p-2 shadow-sm"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96' : 'max-h-0'
          }`}
        >
          <div className="py-4 space-y-3">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg border border-slate-200/70 bg-white/90 px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:border-primary-orange/50 hover:text-primary-orange"
              >
                {label}
              </a>
            ))}
            
          </div>
        </div>
      </nav>
    </header>
  )
}

