import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Add, Share, Trash } from "iconsax-react";
import React from "react";

const ActiveAssessmentTimetable = () => {
  return (
    <div className="space-y-[31px]">
      <div className="flex justify-end items-center gap-3">
        <Button className="bg-white border border-grey-200 py-2.5 px-4 rounded-5px text-custom-blue">
          <Share color="#094989" size={16} /> Publish
        </Button>
        <Button className="border border-custom-blue bg-custom-blue text-white py-2.5 px-4 rounded-5px ">
          Create new timetable
        </Button>
      </div>
      <main className="bg-grey-100 border border-grey-100 p-8 space-y-8 rounded-[20px]">
        <div className="space-y-6">
          <p className="font-bold text-base text-black">End Term Exam</p>
          <div className="rounded-[10px] bg-white">
            <div className="">
              <div className="bg-grey-200 px-9 py-3 gap-4 grid grid-cols-6 rounded-t-[10px]">
                <p className="font-bold text-sm text-black col-span-2">Assessment Date </p>
                <p className="font-bold text-sm text-black">Classes </p>
                <p className="font-bold text-sm text-black">Subjects per day </p>
                <p className="font-bold text-sm text-black">Time allocation per subject </p>
                <p className="font-bold text-sm text-black"></p>
              </div>
              <div className="bg-white rounded-b-[10px] px-5 py-4">
                <div className="grid grid-cols-6 gap-4  bg-grey-100 p-4 items-center rounded-[10px]">
                  <div className="col-span-2 bg-white border border-grey-200 py-[10.5px] px-4 font-medium rounded-[5px] text-sm text-grey-500">
                    12 March 2025 - 25 March 2025
                  </div>
                  <div className="bg-white border border-grey-200 py-[10.5px] px-4 font-medium rounded-[5px] text-sm text-grey-500">
                    JSS 1 Gold
                  </div>
                  <div className="bg-white border border-grey-200 py-[10.5px] px-4 font-medium rounded-[5px] text-sm text-grey-500">
                    4
                  </div>
                  <div className="bg-white border border-grey-200 py-[10.5px] px-4 font-medium rounded-[5px] text-sm text-grey-500">
                    2 Hrs : 30 Mins
                  </div>
                  <div className="flex items-end gap-2">
                    <Button className=" border border-grey-200 bg-transparent rounded-[999px] py-[5.5px] px-[10.5px] font-medium text-[#094989]">
                      View Timetable
                    </Button>
                    <div className="size-7 rounded-full bg-[#DB4A3526] flex items-center justify-center">
                      <Trash size={20} color="#DB4A35" />
                    </div>
                  </div>
                </div>
              </div>
              <hr />
              <div className="py-4 px-6">
                <Button className="font-medium text-xs text-black bg-primary-blue-100 rounded-[100px]">
                  {" "}
                  <Add size={14} color="#107FEF" /> Add another timetable
                </Button>
              </div>
            </div>
          </div>
        </div>
        <Separator />
      </main>
    </div>
  );
};

export default ActiveAssessmentTimetable;
