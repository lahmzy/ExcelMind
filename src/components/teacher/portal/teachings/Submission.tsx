import { Switch } from "@/components/ui/switch";
import { TEACHER_UPDATE_ASSESSMENT_SETTINGS } from "@/hooks/graphql/mutations/teacher/teachings/mutation";
import useTeacherGetAssessmentSettings from "@/hooks/graphql/queries/teacher/useTeacherGetAssessmentSettings";
import useTeacherGetAssessmentSubmissions from "@/hooks/graphql/queries/teacher/useTeacherGetAssessmentSubmissions";
import { useAssessmentActionStore } from "@/store/teacher-assessment-store";
import { AssessmentType } from "@/types/assessment";
import { useMutation } from "@apollo/client";
import { ArrowLeft } from "lucide-react";
import moment from "moment";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import SubmissionTable from "./SubmissionTable";
import UpcomingAssignmentCard from "./UpcomingAssignmentCard";

const Submission = ({
  viewSubmissions,
  setViewSubmissions,
  assessmentType,
  refreshSubmissions,
}: {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
  assessmentType: AssessmentType;
  refreshSubmissions?: number;
}) => {
  const searchParams = useSearchParams();
  const paramsAssessmentId = searchParams.get("assessmetId") || "";
  const { assessmentId: storeAssesmentId, assessmentAction } = useAssessmentActionStore();

  // Only one of these can be true at a time, or both can be false
  const [answerRevealMode, setAnswerRevealMode] = useState<"immediate" | "afterGrading" | null>(null);
  const [stopAcceptingSubmissions, setStopAcceptingSubmissions] = useState(false);

  // Fetch assessment settings for default switch values
  const { data: settingsData, loading: settingsLoading } = useTeacherGetAssessmentSettings({
    assessmentId: paramsAssessmentId || storeAssesmentId,
  });

  // Set default switch values from backend settings
  useEffect(() => {
    if (settingsData) {
      if (settingsData.showAnswersImmediatelyAfterSelection) {
        setAnswerRevealMode("immediate");
      } else if (settingsData.showAnswersImmediatelyAfterGrading) {
        setAnswerRevealMode("afterGrading");
      } else {
        setAnswerRevealMode(null);
      }
      setStopAcceptingSubmissions(!!settingsData.stopAcceptingSubmissions);
    }
  }, [settingsData]);

  console.log("assessmentType", assessmentType);

  const { data, loading, refetch } = useTeacherGetAssessmentSubmissions({
    assessmentId: paramsAssessmentId || storeAssesmentId,
    filters: {
      assessmentType:
        assessmentType === AssessmentType.ASSIGNMENT
          ? "ASSIGNMENT"
          : assessmentType === AssessmentType.QUIZ
            ? "QUIZ"
            : assessmentType === AssessmentType.TEST
              ? "TEST"
              : assessmentType === AssessmentType.EXAM
                ? "EXAM"
                : "CA",
    },
    paginationArgs: { page: 1, pageSize: 10 },
  });

  React.useEffect(() => {
    if (refreshSubmissions !== undefined) {
      refetch();
    }
  }, [refreshSubmissions]);

  const gradedCount = data?.submissions?.items?.filter((item) => item?.status === "GRADED");

  const [reviewAssessment, { loading: updateSettingsLoading }] = useMutation(TEACHER_UPDATE_ASSESSMENT_SETTINGS, {
    onCompleted: (data) => {
      toast.success(data.teacher_updateAssessmentSettings.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return (
    <div className="p-4 py-8 flex flex-col gap-6 max-w-[1000px]">
      <div className="flex items-center gap-2 justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setViewSubmissions(false)}>
          <ArrowLeft />
          <h2 className="text-lg font-bold">Submission</h2>
        </div>

        <div className="flex items-center gap-2">
          {/* <Button className="py-[10px] hover:bg-transparent bg-white h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm leading-[18.9px] flex justify-center gap-2 items-center">
            <ImportCurve size="16" color="#094989" />
            Download
          </Button> */}
          <div className="p-2 flex items-center gap-2 rounded-md bg-transparent border border-[#E0E0E0]">
            <p className="text-sm text-[#302F37]">Stop accepting submissions</p>

            <Switch
              checked={stopAcceptingSubmissions}
              onCheckedChange={async (checked) => {
                setStopAcceptingSubmissions(checked);
                await reviewAssessment({
                  variables: {
                    input: {
                      id: paramsAssessmentId || storeAssesmentId,
                      stopAcceptingSubmissions: checked,
                    },
                  },
                });
              }}
              className="data-[state=checked]:bg-success-green"
            />
          </div>
        </div>
      </div>

      {/* switch settings */}
      <div className="flex gap-2">
        <div className="p-2 flex items-center gap-2 rounded-md bg-[#F2F5F8]">
          <p className="text-sm text-[#302F37]">Show answers immediately after selections</p>
          <Switch
            checked={answerRevealMode === "immediate"}
            onCheckedChange={async (checked) => {
              if (checked) {
                setAnswerRevealMode("immediate");
                await reviewAssessment({
                  variables: {
                    input: {
                      id: paramsAssessmentId || storeAssesmentId,
                      showAnswersImmediatelyAfterSelection: true,
                      showAnswersImmediatelyAfterGrading: false,
                    },
                  },
                });
              } else {
                setAnswerRevealMode(null);
                await reviewAssessment({
                  variables: {
                    input: {
                      id: paramsAssessmentId || storeAssesmentId,
                      showAnswersImmediatelyAfterSelection: false,
                      showAnswersImmediatelyAfterGrading: false,
                    },
                  },
                });
              }
            }}
            className="data-[state=checked]:bg-success-green"
          />
        </div>

        <div className="p-2 flex items-center gap-2 rounded-md bg-[#F2F5F8]">
          <p className="text-sm text-[#302F37]">Show answers only after grading</p>
          <Switch
            checked={answerRevealMode === "afterGrading"}
            onCheckedChange={async (checked) => {
              if (checked) {
                setAnswerRevealMode("afterGrading");
                await reviewAssessment({
                  variables: {
                    input: {
                      id: storeAssesmentId || paramsAssessmentId,
                      showAnswersImmediatelyAfterSelection: false,
                      showAnswersImmediatelyAfterGrading: true,
                    },
                  },
                });
              } else {
                setAnswerRevealMode(null);
                await reviewAssessment({
                  variables: {
                    input: {
                      id: storeAssesmentId || paramsAssessmentId,
                      showAnswersImmediatelyAfterSelection: false,
                      showAnswersImmediatelyAfterGrading: false,
                    },
                  },
                });
              }
            }}
            className="data-[state=checked]:bg-success-green"
          />
        </div>

        <div className="flex items-center cursor-pointer gap-2 bg-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm text-white">
          Publish Results
        </div>
      </div>

      {/* assignment card */}
      <div className="">
        <UpcomingAssignmentCard
          title={data?.assessment?.name || ""}
          points={data?.assessment?.points || 0}
          status={data?.assessment?.mode || ""}
          dueDate={moment(data?.assessment?.dueDate).format("D MMM, YYYY, h:mma").toUpperCase()}
          assignedCount={data?.assessment?.assigneeIds?.length || 0}
          setViewSubmissions={setViewSubmissions}
          assessmentId={data?.assessment?.id || ""}
          submissionCount={data?.submissions?.items?.length || 0}
          gradedCount={gradedCount?.length || data?.stats?.gradedSubmissions || 0}
          showMoreButton={false}
        />
      </div>

      <SubmissionTable
        isLoading={loading}
        baseAssessmentSubmission={data?.submissions?.items || []}
        setViewSubmissions={setViewSubmissions}
      />
    </div>
  );
};

export default Submission;
