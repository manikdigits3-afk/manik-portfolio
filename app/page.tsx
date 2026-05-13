import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import WhyChooseMe from "@/components/WhyChooseMe";
import Metrics from "@/components/Metrics";
import InstagramFeed from "@/components/InstagramFeed";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Loader />
      <div className="hidden md:block">
        <CustomCursor />
      </div>
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <WhyChooseMe />
        <Metrics />
        <InstagramFeed />
        <FAQ />
        <Contact />
      </main>
      
      <Footer />
    </SmoothScroll>
  );
}
