import { Navbar } from "@/components/layout/navbar";
import { HeroSection } from "@/features/home/hero-section";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}
