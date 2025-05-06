import AllStudents from "@/components/teacher/portal/dashboard/AllStudents";
import Attendances from "@/components/teacher/portal/dashboard/Attendances";
import DailyEvent from "@/components/teacher/portal/dashboard/DailyEvent";
import Events from "@/components/teacher/portal/dashboard/Events";
import Messages from "@/components/teacher/portal/dashboard/Messages";
import OverviewAssessments from "@/components/teacher/portal/teachings/OverviewAssessments";
import OverviewTimetable from "@/components/teacher/portal/teachings/OverviewTimetable";
import TeachingOverviewHeader from "@/components/teacher/portal/teachings/TeachingOverviewHeader";

const page = () => {
  return (
    <div className="space-y-6">
      <TeachingOverviewHeader />
      <div className="flex flex-col xl:flex-row items-start gap-4">
        <div className="flex-1 w-full space-y-4">
          <OverviewTimetable />
          <div className="flex flex-wrap gap-4">
            <div className="flex-1">
              <OverviewAssessments />
            </div>
            <div className="flex-1">
              <Attendances />
            </div>
          </div>
          <AllStudents />
        </div>
        <div className="space-4 w-full gap-4 flex-wrap flex xl:flex-col xl:w-fit">
          <div className="border flex-1 ">
            <Events />
          </div>
          <div className="flex-1">
            <DailyEvent />
          </div>
          <div className="flex-1">
            <Messages />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
