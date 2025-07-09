import { Button } from "@/components/ui/button";
import { ADMIN_APPROVE_CURRICULUM } from "@/hooks/graphql/mutations/admin/academics/school-curriculum/mutation";
import { ADMIN_GET_CURRICULUM } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetCurriculum";
import useFileUpload from "@/hooks/useFileUpload";
import { useMutation } from "@apollo/client";
import { AttachSquare, TickCircle } from "iconsax-react";
import { X as CloseIcon } from "lucide-react";
import { FC, useState } from "react";
import { toast } from "sonner";

interface ApproveCurriculumProps {
  curriculumId: string;
  handleOpenModal: (
    modal: "viewCurriculum" | "approveCurriculum" | "rejectCurriculum" | "requestCurriculum",
    state: boolean,
  ) => void;
}

const ApproveCurriculum: FC<ApproveCurriculumProps> = ({ curriculumId, handleOpenModal }) => {
  const [feedback, setFeedback] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const { initiateFileUpload, loading: fileLoading } = useFileUpload();

  const [approveCurriculum, { loading }] = useMutation(ADMIN_APPROVE_CURRICULUM, {
    onCompleted: (data) => {
      if (data?.admin_approveCurriculum?.status === "success") {
        toast.success(data?.admin_approveCurriculum?.message);
        setFeedback("");
        handleOpenModal("approveCurriculum", false);
        return;
      }
      toast.error(data?.admin_approveCurriculum?.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    refetchQueries: [
      {
        query: ADMIN_GET_CURRICULUM,
        variables: {
          filters: {},
        },
      },
    ],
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

  const handleUpdateAdminApproval = async () => {
    await approveCurriculum({
      variables: {
        curriculumId,
        feedback: feedback,
        feedbackFiles: fileUrl ? [fileUrl] : [],
      },
    });
  };

  return (
    <div className="rounded-[10px] px-6 py-8">
      <header className="flex flex-col gap-2 border-b border-b-[#DBE5F0] pb-2">
        <h2 className="font-bold text-2xl text-em-black">Approve Curriculum</h2>
        <p className="text-base font-normal text-grey-500">
          You are about to approve curriculum update, Attach a feedback to approval
        </p>
      </header>
      <div className="flex items-center gap-2 bg-[#DBF0D9] rounded-[5px] p-3">
        <TickCircle size={16} color="#4BB543" />
        <p className="text-sm font-medium text-em-black">
          You are about to approve this curriculum update. Once approved, it will be made available for students.{" "}
        </p>
      </div>
      <section className="flex flex-col gap-2 mt-4">
        <h3 className="text-grey-500 text-base font-medium">Add a feedback</h3>
        <div className="border border-grey-300 px-4 py-3 min-h-[120px] flex flex-col justify-between rounded-[10px]">
          <input
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Send a feedback on Curriculum"
            className="inline-block w-full outline-none border-none"
          />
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
        <Button onClick={handleUpdateAdminApproval} className="ml-auto mt-2  bg-primary-blue-300 self-end">
          {loading ? "submitting..." : "Approve Curriculum"}
        </Button>
      </section>
    </div>
  );
};

export default ApproveCurriculum;
