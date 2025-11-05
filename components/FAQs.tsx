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
    <section id="faq" className="py-16 lg:py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-primary-orange">Questions</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to know about Zoho and our services
            </p>
          </div>

          {/* Modern FAQ Grid - 2 columns on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {faqs.map((faq, index) => {
              const Icon = faq.icon
              const isOpen = openIndex === index
              
              return (
                <div
                  key={index}
                  className={`bg-white border-2 rounded-2xl overflow-hidden transition-all duration-500 group cursor-pointer ${
                    isOpen 
                      ? 'border-primary-orange shadow-2xl shadow-primary-orange/10 scale-[1.02]' 
                      : 'border-gray-200 hover:border-primary-orange/50 hover:shadow-xl'
                  }`}
                  onClick={() => toggleFAQ(index)}
                >
                  {/* Card Content */}
                  <div className="p-6 lg:p-8">
                    {/* Question Header */}
                    <div className="flex items-start gap-4 mb-4">
                      {/* Icon Circle */}
                      <div className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                        isOpen 
                          ? `bg-gradient-to-br ${faq.gradient} shadow-lg` 
                          : 'bg-gray-100 group-hover:bg-gray-50'
                      }`}>
                        <Icon className={`w-6 h-6 transition-colors duration-300 ${
                          isOpen ? 'text-white' : 'text-gray-700'
                        }`} />
                      </div>
                      
                      {/* Question Text */}
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-lg lg:text-xl font-bold transition-colors duration-300 ${
                          isOpen ? 'text-primary-orange' : 'text-gray-900'
                        }`}>
                          {faq.question}
                        </h3>
                      </div>
                      
                      {/* Chevron */}
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                        isOpen 
                          ? `bg-gradient-to-br ${faq.gradient} rotate-180` 
                          : 'bg-gray-100 group-hover:bg-gray-50'
                      }`}>
                        <ChevronDown
                          className={`w-5 h-5 transition-colors duration-300 ${
                            isOpen ? 'text-white' : 'text-gray-600'
                          }`}
                        />
                      </div>
                    </div>
                    
                    {/* Answer - Animated */}
                    <div className={`overflow-hidden transition-all duration-500 ${
                      isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="pt-4 border-t border-gray-100">
                        <p className="text-base text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom gradient accent */}
                  {isOpen && (
                    <div className={`h-1 bg-gradient-to-r ${faq.gradient} opacity-60`}></div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

