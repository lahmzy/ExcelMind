"use client";
import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GENERATE_ASSESSMENT_TIMETABLE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import { useAssessmentsStructure } from "@/hooks/graphql/queries/admin/useAssessmentsStructure";
import useAssessmentTimetable, { ResponseData } from "@/hooks/graphql/queries/admin/useAssessmentTimetable";
import { useAssessmentTimetableStructure } from "@/hooks/graphql/queries/admin/useAssessmentTimetableStructure";
import { useTempAssessmentTimetableStore } from "@/store/admin-tempAssessmentTT-store";
import { useMutation } from "@apollo/client";
import { Item } from "@radix-ui/react-dropdown-menu";
import { ArrowLeft2, ArrowRight2, Calendar, Edit2, Information } from "iconsax-react";
import moment from "moment";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import CreateAssessmentTimetable from "./CreateAssessmentTimetable";

const AssessmentTimetableForm = () => {
  const { data, isLoading } = useAssessmentTimetableStructure();
  const searchParams = useSearchParams();
  const structureID = searchParams.get("id");
  const [currentWeekIndex, setCurrentWeekIndex] = useState(0);

  const assessmentStructure = data?.find((item) => item.id === structureID);
  const { data: tempAssessments, schoolDays, setData, setDays } = useTempAssessmentTimetableStore();

  const { data: assessmentTable } = useAssessmentTimetable({
    assessmentTimetableStructureId: structureID || "",
  });

  const [generateTimetable, { loading }] = useMutation(GENERATE_ASSESSMENT_TIMETABLE, {
    onCompleted: (data) => {
      toast.success(data.admin_createAssessmentTimetable.message);
      setData(data.admin_createAssessmentTimetable.data);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const form = useForm();

  useEffect(() => {
    if (assessmentTable === null) {
      generateTimetable({
        variables: {
          createAssessmentTimetableInput: {
            assessmentTimetableStructureId: structureID,
          },
        },
      });
    } else if (assessmentTable) {
      if (data?.length === 0) {
        setData(assessmentTable);
      }
    }
  }, [assessmentTable]);

  const getNumberOfWeeks = (startDate: string, endDate: string) => {
    const start = moment(startDate);
    const end = moment(endDate);
    return Math.ceil(end.diff(start, "days") / 7);
  };

  const divideDateRangeIntoWeeks = (startDate: string, endDate: string) => {
    const start = moment(startDate).startOf("week");
    const end = moment(endDate).endOf("week");
    const weeks = [];

    const current = start.clone();
    while (current.isBefore(end)) {
      const weekStart = current.clone();
      const weekEnd = moment.min(current.clone().add(6, "days"), end);
      weeks.push({ weekStart: weekStart.format("D MMMM YYYY"), weekEnd: weekEnd.format("D MMMM YYYY") });
      current.add(7, "days");
    }

    return weeks;
  };
  const weeks = assessmentStructure ? divideDateRangeIntoWeeks(assessmentStructure.startDate, assessmentStructure.endDate) : [];

  const goToNextWeek = () => {
    if (currentWeekIndex < weeks.length - 1) {
      return setCurrentWeekIndex(currentWeekIndex + 1);
    }
    return setCurrentWeekIndex(currentWeekIndex);
  };

  const goToPreviousWeek = () => {
    if (currentWeekIndex > 0) {
      return setCurrentWeekIndex(currentWeekIndex - 1);
    }
    return setCurrentWeekIndex(currentWeekIndex);
  };
  const getWorkDaysForCurrentWeek = (week: (typeof weeks)[0]) => {
    if (week) {
      const { weekStart, weekEnd } = week;
      const start = moment(weekStart, "D MMMM YYYY");
      const end = moment(weekEnd, "D MMMM YYYY");
      const workDays = [];
      console.log({ week });

      while (start.isSameOrBefore(end)) {
        // if (schoolDays.includes(start.format("dddd"))) {
        workDays.push({ date: start.format("D MMMM YYYY"), day: start.format("dddd") });
        // }
        start.add(1, "day");
      }

      return workDays;
    }
    return [];
  };

  const workDays = getWorkDaysForCurrentWeek(weeks[currentWeekIndex]);

  const time = assessmentTable
    ?.filter((item) => item.date === assessmentStructure?.startDate)
    .map(
      (period) => `${moment(period.startTime, "HH:mm").format("hh:mma")} - ${moment(period.endTime, "HH:mm").format("hh:mma")}`,
    );

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="rounded-[100px] flex gap-3 items-center border border-grey-200 pl-2 bg-white">
          <p className="font-medium flex-1 text-xs text-black">Class:</p>
          <div className="flex gap-2">
            {assessmentStructure &&
              assessmentStructure?.classes?.map((item, i) => (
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
                  `${moment(assessmentStructure?.startDate).format("D MMMM YYYY")} - ${moment(assessmentStructure?.endDate).format("D MMMM YYYY")}`}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Assessment Timeframe Per Day</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {data &&
                  `${assessmentStructure?.startTime ? moment(assessmentStructure?.startTime, "HH:mm").format("hh:mm A") : ""} - ${assessmentStructure?.endTime ? moment(assessmentStructure?.endTime, "HH:mm").format("hh:mm A") : ""}`}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Number of Subject Per Day</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {assessmentStructure?.numberOfSubjectsPerDay || 0}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-black">Time Allocation</p>
              <p className="p-4 bg-[#FBFDFE] rounded-[5px] border border-grey-200 font-medium text-black">
                {assessmentStructure?.timeAllocationPerSubject || "00:00"}
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="font-medium text-black">{`Week ${currentWeekIndex + 1} (${weeks?.[currentWeekIndex]?.weekStart || ""} - ${weeks?.[currentWeekIndex]?.weekEnd || ""})`}</p>
            <div className="flex items-center gap-2">
              <ArrowLeft2 color="#8999A9" size={16} onClick={goToPreviousWeek} />
              <p className="flex gap-2 items-center">
                <Calendar color="#8999A9" size={16} /> Week {currentWeekIndex + 1}
              </p>
              <ArrowRight2 color="#8999A9" size={16} onClick={goToNextWeek} />
            </div>
          </div>
          <div className="py-7 px-6 bg-grey-200 border border-grey-100 rounded-[20px]">
            <div className="rounded-[10px] bg-white">
              <div className="grid grid-cols-6 bg-grey-100 rounded-[10px]">
                <div aria-description="time period"></div>
                {workDays
                  ?.filter((item) => item.day !== "Sunday" && item.day !== "Saturday")
                  .map((day, i) => (
                    <div className="py-3" key={i}>
                      <p className="text-center  font-bold text-sm uppercase text-grey-500">{day.day}</p>
                      {day && (
                        <div className="text-center text-sm font-bold text-black">{moment(day.date).format("D/M/yyyy")}</div>
                      )}
                    </div>
                  ))}
              </div>

              <div className="bg-grey-100 grid grid-cols-6">
                <div
                  className="border grid gap-y-3"
                  style={{
                    gridTemplateRows: `repeat(${time?.length}, 1fr}`,
                  }}
                >
                  {time?.map((item) => (
                    <div className="py-3 flex items-center justify-center" key={item}>
                      <p className="text-center font-bold text-sm text-black">{item}</p>
                    </div>
                  ))}
                </div>
                {workDays
                  ?.filter((item) => item.day !== "Sunday" && item.day !== "Saturday")
                  .map((work) => (
                    <div className="py-3 bg-white px-4 space-y-3" key={work.date}>
                      {assessmentTable
                        ?.filter((period) => moment(period.date).format("D MMMM YYYY") === work.date)
                        .map((per) => <TeacherSubjectSelector key={per.id} {...per} />)}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface Props extends ResponseData {
  test?: string;
}

function TeacherSubjectSelector({
  subject,
  invigilators,
  timetableId,
  classLevel,
  date,
  endTime,
  id,
  startTime,
  status,
  timetable,
}: Props) {
  const [data, setData] = useState(() => ({
    timetableId: timetableId,
    updates: {
      classLevelId: "",
      date,
      endTime,
      startTime,
      status,
      subjectId: subject.id,
      teacherId: "",
    },
  }));
  function updateValue(data: { [key: string]: string }) {}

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
