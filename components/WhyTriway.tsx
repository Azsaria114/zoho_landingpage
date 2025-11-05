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
  const mainUsps = usps.slice(0, 4)
  
  return (
    <section id="why-us" className="py-16 lg:py-24 bg-gray-50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary-orange">Triway</span>?
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Your trusted partner for Zoho implementation and support in the UAE
            </p>
          </div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Column - Text Content */}
            <div>
              <p className="text-base lg:text-lg text-gray-600 leading-relaxed mb-8">
                Your trusted partner for Zoho implementation and support in the UAE. We combine deep technical expertise with local market knowledge to deliver solutions that drive real business results. Our certified consultants work closely with your team to ensure seamless integration and ongoing success.
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 border-2 border-primary-orange text-primary-orange px-6 py-3 rounded-lg font-semibold hover:bg-primary-orange hover:text-white transition-all">
                Learn More
              </a>
            </div>

            {/* Right Column - 2x2 Grid of Cards */}
            <div className="grid grid-cols-2 gap-6">
              {mainUsps.map((usp, index) => {
                return (
                  <div
                    key={index}
                    className="group relative bg-white border border-gray-200 rounded-xl p-6 hover:border-primary-orange hover:shadow-lg transition-all duration-300"
                  >
                    {/* Subtle gradient glow */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${usp.gradient} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300`}></div>
                    
                    {/* Number badge */}
                    <div className="relative z-10 mb-4">
                      <div className={`inline-flex items-center justify-center w-10 h-6 bg-gradient-to-r ${usp.gradient} rounded px-2`}>
                        <span className="text-white font-bold text-sm">{String(index + 1).padStart(2, '0')}</span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-lg font-bold text-gray-900 mb-3">
                        {usp.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {usp.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

