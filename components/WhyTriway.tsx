'use client'

import { Award, GraduationCap, Shield, Globe, HeadphonesIcon } from 'lucide-react'

const usps = [
  {
    icon: Award,
    title: 'Certified Consultants',
    description: 'Our team holds official Zoho certifications and undergoes continuous training to stay current with the latest features.',
    gradient: 'from-primary-orange to-primary-green',
  },
  {
    icon: GraduationCap,
    title: 'Onboarding & Training',
    description: 'Comprehensive onboarding process with hands-on training sessions to ensure your team is fully equipped.',
    gradient: 'from-primary-green to-primary-blue',
  },
  {
    icon: Shield,
    title: 'Peace of Mind Security',
    description: 'Enterprise-grade security protocols with regular audits, data encryption, and compliance with UAE regulations.',
    gradient: 'from-primary-blue to-primary-violet',
    featured: true,
  },
  {
    icon: Globe,
    title: 'Tailored UAE Solutions',
    description: 'Solutions customized for UAE market needs, including VAT compliance, Arabic language support, and local integrations.',
    gradient: 'from-primary-violet to-primary-orange',
  },
  {
    icon: HeadphonesIcon,
    title: 'Fast Support',
    description: 'Quick response times with dedicated account managers and priority support channels for urgent issues.',
    gradient: 'from-primary-orange to-primary-blue',
  },
]

export default function WhyTriway() {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary-orange">Triway</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Your trusted partner for Zoho implementation and support in the UAE
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {usps.map((usp, index) => {
              const Icon = usp.icon
              
              return (
                <div
                  key={index}
                  className="group bg-white border border-gray-200 rounded-lg p-6 lg:p-8 hover:border-primary-orange hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex flex-col h-full">
                    {/* Icon */}
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-5 group-hover:bg-primary-orange transition-colors duration-300 flex-shrink-0">
                      <Icon className="w-6 h-6 text-gray-700 group-hover:text-white transition-colors" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {usp.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed text-sm lg:text-base flex-grow">
                      {usp.description}
                    </p>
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

