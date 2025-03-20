"use client"

import React, { FC, useState } from "react";
import { Information } from 'iconsax-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { alternativePeriodDay } from "../classData";
import { periods } from "../classData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface RejectTimeTableProps {
  handleOpen: () => void;
}

const RejectTimeTable: FC<RejectTimeTableProps> = ({ handleOpen }) => {

  const [day,setDay] = useState("")
  const [period,setPeriod] = useState("")
  return (
    <div className="p-12 flex flex-col gap-8">
      <div className="px-2 py-3 h-[45px] flex items-center gap-2 bg-[#F8DBD7] rounded-[4px] border border-grey-300">
        <Information size={16} color="#DB4A35" />
        <h3 className="text-em-black font-bold text-lg">Flag a Conflict</h3>
      </div>
      <form className="flex flex-col gap-2">
        <label className="text-grey-500 font-medium text-base" >Reason for unavailability</label>
        <textarea  rows={3} className="outline-none border border-grey-200 rounded-[5px] placeholder:text-grey-400 p-4 h-[95px] z-10" placeholder="Give a reason for raising conflict" />
      </form>
      <div className="flex flex-col gap-2">
        <label className="text-grey-500 font-medium text-base">Suggest alternative period</label>
        <div className="flex justify-between items-center">
        <Select value={day} onValueChange={(value) => setDay(value)} >
          <SelectTrigger className="w-[253px] bg-transparent rounded-[5px] text-em-black font-medium text-xs p-4">
            <SelectValue className='text-grey-400 font-medium text-base'  placeholder="Choose a day" />
          </SelectTrigger>
          <SelectContent className='bg-grey-100'>
            {alternativePeriodDay.map((item,index) => (
              <SelectItem className='text-em-black font-medium text-xs' key={index} value={item.value}>{item.label}</SelectItem>
            ))}
          </SelectContent>
       </Select>
       <Select value={period} onValueChange={(value) => setPeriod(value)}>
          <SelectTrigger className="w-[253px] rounded-[5px] bg-transparent text-em-black font-medium text-xs p-4">
            <SelectValue className='text-grey-400 font-medium text-base'  placeholder="Choose prefered Period" />
          </SelectTrigger>
          <SelectContent className='bg-grey-100'>
            {periods.map((item,index) => (
              <SelectItem className='text-em-black font-medium text-xs' key={index} value={item.value}>{item.label}</SelectItem>
            ))}
          </SelectContent>
       </Select>
        </div>
      </div>
      <footer className="flex flex-col items-end ">
        <div className="flex gap-2">
        <Button className="text-primary-blue-300 hover:text-background border border-grey-200 px-4 h-[50px] bg-background rounded-[5px]" onClick={handleOpen}>Cancel</Button>
        <Button className="bg-primary-blue-300 px-4 h-[50px] text-background rounded-[5px]">Send Feedback</Button>
        </div>
      </footer>
    </div>
  );
};

export default RejectTimeTable;

 