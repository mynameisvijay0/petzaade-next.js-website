import Image from 'next/image';

export default function About() {
  return (
    // Off-white background jaisa screenshot mein hai
    <section id="about" className="w-full bg-[#FCFAF2] py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Left Side: Image with Green Offset and Badge */}
        <div className="w-full lg:w-1/2 relative mt-10 lg:mt-0">
          
          {/* Dark Green Offset Background */}
          <div className="absolute top-6 left-6 w-full h-full bg-[#004D40] rounded-3xl z-0"></div>

          {/* Main Image Container */}
          <div className="relative z-10 w-full h-[400px] md:h-[500px] bg-gray-200 rounded-3xl overflow-hidden shadow-lg border border-gray-100">
             {/* Aapki about-image.jpg yahan add kar di gayi hai */}
             <Image src="/about-image.jpg" alt="About PetZaade Style" fill className="object-cover" />
          </div>

          {/* Floating Yellow Badge: Expert Groomers */}
          <div className="absolute -bottom-6 -right-4 md:-bottom-8 md:-right-8 z-20 bg-[#FFC107] text-[#004D40] py-4 px-6 rounded-2xl shadow-xl flex flex-col items-center justify-center">
            <span className="text-xl md:text-2xl font-extrabold leading-none mb-1">Expert</span>
            <span className="text-sm font-semibold tracking-wide">Groomers</span>
          </div>
        </div>

        {/* Right Side: Text Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-start mt-10 lg:mt-0">
          
          {/* Top Badge */}
          <div className="bg-[#FFF5D1] text-[#004D40] font-bold px-4 py-1.5 rounded-full text-xs md:text-sm mb-6 flex items-center gap-2 uppercase tracking-widest shadow-sm">
            <svg className="w-4 h-4 text-teal-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
            About PetZaade Style
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            Delhi's Premier Doorstep <br className="hidden md:block" /> 
            Pet Spa & Grooming
          </h2>

          {/* Paragraphs */}
          <div className="text-gray-600 space-y-5 mb-8 text-[15px] md:text-base leading-relaxed">
            <p>
              Welcome to Petzaade Style OPC Private Limited. We understand that your pets are more than just animals; they are beloved family members. That's exactly why we bring a stress-free, professional doorstep pet grooming service directly to your home in New Delhi. Say goodbye to stressful car rides and long waiting hours in cages.
            </p>
            <p>
              Based in Sarita Vihar, South Delhi, our team of highly trained and certified groomers specializes in comprehensive pet hygiene. Whether your furry friend needs a soothing dog bath at home, a stylish full-body haircut, nail clipping, or specialized tick and flea treatments, we carry a complete mobile pet spa setup to deliver top-notch care.
            </p>
            <p>
              We use only premium, pet-safe products to ensure your pet's skin and coat remain healthy and shiny. Experience the ultimate convenience of the best dog and cat grooming in Delhi, right at your doorstep.
            </p>
          </div>

          {/* Features Bullet List */}
          <ul className="space-y-3.5">
            {[
              "100% Stress-Free Home Environment",
              "Professional & Certified Pet Groomers",
              "Premium, Pet-Safe & Anti-Tick Products",
              "Fully Equipped Mobile Spa Setup"
            ].map((feature, index) => (
              <li key={index} className="flex items-center gap-3 text-gray-900 font-bold text-sm md:text-base">
                <svg className="w-6 h-6 text-[#004D40] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
          
        </div>
      </div>
    </section>
  );
}