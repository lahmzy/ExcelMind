import { Button } from "@/components/ui/button";
import { Edit2 } from "iconsax-react";
import React from "react";
import { sponsorDetails } from "../classData";
import BasicProfileDetailOverviewCard from "./BasicProfileDetailOverviewCard";

const SponsorTab = () => {
  return (
    <div className="overview-shadow px-4 py-2 flex flex-col gap-8 rounded-[8px]">
      <header className="flex justify-between items-center">
        <h2 className="text-em-black font-medium text-sm">Sponsor’s details:</h2>
        <Button className="font-medium px-2 bg-background hover:text-background h-9 inline-flex gap-2 border border-grey-300">
          <Edit2 size={20} color="#094989" />
          <span className="text-primary-blue-300 text-sm">Message</span>
        </Button>
      </header>
      <div className='flex flex-col gap-4'>
        {sponsorDetails.map((item,index) => (
            <BasicProfileDetailOverviewCard key={index} definitionTerm={item.label} definitionData={item.value} />
        ))}
     </div>
    </div>
  );
};

export default SponsorTab;
