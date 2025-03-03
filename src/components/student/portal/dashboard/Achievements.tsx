import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";
import React from "react";

function AchievementCard() {
  return (
    <div className="px-[10px] py-[15px] flex gap-2 shadow shadow-[#4545451F] rounded-[25px] bg-white">
      <div className="size-8 rounded-full bg-primary-blue-200 shadow flex items-center justify-center">
        <Image src="/icons/clap.svg" alt="clap emoji" width={18.38} height={20} className="w-[18.38] h-5" />
      </div>
      <div className="space-y-1">
        <p className="font-medium text-sm text-[#110C11] tracking-[0%] ">Persistence</p>
        <p className="text-xs tracking-[0%] text-[#110C11BF]">Completed 4 weeks of classes without a break.</p>
        <div className="flex items-center gap-[11px]">
          <Progress className="h-[5px]" indicatorClassName="bg-accent-yellow-200" value={100} />
          <span className="font-bold text-xs tracking-[0%] text-[#094989]">4/4</span>
        </div>
      </div>
    </div>
  );
}

const Achievements = () => {
  return (
    <div className="">
      <div className="flex justify-between items-center gap-4 mb-[15px]">
        <p className="font-bold text-base tracking-[0%] text-[#111A24]">Leadership Board</p>
        <Button className="h-auto p-0 w-fit bg-transparent hover:bg-transparent text-primary-blue-200 font-bold text-sm tracking-[0%]">
          See all
        </Button>
      </div>
      <div className="space-y-[15px]">
        <AchievementCard />
        <AchievementCard />
      </div>
    </div>
  );
};

export default Achievements;
