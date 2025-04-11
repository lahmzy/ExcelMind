import PreviewCreatedTimetable from "@/components/admin/academic/timetable/PreviewCreatedTimetable";
import PreviewTimetableHeader from "@/components/admin/academic/timetable/PreviewTimetable";

const page = () => {
  return (
    <div className="max-w-[90%] mx-auto space-y-8">
      <PreviewTimetableHeader formId={"timetable-form"} />
      <div className="">
        <PreviewCreatedTimetable />
      </div>
    </div>
  );
};

export default page;
