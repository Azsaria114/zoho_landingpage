'use client'

import { useState } from 'react'
import { Gift, Send, Sparkles, ArrowRight } from 'lucide-react'

export default function SpecialOffer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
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
    <section id="contact" className="py-20 lg:py-24 bg-gradient-to-br from-primary-orange via-primary-orange/95 to-primary-green relative overflow-hidden">
      {/* Animated background decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse delay-300"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 xl:gap-12 items-center">
            {/* Left side - Content */}
            <div className="text-white order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-semibold">Limited Time Offer</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold mb-5 lg:mb-6 leading-tight">
                Free Zoho Strategy Session for UAE Businesses
              </h2>
              
              <p className="text-lg lg:text-xl text-white/90 mb-6 lg:mb-8 leading-relaxed">
                Book a complimentary consultation with our Zoho experts and discover how to transform your business.
              </p>

              {/* Special offer badge */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 lg:p-6 border border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Gift className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-base lg:text-lg">🎉 Exclusive Offer</p>
                    <p className="text-white/80 text-xs lg:text-sm">Dubai DED Businesses</p>
                  </div>
                </div>
                <p className="text-white font-semibold text-sm lg:text-base">
                  Zoho One at no cost for 12 months – ask today!
                </p>
              </div>
            </div>

            {/* Right side - Form */}
            <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 relative overflow-hidden order-1 lg:order-2">
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-orange/10 to-primary-green/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              
              <div className="relative z-10">
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">Get Started Today</h3>
                <p className="text-sm lg:text-base text-gray-600 mb-6 lg:mb-8">Fill in your details and we'll get back to you</p>

                <form onSubmit={handleSubmit} className="space-y-4 lg:space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                      className="w-full px-4 lg:px-5 py-3 lg:py-4 rounded-xl border-2 border-gray-200 focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/20 outline-none transition-all bg-gray-50 focus:bg-white text-base"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@company.com"
                      required
                      className="w-full px-4 lg:px-5 py-3 lg:py-4 rounded-xl border-2 border-gray-200 focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/20 outline-none transition-all bg-gray-50 focus:bg-white text-base"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your company name"
                      required
                      className="w-full px-4 lg:px-5 py-3 lg:py-4 rounded-xl border-2 border-gray-200 focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/20 outline-none transition-all bg-gray-50 focus:bg-white text-base"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary-orange to-primary-green text-white px-6 lg:px-8 py-4 lg:py-5 rounded-xl font-bold text-base lg:text-lg hover:shadow-2xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3 group mt-2"
                  >
                    Submit & Get Started
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

