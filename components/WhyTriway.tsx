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
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-orange/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-green/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-20">
            <div className="inline-block px-4 py-2 bg-primary-orange/10 rounded-full mb-5 lg:mb-6">
              <span className="text-primary-orange font-semibold text-sm">Why Choose Us</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 lg:mb-6 leading-tight">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-orange to-primary-green">Triway Technologies</span>?
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              Your trusted partner for Zoho implementation and support in the UAE
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-6">
            {usps.map((usp, index) => {
              const Icon = usp.icon
              const isFeatured = usp.featured
              
              return (
                <div
                  key={index}
                  className={`group relative rounded-3xl overflow-hidden transition-all duration-500 transform hover:-translate-y-2 ${
                    isFeatured 
                      ? 'md:col-span-2 lg:col-span-1 bg-gradient-to-br from-primary-blue/10 to-primary-violet/10 border-2 border-primary-blue/20' 
                      : 'bg-white border border-gray-100'
                  } shadow-lg hover:shadow-2xl`}
                >
                  <div className={`p-6 lg:p-8 h-full flex flex-col ${isFeatured ? 'lg:p-10' : ''}`}>
                    {/* Icon with gradient background */}
                    <div className={`w-14 h-14 lg:w-16 lg:h-16 ${isFeatured ? 'lg:w-20 lg:h-20' : ''} bg-gradient-to-br ${usp.gradient} rounded-2xl flex items-center justify-center mb-5 lg:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg flex-shrink-0`}>
                      <Icon className={`w-7 h-7 lg:w-8 lg:h-8 ${isFeatured ? 'lg:w-10 lg:h-10' : ''} text-white`} />
                    </div>
                    
                    <h3 className={`text-xl lg:text-2xl ${isFeatured ? 'lg:text-3xl' : ''} font-bold mb-3 lg:mb-4 text-gray-900`}>
                      {usp.title}
                    </h3>
                    
                    <p className={`text-gray-600 leading-relaxed ${isFeatured ? 'text-base lg:text-lg' : 'text-sm lg:text-base'} flex-grow`}>
                      {usp.description}
                    </p>
                    
                    {/* Decorative element */}
                    <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br ${usp.gradient} rounded-full opacity-5 blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none`}></div>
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

