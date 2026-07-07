import Image from 'next/image';

export default function Gallery() {
  // Gallery ka data
  const transformations = [
    {
      breed: "Shih Tzu",
      beforeImg: "/shihtzu-before.jpg",
      afterImg: "/shihtzu-after.jpg",
    },
    {
      breed: "Poodle",
      beforeImg: "/poodle-before.jpg",
      afterImg: "/poodle-after.jpg",
    }
  ];

  return (
    <section id="gallery" className="w-full bg-white py-20 px-6 md:px-16">
      <div className="max-w-[900px] mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
            Amazing Transformations
          </h2>
          <p className="text-gray-500 text-[15px] md:text-base">
            Dekhiye hamare grooming experts ka magic!
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {transformations.map((item, index) => (
            <div key={index} className="bg-white rounded-[20px] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] hover:shadow-lg transition-shadow duration-300 border border-gray-100 overflow-hidden flex flex-col">

              {/* Images Area (Split into exactly two 50% halves) */}
              <div className="w-full h-[250px] md:h-[280px] flex relative bg-gray-50">
                
                {/* Left Half: Before Image */}
                <div className="w-1/2 h-full relative bg-gray-200 border-r-[1.5px] border-white">
                  {/* Before Badge (Red) */}
                  <div className="absolute top-3 left-3 z-10 bg-[#FF5252] text-white text-[11px] md:text-xs font-bold px-3 py-1 rounded-full shadow-sm tracking-wide">
                    Before
                  </div>
                  
                  {/* Original Before Photo */}
                  <Image src={item.beforeImg} alt="Before Grooming" fill className="object-cover" />
                </div>

                {/* Right Half: After Image */}
                <div className="w-1/2 h-full relative bg-gray-300 border-l-[1.5px] border-white">
                  {/* After Badge (Green) */}
                  <div className="absolute top-3 right-3 z-10 bg-[#4CAF50] text-white text-[11px] md:text-xs font-bold px-3 py-1 rounded-full shadow-sm tracking-wide">
                    After
                  </div>
                  
                  {/* Original After Photo */}
                  <Image src={item.afterImg} alt="After Grooming" fill className="object-cover" />
                </div>

              </div>

              {/* Bottom Title Area */}
              <div className="p-5 text-center bg-white">
                <h3 className="text-lg font-bold text-gray-800">{item.breed}</h3>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}