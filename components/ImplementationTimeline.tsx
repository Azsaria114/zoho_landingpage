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
    <section className="py-20 bg-gradient-to-br from-primary-blue/5 via-white to-primary-green/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-primary-orange">Implementation</span> Process
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A proven 6-step approach to ensure your Zoho transformation success
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Desktop Timeline */}
          <div className="hidden lg:grid grid-cols-6 gap-4">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary-orange to-primary-green z-0 transform translate-x-2"></div>
                )}
                
                <div className="relative bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100">
                  <div className="text-4xl font-bold text-primary-orange mb-3">{step.number}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile/Tablet Timeline */}
          <div className="lg:hidden space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-orange to-primary-green rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{step.number}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-full bg-gradient-to-b from-primary-orange to-primary-green mx-auto mt-2"></div>
                  )}
                </div>
                <div className="flex-1 bg-white p-6 rounded-xl shadow-md border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

