import CreateTimetableForm from "@/components/admin/academic/timetable/CreateTimetableForm";
import CreateTimetableHeader from "@/components/admin/academic/timetable/CreateTimetableHeader";
import PreviewCreatedTimetable from "@/components/admin/academic/timetable/PreviewCreatedTimetable";
import PreviewTimetableHeader from "@/components/admin/academic/timetable/PreviewTimetable";
import React from "react";

const page = () => {
  return (
    <div className="max-w-[90%] mx-auto space-y-8">
      <PreviewTimetableHeader />
      <div className="">
        <PreviewCreatedTimetable />
      </div>
    </div>
  );
};

export default page;
