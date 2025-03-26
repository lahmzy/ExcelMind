"use client";
import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTimetableStructures } from "@/hooks/graphql/queries/admin/useTimetableStructure";
import { Edit2, Information } from "iconsax-react";
import React from "react";
import CreateTimetable from "./CreateTimetable";

const days = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const periods = [
  { period: "8:00 AM - 8:40 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "8:40 AM - 9:20 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "9:20 AM - 10:00 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "10:00 AM - 10:40 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "10:40 AM - 11:20 AM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "11:20 AM - 12:00 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "12:00 PM - 12:40 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "12:40 PM - 1:20 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "1:20 PM - 2:00 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "2:00 PM - 2:40 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "2:40 PM - 3:20 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
  { period: "3:20 PM - 4:00 PM", monday: "", tuesday: "", wednesday: "", thursday: "", friday: "" },
];

const CreateTimetableForm = () => {
  const { data, isLoading } = useTimetableStructures();

  console.log({ data });
  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="space-y-0.5 flex gap-3 items-center bg-[#E1F8F9] p-3 rounded-[10px]">
          <Information size={16} color="#08CCD5" />
          <p className="font-medium text-sm tracking-[0%] text-black">
            Switch between class arms to ensure subject teachers are assigned for each arm.
          </p>
        </div>
        <CustomSelect label="Class: JSS 1" options={[{ label: "Gold", value: "gold" }]} />
      </div>
      <div className="space-y-8">
        <div className="p-6 rounded-[20px] border border-grey-100 shadow-sm bg-white space-y-6 ">
          <div className="flex justify-between gap-4 items-center">
            <p className="font-bold text-black ">Timetable structure</p>
            <CreateTimetable>
              <Button className="flex gap-2 px-4 py-2.5 rounded-[5px] bg-white border border-grey-200 font-medium text-[#094989]">
                <Edit2 size={16} color="#094989" /> Edit Structure
              </Button>
            </CreateTimetable>
          </div>
          <div className="grid grid-cols-4 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-black">School Days Per Week</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">0</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Total Periods Per Day</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">0</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Period Duration</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">40 minutes</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Lunch Break</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">0</p>
            </div>
          </div>
        </div>
        <div className="py-7 px-6 bg-grey-200 border border-grey-100 rounded-[20px]">
          <div className="rounded-[10px] bg-white">
            <div className="grid grid-cols-6 bg-grey-100 rounded-[10px]">
              {days.map((day, i) => (
                <div className="py-3" key={i}>
                  <p className="text-center  font-bold text-sm uppercase text-black">{day}</p>
                </div>
              ))}
            </div>
            {periods.map((period) => (
              <div className="bg-grey-100 grid grid-cols-6" key={period.period}>
                <div className="py-3 flex items-center justify-center">
                  <p className="text-center font-bold text-sm text-black">{period.period}</p>
                </div>
                <div className="py-3 bg-white px-4">
                  <TeacherSubjectSelector />
                </div>
                <div className="py-3 bg-white px-4">
                  <TeacherSubjectSelector />
                </div>
                <div className="py-3 bg-white px-4">
                  <TeacherSubjectSelector />
                </div>
                <div className="py-3 bg-white px-4">
                  <TeacherSubjectSelector />
                </div>
                <div className="py-3 bg-white px-4">
                  <TeacherSubjectSelector />
                </div>
              </div>
            ))}
            <div className=""></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTimetableForm;

function TeacherSubjectSelector() {
  return (
    <div className="border-[0.5px] border-grey-200 rounded-[20px] bg-white p-3 space-y-2">
      <Select>
        <SelectTrigger className="font-bold text-sm text-black border-none">
          <SelectValue placeholder="Select Subject" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Basic-Science">Basic Science</SelectItem>
          <SelectItem value="Agric">Agric</SelectItem>
          <SelectItem value="Maths">Maths</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger className="text-xs text-grey-500 w-fit border-[#F2F5F899]">
          <SelectValue placeholder="Select Teacher" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Teacher 1">Ayra Star</SelectItem>
          <SelectItem value="Teacher 2">Yusuf Olatunji</SelectItem>
          <SelectItem value="Teacher 3">Dj YK</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
