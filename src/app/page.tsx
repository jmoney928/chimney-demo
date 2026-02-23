import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { ServiceSection } from "@/components/sections/ServiceSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { ConversionZone } from "@/components/sections/ConversionZone";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ProblemSection />
      <ServiceSection />
      <TrustSection />
      <ConversionZone />
      <Footer />
    </main>
  );
}
