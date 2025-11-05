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
    <section id="faq" className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-1/4 w-64 h-64 bg-primary-orange/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-primary-green/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-primary-orange">Questions</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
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
                  className={`bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 relative group ${
                    isOpen 
                      ? 'border-primary-orange shadow-xl' 
                      : 'hover:border-gray-300 hover:shadow-lg'
                  }`}
                >
                  {/* Gradient accent on left when open */}
                  {isOpen && (
                    <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${faq.gradient}`}></div>
                  )}
                  
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-5 text-left flex items-start gap-5 hover:bg-gray-50/50 transition-colors relative"
                  >
                    {/* Icon with gradient */}
                    <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isOpen 
                        ? `bg-gradient-to-br ${faq.gradient} shadow-lg scale-110` 
                        : 'bg-gray-100 group-hover:bg-gray-200'
                    }`}>
                      <Icon className={`w-7 h-7 transition-colors ${
                        isOpen ? 'text-white' : 'text-gray-700'
                      }`} />
                    </div>
                    
                    <div className="flex-1 min-w-0 pr-4">
                      <h3 className={`text-lg font-bold mb-2 transition-colors ${
                        isOpen ? 'text-primary-orange' : 'text-gray-900'
                      }`}>
                        {faq.question}
                      </h3>
                      
                      {isOpen && (
                        <div className="mt-3 animate-fadeIn">
                          <p className="text-base text-gray-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    {/* Chevron icon */}
                    <div className="flex-shrink-0">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isOpen 
                          ? `bg-gradient-to-br ${faq.gradient} bg-opacity-10 rotate-180` 
                          : 'bg-gray-100 group-hover:bg-gray-200'
                      }`}>
                        <ChevronDown
                          className={`w-5 h-5 transition-colors ${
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

