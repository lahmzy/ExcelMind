import Image from "next/image";
import React from "react";
import crown from "../../../../../../../public/images/crown.png";
import { achievements } from "../../classData";
import AchievmentCard from "./AchievmentCard";

const AchievementsTab = () => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 items-center px-[10px] py-[15px] shadow-overview border rounded-lg">
        <Image src={crown} alt="crown alt" className="w-[50px] h-[50px]"  width={50} height={50}/>
        <div className="flex flex-col gap-2">
          <h2 className="text-[#110C11] font-medium text-sm">Best Math Student 2025</h2>
          <span className="inline-block text-[#110C11BF] text-xs">1/12/2020</span>
          <span className="inline-block text-[#110C11BF] text-xs">Level : Grade 3B</span>
        </div>
      </div>
      {achievements.map((item, index) => (
        <AchievmentCard key={index} image={item.image} title={item.title} description={item.description} progress={item.progress} />
      ))}
    </div>
  );
};

export default AchievementsTab;
