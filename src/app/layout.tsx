import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Yahan Title, Description aur Favicon update kar diya gaya hai
export const metadata: Metadata = {
  title: "PetZaade Style - Premium Pet Grooming in Delhi",
  description: "Premium doorstep pet grooming services in New Delhi. We bring the complete pet spa experience to your home.",
  icons: {
    icon: "/icon.jpg", // Ye line aapki image ko browser tab icon (favicon) banayegi
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}