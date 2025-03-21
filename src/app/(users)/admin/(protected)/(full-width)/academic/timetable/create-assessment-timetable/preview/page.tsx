import PreviewAssessmentTimetable from "@/components/admin/academic/timetable/Assessment/PreviewAssessmentTimetable";
import PreviewTimetableHeader from "@/components/admin/academic/timetable/PreviewTimetable";

const page = () => {
  return (
    <div className="max-w-[90%] mx-auto space-y-8">
      <PreviewTimetableHeader />
      <div className="">
        <PreviewAssessmentTimetable />
      </div>
    </div>
  );
};

export default page;
