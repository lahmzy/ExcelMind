"use client";
import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAssessmentsStructure } from "@/hooks/graphql/queries/admin/useAssessmentsStructure";
import useAssessmentTimetable from "@/hooks/graphql/queries/admin/useAssessmentTimetable";
import { useAssessmentTimetableStructure } from "@/hooks/graphql/queries/admin/useAssessmentTimetableStructure";
import { ArrowLeft2, ArrowRight2, Calendar, Edit2, Information } from "iconsax-react";
import moment from "moment";
import React from "react";
import CreateAssessmentTimetable from "./CreateAssessmentTimetable";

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

const AssessmentTimetableForm = () => {
  const { data, isLoading } = useAssessmentTimetableStructure();

  const { data: assessmentTable } = useAssessmentTimetable({
    // classLevelIds: data?.[0]?.classIds || [],
    assessmentTimetableStructureId: data?.[1]?.id,
  });

  console.log({ assessmentTable });

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="rounded-[100px] flex gap-3 items-center border border-grey-200 pl-2 bg-white">
          <p className="font-medium flex-1 text-xs text-black">Class:</p>
          <div className="flex gap-2">
            {data &&
              data?.[0]?.classes?.map((item, i) => (
                <span key={i} className="block rounded-[100px] bg-grey-100 p-2 font-medium text-xs text-black">
                  {item.className}
                </span>
              ))}
          </div>
        </div>
      </div>
      <div className="space-y-8">
        <div className="p-6 rounded-[20px] border border-grey-100 shadow-sm bg-white space-y-6 ">
          <div className="flex justify-between gap-4 items-center">
            <p className="font-bold text-black ">Timetable structure</p>
            <CreateAssessmentTimetable>
              <Button className="flex gap-2 px-4 py-2.5 rounded-[5px] bg-white border border-grey-200 font-medium text-[#094989]">
                <Edit2 size={16} color="#094989" /> Edit Structure
              </Button>
            </CreateAssessmentTimetable>
          </div>
          <div className="grid grid-cols-4 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-black">Assessment Dates</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {data &&
                  `${moment(data?.[0]?.startDate).format("D MMMM YYYY")} - ${moment(data?.[0]?.endDate).format("D MMMM YYYY")}`}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Assessment Timeframe Per Day</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {data &&
                  `${data?.[0]?.startTime ? moment(data?.[0]?.startTime, "HH:mm").format("hh:mm A") : ""} - ${data?.[0]?.endTime ? moment(data?.[0]?.endTime, "HH:mm").format("hh:mm A") : ""}`}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Number of Subject Per Day</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {data?.[0]?.numberOfSubjectsPerDay || 0}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Time Allocation</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {data?.[0]?.timeAllocationPerSubject || "00:00"}
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="font-medium text-black">Week 1 (15 March 2025 - 22 March 2025)</p>
            <div className="flex items-center gap-2">
              <ArrowLeft2 color="#8999A9" size={16} />
              <p className="flex gap-2 items-center">
                <Calendar color="#8999A9" size={16} /> Week 1
              </p>
              <ArrowRight2 color="#8999A9" size={16} />
            </div>
          </div>
          <div className="py-7 px-6 bg-grey-200 border border-grey-100 rounded-[20px]">
            <div className="rounded-[10px] bg-white">
              <div className="grid grid-cols-6 bg-grey-100 rounded-[10px]">
                {days.map((day, i) => (
                  <div className="py-3" key={i}>
                    <p className="text-center  font-bold text-sm uppercase text-grey-500">{day}</p>
                    {day && <div className="text-center text-sm font-bold text-black">{moment().format("D/M/yyyy")}</div>}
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
    </div>
  );
};

function TeacherSubjectSelector() {
  return (
    <div className="border-[0.5px] border-grey-200 rounded-[20px] bg-white p-3 space-y-2">
      <Select>
        <SelectTrigger className="font-bold text-sm text-black border-none">
          <SelectValue placeholder="Subject" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Basic-Science">Basic Science</SelectItem>
          <SelectItem value="Agric">Agric</SelectItem>
          <SelectItem value="Maths">Maths</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger className="text-xs text-grey-500 w-fit border-[#F2F5F899]">
          <SelectValue placeholder="Invigilator" />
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

export default AssessmentTimetableForm;
