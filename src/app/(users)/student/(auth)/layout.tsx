import Image from "next/image";
import React, { PropsWithChildren } from "react";
import studentDesktop from "../../../../../public/images/studentDesktop.png";

const layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="bg-background px-2 pt-2 pb-4 flex flex-col justify-center lg:flex-row w-full">
      <div className="bg-[url('/images/studentMobile.png')] bg-cover bg-center object-cover bg-current flex flex-col justify-center items-center relative bg-no-repeat h-[804px] min-w-[366px] lg:hidden rounded-[12px]">
        <div className="max-w-[96%]">{children}</div>
      </div>
      {/* Desktop */}
      <div className="hidden lg:flex gap-[55px] justify-between items-center lg:pl-40  xl:pl-48 pr-12 pt-8 pb-[41px] w-full">
        {children}
        <div className="relative">
          <Image
            className=" xl:w-[702px] xl:h-[735px] lg:w-[500px] rounded-lg lg:h-[500px] object-cover object-top"
            src={studentDesktop}
            alt="student image"
            width={702}
            height={735}
          />
          <div className="xl:flex flex-col gap-2 absolute bottom-10 px-12 hidden">
            {/* <p className="max-w-[629px] leading-8 text-white/80 font-medium text-lg">
              In at sed vel vel mattis dolor ipsum neque. Volutpat at est purus lectus nisl pretium. Egestas amet amet felis nulla
              phasellus faucibus vel ante.
            </p>
            <span className="inline-block text-primary-blue-300 font-bold text-lg"> - Michael Mololuwa</span> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default layout;
