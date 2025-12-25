import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { DemoSection } from "@/components/DemoSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { ApiSection } from "@/components/ApiSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <DemoSection />
        <HowItWorksSection />
        <ApiSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
