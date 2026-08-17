import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-[20%] -top-[10%] h-[50%] w-[50%] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[15%] h-[40%] w-[40%] rounded-full bg-gold/5 blur-[100px]" />
      </div>

      <Header />

      <main className="relative z-10">
        <Hero />
        <Features />
        <HowItWorks />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
