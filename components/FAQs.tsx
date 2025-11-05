'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Is my data secure with Zoho?',
    answer: 'Absolutely. Zoho employs enterprise-grade security measures including SSL encryption, regular security audits, and compliance with international standards. All data is stored in secure, redundant data centers with 99.9% uptime guarantee. We also ensure compliance with UAE data protection regulations.',
  },
  {
    question: 'How long does onboarding take?',
    answer: 'The onboarding process typically takes 2-4 weeks, depending on your business size and requirements. This includes discovery, configuration, integration, training, and go-live phases. We work closely with you to ensure a smooth transition without disrupting your operations.',
  },
  {
    question: 'Can Zoho be customized for my business?',
    answer: 'Yes! Zoho offers extensive customization options. Our certified consultants work with you to tailor workflows, fields, modules, and integrations to match your specific business processes. We can also create custom applications using Zoho Creator if needed.',
  },
  {
    question: 'What about UAE data policy compliance?',
    answer: 'Zoho complies with UAE data residency requirements and international data protection standards. We ensure all configurations meet local regulations including VAT compliance, data localization preferences, and Arabic language support as needed.',
  },
  {
    question: 'What kind of support do you provide?',
    answer: 'We offer 24/7 support through multiple channels including email, phone, and chat. Our support includes troubleshooting, feature guidance, system optimization, and regular check-ins. Premium support packages include dedicated account managers and priority response times.',
  },
]

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-primary-orange">Questions</span>
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about Zoho and our services
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-neutral-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary-orange flex-shrink-0 transition-transform ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

