'use client'

import { Search, Map, Plug, Rocket, BookOpen, LifeBuoy } from 'lucide-react'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Discovery',
    description: 'Understanding your business needs, goals, and current processes.',
    color: 'from-primary-orange to-primary-green',
  },
  {
    icon: Map,
    number: '02',
    title: 'Mapping',
    description: 'Creating a detailed implementation roadmap tailored to your requirements.',
    color: 'from-primary-green to-primary-blue',
  },
  {
    icon: Plug,
    number: '03',
    title: 'Integration',
    description: 'Seamlessly connecting Zoho with your existing systems and workflows.',
    color: 'from-primary-blue to-primary-violet',
  },
  {
    icon: Rocket,
    number: '04',
    title: 'Go-Live',
    description: 'Deploying your Zoho solution with minimal disruption to operations.',
    color: 'from-primary-violet to-primary-orange',
  },
  {
    icon: BookOpen,
    number: '05',
    title: 'Training',
    description: 'Comprehensive training sessions to empower your team with new tools.',
    color: 'from-primary-orange to-primary-blue',
  },
  {
    icon: LifeBuoy,
    number: '06',
    title: 'Support',
    description: 'Ongoing support and optimization to ensure continued success.',
    color: 'from-primary-green to-primary-violet',
  },
]

export default function ImplementationTimeline() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-primary-orange">Implementation</span> Process
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              A proven 6-step approach to ensure your Zoho transformation success
            </p>
          </div>

          {/* Desktop Timeline */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-6 gap-4 lg:gap-6">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={index} className="relative">
                    {/* Connecting line with gradient */}
                    {index < steps.length - 1 && (
                      <div className="absolute top-12 left-full w-full h-1 z-0">
                        <div className={`h-full bg-gradient-to-r ${step.color} opacity-30`}></div>
                      </div>
                    )}
                    
                    {/* Step card */}
                    <div className="bg-white border border-gray-200 rounded-xl p-5 lg:p-6 hover:border-primary-orange hover:shadow-xl transition-all duration-300 relative transform hover:-translate-y-1 group overflow-hidden">
                      {/* Gradient overlay on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                      
                      {/* Number badge with gradient */}
                      <div className={`absolute -top-3 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center shadow-xl z-10 group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-white font-bold text-sm">{step.number}</span>
                      </div>
                      
                      {/* Icon with gradient */}
                      <div className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center mt-6 mb-4 mx-auto flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      
                      <h3 className="text-base lg:text-lg font-bold text-gray-900 mb-3 text-center relative z-10">{step.title}</h3>
                      <p className="text-xs lg:text-sm text-gray-600 leading-relaxed text-center relative z-10">{step.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Mobile/Tablet Timeline */}
          <div className="lg:hidden space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="flex gap-4 lg:gap-6 relative">
                  {/* Vertical line */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-7 top-16 w-0.5 h-full bg-gray-300 z-0"></div>
                  )}
                  
                  {/* Icon circle */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-14 h-14 bg-primary-orange rounded-full flex items-center justify-center">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -top-1.5 -right-1.5 w-7 h-7 bg-gray-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {step.number}
                    </div>
                  </div>
                  
                  {/* Content card */}
                  <div className="flex-1 bg-white border border-gray-200 rounded-lg p-5 lg:p-6">
                    <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm lg:text-base text-gray-600 leading-relaxed">{step.description}</p>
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

