export default function Feedback() {
  // Reviews ka data yahan rakha hai taaki code clean rahe
  const reviews = [
    {
      name: "Rahul Sharma",
      time: "1 week ago",
      initial: "R",
      color: "bg-[#2196F3]", // Blue
      text: "Amazing service! The groomer was very polite and handled my Golden Retriever with so much love. Highly recommended for home grooming."
    },
    {
      name: "Priya Singh",
      time: "3 weeks ago",
      initial: "P",
      color: "bg-[#E91E63]", // Pink
      text: "Very professional and clean. They brought their own setup and my Shih Tzu is smelling so fresh. Best pet grooming in Delhi!"
    },
    {
      name: "Amit Verma",
      time: "1 month ago",
      initial: "A",
      color: "bg-[#9C27B0]", // Purple
      text: "Punctual and great service. My dog is usually aggressive during nail clipping, but they handled it beautifully without any stress."
    },
    {
      name: "Neha Gupta",
      time: "2 months ago",
      initial: "N",
      color: "bg-[#009688]", // Teal
      text: "Super convenient! Did not have to travel anywhere. The premium bath and haircut package is totally worth the money. 5 stars!"
    }
  ];

  return (
    <section id="feedback" className="w-full bg-[#F8F9FA] py-20 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Top Header Section */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <span className="text-xl font-extrabold text-gray-900">4.9</span>
            <div className="flex text-[#FBBC05] text-xl tracking-widest">
              ★★★★★
            </div>
            <span className="text-sm font-medium">(Based on 100+ Google Reviews)</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow duration-300">
              
              {/* User Profile */}
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl ${review.color}`}>
                  {review.initial}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 leading-tight">{review.name}</h3>
                  <p className="text-gray-400 text-sm font-medium">{review.time}</p>
                </div>
              </div>
              
              {/* Stars */}
              <div className="flex text-[#FBBC05] text-lg mb-4 tracking-widest">
                ★★★★★
              </div>
              
              {/* Review Text */}
              <p className="text-gray-700 text-[15px] leading-relaxed">
                {review.text}
              </p>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-14 flex justify-center">
          {/* Asli Google My Business link yahan add ho gaya hai */}
          <a 
            href="https://share.google/CU1UEwrF1vWWZWpLh" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-3 bg-white border border-gray-300 text-gray-800 font-bold rounded-full shadow-sm hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            View all reviews on Google
          </a>
        </div>

      </div>
    </section>
  );
}