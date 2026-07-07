import { collection, getDocs } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { MetadataRoute } from 'next';

// 🚨 BSS YE EK LINE ADD KI HAI ERROR HATANE KE LIYE 🚨
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://petzaadestyle.in";

  // 1. Aapka Main Home Page
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ];

  try {
    // 2. Firebase se saare Blogs nikal kar Sitemap mein automatically add karna
    const querySnapshot = await getDocs(collection(db, "blogs"));
    
    const blogRoutes: MetadataRoute.Sitemap = querySnapshot.docs.map((doc) => ({
      url: `${baseUrl}/blog/${doc.id}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    }));

    // Home Page + Saare Blog Pages ko mila kar return kar do
    return [...routes, ...blogRoutes];
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return routes; // Agar error aaye toh kam se kam Home page ka sitemap ban jaye
  }
}