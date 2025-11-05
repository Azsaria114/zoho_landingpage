'use client'

const products = [
  {
    name: 'Zoho CRM',
    description: 'Streamline customer relationships and boost sales with UAE\'s most trusted CRM solution.',
    gradient: 'from-primary-orange to-primary-green',
  },
  {
    name: 'Zoho Books',
    description: 'Manage finances, invoicing, and accounting compliant with UAE VAT regulations.',
    gradient: 'from-primary-green to-primary-blue',
  },
  {
    name: 'Zoho People',
    description: 'HR management made simple with payroll, attendance, and employee engagement tools.',
    gradient: 'from-primary-blue to-primary-violet',
  },
  {
    name: 'Zoho Projects',
    description: 'Project planning and collaboration to deliver on time, every time.',
    gradient: 'from-primary-violet to-primary-orange',
  },
  {
    name: 'Zoho Analytics',
    description: 'Transform data into actionable insights for data-driven business decisions.',
    gradient: 'from-primary-orange to-primary-blue',
  },
  {
    name: 'Zoho Desk',
    description: 'Exceptional customer support with ticketing, live chat, and knowledge base.',
    gradient: 'from-primary-green to-primary-violet',
  },
  {
    name: 'Zoho Bigin',
    description: 'CRM designed for small businesses - simple, affordable, and powerful.',
    gradient: 'from-primary-blue to-primary-orange',
  },
]

export default function ZohoProducts() {
  // Featured product (first one)
  const featuredProduct = products[0]
  const otherProducts = products.slice(1)

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-primary-blue/10 rounded-full">
            <span className="text-primary-blue font-semibold text-sm">Complete Ecosystem</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Complete Zoho <span className="text-primary-orange">Product Suite</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions for every aspect of your business
          </p>
        </div>

        {/* Featured Product Card - Large */}
        <div className="mb-12 max-w-5xl mx-auto">
          <div className={`group relative bg-gradient-to-br ${featuredProduct.gradient} p-10 lg:p-12 rounded-3xl shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-all`}>
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors"></div>
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
                <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-4xl">{featuredProduct.name.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">{featuredProduct.name}</h3>
                  <p className="text-white/90 text-lg leading-relaxed">{featuredProduct.description}</p>
                </div>
              </div>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          </div>
        </div>

        {/* Other Products - Masonry Style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {otherProducts.map((product, index) => {
            const isLarge = index === 1 || index === 4
            return (
              <div
                key={index + 1}
                className={`group relative bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-gray-100 hover:border-primary-orange/50 overflow-hidden ${
                  isLarge ? 'lg:row-span-2' : ''
                }`}
              >
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                
                {/* Top accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${product.gradient}`}></div>
                
                {/* Circular decoration */}
                <div className={`absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br ${product.gradient} rounded-full opacity-5 blur-2xl group-hover:opacity-10 transition-opacity`}></div>
                
                <div className="relative z-10">
                  <div className={`${isLarge ? 'mb-6' : 'mb-4'} flex items-center gap-4`}>
                    <div className={`${isLarge ? 'w-16 h-16' : 'w-12 h-12'} bg-gradient-to-br ${product.gradient} rounded-xl flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform`}>
                      <span className={`${isLarge ? 'text-2xl' : 'text-xl'} text-white font-bold`}>{product.name.charAt(0)}</span>
                    </div>
                    <h3 className={`${isLarge ? 'text-2xl' : 'text-xl'} font-bold text-gray-900`}>{product.name}</h3>
                  </div>
                  <p className={`text-gray-600 leading-relaxed ${isLarge ? 'text-base' : 'text-sm'}`}>{product.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

