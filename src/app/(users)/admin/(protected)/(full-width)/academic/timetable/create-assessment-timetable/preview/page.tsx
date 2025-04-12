import PreviewAssessmentTimetable from "@/components/admin/academic/timetable/Assessment/PreviewAssessmentTimetable";
import PreviewTimetableHeader from "@/components/admin/academic/timetable/PreviewTimetable";
import { Suspense } from "react";

const page = () => {
  return (
    <div className="max-w-[90%] mx-auto space-y-8">
      <PreviewTimetableHeader formId="assessment-form" />
      <div className="">
        <Suspense fallback={<p>Loading...</p>}>
          <PreviewAssessmentTimetable />
        </Suspense>
      </div>
    </div>
  );
};

export default page;
