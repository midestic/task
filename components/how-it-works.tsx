import Image from "next/image";
import { SectionLabel } from "./ui/label";

export default function HowitWorks() {
  return (
    <div className="p-[40px] space-y-[32px] w-full ">
      <div className="space-y-[24px] max-w-[549px] mx-auto  flex flex-col items-center">
        <SectionLabel>Simple Steps</SectionLabel>

        <div className="space-y-[12px]">
          <p className="font-[500] text-[48px] text-[#181818] text-center">
            How it Works
          </p>
          <p className="font-[400] text-[16px] text-[#717171] text-center">
            Buying from international stores doesn’t have to be complicated.{" "}
            <br />
            Here’s how we make it simple.
          </p>
        </div>
      </div>

      <div className="max-w-[967px] h-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-3">
        <div className="flex flex-col justify-between ">
          <div className="h-[334px] space-y-[16px]  flex flex-col justify-between">
            <div className="p-[12px] flex justify-between items-center bg-white">
              <p className="font-[400] text-[24px] text-[#181818]">STEP ONE</p>{" "}
              <span className="w-[45px] h-[45px] flex justify-center items-center border border-dashed border-[#003631] rounded-full">
                <span className="font-[400] text-[18px] text-[#003631]">
                  01
                </span>
              </span>
            </div>

            <div className="w-full  h-full rounded-[32px] p-[24px] flex items-end  bg-white">
              <div className="space-y-[17px] ">
                <p className="font-[700] text-[24px] text-[#181818]">
                  Shop Online
                </p>
                <p className="font-[400] text-[16px] text-[#717171]">
                  Buy items from international stores that ship to our overseas
                  warehouse.
                </p>
              </div>
            </div>
          </div>

          <div className="h-[334px] space-y-[16px]  flex flex-col justify-between ">
            <div className="p-[12px] flex justify-between items-center bg-white">
              <p className="font-[400] text-[24px] text-[#181818]">STEP FOUR</p>{" "}
              <span className="w-[45px] h-[45px] flex justify-center items-center border border-dashed border-[#003631] rounded-full">
                <span className="font-[400] text-[18px] text-[#003631]">
                  04
                </span>
              </span>
            </div>
            <div className="w-full  h-full rounded-[32px] p-[24px] flex items-end bg-white">
              <div className="space-y-[17px] ">
                <p className="font-[700] text-[24px] text-[#181818]">
                  Delivered to Nigeria
                </p>
                <p className="font-[400] text-[16px] text-[#717171]">
                  Your package is shipped to Nigeria and delivered to your
                  address, with tracking updates along the way.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className=" flex flex-col justify-around items-center max-md:hidden">
          <Image
            src={"/icons/top-pole.svg"}
            width={300}
            height={210}
            alt="connect"
          />

          <Image
            src={"/icons/bottom-pole.svg"}
            width={300}
            height={210}
            alt="connect"
          />
        </div>

        <div className="flex flex-col justify-center h-full items-center">
          <div className="h-[334px] space-y-[16px]  flex flex-col justify-between ">
            <div className="p-[12px] flex justify-between items-center bg-white">
              <p className="font-[400] text-[24px] text-[#181818]">STEP TWO</p>{" "}
              <span className="w-[45px] h-[45px] flex justify-center items-center border border-dashed border-[#003631] rounded-full">
                <span className="font-[400] text-[18px] text-[#003631]">
                  02
                </span>
              </span>
            </div>
            <div className="w-full h-full rounded-[32px] p-[24px] bg-white flex flex-col justify-end">
              <div className="space-y-[17px] ">
                <p className="font-[700] text-[24px] text-[#181818]">
                  We Receive Your Item
                </p>
                <p className="font-[400] text-[16px] text-[#717171]">
                  Your order arrives at our shared overseas warehouse, where it
                  is checked in and prepared for shipping.
                </p>
              </div>
            </div>
          </div>

          <Image
            src={"/icons/pole.svg"}
            width={15}
            height={135}
            alt="connect"
            className="max-md:hidden"
          />

          <div className="h-[334px] space-y-[16px]  flex flex-col justify-between">
            <div className="p-[12px] flex justify-between items-center bg-white">
              <p className="font-[400] text-[24px] text-[#181818]">
                STEP THREE
              </p>
              <span className="w-[45px] h-[45px] flex justify-center items-center border border-dashed border-[#003631] rounded-full">
                <span className="font-[400] text-[18px] text-[#003631]">
                  03
                </span>
              </span>
            </div>
            <div className="w-full h-full rounded-[32px] p-[24px] bg-white flex flex-col justify-end">
              <div className="space-y-[17px] ">
                <p className="font-[700] text-[24px] text-[#181818]">
                  Choose Shipping & Pay
                </p>
                <p className="font-[400] text-[16px] text-[#717171]">
                  Select your shipping option, view the cost, and complete
                  payment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
