'use client'

import { Search, Settings, Rocket, Headphones } from 'lucide-react'

const processSteps = [
  {
    icon: Search,
    title: 'Consultation',
    description: 'Free discovery session to understand your needs',
    gradient: 'from-primary-orange to-primary-green',
  },
  {
    icon: Settings,
    title: 'Customization',
    description: 'Tailored Zoho setup for your business workflows',
    gradient: 'from-primary-green to-primary-blue',
  },
  {
    icon: Rocket,
    title: 'Implementation',
    description: 'Seamless deployment with minimal disruption',
    gradient: 'from-primary-blue to-primary-violet',
  },
  {
    icon: Headphones,
    title: 'Ongoing Support',
    description: '24/7 assistance and continuous optimization',
    gradient: 'from-primary-violet to-primary-orange',
  },
]

export default function ZohoProducts() {
  return (
    <section id="products" className="py-12 lg:py-16 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-20 w-48 h-48 bg-primary-orange/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-52 h-52 bg-primary-green/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 lg:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Our <span className="text-primary-orange">Process</span>
            </h2>
            <p className="text-base lg:text-lg text-gray-600 max-w-2xl mx-auto">
              A streamlined approach to transform your business with Zoho
            </p>
          </div>

          {/* Desktop: Horizontal flow with connecting lines */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Connecting line */}
              <div className="absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-orange/20 via-primary-green/20 via-primary-blue/20 to-primary-violet/20"></div>
              
              <div className="grid grid-cols-4 gap-4 lg:gap-6">
                {processSteps.map((step, index) => {
                  const Icon = step.icon
                  
                  return (
                    <div key={index} className="relative">
                      {/* Step card */}
                      <div className="group bg-white border border-gray-200 rounded-xl p-5 hover:border-primary-orange hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                        {/* Gradient overlay on hover */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                        
                        <div className="relative z-10 text-center">
                          {/* Icon with gradient */}
                          <div className={`w-12 h-12 bg-gradient-to-br ${step.gradient} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          
                          {/* Step number */}
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary-orange rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-xs">{index + 1}</span>
                          </div>
                          
                          {/* Title */}
                          <h3 className="text-base font-bold text-gray-900 mb-2">
                            {step.title}
                          </h3>
                          
                          {/* Description */}
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Mobile/Tablet: Compact vertical layout */}
          <div className="lg:hidden">
            <div className="grid grid-cols-2 gap-4">
              {processSteps.map((step, index) => {
                const Icon = step.icon
                
                return (
                  <div
                    key={index}
                    className="group bg-white border border-gray-200 rounded-xl p-4 hover:border-primary-orange hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Gradient overlay on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                    
                    <div className="relative z-10">
                      {/* Icon and number */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-10 h-10 bg-gradient-to-br ${step.gradient} rounded-lg flex items-center justify-center shadow-md flex-shrink-0`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="w-5 h-5 bg-primary-orange rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-xs">{index + 1}</span>
                        </div>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-sm font-bold text-gray-900 mb-1.5">
                        {step.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

