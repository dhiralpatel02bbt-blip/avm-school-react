import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PhilosophyBanner from "@/components/PhilosophyBanner";
import PedagogySection from "@/components/PedagogySection";
import StatsSection from "@/components/StatsSection";
import CampusesSection from "@/components/CampusesSection";
import NewsSection from "@/components/NewsSection";
import RecognitionSection from "@/components/RecognitionSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <PhilosophyBanner />
        <PedagogySection />
        <StatsSection />
        <CampusesSection />
        <NewsSection />
        <RecognitionSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
