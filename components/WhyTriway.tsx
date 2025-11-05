'use client'

import { Award, GraduationCap, Shield, Globe, HeadphonesIcon, CheckCircle2 } from 'lucide-react'

const usps = [
  {
    icon: Award,
    title: 'Certified Consultants',
    description: 'Our team holds official Zoho certifications and undergoes continuous training to stay current with the latest features.',
    gradient: 'from-primary-orange to-primary-green',
    features: ['Official Zoho Partner', 'Certified Professionals', 'Continuous Training'],
  },
  {
    icon: GraduationCap,
    title: 'Onboarding & Training',
    description: 'Comprehensive onboarding process with hands-on training sessions to ensure your team is fully equipped.',
    gradient: 'from-primary-green to-primary-blue',
    features: ['Hands-on Training', 'Comprehensive Onboarding', 'Team Empowerment'],
  },
  {
    icon: Shield,
    title: 'Peace of Mind Security',
    description: 'Enterprise-grade security protocols with regular audits, data encryption, and compliance with UAE regulations.',
    gradient: 'from-primary-blue to-primary-violet',
    features: ['Enterprise Security', 'Regular Audits', 'UAE Compliance'],
  },
  {
    icon: Globe,
    title: 'Tailored UAE Solutions',
    description: 'Solutions customized for UAE market needs, including VAT compliance, Arabic language support, and local integrations.',
    gradient: 'from-primary-violet to-primary-orange',
    features: ['VAT Compliance', 'Arabic Support', 'Local Integration'],
  },
  {
    icon: HeadphonesIcon,
    title: 'Fast Support',
    description: 'Quick response times with dedicated account managers and priority support channels for urgent issues.',
    gradient: 'from-primary-orange to-primary-blue',
    features: ['24/7 Support', 'Dedicated Managers', 'Priority Channels'],
  },
]

export default function WhyTriway() {
  return (
    <section id="why-us" className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white relative">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary-orange/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-green/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <div className="inline-block px-4 py-1.5 bg-primary-orange/10 rounded-full mb-4">
              <span className="text-sm font-semibold text-primary-orange">Your Trusted Partner</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary-orange">Triway</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Your trusted partner for Zoho implementation and support in the UAE
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {usps.map((usp, index) => {
              const Icon = usp.icon
              
              return (
                <div
                  key={index}
                  className="group relative bg-white border border-gray-200 rounded-2xl p-6 lg:p-8 hover:border-primary-orange hover:shadow-xl transition-all duration-300"
                >
                  {/* Number badge */}
                  <div className="absolute -top-4 -left-4 w-10 h-10 bg-primary-orange rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${usp.gradient} rounded-xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {usp.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {usp.description}
                  </p>
                  
                  {/* Features list */}
                  <ul className="space-y-2">
                    {usp.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-primary-orange flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {/* Hover gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${usp.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300 pointer-events-none`}></div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

