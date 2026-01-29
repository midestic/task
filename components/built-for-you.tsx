import Image from "next/image";
import { SectionLabel } from "./ui/label";

export default function BuiltForYou() {
  return (
    <div className="py-[48px] px-[124px] space-y-[32px] max-md:px-[20px]">
      <div className="space-y-[24px]  mx-auto  flex flex-col items-center">
        <SectionLabel>Built for You</SectionLabel>

        <div className="space-y-[12px]">
          <p className="font-[500] text-[48px] text-[#181818] text-center">
            Who Is This For?{" "}
          </p>
          <p className="font-[400] text-[16px] text-[#717171] text-center">
            Designed for Nigerians who shop internationally and want reliable
            delivery back home.{" "}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[24px]">
        <div className="  overflow-hidden ">
          <div className="p-[20px] space-y-[12px] h-[107px]  overflow-hidden border rounded-tl-[32px] rounded-tr-[32px]">
            <p className="font-[700] text-[24px] text-[#181818]">
              Small Business Owners
            </p>
            <p className="font-[400] text-[16px] text-[#717171]">
              Importing items for resale in Nigeria.
            </p>
          </div>
          <div className="h-[457px] relative  rounded-bl-[32px] rounded-br-[32px] overflow-hidden">
            <Image
              src={"/icons/built-1.svg"}
              fill
              className="object-cover"
              alt="business-owners"
            />
          </div>
        </div>

        <div className=" overflow-hidden mt-[107px] rounded-tl-[32px] rounded-tr-[32px]">
          <div className="h-[457px] relative  ">
            <Image
              src={"/icons/built-2.svg"}
              fill
              className="object-cover"
              alt="business-owners"
            />
          </div>

          <div className="p-[20px] space-y-[12px] h-[107px]  overflow-hidden border rounded-bl-[32px] rounded-br-[32px]">
            <p className="font-[700] text-[24px] text-[#181818]">
              Everyday Shoppers
            </p>
            <p className="font-[400] text-[16px] text-[#717171]">
              Buying clothes, gadgets, and accessories from abroad.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
