import { Button } from "../ui/button";

export default function Footer() {
  const date = new Date();
  const year = date.getFullYear();

  const tabs = [
    {
      tab: "How it Works",
      href: "#",
    },

    {
      tab: "Features",
      href: "#",
    },

    {
      tab: "FAQs",
      href: "#",
    },

    {
      tab: "Contact Us",
      href: "#",
    },

    {
      tab: "Track Order",
      href: "#",
    },

    {
      tab: "Terms of Service",
      href: "#",
    },
  ];

  return (
    <div className="bg-[#003631] pt-[48px]  gap-[48px] w-full flex flex-col items-center max-md:px-[20px]">
      <div className="space-y-[16px] w-full flex flex-col items-center">
        <div className="mx-auto flex items-center gap-[8px] ">
          <span className="w-[32px] h-[32px] rounded-full bg-white"></span>{" "}
          <span className="text-white font-[700] text-[18px]">Brand Name</span>
        </div>

        <p className="font-[400] text-[18px] text-[#008F82]">
          Shop internationally, receive your items in Nigeria. Simply, safely,
          and transparently.
        </p>
      </div>
      <div className="flex items-center gap-[24px] flex-wrap">
        {tabs.map((tab, i) => (
          <Button
            key={i}
            className="h-[62px] bg-[#003631] cursor-pointer flex justify-center items-center py-[20px] px-[24px] rounded-full font-[400] text-[18px] text-[#008F82] border border-[#008F82]"
          >
            {tab.tab}
          </Button>
        ))}
      </div>

      <div className="py-[24px]  border-t border-[#008F82] w-full flex justify-center items-center">
        <p className="font-[400] text-[18px] text-[#FFFFFF]">
          © {year} YourPlatformName. All rights reserved.
        </p>
      </div>
    </div>
  );
}
