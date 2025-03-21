import CreateTimetableForm from "@/components/admin/academic/timetable/CreateTimetableForm";
import CreateTimetableHeader from "@/components/admin/academic/timetable/CreateTimetableHeader";
import React from "react";

const page = () => {
  return (
    <div className="max-w-[90%] mx-auto space-y-8">
      <CreateTimetableHeader title="Create Timetable" />
      <div className="">
        <CreateTimetableForm />
      </div>
    </div>
  );
};

export default page;
