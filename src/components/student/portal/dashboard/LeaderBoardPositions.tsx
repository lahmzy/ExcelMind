import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowUp2 } from "iconsax-react";
import Image from "next/image";
import React from "react";

const studentsPositions = [
  {
    name: "Michael Mo",
    profileImage: "/images/user.png",
    rank: "1",
    points: "48",
  },
  {
    name: "Appiah Cassava",
    profileImage: "/images/user.png",
    rank: "2",
    points: "46",
  },
  {
    name: "Daniel Samuel",
    profileImage: "/images/user.png",
    rank: "3",
    points: "43",
  },
  {
    name: "You",
    profileImage: "/images/user.png",
    rank: "14",
    points: "40",
  },
];

const LeaderBoardPositions = () => {
  return (
    <div className="">
      <div className="flex justify-between items-center gap-4 mb-[15px]">
        <p className="font-bold text-base tracking-[0%] text-[#111A24]">Leadership Board</p>
        <Button className="h-auto p-0 w-fit bg-transparent hover:bg-transparent text-primary-blue-200 font-bold text-sm tracking-[0%]">
          See all
        </Button>
      </div>
      <div className="space-y-[5px]">
        {studentsPositions.map((item, i) => (
          <div
            key={i}
            className={cn(
              "p-[15px] flex gap-[10px] text-[#1F2D3B] items-center shadow-sm shadow-[#4545451F] rounded-xl bg-white border border-[#F2F5F7] border-",
              item.name === "You" && "bg-[#094989] text-white",
            )}
          >
            <div className="flex-1 flex items-center gap-[10px]">
              <span>{item.rank}</span>
              <div className="size-8 rounded-full">
                <Image
                  src={item.profileImage}
                  alt="profile"
                  width={32}
                  height={32}
                  className="rounded-full size-8 object-cover object-top"
                />
              </div>
              <p className="text-sm tracking-[0%]">{item.name}</p>
            </div>
            <div className="flex gap-[10px] items-center">
              <ArrowUp2 size={14} color="#00BF71" />
              <p className="text-sm tracking-[0%] ">1</p>
              <p className="text-xs">{item.points}pts</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeaderBoardPositions;
