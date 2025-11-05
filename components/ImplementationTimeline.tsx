'use client'

import { Search, Map, Plug, Rocket, BookOpen, LifeBuoy, ArrowRight } from 'lucide-react'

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
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <div className="inline-block px-4 py-1.5 bg-primary-orange/10 rounded-full mb-4">
              <span className="text-sm font-semibold text-primary-orange">Step-by-Step Process</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-primary-orange">Implementation</span> Process
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              A proven 6-step approach to ensure your Zoho transformation success
            </p>
          </div>

          {/* Desktop: Alternating Timeline */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Central vertical line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-orange via-primary-green via-primary-blue via-primary-violet to-primary-orange opacity-20"></div>
              
              <div className="space-y-12">
                {steps.map((step, index) => {
                  const Icon = step.icon
                  const isEven = index % 2 === 0
                  
                  return (
                    <div key={index} className={`relative flex items-center ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
                      {/* Content Card */}
                      <div className={`w-[45%] ${isEven ? 'pr-8' : 'pl-8'}`}>
                        <div className="group bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-primary-orange hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                          {/* Gradient overlay */}
                          <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                          
                          <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-4">
                              <div className={`w-12 h-12 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                                <Icon className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <span className={`text-xs font-bold text-primary-orange mb-1 block`}>STEP {step.number}</span>
                                <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                              </div>
                            </div>
                            <p className="text-gray-600 leading-relaxed">{step.description}</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Center Connector */}
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 flex items-center justify-center z-10">
                        <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center shadow-xl border-4 border-white`}>
                          <span className="text-white font-bold text-lg">{step.number}</span>
                        </div>
                      </div>
                      
                      {/* Empty space for alignment */}
                      <div className="w-[45%]"></div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Mobile/Tablet: Vertical Timeline */}
          <div className="lg:hidden">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-orange via-primary-green via-primary-blue via-primary-violet to-primary-orange opacity-20"></div>
              
              <div className="space-y-8">
                {steps.map((step, index) => {
                  const Icon = step.icon
                  
                  return (
                    <div key={index} className="relative pl-16">
                      {/* Step number circle */}
                      <div className={`absolute left-0 top-0 w-12 h-12 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center shadow-lg border-4 border-white z-10`}>
                        <span className="text-white font-bold text-sm">{step.number}</span>
                      </div>
                      
                      {/* Content card */}
                      <div className="bg-white border-2 border-gray-200 rounded-xl p-5 hover:border-primary-orange transition-all duration-300">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-10 h-10 bg-gradient-to-br ${step.color} rounded-lg flex items-center justify-center shadow-md flex-shrink-0`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

