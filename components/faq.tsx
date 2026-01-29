import { Button } from "./ui/button";
import { SectionLabel } from "./ui/label";

export default function FAQ() {
  return (
    <div className="py-[48px] px-[124px] space-y-[32px] max-md:px-[20px]">
      <div className="space-y-[24px]  mx-auto  flex flex-col items-center">
        <SectionLabel>Built for You</SectionLabel>

        <div className="space-y-[12px]">
          <p className="font-[500] text-[48px] text-[#181818] text-center">
            FAQs
          </p>
          <p className="font-[400] text-[16px] text-[#717171] text-center w-[60%] mx-auto">
            Focused on your needs, our team delivers solutions to ensure
            adequate and secure buy and ship to Nigeria.
          </p>
        </div>
      </div>

      <div className="w-[60%] mx-auto space-y-[16px] max-md:w-[90%]">
        <Faq
          question="Do I get a personal warehouse address?"
          answer="No. All packages are received at our shared overseas warehouse and processed securely."
        />

        <Faq
          question="Do you handle customs fees?"
          answer="Customs duties are determined by Nigerian customs and are not controlled by us."
        />

        <Faq
          question="Can I shop from any international store?"
          answer="Yes, as long as the store can ship to our warehouse location."
        />

        <Faq
          question="Can I track my package?"
          answer="Yes. You’ll receive tracking updates from warehouse to delivery."
        />

        <Faq
          question="What if my item is damaged?"
          answer="Optional insurance is available for eligible shipments."
        />
      </div>

      <div className="flex flex-col items-center gap-[16px]">
        <p className="font-[700] text-[20px] text-[#181818]">
          Still have a question?
        </p>
        <p className="font-[400] text-[16px] text-[#717171]">
          Reach out to our support team.
        </p>

        <Button variant={"ghost"} size={"getStarted"}>
          Contact Us
        </Button>
      </div>
    </div>
  );
}

type FaqType = {
  question: string;
  answer: string;
};

const Faq = ({ question, answer }: FaqType) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 h-auto p-[32px] bg-[#EDEDED] rounded-[32px]">
      <div className="flex justify-start items-center font-[700] text-[16px] text-[#181818]">
        {question}
      </div>
      <div className="flex justify-start items-center font-[400] text-[16px] text-[#717171]">
        {answer}
      </div>
    </div>
  );
};
