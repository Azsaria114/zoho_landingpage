'use client'

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'Understanding your business needs, goals, and current processes.',
  },
  {
    number: '02',
    title: 'Mapping',
    description: 'Creating a detailed implementation roadmap tailored to your requirements.',
  },
  {
    number: '03',
    title: 'Integration',
    description: 'Seamlessly connecting Zoho with your existing systems and workflows.',
  },
  {
    number: '04',
    title: 'Go-Live',
    description: 'Deploying your Zoho solution with minimal disruption to operations.',
  },
  {
    number: '05',
    title: 'Training',
    description: 'Comprehensive training sessions to empower your team with new tools.',
  },
  {
    number: '06',
    title: 'Support',
    description: 'Ongoing support and optimization to ensure continued success.',
  },
]

export default function ImplementationTimeline() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-orange/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary-green/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-primary-blue/10 rounded-full">
            <span className="text-primary-blue font-semibold text-sm">Our Process</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-primary-orange">Implementation</span> Process
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A proven 6-step approach to ensure your Zoho transformation success
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Vertical Timeline with Alternating Sides */}
          <div className="relative">
            {/* Central timeline line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-orange via-primary-green to-primary-blue transform -translate-x-1/2"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {steps.map((step, index) => {
                const isEven = index % 2 === 0
                return (
                  <div
                    key={index}
                    className={`relative flex flex-col lg:flex-row items-center ${
                      isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    } gap-6 lg:gap-12`}
                  >
                    {/* Timeline Node */}
                    <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white rounded-full border-4 border-primary-orange shadow-xl z-10 flex items-center justify-center">
                      <span className="text-primary-orange font-bold text-lg">{step.number}</span>
                    </div>

                    {/* Content Card */}
                    <div className={`w-full lg:w-[45%] ${isEven ? 'lg:mr-auto lg:text-right' : 'lg:ml-auto lg:text-left'}`}>
                      <div className="bg-white p-6 lg:p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-primary-orange transform hover:-translate-y-2 relative overflow-hidden">
                        {/* Accent line */}
                        <div className={`absolute top-0 ${isEven ? 'right-0' : 'left-0'} w-1 h-full bg-gradient-to-b ${isEven ? 'from-primary-orange to-primary-green' : 'from-primary-green to-primary-blue'}`}></div>
                        
                        {/* Gradient overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-orange/5 to-primary-green/5 opacity-0 hover:opacity-100 transition-opacity"></div>
                        
                        <div className="relative z-10">
                          <div className={`flex items-center gap-3 mb-3 ${isEven ? 'lg:justify-end' : 'lg:justify-start'}`}>
                            <span className="text-3xl font-bold text-primary-orange">{step.number}</span>
                            <h3 className="text-xl lg:text-2xl font-bold text-gray-900">{step.title}</h3>
                          </div>
                          <p className={`text-gray-600 leading-relaxed ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Spacer for mobile */}
                    <div className="lg:hidden w-full">
                      <div className="flex items-center justify-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary-orange to-primary-green rounded-full flex items-center justify-center shadow-xl">
                          <span className="text-white font-bold text-lg">{step.number}</span>
                        </div>
                      </div>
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

