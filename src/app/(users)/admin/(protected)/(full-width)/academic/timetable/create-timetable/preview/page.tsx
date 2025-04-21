import PreviewCreatedTimetable from "@/components/admin/academic/timetable/PreviewCreatedTimetable";
import PreviewTimetableHeader from "@/components/admin/academic/timetable/PreviewTimetableHeader";
import React, { Suspense } from "react";

const page = () => {
  return (
    <div className="max-w-[90%] mx-auto space-y-8">
      <PreviewTimetableHeader formId={"timetable-form"} />
      <div className="">
        <Suspense fallback={<p>Loading...</p>}>
          <PreviewCreatedTimetable />
        </Suspense>
      </div>
    </div>
  );
};

export default page;
