'use client'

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
  return (
    <section id="products" className="py-16 lg:py-24 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <div className="inline-block px-4 py-1.5 bg-primary-orange/10 rounded-full mb-4">
              <span className="text-sm font-semibold text-primary-orange">Complete Business Suite</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Zoho <span className="text-primary-orange">Product Suite</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions for every aspect of your business
            </p>
          </div>

          {/* Featured Product */}
          <div className="mb-8 lg:mb-12">
            {products.filter(p => p.featured).map((product, index) => {
              const Icon = product.icon
              return (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-2xl p-8 lg:p-12 hover:border-primary-orange transition-all duration-300 overflow-hidden"
                >
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  
                  <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
                    <div>
                      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${product.gradient} rounded-2xl mb-6 shadow-xl`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                        {product.name}
                      </h3>
                      <p className="text-lg text-gray-600 leading-relaxed mb-6">
                        {product.description}
                      </p>
                      <a href="#contact" className="inline-flex items-center gap-2 text-primary-orange font-semibold hover:gap-3 transition-all">
                        Learn More <ArrowRight className="w-5 h-5" />
                      </a>
                    </div>
                    <div className="relative">
                      <div className={`aspect-square bg-gradient-to-br ${product.gradient} rounded-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-500`}></div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Grid of Products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.filter(p => !p.featured).map((product, index) => {
              const Icon = product.icon
              
              return (
                <div
                  key={index}
                  className="group relative bg-white border border-gray-200 rounded-xl p-6 hover:border-primary-orange hover:shadow-lg transition-all duration-300"
                >
                  {/* Top accent bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${product.gradient} rounded-t-xl`}></div>
                  
                  <div className="flex flex-col h-full pt-2">
                    <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${product.gradient} rounded-xl mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {product.name}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed text-sm flex-grow mb-4">
                      {product.description}
                    </p>
                    
                    <a href="#contact" className="text-primary-orange text-sm font-semibold hover:underline inline-flex items-center gap-1">
                      Explore <ArrowRight className="w-4 h-4" />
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

