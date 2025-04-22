"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useTeacherTimetable } from "@/hooks/graphql/queries/teacher/useTeacherTimetable";
import { CalendarAdd } from "iconsax-react";
import ClassTimeTable from "./ClassTimeTable";

function EmptyState() {
  return (
    <div className="flex flex-col justify-center text-center items-center h-full pt-4 pb-[30px] max-w-[400px] mx-auto space-y-2">
      <CalendarAdd size={36} color="#107FEF" />
      <p className="text-base text-gray-500 tracking-[0%]">No Timetable Have Been Created</p>
      <p className="text-sm text-gray-400 tracking-[0%]">Create timetable for Grade 3B tab to get started. </p>
      {/* <Button className="text-custom-blue font-medium bg-white border-[0.5px] border-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm">
        <Calendar2 color="#094989" size={20} />
        Create Timetable
      </Button> */}
    </div>
  );
}

const TimeTable = () => {
  // const { classArms, classTeacherFor } = useTeacherAssignedClass();
  // const { data, isLoading } = useTeacherTimetable({ classArmId: "b8952184-4f71-4667-9c0e-b94adcb81be7" });

  const isEmpty = false;
  if (isEmpty) {
    return (
      <Card className="rounded-[8px] shadow-none border-none">
        <CardHeader className="p-4">
          <CardTitle className="font-bold text-black tracking-[0%] text-base">Grade 2B Timetable</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="p-0">
          <EmptyState />
        </CardContent>
      </Card>
    );
  }
  return (
    <Card className="rounded-[8px] shadow-none border-none">
      <CardContent className="p-0">
        <ClassTimeTable />
      </CardContent>
    </Card>
  );
};

export default TimeTable;
