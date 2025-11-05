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
    <section id="why-us" className="py-16 lg:py-24 bg-gray-900 relative overflow-hidden">
      {/* Background gradient glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-orange/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-orange/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Text Content */}
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                Why Choose <span className="text-primary-orange">Triway</span>?
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Your trusted partner for Zoho implementation and support in the UAE. We combine deep technical expertise with local market knowledge to deliver solutions that drive real business results. Our certified consultants work closely with your team to ensure seamless integration and ongoing success.
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 border-2 border-white/20 text-white px-6 py-3 rounded-lg font-semibold hover:border-primary-orange hover:bg-primary-orange/10 transition-all">
                Learn More
              </a>
            </div>

            {/* Right Column - 2x2 Grid of Cards */}
            <div className="grid grid-cols-2 gap-6">
              {mainUsps.map((usp, index) => {
                const Icon = usp.icon
                
                return (
                  <div
                    key={index}
                    className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:border-primary-orange/50 transition-all duration-300"
                  >
                    {/* Gradient glow on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${usp.gradient} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}></div>
                    
                    {/* Number badge */}
                    <div className="relative z-10 mb-4">
                      <div className="inline-flex items-center justify-center w-8 h-8 bg-white/10 rounded-lg mb-3">
                        <span className="text-white font-bold text-xs">{String(index + 1).padStart(2, '0')}</span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-lg font-bold text-white mb-2">
                        {usp.title}
                      </h3>
                      <p className="text-sm text-gray-400 leading-relaxed">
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

