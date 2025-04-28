import Image from "next/image";
import React, { PropsWithChildren } from "react";

const Layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen h-full bg-bluish bg-no-repeat bg-[url('/images/wave.png')] bg-bottom bg-[length:100%_283px] lg:bg-[length:100%_50%]">
      <div className="lg:py-[66px] py-6 p-6 overflow-y-auto">{children}</div>
      <div className="hidden xl:flex justify-between text-white ">
        <Image
          src="/images/virtual_class.png"
          width={382.98}
          height={167.12}
          alt="virtual class"
          className="w-[382.98px] h-[167.12px] mb-[29.88px]"
        />
        <Image
          src="/images/assessment_review.png"
          width={376.7}
          height={154.83}
          alt="assessment review"
          className="w-[376.7px] h-[154.83px] mb-[19.17px]"
        />
        <Image
          src="/images/monitor_progress.png"
          width={212.17}
          height={162.69}
          alt="monitor progress"
          className="w-[212.17px] h-[162.69px]"
        />
        <Image src="/images/more.png" width={232} height={254.57} alt="more..." className="w-[232px] h-[254.57px]" />
      </div>
    </div>
  );
};

export default Layout;
