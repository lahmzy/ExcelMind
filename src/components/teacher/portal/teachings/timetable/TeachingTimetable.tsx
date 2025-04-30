"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SubjectTimetable from "./SubjectTimetable";

function TeachingTimetable() {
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
        <SubjectTimetable />
      </TabsContent>
      <TabsContent value="test">{/* <AssessmentTimetable /> */}</TabsContent>
      <TabsContent value="exam"></TabsContent>
    </Tabs>
  );
}

export default TeachingTimetable;
