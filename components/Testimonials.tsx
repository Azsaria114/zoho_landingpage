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
    <section id="testimonials" className="py-24 bg-gradient-to-b from-white via-neutral-white to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-orange/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-green/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 lg:mb-20">
          <div className="inline-block px-4 py-2 bg-primary-orange/10 rounded-full mb-5 lg:mb-6">
            <span className="text-primary-orange font-semibold text-sm">Client Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 lg:mb-6 leading-tight">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-orange to-primary-green">Clients Say</span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Trusted by businesses across the UAE
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-6">
          {testimonials.map((testimonial, index) => {
            const isFeatured = testimonial.featured
            return (
              <div
                key={index}
                className={`group relative rounded-3xl overflow-hidden transition-all duration-500 transform hover:-translate-y-2 ${
                  isFeatured
                    ? 'md:col-span-2 lg:col-span-1 bg-gradient-to-br from-primary-orange/10 to-primary-green/10 border-2 border-primary-orange/30 shadow-2xl'
                    : 'bg-white border border-gray-100 shadow-lg hover:shadow-2xl'
                }`}
              >
                <div className={`p-6 lg:p-8 h-full flex flex-col ${isFeatured ? 'lg:p-10' : ''}`}>
                  {/* Quote icon with gradient background */}
                  <div className={`w-12 h-12 lg:w-14 lg:h-14 ${isFeatured ? 'lg:w-16 lg:h-16' : ''} bg-gradient-to-br from-primary-orange to-primary-green rounded-2xl flex items-center justify-center mb-5 lg:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg flex-shrink-0`}>
                    <Quote className={`w-6 h-6 lg:w-7 lg:h-7 ${isFeatured ? 'lg:w-9 lg:h-9' : ''} text-white`} />
                  </div>

                  {/* Rating stars */}
                  <div className="flex gap-1 mb-5 lg:mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-primary-orange text-lg lg:text-xl">★</span>
                    ))}
                  </div>

                  <p className={`text-gray-700 leading-relaxed mb-6 lg:mb-8 flex-grow ${isFeatured ? 'text-base lg:text-lg xl:text-xl' : 'text-sm lg:text-base'}`}>
                    "{testimonial.content}"
                  </p>

                  <div className="border-t border-gray-200 pt-5 lg:pt-6 mt-auto">
                    <p className={`font-bold text-gray-900 mb-1 ${isFeatured ? 'text-lg lg:text-xl' : 'text-base lg:text-lg'}`}>
                      {testimonial.name}
                    </p>
                    <p className="text-xs lg:text-sm text-gray-600 mb-1 lg:mb-2">{testimonial.role}</p>
                    <p className="text-xs lg:text-sm text-primary-orange font-semibold">{testimonial.company}</p>
                  </div>
                  
                  {/* Decorative gradient */}
                  <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-br from-primary-orange/5 to-primary-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

