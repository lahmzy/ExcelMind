import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

const PositionTrophy = ({ className, position }: { position: string; className?: string }) => {
  return (
    <div className="pt-3"> 
      <div
        className={cn(
          "border-[3px] size-[72px] rounded-full border-[#F48C06] flex justify-center items-center relative ",
          className,
        )}
      >
        <Image
          src="/icons/trophy.png"
          alt=""
          width={30}
          height={30}
          className="size-[30px] absolute -top-5 left-1/2 -translate-x-1/2"
        />
        <p className="font-bold text-base text-center tracking-[0%] text-[#000]">{position}</p>
      </div>
    </div>
  );
};

export default PositionTrophy;
