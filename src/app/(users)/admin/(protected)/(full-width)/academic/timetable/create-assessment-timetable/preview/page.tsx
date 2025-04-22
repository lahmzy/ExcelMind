import PreviewAssessmentTimetable from "@/components/admin/academic/timetable/Assessment/PreviewAssessmentTimetable";
import PreviewAssessmentTimetableHeader from "@/components/admin/academic/timetable/Assessment/PreviewAssessmentTimetableHeader";
import PreviewTimetableHeader from "@/components/admin/academic/timetable/PreviewTimetableHeader";
import { Suspense } from "react";

const page = () => {
  return (
    <div className="max-w-[90%] mx-auto space-y-8">
      <Suspense fallback={<p>Loading...</p>}>
        <PreviewAssessmentTimetableHeader />
      </Suspense>
      <div className="">
        <Suspense fallback={<p>Loading...</p>}>
          <PreviewAssessmentTimetable />
        </Suspense>
      </div>
    </div>
  );
};

export default page;
