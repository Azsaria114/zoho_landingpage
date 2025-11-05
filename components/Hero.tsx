'use client'

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Drive Digital Transformation with{' '}
            <span className="text-primary-orange">
              Zoho
            </span>
            <br />
            <span className="text-gray-800">UAE's Trusted Partner</span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Automate workflows, scale efficiently, and transform your business with Triway's expert Zoho team.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a href="#contact" className="bg-primary-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-orange/90 transition-all inline-block w-full sm:w-auto text-center">
              Get Started Today
            </a>
            <a href="#services" className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold text-lg hover:border-gray-400 hover:bg-gray-50 transition-all inline-block w-full sm:w-auto text-center">
              Learn More
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              <span>Official Zoho Partner</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              <span>50+ Zoho Apps</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              <span>UAE-Based Support</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              <span>24/7 Assistance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

