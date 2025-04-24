import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import useTeacherSubjectAssessmentTimetable from "@/hooks/graphql/queries/teacher/useTeacherSubjectAssessmentTimetable";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";
import { useState } from "react";
import AssessmentCard from "./AssessmentCard";

const AssessmentTimetable = () => {
  const { classArms } = useTeacherAssignedClass();
  const [currentClassIndex, setCurrentClassIndex] = useState(0);

  const { isLoading, data } = useTeacherSubjectAssessmentTimetable();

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

  return (
    <div>
      <div className="flex items-center gap-2">
        <Button className="p-0" variant="ghost" onClick={handlePrevClass}>
          <ArrowLeft2 size={24} color="#8999A9" />
        </Button>
        <span className="font-bold text-black">{myClasses[currentClassIndex]?.title || "Class"} Timetable</span>
        <Button variant="ghost" className="p-0" onClick={handleNextClass}>
          <ArrowRight2 size={24} color="#8999A9" />
        </Button>
      </div>
      <div
        className="py-4 px-6"
        style={{
          background: "linear-gradient(87.55deg, rgba(27, 34, 107, 0.03) 6.36%, rgba(66, 127, 255, 0.03) 151.33%)",
        }}
      >
        <ScrollArea>
          {isLoading ? (
            <div className="grid grid-cols-7 gap-4">
              {[...Array(35)].fill(1).map((_, index) => (
                <Skeleton key={index} className="w-full h-20" />
              ))}
            </div>
          ) : data && data.items.length > 0 ? (
            <div>
              <p className="text-sm font-bold text-black mb-4">Test Schedule: Monday, 3 March – Friday, 7 March 2025</p>
              {Object.entries(
              timetable.reduce((acc, item) => {
                item.timetable.subjects.forEach((subject) => {
                const startDate = subject.date;
                if (!acc[startDate]) {
                  acc[startDate] = [];
                }
                acc[startDate].push(subject);
                });
                return acc;
              }, {} as Record<string, typeof timetable[0]["timetable"]["subjects"]>)
              ).map(([date, subjects]) => (
              <div key={date} className="mb-4">
                <h3 className="font-bold text-sm text-em-black leading-[18.9px] uppercase mb-2">{date}</h3>
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${subjects.length}, 1fr)` }}>
                {subjects.map((subject, index) => (
                  <AssessmentCard key={index} {...subject} />
                ))}
                </div>
              </div>
              ))}
            </div>
          ) : (
            <p className="text-center">No timetable available for this class</p>
          )}
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </div>
  );
};

export default AssessmentTimetable;
