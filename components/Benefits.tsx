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
    <section id="services" className="py-24 bg-gradient-to-br from-neutral-white via-white to-primary-orange/5 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-blue/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 overflow-hidden"
              >
                {/* Animated gradient border on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl`}></div>
                
                <div className="relative z-10">
                  {/* Large stat number */}
                  <div className={`text-6xl font-black mb-4 bg-gradient-to-br ${benefit.color} bg-clip-text text-transparent`}>
                    {benefit.stat}
                  </div>
                  
                  {/* Icon with gradient background */}
                  <div className={`w-14 h-14 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-orange transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {benefit.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

