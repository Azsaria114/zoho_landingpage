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
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-primary-orange/10 rounded-full mb-6">
              <span className="text-primary-orange font-semibold text-sm">Why Choose Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-orange to-primary-green">Triway Technologies</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Your trusted partner for Zoho implementation and support in the UAE
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {usps.map((usp, index) => {
              const Icon = usp.icon
              const isFeatured = usp.featured
              
              return (
                <div
                  key={index}
                  className={`group relative rounded-3xl overflow-hidden transition-all duration-500 transform hover:-translate-y-2 ${
                    isFeatured 
                      ? 'md:col-span-2 lg:col-span-1 lg:row-span-2 bg-gradient-to-br from-primary-blue/10 to-primary-violet/10 border-2 border-primary-blue/20' 
                      : 'bg-white border border-gray-100'
                  } shadow-lg hover:shadow-2xl`}
                >
                  <div className="p-8 lg:p-10 h-full flex flex-col">
                    {/* Icon with gradient background */}
                    <div className={`w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br ${usp.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="w-8 h-8 lg:w-10 lg:h-10 text-white" />
                    </div>
                    
                    <h3 className={`text-2xl lg:text-3xl font-bold mb-4 ${isFeatured ? 'text-gray-900' : 'text-gray-900'}`}>
                      {usp.title}
                    </h3>
                    
                    <p className={`text-gray-600 leading-relaxed ${isFeatured ? 'text-base lg:text-lg' : 'text-sm lg:text-base'} flex-grow`}>
                      {usp.description}
                    </p>
                    
                    {/* Decorative element */}
                    <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br ${usp.gradient} rounded-full opacity-5 blur-2xl -translate-y-1/2 translate-x-1/2`}></div>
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

