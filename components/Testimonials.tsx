'use client'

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
    <section id="testimonials" className="py-20 lg:py-28 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our <span className="text-primary-orange">Clients Say</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted by businesses across the UAE
            </p>
          </div>

          <div className="space-y-6">
            {testimonials.map((testimonial, index) => {
              return (
                <div
                  key={index}
                  className="bg-white border-l-4 border-primary-orange rounded-lg p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Left side - Avatar and Info */}
                    <div className="flex-shrink-0 flex items-start gap-4 lg:flex-col lg:items-center lg:text-center">
                      <div className="w-16 h-16 bg-primary-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-orange font-bold text-xl">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div className="lg:mt-3 lg:text-center">
                        <p className="font-bold text-gray-900 text-lg mb-1">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-gray-600 mb-1">{testimonial.role}</p>
                        <p className="text-sm text-primary-orange font-semibold">{testimonial.company}</p>
                      </div>
                    </div>

                    {/* Right side - Content */}
                    <div className="flex-1">
                      {/* Rating stars */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <span key={i} className="text-primary-orange text-lg">★</span>
                        ))}
                      </div>
                      
                      <p className="text-gray-700 leading-relaxed text-base lg:text-lg">
                        "{testimonial.content}"
                      </p>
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

