import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Faq from "@/components/sections/Faq";
import Hero from "@/components/sections/Hero";
import Inquiry from "@/components/sections/Inquiry";
import Regions from "@/components/sections/Regions";
// import Reviews from "@/components/sections/Reviews";
import Services from "@/components/sections/Services";
import Timeline from "@/components/sections/Timeline";
import Tours from "@/components/sections/Tours";
import Trust from "@/components/sections/Trust";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Regions />
        <Tours />
        <Timeline />
        <Trust />
        <About />
        {/* <Reviews /> */}
        <Faq />
        <Inquiry />
      </main>
      <Footer />
    </>
  );
}
