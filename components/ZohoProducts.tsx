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
  const featuredProduct = products.find(p => p.featured) || products[0]
  const otherProducts = products.filter(p => !p.featured)
  
  return (
    <section id="products" className="py-16 lg:py-24 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Zoho <span className="text-primary-orange">Product Suite</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions for every aspect of your business
            </p>
          </div>

          {/* Grid Layout: Large Card + 2x2 Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Large Vertical Card (Left - 2 rows) */}
            <div className="lg:col-span-1 lg:row-span-2">
              <div className={`h-full bg-gradient-to-br ${featuredProduct.gradient} rounded-2xl p-8 lg:p-10 flex flex-col justify-between text-white relative overflow-hidden group`}>
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                
                <div className="relative z-10">
                  <div className="text-sm font-semibold mb-4 opacity-90">Featured Product</div>
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-6`}>
                    {(() => {
                      const Icon = featuredProduct.icon
                      return <Icon className="w-8 h-8 text-white" />
                    })()}
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                    {featuredProduct.name}
                  </h3>
                  <p className="text-lg opacity-90 leading-relaxed mb-6">
                    {featuredProduct.description}
                  </p>
                  <a href="#contact" className="inline-flex items-center gap-2 bg-white text-primary-orange px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all">
                    Learn More <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* 2x2 Grid (Right) */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Top Row */}
              {otherProducts.slice(0, 2).map((product, idx) => {
                const Icon = product.icon
                const isPromo = idx === 1
                return isPromo ? (
                  <div key={idx} className={`bg-gradient-to-br ${product.gradient} rounded-2xl p-6 text-white relative overflow-hidden group`}>
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                    <div className="relative z-10">
                      <div className="text-sm font-semibold mb-2 opacity-90">Popular Choice</div>
                      <div className={`inline-flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl mb-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">
                        {product.name}
                      </h3>
                      <p className="text-sm opacity-90 leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div key={idx} className="group relative bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${product.gradient}`}></div>
                    <div className={`w-12 h-12 bg-gradient-to-br ${product.gradient} rounded-xl flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                )
              })}

              {/* Bottom Row */}
              {otherProducts.slice(2, 4).map((product, idx) => {
                const Icon = product.icon
                const isPromo = idx === 0
                return isPromo ? (
                  <div key={idx + 2} className={`bg-gradient-to-br ${product.gradient} rounded-2xl p-6 text-white relative overflow-hidden group`}>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                    <div className="relative z-10">
                      <div className="text-sm font-semibold mb-2 opacity-90">Special Offer</div>
                      <div className={`inline-flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl mb-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">
                        {product.name}
                      </h3>
                      <p className="text-sm opacity-90 leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div key={idx + 2} className="group relative bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${product.gradient}`}></div>
                    <div className={`w-12 h-12 bg-gradient-to-br ${product.gradient} rounded-xl flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Additional Products Row */}
          {otherProducts.length > 4 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {otherProducts.slice(4).map((product, index) => {
                const Icon = product.icon
                return (
                  <div
                    key={index}
                    className="group relative bg-white border border-gray-200 rounded-xl p-6 hover:border-primary-orange hover:shadow-lg transition-all duration-300"
                  >
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${product.gradient} rounded-t-xl`}></div>
                    <div className="flex flex-col h-full pt-2">
                      <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${product.gradient} rounded-xl mb-4 shadow-md`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                        {product.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

