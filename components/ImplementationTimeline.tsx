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
    <section className="py-24 bg-gradient-to-br from-primary-blue/5 via-white to-primary-green/5 relative overflow-hidden">
      {/* Background decorative circles */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-orange/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-green/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 lg:mb-20">
          <div className="inline-block px-4 py-2 bg-primary-blue/10 rounded-full mb-5 lg:mb-6">
            <span className="text-primary-blue font-semibold text-sm">Our Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 lg:mb-6 leading-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-orange to-primary-green">Implementation</span> Process
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            A proven 6-step approach to ensure your Zoho transformation success
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Desktop Timeline with connecting lines */}
          <div className="hidden lg:block relative py-8">
            {/* Horizontal connecting line */}
            <div className="absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-orange via-primary-green to-primary-blue opacity-30"></div>
            
            <div className="grid grid-cols-6 gap-4 lg:gap-6 relative">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={index} className="relative">
                    {/* Vertical line from step to horizontal line */}
                    <div className="absolute top-0 left-1/2 w-0.5 h-20 bg-gradient-to-b from-transparent via-primary-orange/50 to-transparent"></div>
                    
                    {/* Step card */}
                    <div className="relative bg-white rounded-3xl p-5 lg:p-6 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 group min-h-[280px] flex flex-col">
                      {/* Number badge */}
                      <div className={`absolute -top-3 left-1/2 transform -translate-x-1/2 w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center shadow-lg z-10`}>
                        <span className="text-white font-bold text-xs lg:text-sm">{step.number}</span>
                      </div>
                      
                      {/* Icon with gradient */}
                      <div className={`w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mt-6 mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg mx-auto flex-shrink-0`}>
                        <Icon className="w-7 h-7 lg:w-8 lg:h-8 text-white" />
                      </div>
                      
                      <h3 className="text-base lg:text-lg font-bold text-gray-900 mb-3 text-center">{step.title}</h3>
                      <p className="text-xs lg:text-sm text-gray-600 leading-relaxed text-center flex-grow">{step.description}</p>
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
                    <div className={`absolute left-7 top-16 w-0.5 h-full bg-gradient-to-b ${step.color} opacity-30`}></div>
                  )}
                  
                  {/* Icon circle */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className={`absolute -top-1.5 -right-1.5 w-7 h-7 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md`}>
                      {step.number}
                    </div>
                  </div>
                  
                  {/* Content card */}
                  <div className="flex-1 bg-white p-5 lg:p-6 rounded-2xl shadow-lg border border-gray-100">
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

