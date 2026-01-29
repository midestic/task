import { platform } from "@/mockData/platform-highlights";
import { SectionLabel } from "./ui/label";
import Image from "next/image";

export default function PlatformHighlights() {
  return (
    <div className="py-[48px] px-[124px] space-y-[32px] max-md:px-[20px]">
      <div className="space-y-[24px]  mx-auto  flex flex-col items-center">
        <SectionLabel>Platform Highlights</SectionLabel>

        <div className="space-y-[12px]">
          <p className="font-[500] text-[48px] text-[#181818] text-center">
            Everything You Need, In One Place
          </p>
          <p className="font-[400] text-[16px] text-[#717171] text-center">
            All your global shopping and shipping tools, together.
          </p>
        </div>
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-[24px]">
        {platform.map((item, i) => (
          <div
            key={i}
            className="rounded-[32px] border border-[#D7D7D7] overflow-hidden"
          >
            <div className="h-[324px] relative">
              <Image
                src={item.img}
                fill
                alt="highlights"
                className="object-cover"
              />
            </div>
            <div className="space-y-[12px] p-[20px] bg-white">
              <p className="font-[700] text-[24px] text-[#181818]">
                {item.title}
              </p>

              <p className="font-[400] text-[16px] text-[#717171]">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
