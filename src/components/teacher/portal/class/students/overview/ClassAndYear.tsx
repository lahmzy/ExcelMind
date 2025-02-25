import React from "react";
import { classAndYear } from "../../classData";
import BasicProfileDetailOverviewCard from "../BasicProfileDetailOverviewCard";
import { sujects } from "../../classData";
import { Button } from "@/components/ui/button";

const ClassAndYear = () => {
  return (
    <div className="overview-shadow px-4 py-2 flex flex-col gap-8 rounded-[8px]">
      <h2 className="text-em-black font-medium text-sm">Class & Year:</h2>
      <div className="flex flex-col gap-4">
        {classAndYear.map((item, index) => (
          <BasicProfileDetailOverviewCard key={index} definitionTerm={item.label} definitionData={item.value} />
        ))}
        <div className="flex gap-2">
          <dt className="min-w-[160px] text-grey-500 font-normal text-sm">Subject</dt>
           <div className="flex flex-wrap gap-1">
            {sujects.map((item,index) => (
              <Button key={index} className="text-primary-blue-300 hover:text-background rounded-sm text-sm font-medium px-4 h-6 bg-background border-grey-300 border-[0.5px]">{item}</Button>
            ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default ClassAndYear;
