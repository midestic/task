import { features } from "@/mockData/features";
import Image from "next/image";

export default function FeaturesGrid() {
  return (
    <div className="py-[48px] px-[124px] max-md:px-[20px]">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-[24px]">
        {features.map((item, i) => (
          <div
            className="bg-[#EDEDED] h-[216px] p-[24px] rounded-[32px] flex flex-col items-center justify-between gap-[24px]"
            key={i}
          >
            <Image src={item.icon} width={52} height={52} alt="brands" />

            <div className="space-y-[12px]v ">
              <p className="font-[700] text-[20px] text-[#181818] text-center">
                {item.title}
              </p>

              <p className="font-[400] text-[16px] text-[#717171] text-center">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
