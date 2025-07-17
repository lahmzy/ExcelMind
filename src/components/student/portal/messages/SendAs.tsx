import { Switch } from "@/components/ui/switch";
import React,{FC} from "react";
import { sendAs } from "./communicationsData";
import SendAsCard from "./SendAsCard";

interface SendAsProp {
  teacherAttendance? : boolean
}
const SendAs:FC<SendAsProp> = ({teacherAttendance}) => {
  return (
    <div className="flex flex-col gap-6 mt-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-grey-500 font-medium text-lg">Send As</h2>
        <div className="flex justify-between items-center">
          <div className="flex gap-4 flex-wrap">
            {sendAs.map((item, index) => (
              <SendAsCard key={index} value={item.value} label={item.label} icon={<item.icon size={20} />} />
            ))}
          </div>
         {!teacherAttendance &&  <div className="flex gap-2 items-center">
            <label className="text-xs text-grey-500" htmlFor="select-all">Select All</label>
            <Switch id="select-all" className="w-[30px] h-4" />
          </div>}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-grey-500 font-medium text-lg">Subject</h2>
       <div className="flex flex-col gap-6">
         <input placeholder={teacherAttendance ? "No grade for Assignment 1" : "Remainder Of Parent Teacher Association Meeting"} className="inline-block border h-12 border-grey-200 rounded-[5px] p-4 w-full  text-gray-600 placeholder-gray-400 focus:outline-none" />
         <textarea className="w-full rounded-[8px] h-[172px] bg-grey-100 px-4 pb-2 pt-4 border border-grey-300" rows={6} placeholder="Type your message here" />
       </div>
      </div>
    </div>
  );
};

export default SendAs;
