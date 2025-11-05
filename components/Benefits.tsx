'use client'

import { Clock, Zap, Users, DollarSign } from 'lucide-react'

const benefits = [
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock assistance from our UAE-based team to keep your business running smoothly.',
    stat: '24/7',
    color: 'from-primary-orange to-primary-green',
  },
  {
    icon: Zap,
    title: '50+ Apps',
    description: 'Access to the complete Zoho ecosystem with seamless integration across all applications.',
    stat: '50+',
    color: 'from-primary-green to-primary-blue',
  },
  {
    icon: Users,
    title: 'Local Experts',
    description: 'Certified Zoho consultants with deep understanding of UAE business requirements.',
    stat: '100%',
    color: 'from-primary-blue to-primary-violet',
  },
  {
    icon: DollarSign,
    title: 'Affordable Packages',
    description: 'Flexible pricing plans tailored to businesses of all sizes, from startups to enterprises.',
    stat: 'AED',
    color: 'from-primary-violet to-primary-orange',
  },
]

export default function Benefits() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary-orange/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-primary-green/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary-orange">Triway</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted Zoho implementation partner for UAE businesses
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={index}
                  className="group bg-white border border-gray-200 rounded-xl p-6 lg:p-8 hover:border-primary-orange hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden"
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                  
                  <div className="flex flex-col h-full relative z-10">
                    {/* Icon with gradient background */}
                    <div className={`w-14 h-14 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    
                    {/* Stat number */}
                    <div className={`text-4xl lg:text-5xl font-bold bg-gradient-to-r ${benefit.color} bg-clip-text text-transparent mb-3`}>
                      {benefit.stat}
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm lg:text-base flex-grow">
                      {benefit.description}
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

