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
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-primary-orange/10 rounded-full mb-6">
            <span className="text-primary-orange font-semibold text-sm">Client Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-orange to-primary-green">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trusted by businesses across the UAE
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => {
            const isFeatured = testimonial.featured
            return (
              <div
                key={index}
                className={`group relative rounded-3xl overflow-hidden transition-all duration-500 transform hover:-translate-y-3 ${
                  isFeatured
                    ? 'lg:col-span-1 lg:row-span-2 bg-gradient-to-br from-primary-orange/10 to-primary-green/10 border-2 border-primary-orange/30 shadow-2xl'
                    : 'bg-white border border-gray-100 shadow-lg hover:shadow-2xl'
                }`}
              >
                <div className={`p-8 lg:p-10 h-full flex flex-col ${isFeatured ? 'lg:p-12' : ''}`}>
                  {/* Quote icon with gradient background */}
                  <div className={`w-14 h-14 ${isFeatured ? 'lg:w-16 lg:h-16' : ''} bg-gradient-to-br from-primary-orange to-primary-green rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Quote className={`${isFeatured ? 'w-8 h-8 lg:w-10 lg:h-10' : 'w-7 h-7'} text-white`} />
                  </div>

                  {/* Rating stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-primary-orange text-xl lg:text-2xl">★</span>
                    ))}
                  </div>

                  <p className={`text-gray-700 leading-relaxed mb-8 flex-grow ${isFeatured ? 'text-lg lg:text-xl' : 'text-base'}`}>
                    "{testimonial.content}"
                  </p>

                  <div className="border-t border-gray-200 pt-6">
                    <p className={`font-bold text-gray-900 mb-1 ${isFeatured ? 'text-xl' : 'text-lg'}`}>
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-600 mb-2">{testimonial.role}</p>
                    <p className="text-sm text-primary-orange font-semibold">{testimonial.company}</p>
                  </div>
                  
                  {/* Decorative gradient */}
                  <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-br from-primary-orange/5 to-primary-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

