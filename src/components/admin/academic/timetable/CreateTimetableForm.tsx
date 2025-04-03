"use client";
import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useTimetableStructures } from "@/hooks/graphql/queries/admin/useTimetableStructure";
import { Edit2, Information } from "iconsax-react";
import moment from "moment";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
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
  const [selectedArm, setSelectedArm] = useState("");

  const searchParams = useSearchParams();
  const structureID = searchParams.get("id");

  const { data, isLoading } = useTimetableStructures();
  const { classLevels, isLoading: classesLoading } = useClassLevels();

  const currentStructure = data?.find((item) => item.id === structureID);
  const currentClass = classLevels?.find((item) => item.id === currentStructure?.classLevelId);

  useEffect(() => {
    if (currentClass) {
      setSelectedArm(currentClass.classArms?.[0].id || "");
    }
  }, [currentClass?.id]);

  function getDuration(endTime: string, startTime: string) {
    const duration = moment.duration(moment(endTime, "HH:mm").diff(moment(startTime, "HH:mm"))).asMinutes();
    return duration >= 60 ? `${Math.floor(duration / 60)} hours` : `${duration} minutes`;
  }

  if (isLoading || classesLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-14 w-full bg-white" />
        <Skeleton className="h-36 w-full bg-white" />
        <Skeleton className="h-96 w-full bg-white" />
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="space-y-0.5 flex gap-3 items-center bg-[#E1F8F9] p-3 rounded-[10px]">
          <Information size={16} color="#08CCD5" />
          <p className="font-medium text-sm tracking-[0%] text-black">
            Switch between class arms to ensure subject teachers are assigned for each arm.
          </p>
        </div>
        <CustomSelect
          wrapperClassName="bg-white"
          label={`Class: ${currentClass?.className || ""}`}
          options={
            currentClass?.classArms.map((item) => ({
              label: item.classArmName,
              value: item.id,
            })) || []
          }
          onChange={(e) => setSelectedArm(e.target.value)}
          value={selectedArm}
        />
      </div>
      <div className="space-y-8">
        <div className="p-6 rounded-[20px] border border-grey-100 shadow-sm bg-white space-y-6 ">
          <div className="flex justify-between gap-4 items-center">
            <p className="font-bold text-black ">Timetable structure</p>
            <CreateTimetable selectedClassId="">
              <Button className="flex gap-2 px-4 py-2.5 rounded-[5px] bg-white border border-grey-200 font-medium text-[#094989]">
                <Edit2 size={16} color="#094989" /> Edit Structure
              </Button>
            </CreateTimetable>
          </div>
          <div className="grid grid-cols-4 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-black">School Days Per Week</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {currentStructure?.schoolDays?.length || 0}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Total Periods Per Day</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {currentStructure?.totalPeriodsPerDay || 0}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Period Duration</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {currentStructure?.schoolActivitiesEndTime
                  ? getDuration(currentStructure?.schoolActivitiesEndTime, currentStructure?.schoolActivitiesStartTime)
                  : "00:00"}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Lunch Break</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black space-x-1">
                {currentStructure?.breakPeriods.map((item, i) => <span key={i}>{`${item.startTime} - ${item.endTime}`}</span>) ||
                  0}
              </p>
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
