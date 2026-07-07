"use client"; 
import { useState } from 'react';

export default function Faq() {
  // Kaunsa sawal khula hai, usko track karne ke liye state
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // FAQ ka Data (Aapke naye screenshots ke hisaab se exact answers update kar diye gaye hain)
  const faqs = [
    {
      question: "Do you bring your own grooming equipment?",
      answer: "Yes, we bring our own professional tools including shampoo, brushes, clippers, and a dryer. However, for hygiene and comfort, we request pet owners to provide their own towels and a suitable table or flat surface for the grooming process."
    },
    {
      question: "How much time does a grooming session take?",
      answer: "A regular bath and hygiene package usually takes about 45 to 60 minutes. Full body haircuts may take between 1.5 to 2 hours depending on the dog's breed, size, and coat condition."
    },
    {
      question: "Do you handle very aggressive dogs?",
      answer: "Safety for both the pet and our groomers is our top priority. While we can handle mild anxiety, we DO NOT handle very aggressive dogs. We reserve the right to stop the grooming process if a dog becomes too dangerous to handle."
    },
    {
      question: "Do you offer cat grooming services?",
      answer: "Currently, we specialize exclusively in dog grooming. We do not provide cat grooming services at this time."
    },
    {
      question: "What arrangements do I need to make at home?",
      answer: "We simply need access to a bathing area (like a bathroom or balcony) with a water connection, a power outlet to plug in our dryer, your dog's towel, and a basic table or flat space for grooming."
    },
    {
      question: "How far in advance should I book an appointment?",
      answer: "To ensure you get your preferred date and time slot, we recommend booking at least 24 to 48 hours in advance using our simple WhatsApp booking option."
    }
  ];

  const toggleFaq = (index: number) => {
    // Agar wahi sawal dobara click kiya, toh band kar do, warna naya khol do
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    // Background bg-[#FCFAF2] se change karke bg-white kar diya hai
    <section id="faq" className="w-full bg-white py-20 px-6 md:px-16">
      <div className="max-w-[800px] mx-auto">
        
        {/* Header Section */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center tracking-tight">
          Frequently Asked Questions
        </h2>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              {/* Question Box */}
              <button 
                onClick={() => toggleFaq(index)}
                className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
              >
                <span className="font-bold text-gray-900 text-[15px] md:text-lg pr-4">
                  {faq.question}
                </span>
                
                {/* Down/Up Arrow Icon - Screenshot ke hisaab se Orange Color (text-orange-500) */}
                <svg 
                  className={`w-6 h-6 text-orange-500 transform transition-transform duration-300 flex-shrink-0 ${activeIndex === index ? 'rotate-180' : 'rotate-0'}`} 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Answer Box (Smooth Expand/Collapse) */}
              <div 
                className={`transition-all duration-300 ease-in-out ${activeIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                {/* Answer text ki styling thodi soft grey rakhi hai taaki question highlight ho */}
                <div className="px-6 pb-6 text-gray-500 text-[15px] md:text-base leading-relaxed">
                  {faq.answer}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}