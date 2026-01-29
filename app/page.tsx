import HeroSection from "@/components/hero-section";
import HowitWorks from "@/components/how-it-works";
import PopularStories from "@/components/popular-stores";

export default function Home() {
  return (
    <div className="space-y-[40px] bg-[#F7F7F7]">
      <HeroSection />
      <PopularStories />
      <HowitWorks />
    </div>
  );
}
