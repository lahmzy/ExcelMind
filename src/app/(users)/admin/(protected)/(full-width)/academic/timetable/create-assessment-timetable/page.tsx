import AssessmentTimetableForm from "@/components/admin/academic/timetable/Assessment/AssessmentTimetableForm";
import CreateAssessmentHeader from "@/components/admin/academic/timetable/Assessment/CreateAssessmentHeader";

const page = () => {
  return (
    <div className="max-w-[90%] mx-auto space-y-8">
      <CreateAssessmentHeader />
      <div className="">
        <AssessmentTimetableForm />
      </div>
    </div>
  );
};

export default page;
