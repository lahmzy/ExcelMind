"use client";

import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTeacherCurrentAcademicSession } from "@/hooks/graphql/queries/teacher/useAcademicSession";
import useTeacherAssessmentStructure from "@/hooks/graphql/queries/teacher/useTeacherAssessmentStructure";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useTeacherTimetable } from "@/hooks/graphql/queries/teacher/useTeacherTimetable";
import { generateDateRange } from "@/lib/utils";
import { useClassTeacherClassesStore } from "@/store/class-teacher-classes-store";
import { ArrowLeft2, ArrowRight2, Calendar } from "iconsax-react";
import moment from "moment";
import { useState } from "react";
import TimeTableCard from "./TimeTableCard";
import AssessmentTimetable from "./assessments/AssessmentTimetable";

function AllTimetable() {
  const { data: assessmentStructure } = useTeacherAssessmentStructure();
  const [currentWeekIndex, setCurrentWeekIndex] = useState(0);

  const [activeTab, setActiveTab] = useState("class");


  const currentAssessmentStructure =
    activeTab !== "class" ? assessmentStructure?.filter((struct) => struct.assessmentStructure.id === activeTab) : [];

  const startDate = currentAssessmentStructure?.[0]?.startDate || new Date().toString();
  const endDate = currentAssessmentStructure?.[0]?.endDate || new Date().toString();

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

  const uniqueAssessmentTypes = Array.from(new Set(assessmentStructure?.map((item) => item.assessmentStructure) || []));

  return (
    <Tabs value={activeTab} onValueChange={(val) => setActiveTab(val)} className="mt-6">
      <div className="flex justify-between  mb-[18px]">
        <TabsList
          className="grid w-[569px] grid-cols-3"
          style={{
            background: "linear-gradient(87.55deg, rgba(27, 34, 107, 0.03) 6.36%, rgba(66, 127, 255, 0.03) 151.33%)",
          }}
        >
          <TabsTrigger value="class">Class Timetable</TabsTrigger>
          {uniqueAssessmentTypes?.map((item) => (
            <TabsTrigger key={item.id} value={item.id}>
              {item.assessmentType} Timetable
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="flex mb-2.5 p-2 ml-auto w-fit justify-end items-center gap-2 border-[0.5px] border-primary-blue-300 rounded">
          <Button className="p-0 h-auto" variant="ghost" onClick={handlePrevWeek}>
            <ArrowLeft2 size={24} color="#8999A9" />
          </Button>
          <div className="flex items-center gap-2">
            <Calendar size={16} color="#094989" />
            <span className="font-bold text-primary-blue-300 text-xs">Week {currentWeekIndex + 1}</span>
          </div>
          <Button variant="ghost" className="p-0 h-auto" onClick={handleNextWeek}>
            <ArrowRight2 size={24} color="#8999A9" />
          </Button>
        </div>
      </div>
      <TabsContent value="class">
        <TimeTableTab />
      </TabsContent>
      {uniqueAssessmentTypes?.map((item) => (
        <TabsContent value={item.id} key={item.id}>
          <AssessmentTimetable assessmentTypeId={item.id} currentWeekIndex={currentWeekIndex} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

const TimeTableTab = () => {
  const { currentClassId } = useClassTeacherClassesStore();

  const { academicYear, isLoading: isAcademicSessionLoading } = useTeacherCurrentAcademicSession();

  const { data, isLoading } = useTeacherTimetable({ classArmIds: [currentClassId || ""] });

  const timetable = [...(data?.filter((item) => item.classLevelId === currentClassId)?.[0]?.days || [])];

  return (
    <div>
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
                    {day.periods
                      .filter((item) => !item.isFreePeriod)
                      .map((subject, index) => (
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
