'use client'

import { useState } from 'react'
import { ChevronDown, Shield, Clock, Settings, Globe, Headphones } from 'lucide-react'

const faqs = [
  {
    icon: Shield,
    question: 'Is my data secure with Zoho?',
    answer: 'Absolutely. Zoho employs enterprise-grade security measures including SSL encryption, regular security audits, and compliance with international standards. All data is stored in secure, redundant data centers with 99.9% uptime guarantee. We also ensure compliance with UAE data protection regulations.',
    gradient: 'from-primary-orange to-primary-green',
  },
  {
    icon: Clock,
    question: 'How long does onboarding take?',
    answer: 'The onboarding process typically takes 2-4 weeks, depending on your business size and requirements. This includes discovery, configuration, integration, training, and go-live phases. We work closely with you to ensure a smooth transition without disrupting your operations.',
    gradient: 'from-primary-green to-primary-blue',
  },
  {
    icon: Settings,
    question: 'Can Zoho be customized for my business?',
    answer: 'Yes! Zoho offers extensive customization options. Our certified consultants work with you to tailor workflows, fields, modules, and integrations to match your specific business processes. We can also create custom applications using Zoho Creator if needed.',
    gradient: 'from-primary-blue to-primary-violet',
  },
  {
    icon: Globe,
    question: 'What about UAE data policy compliance?',
    answer: 'Zoho complies with UAE data residency requirements and international data protection standards. We ensure all configurations meet local regulations including VAT compliance, data localization preferences, and Arabic language support as needed.',
    gradient: 'from-primary-violet to-primary-orange',
  },
  {
    icon: Headphones,
    question: 'What kind of support do you provide?',
    answer: 'We offer 24/7 support through multiple channels including email, phone, and chat. Our support includes troubleshooting, feature guidance, system optimization, and regular check-ins. Premium support packages include dedicated account managers and priority response times.',
    gradient: 'from-primary-orange to-primary-blue',
  },
]

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-24 bg-gradient-to-br from-white via-neutral-white to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-blue/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-green/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 lg:mb-20">
            <div className="inline-block px-4 py-2 bg-primary-blue/10 rounded-full mb-5 lg:mb-6">
              <span className="text-primary-blue font-semibold text-sm">Got Questions?</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 lg:mb-6 leading-tight">
              Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-orange to-primary-green">Questions</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Everything you need to know about Zoho and our services
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const Icon = faq.icon
              const isOpen = openIndex === index
              
              return (
                <div
                  key={index}
                  className={`group relative bg-white rounded-2xl border-2 overflow-hidden transition-all duration-500 ${
                    isOpen 
                      ? 'border-primary-orange shadow-2xl' 
                      : 'border-gray-200 shadow-lg hover:shadow-xl hover:border-primary-orange/50'
                  }`}
                >
                  {/* Gradient background when open */}
                  {isOpen && (
                    <div className={`absolute inset-0 bg-gradient-to-br ${faq.gradient} opacity-5 pointer-events-none`}></div>
                  )}
                  
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-5 lg:px-6 xl:px-8 py-5 lg:py-6 text-left flex items-start gap-4 lg:gap-5 hover:bg-gray-50/50 transition-colors relative z-10"
                  >
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-gradient-to-br ${faq.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                    </div>
                    
                    <div className="flex-1 min-w-0 pr-4">
                      <h3 className={`text-base lg:text-lg xl:text-xl font-bold text-gray-900 mb-2 transition-colors ${
                        isOpen ? 'text-primary-orange' : ''
                      }`}>
                        {faq.question}
                      </h3>
                      
                      {isOpen && (
                        <div className="mt-3 lg:mt-4 animate-fadeIn">
                          <p className="text-sm lg:text-base text-gray-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    {/* Chevron icon */}
                    <div className="flex-shrink-0">
                      <div className={`w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gray-100 flex items-center justify-center transition-all duration-500 ${
                        isOpen ? 'bg-primary-orange/10 rotate-180' : 'group-hover:bg-primary-orange/5'
                      }`}>
                        <ChevronDown
                          className={`w-4 h-4 lg:w-5 lg:h-5 transition-colors duration-300 ${
                            isOpen ? 'text-primary-orange' : 'text-gray-600'
                          }`}
                        />
                      </div>
                    </div>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

