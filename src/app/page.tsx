import TopHeader from "./components/TopHeader";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Packages from "./components/Packages";
import Blog from "./components/blog";
import Gallery from "./components/Gallery";
import Feedback from "./components/Feedback";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans overflow-hidden">
      {/* Humare saare components yahan ek ke niche ek aayenge */}
      <TopHeader />
      <About />
      <WhyChooseUs />
      <Packages />
      <Blog />
      <Gallery />
      <Feedback />
      <Faq />
      <Footer />
    </main>
  );
}