import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";

export default function CreateAccount() {
  return (
    <div className="py-[48px] px-[124px] max-md:px-[20px] grid grid-cols-1 sm:grid-cols-2 gap-[24px]">
      <div className="flex justify-start items-center">
        <div className="space-y-[32px]">
          <p className="font-[900] text-[52px] text-[#181818] leading-[62.4px]">
            Start Shipping From Abroad Without Stress
          </p>

          <p className="font-[400] text-[18px] text-[#717171]">
            Shop internationally with confidence and receive your items in
            Nigeria with ease.
          </p>

          <Button variant={"getStarted"} size={"getStarted"}>
            Create an Account
          </Button>
        </div>
      </div>
      <div className="space-y-[24px]">
        <div className="relative w-full h-[248px] border border-[#D7D7D7] overflow-hidden rounded-[32px]">
          <Image
            src={"/icons/c1.svg"}
            fill
            className="object-cover"
            alt="create-account"
          />
        </div>
        <div className="flex gap-[24px]">
          <div className="relative w-full h-[248px] border border-[#D7D7D7] overflow-hidden rounded-[32px]">
            <Image
              src={"/icons/c2.svg"}
              fill
              className="object-cover"
              alt="create-account"
            />
          </div>

          <div className="relative w-full h-[248px] border border-[#D7D7D7] overflow-hidden rounded-[32px]">
            <Image
              src={"/icons/c3.svg"}
              fill
              className="object-cover"
              alt="create-account"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
