"use client";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import Image from "next/image";
import React from "react";

const WelcomeBanner = () => {
  const { user, isLoading } = useCurrentUser();
  return (
    <div className=" bg-[#0077FF] flex items-center rounded-[5px]">
      <div className="flex-1 px-6 py-5">
        <h1 className="text-white mb-[11.86px] font-bold text-[22.06px] tracking-[-3%] leading-[29.78px]">
          Welcome back, {user?.firstName || user?.lastName || ""} &#128075;
        </h1>
        <p className="text-warning-yellow font-bold text-[12.87px] tracking-[2%] leading-[20.03px]">Daily Motivation</p>
        <p className="text-[11.03px] tracking-[2%] leading-[17.17px] text-[#DBDBDB]">
          Every day is a new opportunity to be better than yesterday. No matter how small the step you take towards your goal, as
          long as you&apos;re moving forward, you&apos;re making progress. So don&apos;t give up, keep pushing, and remember that
          every small win counts. You&apos;ve got this!
        </p>
      </div>
      <div className="">
        <Image
          alt="students"
          src="/images/students.webp"
          width={202.45}
          height={209.61}
          className="w-[202.45px] h-[209.61px] object-contain"
        />
      </div>
    </div>
  );
};

export default WelcomeBanner;
