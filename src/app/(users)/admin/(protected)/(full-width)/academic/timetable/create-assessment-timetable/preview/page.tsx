import PreviewAssessmentTimetable from "@/components/admin/academic/timetable/Assessment/PreviewAssessmentTimetable";
import PreviewAssessmentTimetableHeader from "@/components/admin/academic/timetable/Assessment/PreviewAssessmentTimetableHeader";
import { Suspense } from "react";

const page = () => {
  return (
    <div className="max-w-[90%] mx-auto space-y-8">
      <PreviewAssessmentTimetableHeader />
      <div className="">
        <Suspense fallback={<p>Loading...</p>}>
          <PreviewAssessmentTimetable />
        </Suspense>
      </div>
    </div>
  );
};

export default page;
