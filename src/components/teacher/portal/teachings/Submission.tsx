import BackButton from "@/components/BackButton";
import FormButton from "@/components/form/FormButton";
import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ImportCurve, SearchNormal } from "iconsax-react";
import { ArrowLeft } from "lucide-react";
import React, { useState } from "react";
import ScheduledAssignmentCard from "./ScheduledAssignmentCard";
import SubmissionTable from "./SubmissionTable";
import { useSearchParams } from "next/navigation";
import useTeacherGetAssessmentSubmissions from "@/hooks/graphql/queries/teacher/useTeacherGetAssessmentSubmissions";
import { useAssessmentActionStore } from "@/store/teacher-assessment-store";
import moment from "moment";
import UpcomingAssignmentCard from "./UpcomingAssignmentCard";
import { sampleSubmissions } from "./data";

const Submission = ({
  viewSubmissions,
  setViewSubmissions,
}: {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [showAnswersImmediately, setShowAnswersImmediately] = useState(false);
  const [showAnswersOnlyAfterGrading, setShowAnswersOnlyAfterGrading] = useState(false);
  const [stopAcceptingSubmissions, setStopAcceptingSubmissions] = useState(false);


  const searchParams = useSearchParams()

  const paramsAssessmentId = searchParams.get("assessmetId")|| ""
  const {assessmentId:storeAssesmentId} = useAssessmentActionStore()

  const {data,loading} = useTeacherGetAssessmentSubmissions({assessmentId:paramsAssessmentId ||storeAssesmentId,filters:{assessmentType:"ASSIGNMENT"},paginationArgs:{page:1,pageSize:10}})



 const gradedCount = data?.submissions?.items?.filter((item) => item?.status === "GRADED")
 
  return (
    <div className="p-4 py-8 flex flex-col gap-6 max-w-[1000px]">
      <div className="flex items-center gap-2 justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setViewSubmissions(false)}>
          <ArrowLeft />
          <h2 className="text-lg font-bold">Submission</h2>
        </div>

        <div className="flex items-center gap-2">
          <Button className="py-[10px] hover:bg-transparent bg-white h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm leading-[18.9px] flex justify-center gap-2 items-center">
            <ImportCurve size="16" color="#094989" />
            Download
          </Button>
          <div className="p-2 flex items-center gap-2 rounded-md bg-transparent border border-[#E0E0E0]">
            <p className="text-sm text-[#302F37]">Stop accepting submissions</p>

            <Switch
              checked={stopAcceptingSubmissions}
              onCheckedChange={(checked) => {
                setStopAcceptingSubmissions(checked);
              }}
              className="data-[state=checked]:bg-success-green"
            />
          </div>
        </div>
      </div>

      {/* switch settings */}
      <div className="flex gap-2">
        <div className="p-2 flex items-center gap-2 rounded-md bg-[#F2F5F8]">
          <p className="text-sm text-[#302F37]">Show answers immediately after selection</p>

          <Switch
            checked={showAnswersImmediately}
            onCheckedChange={(checked) => {
              setShowAnswersImmediately(checked);
            }}
            className="data-[state=checked]:bg-success-green"
          />
        </div>

        <div className="p-2 flex items-center gap-2 rounded-md bg-[#F2F5F8]">
          <p className="text-sm text-[#302F37]">Show answers only after grading</p>

          <Switch
            checked={showAnswersOnlyAfterGrading}
            onCheckedChange={(checked) => {
              setShowAnswersOnlyAfterGrading(checked);
            }}
            className="data-[state=checked]:bg-success-green"
          />
        </div>

        <div className="flex items-center cursor-pointer gap-2 bg-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm text-white">
          Publish Answers
        </div>
      </div>

      {/* assignment card */}
      <div className="">
        <UpcomingAssignmentCard
          title={data?.assessment?.name || ""}
          points={data?.assessment?.points || 0}
          status={data?.assessment?.mode || ""}
          dueDate= {moment(data?.assessment?.dueDate).format('D MMM, YYYY, h:mma').toUpperCase()}
          assignedCount={data?.assessment?.assigneeIds?.length || 0}
          setViewSubmissions={setViewSubmissions}
          assessmentId={data?.assessment?.id || ""}
          submissionCount={data?.submissions?.items?.length || 0}
          gradedCount={gradedCount?.length || 0}
          showMoreButton={false}
        />
      </div>

      <SubmissionTable isLoading={loading} baseAssessmentSubmission={data?.submissions?.items || []} setViewSubmissions={setViewSubmissions}  />
    </div>
  );
};

export default Submission;
