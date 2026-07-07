import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 1. Ye line Next.js ko batati hai ki static HTML/out folder banana hai (Netlify ke liye)
  output: 'export', 
  
  images: {
    // 2. Static export mein Next.js ki image optimization nahi chalti, isliye ye zaroori hai
    unoptimized: true, 
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com', 
      },
    ],
  },
};

export default nextConfig;