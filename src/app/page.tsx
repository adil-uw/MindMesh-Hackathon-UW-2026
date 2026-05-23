import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { MemoryManagement } from "@/components/sections/MemoryManagement";
import { ProductionLearning } from "@/components/sections/ProductionLearning";
import { Architecture } from "@/components/sections/Architecture";
import { UseCases } from "@/components/sections/UseCases";
import { WaitlistCTA } from "@/components/sections/WaitlistCTA";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <Problem />
      <MemoryManagement />
      <ProductionLearning />
      <Architecture />
      <UseCases />
      <WaitlistCTA />
      <Footer />
    </main>
  );
}
