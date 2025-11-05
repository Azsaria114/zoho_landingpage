'use client'

import { Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Ahmed Al Mansoori',
    company: 'Tech Solutions Dubai',
    role: 'CEO',
    content: 'Triway transformed our entire business operations with Zoho. The implementation was seamless, and their ongoing support is exceptional. Our productivity has increased by 40% since going live.',
    rating: 5,
    featured: true,
  },
  {
    name: 'Sarah Johnson',
    company: 'Gulf Trading Group',
    role: 'Operations Director',
    content: 'The team at Triway really understood our needs. They customized Zoho CRM perfectly for our sales process, and the training sessions were incredibly helpful. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Mohammed Hassan',
    company: 'Dubai Retail Co.',
    role: 'Finance Manager',
    content: 'Zoho Books integration was flawless. The VAT compliance features saved us countless hours, and the support team is always available when we need them. Best decision we made!',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our <span className="text-primary-orange">Clients Say</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted by businesses across the UAE
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => {
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-8 hover:border-primary-orange hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex flex-col h-full">
                    {/* Quote icon */}
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                      <Quote className="w-6 h-6 text-gray-700" />
                    </div>

                    {/* Rating stars */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-primary-orange text-xl">★</span>
                      ))}
                    </div>

                    <p className="text-gray-700 leading-relaxed mb-8 flex-grow text-base">
                      "{testimonial.content}"
                    </p>

                    <div className="border-t border-gray-200 pt-6 mt-auto">
                      <p className="font-bold text-gray-900 mb-1 text-lg">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-gray-600 mb-2">{testimonial.role}</p>
                      <p className="text-sm text-gray-700 font-semibold">{testimonial.company}</p>
                    </div>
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

