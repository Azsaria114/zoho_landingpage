'use client'

import { Users, DollarSign, UserCheck, Briefcase, BarChart3, Headphones, Building2 } from 'lucide-react'

const products = [
  {
    name: 'Zoho CRM',
    description: 'Streamline customer relationships and boost sales with UAE\'s most trusted CRM solution.',
    icon: Users,
    isHighlighted: true,
  },
  {
    name: 'Zoho Books',
    description: 'Manage finances, invoicing, and accounting compliant with UAE VAT regulations.',
    icon: DollarSign,
    isHighlighted: false,
  },
  {
    name: 'Zoho People',
    description: 'HR management made simple with payroll, attendance, and employee engagement tools.',
    icon: UserCheck,
    isHighlighted: false,
  },
  {
    name: 'Zoho Projects',
    description: 'Project planning and collaboration to deliver on time, every time.',
    icon: Briefcase,
    isHighlighted: false,
  },
  {
    name: 'Zoho Analytics',
    description: 'Transform data into actionable insights for data-driven business decisions.',
    icon: BarChart3,
    isHighlighted: false,
  },
  {
    name: 'Zoho Desk',
    description: 'Exceptional customer support with ticketing, live chat, and knowledge base.',
    icon: Headphones,
    isHighlighted: false,
  },
  {
    name: 'Zoho Bigin',
    description: 'CRM designed for small businesses - simple, affordable, and powerful.',
    icon: Building2,
    isHighlighted: false,
  },
]

export default function ZohoProducts() {
  return (
    <section id="products" className="py-20 bg-gradient-to-b from-neutral-white to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Complete Zoho <span className="text-primary-orange">Product Suite</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions for every aspect of your business
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon
            const isHighlighted = product.isHighlighted
            
            return (
              <div
                key={index}
                className={`group relative aspect-square rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer ${
                  isHighlighted 
                    ? 'bg-primary-blue text-white' 
                    : 'bg-white text-gray-900 border border-gray-100'
                }`}
              >
                <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                  {/* Icon */}
                  <div className={`mb-4 ${
                    isHighlighted ? 'text-white' : 'text-primary-blue'
                  }`}>
                    <Icon className="w-12 h-12 mx-auto" />
                  </div>
                  
                  {/* Title */}
                  <h3 className={`text-lg font-bold mb-3 ${
                    isHighlighted ? 'text-white' : 'text-gray-900'
                  }`}>
                    {product.name}
                  </h3>
                  
                  {/* Description - only for highlighted card */}
                  {isHighlighted && (
                    <p className="text-white/90 text-sm leading-relaxed mt-auto">
                      {product.description}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

