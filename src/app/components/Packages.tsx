"use client";
import Image from 'next/image';
import { useState } from 'react';

export default function Packages() {
  // Modal aur Form ko control karne ke liye States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(''); // Konsa package select kiya
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    address: '',
    petName: '',
    breed: '',
    behaviour: '' // default khali rahega
  });

  // Check karna ki saari details bhari hain ya nahi
  const isFormValid = 
    formData.name.trim() !== '' && 
    formData.mobile.trim() !== '' && 
    formData.address.trim() !== '' && 
    formData.petName.trim() !== '' && 
    formData.breed.trim() !== '' && 
    formData.behaviour !== '';

  // WhatsApp par message bhejne ka function
  const handleSendMessage = () => {
    if (!isFormValid) return; // Agar form invalid hai toh kuch nahi hoga

    // Message mein package ka naam bhi bhej rahe hain
    const message = `*New Booking Request!* 🐾\n*Selected Package:* ${selectedPackage}\n\n*Personal Details*\n👤 Name: ${formData.name}\n📞 Mobile: ${formData.mobile}\n🏠 Address: ${formData.address}\n\n*Pet Details*\n🐶 Pet Name: ${formData.petName}\n🧬 Breed: ${formData.breed}\n🎭 Behaviour: ${formData.behaviour}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/917827787725?text=${encodedMessage}`, '_blank');
    
    // Message bhejne ke baad form band kar dein aur data clear kar dein
    setIsModalOpen(false);
    setFormData({ name: '', mobile: '', address: '', petName: '', breed: '', behaviour: '' });
  };

  // Packages ka data - Yahan aapke diye hue images set kar diye gaye hain
  const packages = [
    {
      title: "Regular Bath",
      services: [
        "Bath With Shampoo", "Conditioner", "Blow Dry", 
        "Nail Clipping", "Ear Cleaning", "Combing/Brushing", "Pet Perfume"
      ],
      footerText: "Book Now & Give Your Pet a Fresh Look!",
      iconSrc: "/regular-bath.png" 
    },
    {
      title: "Bath with hygiene",
      services: [
        "Bath with shampoo", "Conditioner", "Paw trimming", 
        "Face cut", "Hygiene cut", "Combing/Brushing", 
        "Nail Clipping", "Ear Cleaning", "Eye Cleaning", "Pet Perfume"
      ],
      footerText: "Book Now & Give Your Pet the Complete Royal Care!",
      iconSrc: "/bath-with-hygiene.png" 
    },
    {
      title: "Full Body Haircut",
      services: [
        "Haircut Zero / Trimming", "Paw Trimming", 
        "Hygiene Cut", "Nail Clipping", "Ear Cleaning"
      ],
      footerText: "Book Now & Give Your Pet a Fresh Stylish Look!",
      iconSrc: "/full-body-haircut.png" 
    },
    {
      title: "Full Grooming",
      services: [
        "Full Body Haircut / Stylish", "Paw Trimming", "Hygiene Cut", 
        "Bath with Shampoo & Conditioner", "Blow Dryer", 
        "Combing / Brushing", "Nail Clipping", "Ear Cleaning", 
        "Eye Cleaning", "Pet Perfume"
      ],
      footerText: "Book Now & Give Your Pet the Complete Royal Care!",
      iconSrc: "/full-grooming.png" 
    }
  ];

  return (
    <section id="packages" className="w-full bg-white py-24 px-6 md:px-10 relative">
      <div className="max-w-[1400px] mx-auto">
        
        {/* ================= SECTION TITLE ================= */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Explore Packages
          </h2>
          <p className="text-gray-500 mt-3 text-lg font-medium">
            Find the perfect grooming service for your furry friend
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-12">
          
          {packages.map((pkg, index) => (
            <div key={index} className="bg-[#48BFFF] rounded-[30px] p-6 pb-8 text-white relative shadow-xl flex flex-col items-start mt-8 lg:mt-0 transition-transform duration-300 hover:-translate-y-2">
              
              {/* Floating Top Icon - Yahan Emojis ki jagah Image add ki hai */}
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg border-2 border-white/40 p-3">
                <Image 
                  src={pkg.iconSrc} 
                  alt={pkg.title} 
                  width={64} 
                  height={64} 
                  className="object-contain" 
                />
              </div>

              {/* Title */}
              <h3 className="text-3xl font-bold text-center w-full mt-14 mb-6 tracking-wide">
                {pkg.title}
              </h3>

              {/* Services Included Heading */}
              <p className="font-bold text-lg mb-4 flex items-center gap-2">
                <span className="text-yellow-300 text-xl">✨</span> Services Included:
              </p>

              {/* Services List */}
              <ul className="space-y-2.5 mb-10 w-full">
                {pkg.services.map((service, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[15px] font-medium leading-tight">
                    <span className="text-yellow-300 text-lg leading-none mt-0.5">⭐</span>
                    {service}
                  </li>
                ))}
              </ul>

              {/* Bottom Info Section - Pushes to bottom automatically */}
              <div className="mt-auto w-full space-y-3 text-sm font-medium border-t border-white/30 pt-6">
                
                {/* Contact */}
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-800" fill="currentColor" viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
                  <span>Contact: 7827787725</span>
                </div>
                
                {/* Website */}
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                  <span>Visit: PetZaadestyle.in</span>
                </div>
                
                {/* Footer Text */}
                <div className="flex items-start gap-2 leading-tight text-white/90">
                  <svg className="w-5 h-5 text-gray-800 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>
                  <span>{pkg.footerText}</span>
                </div>

                {/* WhatsApp Modal Trigger Button */}
                <button 
                  onClick={() => {
                    setSelectedPackage(pkg.title); // Kis package par click hua wo save kar liya
                    setIsModalOpen(true);          // Modal open kar diya
                  }}
                  className="mt-6 w-full md:w-auto mx-auto block bg-[#20c94d] hover:bg-[#1ab844] text-white text-center font-bold text-lg py-3 px-8 rounded-xl shadow-md transition-colors"
                >
                  Whatsapp
                </button>
              </div>

            </div>
          ))}

        </div>
      </div>

      {/* ======================= WHATSAPP POP-UP MODAL ======================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex justify-center items-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-md p-6 relative shadow-2xl max-h-[95vh] overflow-y-auto hide-scrollbar">
            
            {/* Close Button */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 bg-gray-100 rounded-full p-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h2 className="text-[28px] font-bold text-center text-gray-900 mb-6">Whatsapp Booking</h2>
            
            {/* Package info text */}
            <p className="text-center text-sm font-bold text-[#004D40] mb-4 bg-[#E0F2F1] p-2 rounded-lg">
              Selected: {selectedPackage}
            </p>

            {/* Section 1: Personal Details */}
            <h3 className="text-lg font-bold text-gray-900 mb-4">Enter Your Personal Details</h3>
            <div className="flex gap-4 mb-5">
              <div className="relative w-1/2">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-sm font-semibold text-gray-900">Your Name</label>
                <input 
                  type="text" 
                  value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full border-2 border-gray-900 rounded-xl p-3 focus:outline-none focus:border-[#1EBB4B] font-medium text-gray-900" 
                />
              </div>
              <div className="relative w-1/2">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-sm font-semibold text-gray-900">Mobile Number</label>
                <input 
                  type="tel" 
                  value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  className="w-full border-2 border-gray-900 rounded-xl p-3 focus:outline-none focus:border-[#1EBB4B] font-medium text-gray-900" 
                />
              </div>
            </div>
            
            <div className="relative w-full mb-6">
              <label className="absolute -top-2.5 left-3 bg-white px-1 text-sm font-semibold text-gray-900">Enter Full Address</label>
              <textarea 
                rows={3}
                value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="w-full border-2 border-gray-900 rounded-xl p-3 focus:outline-none focus:border-[#1EBB4B] font-medium resize-none text-gray-900" 
              ></textarea>
            </div>

            {/* Section 2: Pet Details */}
            <h3 className="text-lg font-bold text-gray-900 mb-4">Enter your Pet Details</h3>
            <div className="flex gap-4 mb-6">
              <div className="relative w-1/2">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-sm font-semibold text-gray-900">Pet Name</label>
                <input 
                  type="text" 
                  value={formData.petName} onChange={(e) => setFormData({...formData, petName: e.target.value})}
                  className="w-full border-2 border-gray-900 rounded-xl p-3 focus:outline-none focus:border-[#1EBB4B] font-medium text-gray-900" 
                />
              </div>
              <div className="relative w-1/2">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-sm font-semibold text-gray-900">Breed?</label>
                <input 
                  type="text" 
                  value={formData.breed} onChange={(e) => setFormData({...formData, breed: e.target.value})}
                  className="w-full border-2 border-gray-900 rounded-xl p-3 focus:outline-none focus:border-[#1EBB4B] font-medium text-gray-900" 
                />
              </div>
            </div>

            {/* Section 3: Behaviour */}
            <h3 className="text-lg font-bold text-gray-900 mb-4">Behaviour</h3>
            <div className="flex justify-between items-center px-2 mb-8">
              {/* Friendly */}
              <div 
                className="flex flex-col items-center gap-2 cursor-pointer"
                onClick={() => setFormData({...formData, behaviour: 'Friendly'})}
              >
                <div className={`text-5xl rounded-full transition-all ${formData.behaviour === 'Friendly' ? 'ring-4 ring-[#1EBB4B] ring-offset-2' : 'grayscale opacity-70 hover:grayscale-0 hover:opacity-100'}`}>
                  🙂
                </div>
                <span className="text-sm font-semibold text-gray-800">Friendly</span>
              </div>
              
              {/* Lite Aggressive */}
              <div 
                className="flex flex-col items-center gap-2 cursor-pointer"
                onClick={() => setFormData({...formData, behaviour: 'Lite Aggressive'})}
              >
                <div className={`text-5xl rounded-full transition-all ${formData.behaviour === 'Lite Aggressive' ? 'ring-4 ring-[#FFC107] ring-offset-2' : 'grayscale opacity-70 hover:grayscale-0 hover:opacity-100'}`}>
                  😠
                </div>
                <span className="text-sm font-semibold text-gray-800">Lite Aggressive</span>
              </div>
              
              {/* Very Aggressive */}
              <div 
                className="flex flex-col items-center gap-2 cursor-pointer"
                onClick={() => setFormData({...formData, behaviour: 'Very Aggressive'})}
              >
                <div className={`text-5xl rounded-full transition-all ${formData.behaviour === 'Very Aggressive' ? 'ring-4 ring-[#FF5252] ring-offset-2' : 'grayscale opacity-70 hover:grayscale-0 hover:opacity-100'}`}>
                  😡
                </div>
                <span className="text-sm font-semibold text-gray-800 text-center">Very Aggressive</span>
              </div>
            </div>

            {/* Send Message Button */}
            <button 
              onClick={handleSendMessage}
              disabled={!isFormValid}
              className={`w-full text-white rounded-xl py-3.5 flex flex-col items-center justify-center transition-all ${isFormValid ? 'bg-[#1EBB4B] hover:bg-[#19a341] shadow-lg cursor-pointer' : 'bg-gray-300 cursor-not-allowed'}`}
            >
              <span className="text-2xl font-bold tracking-wide">Send Message</span>
              <span className="text-xs font-medium opacity-90">Wait For Confirmation</span>
            </button>

          </div>
        </div>
      )}
      
      <style jsx global>{`
        /* Modal scrollbar hide karne ke liye */
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

    </section>
  );
}