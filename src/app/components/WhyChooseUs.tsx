export default function WhyChooseUs() {
  return (
    // Background About section ke off-white se match karta hua
    <section id="why-choose-us" className="w-full bg-[#FCFAF2] py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Headings Section */}
        <div className="text-center mb-16">
          {/* Orange Top Line */}
          <div className="w-12 h-1 bg-orange-500 mx-auto mb-6 rounded-full"></div>
          
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Why Choose Us?
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Providing the best, safest, and most stress-free pet grooming experience right at your doorstep.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Certified Groomers */}
          <div className="bg-[#1FBC54] rounded-3xl p-10 text-center shadow-lg transform transition duration-300 hover:-translate-y-2">
            {/* Ribbon Star Icon */}
            <svg className="w-16 h-16 mx-auto mb-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V22l4-2 4 2v-7.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7zm0 12c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
              <path d="M12 5.5l1.3 2.8h3.2l-2.5 2.2.8 3-2.8-1.7-2.8 1.7.8-3-2.5-2.2h3.2z"/>
            </svg>
            <h3 className="text-2xl font-bold text-white mb-4">Certified Groomers</h3>
            <p className="text-white/90 leading-relaxed text-[15px]">
              Our team consists of highly trained and pet-loving professionals who know how to handle every breed with extreme care and love.
            </p>
          </div>

          {/* Card 2: At Your Doorstep */}
          <div className="bg-[#1FBC54] rounded-3xl p-10 text-center shadow-lg transform transition duration-300 hover:-translate-y-2">
            {/* Truck Icon */}
            <svg className="w-16 h-16 mx-auto mb-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
            </svg>
            <h3 className="text-2xl font-bold text-white mb-4">At Your Doorstep</h3>
            <p className="text-white/90 leading-relaxed text-[15px]">
              No more stressful car rides or waiting in salons! We bring the complete pet spa experience directly to your home, saving your time.
            </p>
          </div>

          {/* Card 3: Safe & Gentle */}
          <div className="bg-[#1FBC54] rounded-3xl p-10 text-center shadow-lg transform transition duration-300 hover:-translate-y-2">
            {/* Shield with Plus Icon */}
            <svg className="w-16 h-16 mx-auto mb-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm4 10h-3v2h-2v3H9v-3H7v-2h2V7h2v3h3z"/>
            </svg>
            <h3 className="text-2xl font-bold text-white mb-4">Safe & Gentle</h3>
            <p className="text-white/90 leading-relaxed text-[15px]">
              We use only premium, pet-safe, and cruelty-free products to ensure your furry friend's skin and coat stay healthy and glowing.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}