'use client'

import { useState } from 'react'
import { Gift, Send } from 'lucide-react'

export default function SpecialOffer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you! We will contact you shortly.')
    setFormData({ name: '', email: '', company: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-primary-orange via-primary-orange/90 to-primary-green relative overflow-hidden">
      {/* Background decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-orange to-primary-green rounded-full flex items-center justify-center">
                <Gift className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
              Free Zoho Strategy Session for UAE Businesses
            </h2>
            
            <p className="text-center text-gray-600 mb-8 text-lg">
              Book a complimentary consultation with our Zoho experts and discover how to transform your business.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 mb-8">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name *"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/20 outline-none transition-all"
                />
              </div>
              
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address *"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/20 outline-none transition-all"
                />
              </div>
              
              <div>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company Name *"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/20 outline-none transition-all"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-primary-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Submit & Get Started
                <Send className="w-5 h-5" />
              </button>
            </form>

            <div className="bg-gradient-to-r from-primary-green/10 to-primary-blue/10 border border-primary-green/20 rounded-xl p-6 text-center">
              <p className="text-lg font-semibold text-gray-900 mb-2">
                🎉 Exclusive Offer for Dubai DED Businesses
              </p>
              <p className="text-gray-700">
                Zoho One at no cost for 12 months – ask today!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

