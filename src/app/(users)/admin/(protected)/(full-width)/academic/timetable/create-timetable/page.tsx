import CreateTimetableForm from "@/components/admin/academic/timetable/CreateTimetableForm";
import CreateTimetableHeader from "@/components/admin/academic/timetable/CreateTimetableHeader";
import React, { Suspense } from "react";

const page = () => {
  return (
    <div className="max-w-[90%] mx-auto space-y-8">
      <Suspense fallback={<p>Loading...</p>}>
        <CreateTimetableHeader title="Create Timetable" />
        <div className="">
          <CreateTimetableForm />
        </div>
      </Suspense>
    </div>
  );
};

export default page;
