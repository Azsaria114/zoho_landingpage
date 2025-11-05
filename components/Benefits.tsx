'use client'

import { Clock, Zap, Users, DollarSign } from 'lucide-react'

const benefits = [
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock assistance from our UAE-based team to keep your business running smoothly.',
  },
  {
    icon: Zap,
    title: '50+ Apps',
    description: 'Access to the complete Zoho ecosystem with seamless integration across all applications.',
  },
  {
    icon: Users,
    title: 'Local Experts',
    description: 'Certified Zoho consultants with deep understanding of UAE business requirements.',
  },
  {
    icon: DollarSign,
    title: 'Affordable Packages',
    description: 'Flexible pricing plans tailored to businesses of all sizes, from startups to enterprises.',
  },
]

export default function Benefits() {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-neutral-white via-white to-primary-orange/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-primary-orange">Triway</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive support and expertise for your Zoho journey
          </p>
        </div>

        {/* Staggered Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            const isLarge = index === 0 || index === 3
            return (
              <div
                key={index}
                className={`group relative bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-3 border border-gray-100 overflow-hidden ${
                  isLarge ? 'lg:col-span-2 lg:row-span-1' : ''
                }`}
              >
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-orange/5 via-transparent to-primary-green/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                {/* Diagonal accent line */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-orange/10 to-transparent rounded-bl-full"></div>
                
                <div className="relative z-10">
                  <div className={`flex items-start gap-4 ${isLarge ? 'flex-row' : 'flex-col'}`}>
                    <div className={`flex-shrink-0 ${isLarge ? 'w-20 h-20' : 'w-16 h-16'} bg-gradient-to-br from-primary-orange to-primary-green rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform`}>
                      <Icon className={`${isLarge ? 'w-10 h-10' : 'w-8 h-8'} text-white`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`${isLarge ? 'text-2xl' : 'text-xl'} font-bold text-gray-900 mb-3`}>{benefit.title}</h3>
                      <p className={`text-gray-600 leading-relaxed ${isLarge ? 'text-base' : 'text-sm'}`}>{benefit.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

