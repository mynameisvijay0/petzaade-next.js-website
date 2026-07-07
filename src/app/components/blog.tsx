import { collection, getDocs, orderBy, query } from "firebase/firestore";
// Dhyan dein: Agar Firebase error de, toh '../app/lib/firebase' ko apne folder ke hisaab se adjust kar lena
import { db } from "@/app/lib/firebase"; 
import Image from 'next/image';
import Link from 'next/link';

async function getBlogs() {
  try {
    const q = query(collection(db, "blogs"), orderBy("timestamp", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error loading blogs:", error);
    return [];
  }
}

export default async function Blog() {
  const blogs = await getBlogs();

  return (
    <section id="diary" className="w-full bg-[#FCFAF2] py-20 px-6 md:px-16">
      <div className="max-w-[850px] mx-auto flex flex-col items-center">
        
        {/* Header Section */}
        <h2 className="text-4xl md:text-5xl font-bold text-[#004D40] mb-4 text-center tracking-tight">
          Our Happy Tails <span className="text-blue-500">🐾</span>
        </h2>
        <p className="text-gray-500 text-center mb-14 text-[15px] md:text-base">
          Real grooming stories, photos, and videos of our lovely furry clients in New Delhi.
        </p>

        {/* Blog Cards List */}
        <div className="w-full space-y-12">
          {blogs.length === 0 ? (
             <p className="text-center text-gray-500">Abhi tak koi story upload nahi hui hai...</p>
          ) : (
            blogs.map((blog: any) => {
              const photoLink = blog.imageUrl || blog.Imageurl || blog.imageurl || blog.image;
              // Text ko saaf karne ke liye markdown symbols hata rahe hain
              const cleanContent = blog.content ? blog.content.replace(/[*_#]/g, '') : '';

              return (
                <div key={blog.id} className="bg-[#FBF9FC] rounded-[24px] shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                  
                  {/* Hero Image Area */}
                  <div className="relative w-full h-[250px] md:h-[420px] bg-gray-200">
                    {photoLink ? (
                      <Image src={photoLink} alt={blog.title} fill className="object-cover" unoptimized />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        Image Unavailable
                      </div>
                    )}
                  </div>

                  {/* Content Area */}
                  <div className="p-6 md:p-8">
                    {/* Date */}
                    <p className="text-[#597A96] text-sm font-semibold mb-3">
                      {blog.date || "Recent"}
                    </p>
                    
                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-snug">
                      {blog.title}
                    </h3>
                    
                    {/* Excerpt (Description) */}
                    <p className="text-gray-600 mb-6 line-clamp-2 text-[15px] md:text-[16px] leading-relaxed">
                      {cleanContent}
                    </p>

                    {/* Read Full Story Button */}
                    <Link 
                      href={`/blog/${blog.id}`} 
                      className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-[#FFB86C] text-[#F58220] font-bold rounded-lg hover:bg-orange-50 transition-colors text-sm"
                    >
                      <span className="text-lg leading-none mb-1">🐾</span> Read Full Story
                    </Link>
                  </div>

                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
}