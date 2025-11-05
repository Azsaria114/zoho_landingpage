'use client'

import { Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Ahmed Al Mansoori',
    company: 'Tech Solutions Dubai',
    role: 'CEO',
    content: 'Triway transformed our entire business operations with Zoho. The implementation was seamless, and their ongoing support is exceptional. Our productivity has increased by 40% since going live.',
    rating: 5,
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
    <section id="testimonials" className="py-20 bg-gradient-to-b from-white to-neutral-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our <span className="text-primary-orange">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600">
            Trusted by businesses across the UAE
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all border border-gray-100 relative"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 w-12 h-12 bg-primary-orange/10 rounded-full flex items-center justify-center">
                <Quote className="w-6 h-6 text-primary-orange" />
              </div>

              {/* Rating stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-primary-orange text-xl">★</span>
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              <div className="border-t border-gray-100 pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
                <p className="text-sm text-primary-orange font-medium">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

