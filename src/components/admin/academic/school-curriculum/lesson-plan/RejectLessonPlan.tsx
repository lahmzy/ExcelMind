import { Button } from "@/components/ui/button";
import { ADMIN_REJECT_LESSON_PLAN } from "@/hooks/graphql/mutations/admin/academics/school-curriculum/mutation";
import useFileUpload from "@/hooks/useFileUpload";
import { useMutation } from "@apollo/client";
import { AttachSquare, CloseCircle } from "iconsax-react";
import { X as CloseIcon } from "lucide-react";
import React, { FC, useState } from "react";
import { toast } from "sonner";
import { AdminGetLessonPlanSubmissionsResponse } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetLessonPlanSubmissions";
import type { ApolloQueryResult, OperationVariables } from "@apollo/client";


interface RejectLessonPlanProps {
  lessonPlanId: string;
  handleOpenModal: (modal: "viewLessonPlan" | "approveLessonPlan" | "rejectLessonPlan", state: boolean) => void
   refetch: (variables?: Partial<OperationVariables> | undefined) => Promise<ApolloQueryResult<AdminGetLessonPlanSubmissionsResponse>>
}

const RejectLessonPlan: FC<RejectLessonPlanProps> = ({ lessonPlanId,handleOpenModal,refetch }) => {
  const [feedback, setFeedback] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const { initiateFileUpload, loading: fileLoading } = useFileUpload();

  const [rejectLessonPlan, { loading }] = useMutation(ADMIN_REJECT_LESSON_PLAN, {
    onCompleted: (data) => {
      toast.success(data?.admin_rejectLessonPlan?.message);
      handleOpenModal("rejectLessonPlan",false)
       refetch()
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    const uploadedUrl = await initiateFileUpload(selected);
    if (uploadedUrl) {
      setFileUrl(uploadedUrl);
    }
  };

  const removeFile = () => {
    setFile(null);
    setFileUrl(null);
  };

  const handleRejectLessonPlan = async () => {
    await rejectLessonPlan({
      variables: {
        lessonPlanId,
        feedback: feedback,
        feedbackFiles: fileUrl ? [fileUrl] : [],
      },
    });
  };

  return (
    <div className="rounded-[10px] px-6 py-8">
      <header className="flex flex-col gap-2 border-b border-b-[#DBE5F0] pb-2">
        <h2 className="font-bold text-2xl text-em-black">Reject Lesson Plan</h2>
        <p className="text-base font-normal text-grey-500">
          You are about to reject lesson plan update, Attach a feedback to rejection
        </p>
      </header>
      <div className="flex gap-2 items-center bg-[#F8DBD7] rounded-[5px] p-3">
        <CloseCircle size={16} color="#DB4A35" />
        <p className="text-sm font-medium text-em-black">
          You are about to reject this lesson plan update. The teacher will be notified and can make necessary corrections.
        </p>
      </div>
      <section className="flex flex-col gap-2 mt-4">
        <h3 className="text-grey-500 text-base font-medium">Add a feedback</h3>
        <div className="border border-grey-300 px-4 py-3 h-[88px] flex flex-col justify-between rounded-[10px]">
          <input placeholder="Send a feedback on Lesson Plan" className="inline-block w-full outline-none border-none" />
          <div className={`flex items-center ${file ? "justify-between" : "justify-end"}`}>
            {file ? (
              <div className="flex items-center gap-2 bg-[#F2F5F8] rounded-[2px] px-3 py-[10px]">
                <p className="text-sm font-medium text-em-black truncate max-w-xs">{file.name}</p>
                <button onClick={removeFile} type="button">
                  <CloseIcon size={12} />
                </button>
              </div>
            ) : (
              <label className="cursor-pointer">
                <input type="file" hidden onChange={handleFileChange} />
                <AttachSquare color="#107FEF" size={20} />
              </label>
            )}
          </div>
        </div>
        <Button onClick={handleRejectLessonPlan} className="ml-auto mt-2  bg-primary-blue-300 self-end">
          {loading ? "submitting..." : "Reject Lesson Plan"}
        </Button>
      </section>
    </div>
  );
};

export default RejectLessonPlan;
