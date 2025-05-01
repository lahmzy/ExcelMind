"use client";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useTeacherAssessmentStructure from "@/hooks/graphql/queries/teacher/useTeacherAssessmentStructure";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { generateDateRange } from "@/lib/utils";
import { useSubjectTeacherSubjectsStore } from "@/store/subject-teacher-subjects-store";
import { ArrowLeft2, ArrowRight2, Calendar } from "iconsax-react";
import { useEffect, useState } from "react";
import SubjectAssessmentTimetable from "./SubjectAssessmentTimetable";
import SubjectTimetable from "./SubjectTimetable";

function TeachingTimetable() {
  const { classArms } = useTeacherAssignedClass();
  const { selectedSubjectClassId, setSelectedSubjectClassId } = useSubjectTeacherSubjectsStore();
  const [currentWeekIndex, setCurrentWeekIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  // TODO: const get assessments

  const teachingSubjectsClass = classArms?.flatMap((cls) =>
    cls.classArms.flatMap((item) => ({ classArm: `${cls.className} - ${item.classArmName}`, id: item.id })),
  );

  useEffect(() => {
    if (teachingSubjectsClass?.length > 0) {
      setSelectedSubjectClassId(teachingSubjectsClass[0].id);
    }
  }, [teachingSubjectsClass?.length]);

  const { data: assessmentStructure } = useTeacherAssessmentStructure();

  const startDate = assessmentStructure?.[0]?.startDate || new Date().toString();
  const endDate = assessmentStructure?.[0]?.endDate || new Date().toString();

  const uniqueAssessmentTypes = Array.from(new Set(assessmentStructure?.map((item) => item.assessmentStructure) || []));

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

  return (
    <Tabs value={activeTab.toString()} onValueChange={(val) => setActiveTab(Number(val))} className="mt-6">
      <div className="flex items-center justify-between  mb-[18px]">
        <TabsList
          className="grid w-[569px] grid-cols-3"
          style={{
            background: "linear-gradient(87.55deg, rgba(27, 34, 107, 0.03) 6.36%, rgba(66, 127, 255, 0.03) 151.33%)",
          }}
        >
          <TabsTrigger value="0">Class Timetable</TabsTrigger>
          {uniqueAssessmentTypes?.map((item) => (
            <TabsTrigger key={item.id} value={item.id}>
              {item.assessmentType} Timetable
            </TabsTrigger>
          ))}
        </TabsList>

        {/* CLASS AND WEEK SELECTOR */}
        {activeTab !== 0 && (
          <div className="flex gap-4 items-center">
            <div className="flex p-2 ml-auto min-w-[137px]  justify-between items-center gap-2 border-[0.5px] border-primary-blue-300 rounded">
              <Button className="p-0 h-auto" variant="ghost" onClick={handlePrevWeek}>
                <ArrowLeft2 size={24} color="#8999A9" />
              </Button>
              <div className="flex items-center gap-2">
                <Calendar size={16} color="#094989" />
                <p className="font-bold flex-1 text-primary-blue-300 text-xs">Week {currentWeekIndex + 1}</p>
              </div>
              <Button variant="ghost" className="p-0 h-auto" onClick={handleNextWeek}>
                <ArrowRight2 size={24} color="#8999A9" />
              </Button>
            </div>
            <Select value={selectedSubjectClassId || ""} onValueChange={(val) => setSelectedSubjectClassId(val)}>
              <SelectTrigger className="border-[0.5px] h-auto text-xs font-medium text-primary-blue-300 border-primary-blue-300 bg-transparent">
                <SelectValue placeholder="class" />
              </SelectTrigger>
              <SelectContent>
                {teachingSubjectsClass.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.classArm || ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
      <TabsContent value="0">
        <SubjectTimetable />
      </TabsContent>

      {uniqueAssessmentTypes?.map((item) => (
        <TabsContent value={item.id} key={item.id}>
          <SubjectAssessmentTimetable assessmentTypeId={item.id} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

export default TeachingTimetable;
