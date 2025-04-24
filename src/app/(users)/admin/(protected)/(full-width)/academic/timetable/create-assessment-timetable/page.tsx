import AssessmentTimetableForm from "@/components/admin/academic/timetable/Assessment/AssessmentTimetableForm";
import CreateAssessmentHeader from "@/components/admin/academic/timetable/Assessment/CreateAssessmentHeader";
import { Suspense } from "react";

const page = () => {
  return (
    <div className="max-w-[90%] mx-auto space-y-8">
      <Suspense fallback={<p>Loading...</p>}>
        <CreateAssessmentHeader formId="assessment-form" />
      </Suspense>
      <div className="">
        <Suspense fallback={<p>Loading...</p>}>
          <AssessmentTimetableForm />
        </Suspense>
      </div>
    </div>
  );
};

export default page;
