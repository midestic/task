import Image from "next/image";
import { Button } from "../ui/button";

export default function Navbar() {
  return (
    <div className="fixed w-full max-w-[1920px] bg-white z-50">
      <div className="p-[24px] flex justify-between items-center">
        <div>
          <Image
            src={"/icons/Logo.svg"}
            width={224}
            height={32}
            alt="brand-logo"
          />
        </div>

        <div className="flex items-center gap-[100px] max-md:hidden">
          <span className="font-[400] text-[#1b1b1b]">How it Works</span>
          <span className="font-[400] text-[#1b1b1b]">Features</span>
          <span className="font-[400] text-[#1b1b1b]">FAQs</span>
          <span className="font-[400] text-[#1b1b1b]">Support</span>
        </div>

        <div>
          <Button variant={"getStarted"} size={"getStarted"}>
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
}
