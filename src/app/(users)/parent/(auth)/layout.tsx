import LogoComp from "@/components/parent/auth/LogoComp";
import Image from "next/image";
import { PropsWithChildren } from "react";

const layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex min-h-screen flex-col  justify-center items-center bg-[url('/images/parents-bg.webp')] bg-no-repeat bg-cover bg-left ">
      <div className=" w-full max-w-[539px] ">
        <LogoComp />
        <div className="bg-white rounded-[20px] mt-6 p-8">{children}</div>
        <div className="mt-[87px]">
          <div>
            <div className="flex justify-center items-center">
              <p className="font-semibold text-[20.99px] text-white leading-[100%] tracking-[0%]">Powered by </p>
              <Image src="/logo-white.svg" alt="excel mind logo" width={140.85} height={27} className="w-[140.85px] h-[27px]" />
            </div>
            <hr className="mt-1 mb-[14px]" />
            <p className="text-[16.4px] font-medium text-white text-center leading-[100%] tracking-[0%]">
              For support, contact <a href="mailto:info@excelmind.org">info@excelmind.org</a> or call 08134504663
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default layout;
