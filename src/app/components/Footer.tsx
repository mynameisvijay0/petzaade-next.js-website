import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-[#1A1A1A] text-white pt-16 pb-8 px-6 md:px-16 border-t-[6px] border-[#004D40]">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">
          
          {/* Column 1: Logo & About */}
          <div className="flex flex-col items-start">
            {/* White Logo Image */}
            <div className="mb-6">
              <Link href="/">
                <Image 
                  src="/logo.png" 
                  alt="PetZaade Style" 
                  width={200} 
                  height={60} 
                  /* 'brightness-0 invert' image ko completely white kar deta hai */
                  className="object-contain brightness-0 invert cursor-pointer"
                  priority
                />
              </Link>
            </div>
            
            <p className="text-gray-400 text-[15px] leading-relaxed max-w-sm">
              Premium Pet Grooming Service at your doorstep. We treat your furry friends with the love and care they deserve.
            </p>
          </div>

          {/* Column 2: Contact Us */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              {/* Location */}
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span className="text-gray-300 text-[15px]">Sarita Vihar, New Delhi, 110076</span>
              </li>
              {/* Phone */}
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-orange-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
                </svg>
                <a href="tel:+917827787725" className="text-gray-300 text-[15px] hover:text-white transition-colors">
                  +91 7827787725
                </a>
              </li>
              {/* Email */}
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-orange-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <a href="mailto:petzaadestyle@gmail.com" className="text-gray-300 text-[15px] hover:text-white transition-colors">
                  petzaadestyle@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Follow Us */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Follow Us</h3>
            
            {/* Social Icons */}
            <div className="flex items-center gap-4 mb-6">
              {/* Facebook */}
              <a href="https://www.facebook.com/share/1PMpnFsQUT/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#333333] flex items-center justify-center hover:bg-blue-600 transition-colors">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H7v-3h3V9.5C10 7.57 11.57 6 13.5 6c1.05 0 2.14.19 2.14.19V8.5h-1.21c-1.19 0-1.56.74-1.56 1.5V12h2.7l-.43 3h-2.27v6.8c4.56-.93 8-4.96 8-9.8z"/>
                </svg>
              </a>
              
              {/* Instagram */}
              <a href="https://www.instagram.com/petzaadestyle.in" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#333333] flex items-center justify-center hover:bg-pink-600 transition-colors">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2zm-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 011.25 1.25A1.25 1.25 0 0117.25 8 1.25 1.25 0 0116 6.75a1.25 1.25 0 011.25-1.25zM12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5zm0 2a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z"/>
                </svg>
              </a>
            </div>

            {/* WhatsApp Channel Button */}
            <a 
              href="https://whatsapp.com/channel/0029VbC9yaB3bbV57CvZy80C" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1EBB4B] hover:bg-[#19a341] text-white font-bold py-2.5 px-5 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
              </svg>
              Join Whatsapp Channel
            </a>
          </div>

        </div>

        {/* Bottom Bar: Links & Copyright */}
        <div className="border-t border-[#333333] pt-8 flex flex-col items-center">
          
          <div className="flex items-center gap-4 text-gray-400 text-sm mb-4">
            <Link href="#" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <span>|</span>
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
          
          {/* Dynamic Year for Copyright */}
          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} PetZaadeStyle. All Rights Reserved.
          </p>
          
        </div>

      </div>
    </footer>
  );
}