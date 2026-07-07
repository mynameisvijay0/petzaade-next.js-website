"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function TopHeader() {
  // Modal aur Form ko control karne ke liye States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Mobile menu toggle ke liye
  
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

    const message = `*New Booking Request!* 🐾\n\n*Personal Details*\n👤 Name: ${formData.name}\n📞 Mobile: ${formData.mobile}\n🏠 Address: ${formData.address}\n\n*Pet Details*\n🐶 Pet Name: ${formData.petName}\n🧬 Breed: ${formData.breed}\n🎭 Behaviour: ${formData.behaviour}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/917827787725?text=${encodedMessage}`, '_blank');
    
    // Message bhejne ke baad form band kar dein aur data clear kar dein
    setIsModalOpen(false);
    setFormData({ name: '', mobile: '', address: '', petName: '', breed: '', behaviour: '' });
  };

  return (
    <section className="w-full">
      {/* 1. NAVBAR */}
      <nav className="flex justify-between items-center py-4 px-6 md:px-16 bg-white shadow-sm relative z-50">
        
        {/* Logo Image */}
        <div className="flex items-center">
          <Link href="/">
            <Image 
              src="/logo.png" alt="PetZaade Style" width={180} height={50} 
              className="object-contain cursor-pointer" priority
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-bold text-gray-800">
          <Link href="/" className="hover:text-orange-500 transition-colors">Home</Link>
          <Link href="#packages" className="hover:text-orange-500 transition-colors">Service</Link>
          <Link href="#gallery" className="hover:text-orange-500 transition-colors">Gallery</Link>
          <Link href="#diary" className="hover:text-orange-500 transition-colors">Our Diary</Link>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-[#004D40] text-white px-6 py-2.5 rounded-lg hover:bg-[#00332a] transition-colors shadow-md"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Menu Button (3 Lines) */}
        <button 
          className="md:hidden text-[#004D40] p-2 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            // Close (X) Icon
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger (3 Lines) Icon
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 flex flex-col p-6 gap-6 md:hidden z-40 text-center font-bold text-lg text-gray-800">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-orange-500">Home</Link>
            <Link href="#packages" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-orange-500">Service</Link>
            <Link href="#gallery" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-orange-500">Gallery</Link>
            <Link href="#diary" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-orange-500">Our Diary</Link>
            <button 
              onClick={() => {
                setIsModalOpen(true);
                setIsMobileMenuOpen(false); // Modal khulte hi mobile menu band ho jaye
              }}
              className="bg-[#004D40] text-white px-6 py-3 rounded-xl hover:bg-[#00332a] shadow-md w-full"
            >
              Book Now
            </button>
          </div>
        )}
      </nav>

      {/* 2. HERO SECTION */}
      <div className="relative bg-[#FFC800] px-6 md:px-16 py-16 md:py-24 flex flex-col md:flex-row items-center overflow-hidden min-h-[600px] z-10">
        
        {/* Left Side */}
        <div className="md:w-1/2 z-10 mt-8 md:mt-0">
          <h2 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
            Pet Care For <br /> Your <span className="text-[#004D40]">Furry</span> <br /> Friend
          </h2>
          <p className="text-gray-800 text-lg mb-8 max-w-lg leading-relaxed font-medium">
            Premium doorstep pet grooming services in New Delhi. We bring the complete pet spa experience to your home. Expert bath, haircut, and hygiene packages for your lovely pets.
          </p>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-[#004D40] text-white font-bold px-8 py-3.5 rounded-lg shadow-lg hover:bg-[#00332a] transition-colors"
            >
              Book a Schedule
            </button>
            <a href="tel:+917827787725" className="flex items-center justify-center w-14 h-14 border-2 border-[#004D40] rounded-full text-[#004D40] hover:bg-[#004D40] hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="md:w-1/2 mt-20 md:mt-0 relative flex justify-center items-end z-10 min-h-[400px] md:min-h-[550px]">
          <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-[45%] w-[320px] h-[320px] md:w-[450px] md:h-[450px] bg-[#004D40] rounded-full -z-10"></div>
          <div className="relative w-[320px] h-[400px] md:w-[420px] md:h-[550px] z-10">
            <Image src="/hero-dog.png" alt="Premium Pet Grooming" fill className="object-contain object-bottom" priority />
          </div>
          <div className="absolute -bottom-8 md:bottom-2 z-20 bg-white px-6 py-4 rounded-xl shadow-xl flex items-center gap-6 min-w-[280px] border border-gray-100">
            <div>
              <div className="text-2xl font-black text-gray-900">2K+</div>
              <div className="text-xs text-gray-500 font-bold tracking-wide">Satisfied Customers</div>
            </div>
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center border-2 border-white text-sm">👦</div>
              <div className="w-8 h-8 rounded-full bg-pink-50 flex items-center justify-center border-2 border-white text-sm">👩</div>
              <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center border-2 border-white text-sm">👱</div>
            </div>
          </div>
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

            {/* Section 1: Personal Details */}
            <h3 className="text-lg font-bold text-gray-900 mb-4">Enter Your Personal Details</h3>
            <div className="flex gap-4 mb-5">
              <div className="relative w-1/2">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-sm font-semibold text-gray-900">Your Name</label>
                <input 
                  type="text" 
                  value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full border-2 border-gray-900 rounded-xl p-3 focus:outline-none focus:border-[#1EBB4B] font-medium" 
                />
              </div>
              <div className="relative w-1/2">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-sm font-semibold text-gray-900">Mobile Number</label>
                <input 
                  type="tel" 
                  value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  className="w-full border-2 border-gray-900 rounded-xl p-3 focus:outline-none focus:border-[#1EBB4B] font-medium" 
                />
              </div>
            </div>
            
            <div className="relative w-full mb-6">
              <label className="absolute -top-2.5 left-3 bg-white px-1 text-sm font-semibold text-gray-900">Enter Full Address</label>
              <textarea 
                rows={3}
                value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="w-full border-2 border-gray-900 rounded-xl p-3 focus:outline-none focus:border-[#1EBB4B] font-medium resize-none" 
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
                  className="w-full border-2 border-gray-900 rounded-xl p-3 focus:outline-none focus:border-[#1EBB4B] font-medium" 
                />
              </div>
              <div className="relative w-1/2">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-sm font-semibold text-gray-900">Breed?</label>
                <input 
                  type="text" 
                  value={formData.breed} onChange={(e) => setFormData({...formData, breed: e.target.value})}
                  className="w-full border-2 border-gray-900 rounded-xl p-3 focus:outline-none focus:border-[#1EBB4B] font-medium" 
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
        /* Smooth scrolling enable karne ke liye */
        html {
          scroll-behavior: smooth;
        }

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