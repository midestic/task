import HeroSection from "@/components/hero-section";
import HowItWorks from "@/components/how-it-works";

export default function Home() {
  return (
    <div className="space-y-[40px]">
      <HeroSection />
      <HowItWorks />
    </div>
  );
}
