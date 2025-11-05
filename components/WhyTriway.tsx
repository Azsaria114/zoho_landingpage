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
    <section id="why-us" className="py-20 bg-gradient-to-b from-white to-neutral-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #FF6F1F 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-2 bg-primary-green/10 rounded-full">
              <span className="text-primary-green font-semibold text-sm">Our Advantages</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary-orange">Triway Technologies</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your trusted partner for Zoho implementation and support in the UAE
            </p>
          </div>

          {/* Alternating Left-Right Layout */}
          <div className="space-y-8">
            {usps.map((usp, index) => {
              const isEven = index % 2 === 0
              return (
                <div
                  key={index}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Icon/Visual Column */}
                  <div className={`flex-shrink-0 w-full lg:w-1/3 ${isEven ? 'lg:pr-8' : 'lg:pl-8'}`}>
                    <div className="relative">
                      <div className="w-32 h-32 mx-auto lg:mx-0 bg-gradient-to-br from-primary-orange to-primary-green rounded-3xl flex items-center justify-center shadow-2xl transform hover:rotate-6 transition-transform">
                        <CheckCircle2 className="w-16 h-16 text-white" />
                      </div>
                      {/* Decorative element */}
                      <div className={`absolute -top-4 ${isEven ? '-right-4' : '-left-4'} w-16 h-16 bg-primary-violet/20 rounded-full blur-xl`}></div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="flex-1 w-full lg:w-2/3">
                    <div className={`bg-white p-8 lg:p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all border-l-4 ${
                      isEven ? 'border-l-primary-orange' : 'border-l-primary-green'
                    }`}>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-4xl font-bold text-primary-orange/20">{String(index + 1).padStart(2, '0')}</span>
                        <h3 className="text-2xl font-bold text-gray-900">{usp.title}</h3>
                      </div>
                      <p className="text-gray-600 leading-relaxed text-lg">{usp.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

