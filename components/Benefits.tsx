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
    <section id="services" className="py-20 lg:py-28 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary-orange">Triway</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
              Empowered with cutting-edge Zoho solutions and expert guidance for UAE businesses
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.slice(0, 3).map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-8 hover:border-primary-orange hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex flex-col h-full">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                      {benefit.description}
                    </p>
                    <a href="#contact" className="text-primary-orange font-semibold text-sm hover:underline inline-flex items-center gap-1">
                      Learn More <span>»</span>
                    </a>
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

