import { Icon } from "iconsax-react";
import Image from "next/image";
import React from "react";

function OverviewCard(prop: { iconImage: string; value: string; title: string }) {
  return (
    <div className="flex flex-1 items-start gap-2 bg-white rounded-[12px] border py-4 px-3 shadow-sm shadow-[#4545451F]">
      <Image src={prop.iconImage} alt="icon" width={25} height={20} />
      <div className="">
        <p className="text-xs text-black tracking-[0%] mb-1">{prop.title}</p>
        <p className="font-bold text-sm tracking-[0%] text-black">{prop.value}</p>
      </div>
    </div>
  );
}

const Overview = () => {
  return (
    <div className="flex gap-3 justify-between">
      <OverviewCard iconImage="/icons/stu-ranking.svg" value="12/1,124" title="Class Ranking" />
      <OverviewCard iconImage="/icons/stu-time.svg" value="Second Term" title="Term" />
      <OverviewCard iconImage="/icons/stu-calendar-yellow.svg" value="SSS Topaz" title="Class" />
      <OverviewCard iconImage="/icons/stu-calendar-green.svg" value="Biology" title="Highest Graded Subject" />
    </div>
  );
};

export default Overview;
