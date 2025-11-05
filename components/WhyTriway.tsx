'use client'

import { CheckCircle2 } from 'lucide-react'

const usps = [
  {
    title: 'Certified Consultants',
    description: 'Our team holds official Zoho certifications and undergoes continuous training to stay current with the latest features.',
  },
  {
    title: 'Onboarding & Training',
    description: 'Comprehensive onboarding process with hands-on training sessions to ensure your team is fully equipped.',
  },
  {
    title: 'Peace of Mind Security',
    description: 'Enterprise-grade security protocols with regular audits, data encryption, and compliance with UAE regulations.',
  },
  {
    title: 'Tailored UAE Solutions',
    description: 'Solutions customized for UAE market needs, including VAT compliance, Arabic language support, and local integrations.',
  },
  {
    title: 'Fast Support',
    description: 'Quick response times with dedicated account managers and priority support channels for urgent issues.',
  },
]

export default function WhyTriway() {
  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary-orange">Triway Technologies</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your trusted partner for Zoho implementation and support in the UAE
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {usps.map((usp, index) => (
              <div
                key={index}
                className="bg-neutral-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-green/10 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-primary-green" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{usp.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{usp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

