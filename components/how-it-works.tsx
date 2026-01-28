import { stores } from "@/mockData/popular-stores";
import { SectionLabel } from "./ui/label";

export default function HowItWorks() {
  return (
    <div className="space-y-[24px]">
      <div className="flex flex-col gap-[24px] items-center">
        <SectionLabel>Popular Stores</SectionLabel>

        <div className="space-y-[12px] max-w-[60%]">
          <p className="font-[500] text-[48px] text-[#181818] text-center">
            Top Stores Nigerians Shop From
          </p>
          <p className="font-[400] text-[16px] text-[#717171] text-center">
            Shop from trusted international brands across fashion, electronics,
            home, and more. We <br />
            handle the delivery from abroad and bring your items safely to
            Nigeria.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-[24px]">
        {stores.map(() => (
          <div></div>
        ))}
      </div>
    </div>
  );
}
