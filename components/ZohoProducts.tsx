'use client'

import { useState, useEffect, useRef } from 'react'
import { Users, DollarSign, UserCheck, Briefcase, BarChart3, Headphones, Building2, ArrowRight } from 'lucide-react'

const products = [
  {
    name: 'Zoho CRM',
    description: 'Streamline customer relationships and boost sales with UAE\'s most trusted CRM solution.',
    icon: Users,
    gradient: 'from-primary-orange to-primary-green',
    featured: true,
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
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  
  const firstRow = products.slice(0, 4)
  const secondRow = products.slice(4, 7)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])
  
  return (
    <section ref={sectionRef} id="products" className="py-16 lg:py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-8 lg:mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Zoho <span className="text-primary-orange">Product Suite</span>
            </h2>
          </div>

          {/* Subtitle */}
          <div className={`text-center mb-12 lg:mb-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-lg lg:text-xl text-gray-600">
              Comprehensive solutions for every aspect of your business
            </p>
          </div>

          {/* Brick Layout - 8 Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-8 gap-6">
            {/* First Row - 4 Products (each spans 2 columns) */}
            {firstRow.map((product, index) => {
              const Icon = product.icon
              const delay = index * 100
              
              return (
                <div
                  key={index}
                  className={`lg:col-span-2 group relative bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:-translate-y-2 hover:border-primary-orange transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  {/* Icon */}
                  <div className={`w-12 h-12 bg-gradient-to-br ${product.gradient} rounded-lg flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-orange transition-colors duration-300">
                    {product.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {product.description}
                  </p>
                  
                  {/* Hover gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300 pointer-events-none`}></div>
                </div>
              )
            })}

            {/* Second Row - 3 Products Offset (starts at column 1, 3, 5, each spans 2 columns) */}
            {/* Empty space for first offset */}
            <div className="hidden lg:block lg:col-span-1"></div>
            
            {secondRow.map((product, index) => {
              const Icon = product.icon
              const delay = (index + 4) * 100
              
              return (
                <div
                  key={index + 4}
                  className={`lg:col-span-2 group relative bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:-translate-y-2 hover:border-primary-orange transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  {/* Icon */}
                  <div className={`w-12 h-12 bg-gradient-to-br ${product.gradient} rounded-lg flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-orange transition-colors duration-300">
                    {product.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {product.description}
                  </p>
                  
                  {/* Hover gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300 pointer-events-none`}></div>
                </div>
              )
            })}
            
            {/* Empty space for last offset */}
            <div className="hidden lg:block lg:col-span-1"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

