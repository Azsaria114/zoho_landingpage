'use client'

import { useState } from 'react'
import { Users, DollarSign, UserCheck, Briefcase, BarChart3, Headphones, Building2 } from 'lucide-react'

const products = [
  {
    name: 'Zoho CRM',
    description: 'Streamline customer relationships and boost sales with UAE\'s most trusted CRM solution.',
    icon: Users,
    gradient: 'from-primary-orange to-primary-green',
  },
  {
    name: 'Zoho Books',
    description: 'Manage finances, invoicing, and accounting compliant with UAE VAT regulations.',
    icon: DollarSign,
    gradient: 'from-primary-green to-primary-blue',
  },
  {
    name: 'Zoho People',
    description: 'HR management made simple with payroll, attendance, and employee engagement tools.',
    icon: UserCheck,
    gradient: 'from-primary-blue to-primary-violet',
  },
  {
    name: 'Zoho Projects',
    description: 'Project planning and collaboration to deliver on time, every time.',
    icon: Briefcase,
    gradient: 'from-primary-violet to-primary-orange',
  },
  {
    name: 'Zoho Analytics',
    description: 'Transform data into actionable insights for data-driven business decisions.',
    icon: BarChart3,
    gradient: 'from-primary-orange to-primary-blue',
  },
  {
    name: 'Zoho Desk',
    description: 'Exceptional customer support with ticketing, live chat, and knowledge base.',
    icon: Headphones,
    gradient: 'from-primary-green to-primary-violet',
  },
  {
    name: 'Zoho Bigin',
    description: 'CRM designed for small businesses - simple, affordable, and powerful.',
    icon: Building2,
    gradient: 'from-primary-blue to-primary-orange',
  },
]

export default function ZohoProducts() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="products" className="py-20 lg:py-28 bg-gradient-to-b from-neutral-white to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-orange/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-green/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 lg:mb-4">
            Complete Zoho <span className="text-primary-orange">Product Suite</span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions for every aspect of your business
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6 max-w-7xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon
            const isHovered = hoveredIndex === index
            
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden cursor-pointer"
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                {/* Circular decoration */}
                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${product.gradient} rounded-full opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`}></div>
                
                <div className="relative z-10 p-6 lg:p-8 min-h-[260px] lg:min-h-[280px] flex flex-col">
                  {/* Icon */}
                  <div className={`mb-4 transition-colors duration-300 ${
                    isHovered ? 'text-white' : 'text-primary-blue'
                  }`}>
                    <div className={`w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="w-7 h-7 lg:w-8 lg:h-8 text-white" />
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className={`text-lg lg:text-xl font-bold mb-3 transition-colors duration-300 ${
                    isHovered ? 'text-white' : 'text-gray-900'
                  }`}>
                    {product.name}
                  </h3>
                  
                  {/* Description */}
                  <p className={`text-sm lg:text-base leading-relaxed transition-all duration-300 mt-auto ${
                    isHovered 
                      ? 'text-white/90 opacity-100' 
                      : 'text-gray-600 opacity-0 group-hover:opacity-100'
                  }`}>
                    {product.description}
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

