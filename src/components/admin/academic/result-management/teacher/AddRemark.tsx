import { Badge } from "@/components/ui/badge";
import { PenAdd } from "iconsax-react";
import React from "react";

const AddRemark = () => {
  return (
    <div className="grow bg-background border border-grey-200 h-[252px] rounded-lg  pb-8">
      <h3 className="border-b bg-[#FBFCFE] border-b-grey-300 text-sm font-medium text-em-black px-4 pb-2 rounded-t-lg pt-3">
        {/* eslint-disable-next-line react/no-unescaped-entities */}
        Teacher&apos;s Remark
      </h3>
      <main className="px-4 py-4 flex flex-col gap-1">
        <div className="flex flex-col gap-1">
          <label className="text-grey-500 text-xs font-medium">Write a remark</label>
          <textarea rows={3} className="border focus:outline-none h-[56px] rounded-[5px] border-grey-300 px-2 py-[14px]" />
        </div>
        <div>
          <label className="text-grey-500 text-xs font-medium">Add a signature</label>
          <div className="border h-[68px] max-w-[677px] flex flex-col rounded-[5px] border-grey-300 px-2 py-[14px]">
            <Badge className="flex cursor-pointer items-center hover:bg-accent gap-1 self-end bg-[#F2F5F8] rounded-[5px] px-4 py-[10px]">
              <PenAdd color="#094989" size={16} />
              <span className="text-primary-blue-300 font-medium">Add a Signature</span>
            </Badge>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddRemark;
