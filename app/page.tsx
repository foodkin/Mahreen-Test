import Navbar from "@/components/global/Navbar";
import Footer from "@/components/global/Footer";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import ProgramsSection from "@/components/sections/ProgramsSection";
import WhySection from "@/components/sections/WhySection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <StatsSection />
        <ProgramsSection />
        <WhySection />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}