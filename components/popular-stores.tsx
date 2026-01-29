import { stores } from "@/mockData/popular-stores";
import { SectionLabel } from "./ui/label";
import Image from "next/image";

export default function PopularStories() {
  return (
    <div className="space-y-[24px] py-[50px]">
      <div className="flex flex-col gap-[24px] items-center">
        <SectionLabel>Popular Stores</SectionLabel>

        <div className="space-y-[12px] w-[60%] max-md:w-[80%]">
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

      <div className="grid grid-cols-1 md:grid-cols-4 gap-[24px] w-[70%] max-md:w-[90%] mx-auto">
        {stores.map((brand, i) => (
          <div
            key={i}
            className="bg-[#EDEDED] h-[140px] rounded-[32px] py-[40px] px-[24px] flex justify-center items-center"
          >
            <Image
              src={brand.logo}
              width={brand.width}
              height={brand.height}
              alt=""
            />
          </div>
        ))}
      </div>
    </div>
  );
}
