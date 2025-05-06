"use client";

import { cn } from "@/lib/utils";
import React, { useState } from "react";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";

interface RadioProps {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  data: { label: string; value: string }[];
  assignmentRadio?: boolean
}

const CustomRadio = ({ value, setValue, data,assignmentRadio }: RadioProps) => {
  return (
    <RadioGroup
      onValueChange={(e) => setValue(e)}
      value={value || data?.[0]?.value}
      className="flex w-fit rounded-[100px] p-[2px] border border-grey-200 bg-[#FBFDFE]"
    >
      {data?.map((item) => (
        <div className="flex items-center relative" key={item?.value}>
          <RadioGroupItem value={item?.value} id={item?.value} className="absolute opacity-0 inset-0" />
          <Label
            htmlFor={item?.value}
            className={cn(assignmentRadio && "text-[#8999A9]",
              "py-[6px] h-full px-3 text-xs font-medium cursor-pointer",
              value === item?.value && "bg-primary-blue-300 text-white rounded-[100px]",
            )}
          >
            {item?.label || ""}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
};

export default CustomRadio;
