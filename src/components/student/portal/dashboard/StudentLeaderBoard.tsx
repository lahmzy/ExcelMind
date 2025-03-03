import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {} from "iconsax-react";
import Image from "next/image";
import React from "react";

function PositionBadge() {
  return (
    <div className="relative">
      <div className=" right-1/2 -top-7 translate-x-1/2 size-9 rounded-full absolute text-center tracking-[0%] text-white">
        <Image src="/images/CrownTransparent.png" alt="crown" width={33.49} height={33.49} className="size-[33.49px]" />
      </div>
      <div className="size-[58.4px] rounded-full border-[1.63px] border-[#FFCA28]">
        <Image
          src="/images/user.png"
          alt="user image"
          width={58.4}
          height={58.4}
          className="size-[58.4px] rounded-full object-cover object-top"
        />
      </div>
      <div
        className=" right-1/2 -bottom-5 translate-x-1/2 size-8 rounded-full absolute border-[3.33px] border-[#FFCA28] text-center tracking-[0%] text-[18.67px] text-white"
        style={{
          background: "linear-gradient(101.97deg, #2F327D 49.27%, #427FFF 115.6%)",
        }}
      >
        14
      </div>
    </div>
  );
}

const StudentLeaderBoard = () => {
  return (
    <div className="">
      <p className="mb-[38px] font-bold text-sm tracking-[0%] text-black">Leaderboard Position</p>
      <div className="flex ">
        <div className="flex flex-col flex-1 justify-center items-center">
          <PositionBadge />
          <p className="text-xs mt-6 text-center tracking-[0%] text-grey-500 font-bold">Out of 500 students</p>
        </div>
        <div className="w-[1px] h-[117px] bg-[#DBE5F0]"></div>
        <div className="flex-1 flex flex-col justify-end p-4">
          <div className="p-[10px] mb-2 w-fit bg-[#FFCA2833] rounded-[3px] flex items-center justify-center">
            <Image src="/icons/workout.svg" alt="workout0-icon" width={16} height={15.98} className="w-4 h-[15.98px]" />
          </div>
          <p className="font-normal mb-1 text-sm tracking-[0%] text-grey-500">Total points</p>
          <p className="font-bold text-base tracking-[0%] text-black">150 pts</p>
        </div>
      </div>
    </div>
  );
};

export default StudentLeaderBoard;
