import HeroSection from "@/components/hero-section";
import PopularStories from "@/components/popular-stores";
import HowItWorks from "@/components/popular-stores";

export default function Home() {
  return (
    <div className="space-y-[40px]">
      <HeroSection />
      <PopularStories />
    </div>
  );
}
