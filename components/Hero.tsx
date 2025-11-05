'use client'

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-neutral-white via-white to-primary-orange/5">
      {/* Background decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-primary-orange/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-10 w-80 h-80 bg-primary-green/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-primary-blue/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-primary-violet/15 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            <div className="inline-block mb-4 px-4 py-2 bg-primary-orange/10 rounded-full border border-primary-orange/20">
              <span className="text-primary-orange font-semibold text-sm">Official Zoho Partner UAE</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Drive Digital Transformation with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-orange to-primary-green">
                Zoho
              </span>
              <br />
              <span className="text-gray-800">UAE's Trusted Partner</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 leading-relaxed">
              Automate workflows, scale efficiently, and transform your business with Triway's expert Zoho team.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12 lg:justify-start justify-center">
              <a href="#contact" className="bg-primary-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl inline-block text-center">
                Get Started Today
              </a>
              <a href="#services" className="border-2 border-primary-orange text-primary-orange px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-orange hover:text-white transition-all inline-block text-center">
                Learn More
              </a>
            </div>

            {/* Trust indicators - Grid layout */}
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2 bg-white/50 p-3 rounded-lg backdrop-blur-sm">
                <div className="w-3 h-3 bg-primary-green rounded-full animate-pulse"></div>
                <span className="font-medium">Official Partner</span>
              </div>
              <div className="flex items-center gap-2 bg-white/50 p-3 rounded-lg backdrop-blur-sm">
                <div className="w-3 h-3 bg-primary-green rounded-full animate-pulse"></div>
                <span className="font-medium">50+ Apps</span>
              </div>
              <div className="flex items-center gap-2 bg-white/50 p-3 rounded-lg backdrop-blur-sm">
                <div className="w-3 h-3 bg-primary-green rounded-full animate-pulse"></div>
                <span className="font-medium">UAE-Based</span>
              </div>
              <div className="flex items-center gap-2 bg-white/50 p-3 rounded-lg backdrop-blur-sm">
                <div className="w-3 h-3 bg-primary-green rounded-full animate-pulse"></div>
                <span className="font-medium">24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Elements */}
          <div className="relative hidden lg:block">
            <div className="relative w-full h-full min-h-[500px]">
              {/* Large central circle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-primary-orange to-primary-green rounded-full opacity-20 blur-3xl"></div>
              
              {/* Rotating circles */}
              <div className="absolute top-10 right-10 w-32 h-32 border-4 border-primary-orange/30 rounded-full animate-spin-slow"></div>
              <div className="absolute bottom-20 left-10 w-40 h-40 border-4 border-primary-blue/30 rounded-full animate-spin-slow-reverse"></div>
              
              {/* Floating elements */}
              <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-primary-green/30 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-primary-violet/30 rounded-full blur-xl animate-pulse delay-300"></div>
              
              {/* Concentric circles */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-48 h-48 border-2 border-primary-orange/20 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-primary-green/20 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-primary-orange to-primary-green rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating circular tech motifs */}
      <div className="absolute bottom-10 left-10 w-20 h-20 bg-primary-orange/30 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute top-32 right-20 w-16 h-16 bg-primary-green/30 rounded-full blur-xl animate-pulse delay-300"></div>
      
      {/* Additional circular tech patterns */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 border-4 border-primary-blue/20 rounded-full animate-spin-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border-4 border-primary-violet/20 rounded-full animate-spin-slow-reverse"></div>
    </section>
  )
}

