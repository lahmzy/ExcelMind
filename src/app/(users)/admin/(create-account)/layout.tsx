import StepControlButton from "@/components/admin/signup/StepControlButton";
import Testimonials from "@/components/Testimonials";
import Image from "next/image";
import React, { PropsWithChildren } from "react";

const Layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen lg:h-screen relative flex">
      <div className="bg-bluish pt-[65px] h-full lg:basis-2/5 hidden lg:flex flex-col lg:max-w-[618px] w-full ">
        <Image
          src="/images/virtual_class.png"
          width={382.98}
          height={167.12}
          alt="virtual class"
          className="w-[382.98px] h-[167.12px] ml-auto mb-[29.88px]"
        />
        <Image
          src="/images/assessment_review.png"
          width={376.7}
          height={154.83}
          alt="assessment review"
          className="w-[376.7px] h-[154.83px] ml-[48px] mb-[19.17px]"
        />
        <div className="flex items-center justify-between pr-[43px] pl-[48px]">
          <Image
            src="/images/monitor_progress.png"
            width={212.17}
            height={162.69}
            alt="monitor progress"
            className="w-[212.17px] h-[162.69px]"
          />
          <Image src="/images/more.png" width={232} height={254.57} alt="more..." className="w-[232px] h-[254.57px]" />
        </div>
        <div className=" w-full mt-auto relative max-h-[312px] bg-[url('/images/wave.png')] pb-[34px] bg-no-repeat bg-cover">
          <Testimonials />
        </div>
      </div>
      <div className="bg-white flex-1">{children}</div>
      <div className="absolute lg:left-12 top-[15px] left-6 lg:top-[35px] max-w-[327px] mx-auto mb-6">
        <StepControlButton />
      </div>
    </div>
  );
};

export default Layout;
