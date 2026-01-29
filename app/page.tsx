import BuiltForYou from "@/components/built-for-you";
import FeaturesGrid from "@/components/features-grid";
import HeroSection from "@/components/hero-section";
import HowitWorks from "@/components/how-it-works";
import PlatformHighlights from "@/components/platform-highlights";
import PopularStories from "@/components/popular-stores";

export default function Home() {
  return (
    <div className="space-y-[40px] bg-[#F7F7F7]">
      <HeroSection />
      <PopularStories />
      <HowitWorks />
      <PlatformHighlights />
      <BuiltForYou />
      <FeaturesGrid />
    </div>
  );
}
