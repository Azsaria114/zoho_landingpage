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
    <section id="services" className="py-16 lg:py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-xl p-6 lg:p-8 hover:shadow-lg transition-all duration-300"
                >
                  {/* Circular Icon with gradient background */}
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-green to-primary-orange rounded-full flex items-center justify-center mb-5 shadow-sm">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

