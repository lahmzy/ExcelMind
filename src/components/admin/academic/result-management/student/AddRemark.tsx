import { Badge } from "@/components/ui/badge";
import { PenAdd } from "iconsax-react";
import React, { FC } from "react";
import AddSignature from "@/components/teacher/portal/result-management/AddSignature";


interface AddRemarkProp {
  role:"admin"
  classLevelId:string
  studentId:string
}


const AddRemark:FC<AddRemarkProp> = ({role,classLevelId,studentId}) => {
  return (
    <div className="grow bg-background border border-grey-200 h-[252px] rounded-lg  pb-8">
      <h3 className="border-b bg-[#FBFCFE] border-b-grey-300 text-sm font-medium text-em-black px-4 pb-2 rounded-t-lg pt-3">Add a Remark</h3>
      <main className="px-4 py-4 flex flex-col gap-1">
        <div className="flex flex-col gap-1">
          <label className="text-grey-500 text-xs font-medium">Write a remark</label>
          <textarea rows={3} className="border focus:outline-none h-[56px] rounded-[5px] border-grey-300 px-2 py-[14px]" />
        </div>
        <div>
          <label className="text-grey-500 text-xs font-medium">Add a signature</label>
          <div className="border h-[68px] max-w-[677px] flex flex-col rounded-[5px] border-grey-300 px-2 py-[14px]">
           <AddSignature role={role} classLevelId={classLevelId} studentId={studentId} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddRemark;
