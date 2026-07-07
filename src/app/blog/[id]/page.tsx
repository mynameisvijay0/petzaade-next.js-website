import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { db } from "@/app/lib/firebase"; 
import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown'; // Fix: Capital 'R' and 'M'
import BlogClient from "@/app/components/BlogClient";

// ============================================================================
// STATIC EXPORT KE LIYE ZAROORI FUNCTION (Netlify Build ke liye)
// ============================================================================
export async function generateStaticParams() {
  try {
    const querySnapshot = await getDocs(collection(db, "blogs"));
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
    }));
  } catch (error) {
    console.error("Error in generateStaticParams:", error);
    return []; 
  }
}

// Firebase se specific (ek) blog nikalne ka function
async function getBlogDetails(id: string) {
  try {
    const docRef = doc(db, "blogs", id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error loading specific blog:", error);
    return null;
  }
}

// ============================================================================
// METADATA FUNCTION (WhatsApp/Facebook par Cover Photo aur Title dikhane ke liye)
// ============================================================================
export async function generateMetadata({ params }: { params: Promise<{ id: string }> | any }) {
  const resolvedParams = await params;
  const blogId = resolvedParams?.id;
  const blog: any = await getBlogDetails(blogId);

  if (!blog) return { title: 'Story Not Found' };
  
  const photoLink = blog.imageUrl || blog.Imageurl || blog.imageurl || blog.image;

  return {
    title: `${blog.title} | PetZaade Style`,
    openGraph: {
      title: blog.title,
      images: photoLink ? [photoLink] : [], // Yahi line WhatsApp par photo show karegi
    },
  };
}

export default async function BlogDetail({ params }: { params: Promise<{ id: string }> | any }) {
  const resolvedParams = await params;
  const blogId = resolvedParams?.id;

  const blog: any = await getBlogDetails(blogId);

  if (!blog) {
    return (
      <div className="w-full min-h-screen flex flex-col items-center justify-center bg-white">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Story Not Found 🐾</h1>
        <Link href="/#diary" className="text-orange-500 font-bold hover:underline">
          Go Back Home
        </Link>
      </div>
    );
  }

  // Photo link
  const photoLink = blog.imageUrl || blog.Imageurl || blog.imageurl || blog.image;

  return (
    <main className="w-full min-h-screen bg-white pt-4 pb-24 px-4 md:px-12">
      
      {/* Laptop aur Mobile dono par perfect dikhne ke liye 850px max-width */}
      <div className="max-w-[850px] mx-auto">
        
        {/* Top Navbar / Back Button */}
        <div className="mb-6 pb-4 border-b border-gray-100 flex items-center">
          <Link href="/#diary" className="flex items-center gap-3 text-gray-900 font-bold hover:text-orange-500 transition-colors text-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Pet Grooming Diary
          </Link>
        </div>

        {/* Hero Image */}
        {photoLink && (
          <div className="relative w-full h-[250px] md:h-[450px] bg-gray-100 mb-6 rounded-md overflow-hidden">
            <Image 
              src={photoLink} 
              alt={blog.title} 
              fill
              className="object-cover" 
              unoptimized 
              priority 
            />
          </div>
        )}

        {/* Date */}
        <p className="text-[#597A96] text-sm font-semibold mb-3">
          {blog.date || "Recent"}
        </p>

        {/* Main Title */}
        <h1 className="text-2xl md:text-[32px] font-bold text-gray-900 mb-6 leading-[1.3] tracking-tight">
          {blog.title}
        </h1>
        
        {/* Divider Line */}
        <hr className="border-gray-200 mb-8" />

        {/* ======================================================== */}
        {/* REACT MARKDOWN CONTENT (Ab Image perfect dikhegi!) */}
        {/* ======================================================== */}
        <div className="text-gray-700 text-[16px] md:text-[17px] leading-[1.8]">
          <ReactMarkdown
            components={{
              h1: ({node, ...props}) => <h1 className="text-3xl font-black text-gray-900 mt-10 mb-5" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-2xl font-extrabold text-gray-900 mt-8 mb-4" {...props} />,
              h3: ({node, ...props}) => <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3" {...props} />,
              p: ({node, ...props}) => <p className="mb-4 whitespace-pre-wrap" {...props} />,
              strong: ({node, ...props}) => <strong className="font-extrabold text-gray-900" {...props} />,
              em: ({node, ...props}) => <em className="italic text-gray-700" {...props} />,
              li: ({node, ...props}) => <li className="ml-6 list-disc mb-2" {...props} />,
              ul: ({node, ...props}) => <ul className="mb-4" {...props} />,
              img: ({node, ...props}) => (
                <img 
                  className="w-full h-auto rounded-xl shadow-md my-6" 
                  alt="Blog Detail Image"
                  loading="lazy"
                  {...props} 
                />
              ),
              a: ({node, ...props}) => <a className="text-orange-500 font-bold hover:underline" target="_blank" rel="noopener noreferrer" {...props} />,
            }}
          >
            {blog.content}
          </ReactMarkdown>
        </div>

        {/* Bottom Divider before Author Card */}
        <hr className="border-gray-200 mt-16 mb-8" />

        {/* ======================================================== */}
        {/* AUTHOR CARD */}
        {/* ======================================================== */}
        <div className="bg-[#F8F9FA] rounded-2xl p-6 border border-gray-200 mb-8">
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-5">
            Written By
          </p>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Left Profile Info */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 relative rounded-full flex flex-shrink-0 items-center justify-center overflow-hidden border-2 border-gray-200 shadow-sm">
                <Image 
                  src="/icon.jpg" 
                  alt="Vijay" 
                  fill 
                  className="object-cover" 
                  unoptimized 
                />
              </div>
              
              <div className="flex flex-col">
                <h3 className="text-xl font-bold text-[#004D40]">Vijay</h3>
                <p className="text-gray-700 text-[15px] font-medium mt-0.5">
                  Founder, PetZaade Style OPC Pvt Ltd
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Expert Pet Groomer | Sarita Vihar, Delhi
                </p>
              </div>
            </div>

            {/* Right Social Info */}
            <div className="flex flex-col md:items-end mt-4 md:mt-0">
              <p className="text-gray-900 font-bold text-sm mb-3">Follow & Share:</p>
              <div className="flex items-center gap-3">
                <a href="https://www.facebook.com/share/1PMpnFsQUT/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  <svg viewBox="0 0 24 24" width="30" height="30" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="https://www.instagram.com/petzaadestyle.in" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  <svg viewBox="0 0 24 24" width="30" height="30">
                    <defs>
                      <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f09433" />
                        <stop offset="25%" stopColor="#e6683c" />
                        <stop offset="50%" stopColor="#dc2743" />
                        <stop offset="75%" stopColor="#cc2366" />
                        <stop offset="100%" stopColor="#bc1888" />
                      </linearGradient>
                    </defs>
                    <path fill="url(#igGrad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
                <a 
                  href="https://whatsapp.com/channel/0029VbC9yaB3bbV57CvZy80C" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-[#1EBB4B] text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-[#19a341] transition-colors ml-2 shadow-sm"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                  </svg>
                  Join WhatsApp
                </a>
              </div>
            </div>

          </div>
        </div>
        {/* End of Author Card */}

        {/* ======================================================== */}
        {/* SHARE BUTTON & COMMENTS SECTION */}
        {/* ======================================================== */}
        <BlogClient blogId={blog.id} blogTitle={blog.title} />

      </div>
    </main>
  );
}