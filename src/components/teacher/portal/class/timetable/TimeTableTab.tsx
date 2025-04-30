"use client";

import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTeacherCurrentAcademicSession } from "@/hooks/graphql/queries/teacher/useAcademicSession";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useTeacherSubjectTimetable } from "@/hooks/graphql/queries/teacher/useTeacherSubjectTimetable";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";
import moment from "moment";
import { useState } from "react";
import TimeTableCard from "./TimeTableCard";
import AssessmentTimetable from "./assessments/AssessmentTimetable";
import { useClassTeacherClassesStore } from "@/store/class-teacher-classes-store";

function AllTimetable() {
  // const get assessments
  return (
    <Tabs defaultValue="class" className="mt-6">
      <TabsList
        className="grid w-[569px] grid-cols-3 mb-[18px]"
        style={{
          background: "linear-gradient(87.55deg, rgba(27, 34, 107, 0.03) 6.36%, rgba(66, 127, 255, 0.03) 151.33%)",
        }}
      >
        <TabsTrigger value="class">Class Timetable</TabsTrigger>
        <TabsTrigger value="test">Test Timetable</TabsTrigger>
        <TabsTrigger value="exam">Exam Timetable</TabsTrigger>
      </TabsList>
      <TabsContent value="class">
        <TimeTableTab />
      </TabsContent>
      <TabsContent value="test">
        <AssessmentTimetable />
      </TabsContent>
      <TabsContent value="exam"></TabsContent>
    </Tabs>
  );
}

const TimeTableTab = () => {
  const {currentClassId } = useClassTeacherClassesStore();

  const { classArms } = useTeacherAssignedClass();
  const [currentClassIndex, setCurrentClassIndex] = useState(0);
  const { academicYear, isLoading: isAcademicSessionLoading } = useTeacherCurrentAcademicSession();

  // const myClasses = classArms?.flatMap((item) =>
  //   item.classArms.map((val) => ({
  //     title: `${item.className} - ${val.classArmName}`,
  //     value: val.id,
  //   })),
  // );

  // const maxClassIndex = myClasses?.length - 1 || 0;

  const { data, isLoading } = useTeacherSubjectTimetable({ academicSessionId: academicYear?.id });

  const timetable = [...(data?.filter((item) => item.classLevelId === currentClassId)?.[0]?.days || [])];

  // function handleNextClass() {
  //   if (currentClassIndex < maxClassIndex) {
  //     setCurrentClassIndex(currentClassIndex + 1);
  //   }
  // }
  // function handlePrevClass() {
  //   if (currentClassIndex > 0) {
  //     setCurrentClassIndex(currentClassIndex - 1);
  //   }
  // }

  
  return (
    <div>
      <div className="">
        {/* <header className="flex justify-between items-center pt-2">
          <h2 className="text-base font-bold text-em-black">Week 1 (7 Jan 2025 - 14 Jan 2025)</h2>
          <div className="flex items-center gap-2">
            <ArrowLeft2 size={16} color="#8999A9" />
            <div className="flex items-center gap-1">
              <Calendar size={16} color="#8999A9" />
              <span>Week 1</span>
            </div>
            <ArrowRight2 size={16} color="#8999A9" />
          </div>
        </header> */}
        {/* <div className="flex items-center gap-2">
          <Button className="p-0" variant="ghost" onClick={handlePrevClass}>
            <ArrowLeft2 size={24} color="#8999A9" />
          </Button>
          <span className="font-bold text-black">{myClasses[currentClassIndex]?.title || "Class"} Timetable</span>
          <Button variant="ghost" className="p-0" onClick={handleNextClass}>
            <ArrowRight2 size={24} color="#8999A9" />
          </Button>
        </div> */}
      </div>
      <main className="bg-[#F8F8FB] mt-4 rounded-[8px] p-4">
        <ScrollArea>
          {isLoading || isAcademicSessionLoading ? (
            <div className="grid grid-cols-7 gap-4">
              {[...Array(35)].fill(1).map((_, index) => (
                <Skeleton key={index} className="w-full h-20" />
              ))}
            </div>
          ) : timetable && timetable.length > 0 ? (
            timetable
              ?.sort((a, b) => {
                const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
                return daysOfWeek.indexOf(a.day.toLowerCase()) - daysOfWeek.indexOf(b.day.toLowerCase());
              })
              .map((day) => (
                <div key={day.day} className="mb-4 flex gap-4 items-center">
                  <h3 className="font-bold text-sm text-em-black leading-[18.9px] uppercase min-w-[56px]">
                    {moment(day.day, "dddd").format("ddd")}
                  </h3>
                  <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${day.periods?.length}, 1fr)` }}>
                    {day.periods.map((subject, index) => (
                      <TimeTableCard key={index} {...subject} />
                    ))}
                  </div>
                </div>
              ))
          ) : (
            <p className="text-center">No timetable available for this class</p>
          )}
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </main>
    </div>
  );
};

export default AllTimetable;
