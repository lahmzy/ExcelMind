import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import useTeacherAssessmentStructure from "@/hooks/graphql/queries/teacher/useTeacherAssessmentStructure";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import useTeacherSubjectAssessmentTimetable from "@/hooks/graphql/queries/teacher/useTeacherSubjectAssessmentTimetable";
import { ArrowLeft2, ArrowRight2, Calendar } from "iconsax-react";
import moment from "moment";
import { useState } from "react";
import AssessmentCard from "./AssessmentCard";

const AssessmentTimetable = () => {
  const { classArms } = useTeacherAssignedClass();
  const [currentClassIndex, setCurrentClassIndex] = useState(0);
  const [currentWeekIndex, setCurrentWeekIndex] = useState(0);

  const { isLoading, data } = useTeacherSubjectAssessmentTimetable();
  const { data: assessmentStructure } = useTeacherAssessmentStructure();

  console.log({ assessmentStructure });

  const myClasses = classArms?.flatMap((item) => ({
    title: item.className,
    value: item.id, //parent class id
  }));

  const maxClassIndex = myClasses?.length - 1 || 0;

  const timetable = [...(data?.items?.filter((item) => item.classId === myClasses[currentClassIndex].value) || [])];

  function handleNextClass() {
    if (currentClassIndex < maxClassIndex) {
      setCurrentClassIndex(currentClassIndex + 1);
    }
  }
  function handlePrevClass() {
    if (currentClassIndex > 0) {
      setCurrentClassIndex(currentClassIndex - 1);
    }
  }

  const startDate = assessmentStructure?.startDate || new Date().toString();
  const endDate = assessmentStructure?.endDate || new Date().toString();

  const generateDateRange = (start: string, end: string) => {
    const dates = [];
    let current = moment(start);
    const endDate = moment(end);

    // If start date is not Monday, go back to the previous Monday
    if (current.day() !== 1) {
      const daysToSubtract = current.day() === 0 ? 6 : current.day() - 1;
      current = current.clone().subtract(daysToSubtract, "days");
    }

    while (current.isSameOrBefore(endDate)) {
      // Only add weekdays (Monday-Friday)
      if (current.day() !== 0 && current.day() !== 6) {
        dates.push(current.clone());
      }
      current.add(1, "day");
    }

    const weeks: moment.Moment[][] = [];
    let currentWeek: moment.Moment[] = [];

    dates.forEach((date) => {
      currentWeek.push(date);
      if (date.day() === 5 || date.isSame(endDate)) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    });

    return weeks;
  };

  const dateRanges = generateDateRange(startDate, endDate);

  function handleNextWeek() {
    if (currentWeekIndex < dateRanges.length - 1) {
      setCurrentWeekIndex(currentWeekIndex + 1);
    }
  }
  function handlePrevWeek() {
    if (currentWeekIndex > 0) {
      setCurrentWeekIndex(currentWeekIndex - 1);
    }
  }

  const subjects = timetable.filter((item) => item.classId === myClasses[currentClassIndex]?.value)?.[0]?.timetable?.subjects;

  return (
    <div>
      <div className="flex mb-2.5 p-2 ml-auto w-fit justify-end items-center gap-2 border-[0.5px] border-primary-blue-300 rounded">
        <Button className="p-0 h-auto" variant="ghost" onClick={handlePrevWeek}>
          <ArrowLeft2 size={24} color="#8999A9" />
        </Button>
        <div className="flex items-center gap-2">
          <Calendar size={16} color="#094989" />
          <span className="font-bold text-primary-blue-300 text-xs">Week {currentClassIndex + 1}</span>
        </div>
        <Button variant="ghost" className="p-0 h-auto" onClick={handleNextWeek}>
          <ArrowRight2 size={24} color="#8999A9" />
        </Button>
      </div>
      <div
        className="py-4 px-6"
        style={{
          background: "linear-gradient(87.55deg, rgba(27, 34, 107, 0.03) 6.36%, rgba(66, 127, 255, 0.03) 151.33%)",
        }}
      >
        {isLoading ? (
          <div className="grid grid-cols-7 gap-4">
            {[...Array(35)].fill(1).map((_, index) => (
              <Skeleton key={index} className="w-full h-20" />
            ))}
          </div>
        ) : data && data.items.length > 0 ? (
          <ScrollArea>
            <div className="">
              <p className="text-sm font-bold text-black mb-4">
                {`Test Schedule: ${moment(dateRanges[currentWeekIndex]?.[0]).format("dddd, D MMM YYYY")} – ${moment(dateRanges[currentWeekIndex][dateRanges[currentWeekIndex].length - 1]).format("dddd, D MMM YYYY")}`}
              </p>
              {dateRanges[currentWeekIndex]?.map((item, i) => (
                <div className="flex gap-14 mb-4" key={i}>
                  <div className="h-[99px] w-14">
                    <p className="text-sm font-bold text-black uppercase">{`${moment(item).format("ddd D")}`}</p>
                  </div>
                  <div className="col-span-5 flex gap-4">
                    {subjects
                      .filter((subject) => moment(subject.date).isSame(item))
                      .map((item, i) => (
                        <AssessmentCard key={i} {...item} />
                      ))}
                  </div>
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        ) : (
          <p className="text-center">No timetable available for this class</p>
        )}
      </div>
    </div>
  );
};

export default AssessmentTimetable;
{
  /* <div className="flex ml-auto w-fit justify-end items-center gap-2 border-[0.5px] border-primary-blue-300 rounded">
  <Button className="p-0" variant="ghost" onClick={handlePrevClass}>
    <ArrowLeft2 size={24} color="#8999A9" />
  </Button>
  <div className="flex items-center gap-2">
    <Calendar size={16} color="#094989" />
    <span className="font-bold text-black">{myClasses[currentClassIndex]?.title || "Class"} Timetable</span>
  </div>
  <Button variant="ghost" className="p-0" onClick={handleNextClass}>
    <ArrowRight2 size={24} color="#8999A9" />
  </Button>
</div>; */
}
