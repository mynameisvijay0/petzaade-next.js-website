"use client";
import { useState, useEffect } from 'react';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { db } from '@/app/lib/firebase';

export default function BlogClient({ blogId, blogTitle }: { blogId: string, blogTitle: string }) {
  const [comments, setComments] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Firebase se real-time comments fetch karna
  useEffect(() => {
    if (!blogId) return;
    const q = query(collection(db, "blogs", blogId, "comments"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setComments(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, [blogId]);

  // Share Button ka function
  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: blogTitle,
          text: "Check out this awesome pet grooming story!",
          url: url
        });
      } catch (error) {
        console.log("Sharing cancelled or failed", error);
      }
    } else {
      // Agar purana browser hai toh link copy ho jayega
      navigator.clipboard.writeText(url);
      alert("Link copied to clipboard! Paste anywhere to share.");
    }
  };

  // Comment Save karne ka function
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !commentText.trim()) return;
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "blogs", blogId, "comments"), {
        name: name,
        text: commentText,
        createdAt: serverTimestamp()
      });
      setCommentText(''); // Comment post hone ke baad box khali kar do
    } catch (error) {
      console.error("Error adding comment:", error);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="mt-12 w-full">
      
      {/* ======================================= */}
      {/* SHARE BUTTON */}
      {/* ======================================= */}
      <div className="flex justify-center mb-16">
        <button
          onClick={handleShare}
          className="flex items-center gap-2 bg-[#FFC107] hover:bg-[#ffb300] text-gray-900 font-extrabold py-3 px-8 rounded-full shadow-md transition-transform hover:scale-105 text-lg"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          Share This Story
        </button>
      </div>

      <hr className="border-gray-200 mb-12" />

      {/* ======================================= */}
      {/* COMMENTS SECTION */}
      {/* ======================================= */}
      <div className="bg-[#F8F9FA] rounded-2xl p-6 md:p-8 border border-gray-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          Comments 💬
        </h3>

        {/* Comment Form (Emoji support mobile/laptop keyboard se by default chalta hai) */}
        <form onSubmit={handleSubmit} className="mb-10 bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="mb-4">
            <input
              type="text"
              placeholder="Your Name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#004D40] text-gray-900 font-medium"
              required
            />
          </div>
          <div className="mb-4">
            <textarea
              placeholder="Write a comment... (Feel free to use emojis 🎉🐶)"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#004D40] resize-none text-gray-900 font-medium"
              required
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#004D40] text-white font-bold py-2.5 px-6 rounded-lg hover:bg-[#00332a] transition-colors disabled:opacity-50"
          >
            {isSubmitting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>

        {/* Comments List */}
        <div className="space-y-4">
          {comments.length === 0 ? (
            <p className="text-gray-500 italic py-2">No comments yet. Be the first to share your thoughts!</p>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4">
                <div className="w-10 h-10 bg-[#004D40] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 text-lg">
                  {comment.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-[15px]">{comment.name}</h4>
                  <p className="text-gray-700 mt-1 text-[15px] whitespace-pre-wrap leading-relaxed">{comment.text}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}