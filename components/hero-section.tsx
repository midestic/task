import CircularGallery from "./circular-gallery";
import { Button } from "./ui/button";
import { SectionLabel } from "./ui/label";

export default function HeroSection() {
  return (
    <div className="flex flex-col items-center gap-[24px] py-[48px] h-screen ">
      <div className="flex flex-col items-center gap-[24px] ">
        <SectionLabel> Global Shopping, Made Simple</SectionLabel>

        <p className="font-[900] text-[52px] text-[#181818] text-center">
          Buy from International Stores. <br className="max-md:hidden" /> We
          Deliver to Nigeria.
        </p>
      </div>
      <CircularGallery />
      <div className="space-y-[24px] max-w-[594px] flex flex-col items-center">
        <div className="font-[400] text-[16px] text-[#717171] max-md:w-[80%]">
          <p className="text-center">
            We help
            <span className="text-[#181818]">Nigerians shop from abroad,</span>
            receive items at our overseas warehouse, and
            <span className="text-[#181818]">ship them safely to Nigeria,</span>
            with clear pricing and full tracking.
          </p>
        </div>

        <div className="gap-[16px] flex items-center">
          <Button variant={"getStarted"} size={"getStarted"}>
            Get Started
          </Button>

          <Button variant={"ghost"} size={"getStarted"}>
            How it Works
          </Button>
        </div>
      </div>
    </div>
  );
}
