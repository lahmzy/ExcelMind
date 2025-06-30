import { Button } from "@/components/ui/button";
import { ADMIN_ADD_COMMENTS_LESSON_PLAN } from "@/hooks/graphql/mutations/admin/academics/school-curriculum/mutation";
import useFileUpload from "@/hooks/useFileUpload";
import { formatFileToReadableSize } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { AttachSquare, Book, Calendar, DocumentDownload, User } from "iconsax-react";
import { X as CloseIcon } from "lucide-react";
import moment from "moment";
import Image from "next/image";
import { FC, useState } from "react";
import { toast } from "sonner";
import jacob from "../../../../../../public/images/jacobJones.png";

interface ViewLessonPlanProps {
  curriculumSubject: string;
  curriculumDescription: string;
  avatarUrl: string;
  uploadDate: string;
  fileSize?: number;
  teacherName: string;
  fileLink?: string; // URL of the document to preview/download
  lessonPlanId: string;
  handleOpenModal: (modal: "viewLessonPlan" | "approveLessonPlan" | "rejectLessonPlan", state: boolean) => void;
}

const ViewLessonPlan: FC<ViewLessonPlanProps> = ({
  curriculumSubject,
  curriculumDescription,
  avatarUrl,
  fileSize,
  teacherName,
  uploadDate,
  fileLink,
  lessonPlanId,
  handleOpenModal,
}) => {
  const [feedback, setFeedback] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const { initiateFileUpload, loading: fileLoading } = useFileUpload();

  const [addFeedback, { loading }] = useMutation(ADMIN_ADD_COMMENTS_LESSON_PLAN, {
    onCompleted: (data) => {
      toast.success(data?.admin_addCommentToLessonPlan?.message);
      handleOpenModal("viewLessonPlan", false);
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

  const handleSendFeedback = async () => {
    await addFeedback({
      variables: {
        lessonPlanId,
        comment: feedback,
        attachments: fileUrl ? [fileUrl] : [],
      },
    });
  };

  return (
    <div className="flex flex-col gap-6 rounded-[10px] px-6 py-8 overflow-auto">
      {/* Header */}
      <header className="flex flex-col gap-2 border-b border-b-[#DBE5F0] pb-4">
        <h1 className="font-bold text-2xl text-em-black">{curriculumSubject}</h1>
        <div className="flex justify-between flex-wrap gap-4">
          <p className="flex items-center gap-2 text-sm text-grey-500">
            <Book size={16} color="#566676" />
            <span>{curriculumDescription}</span>
          </p>
          <div className="flex items-center gap-2 text-sm text-grey-500">
            <User size={16} color="#566676" />
            <Image src={avatarUrl || jacob} alt="Uploader" width={24} height={24} className="rounded-full" />
            <span className="font-bold text-em-black">{teacherName}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-grey-500">
            <Calendar size={16} color="#566676" />
            <span>{moment(isNaN(Number(uploadDate)) ? uploadDate : Number(uploadDate)).format("DD-MM-YYYY")}</span>
          </div>
        </div>
      </header>

      {/* Preview Section */}
      <main className="px-6 py-8 rounded-[10px] bg-[#F2F5F8] flex flex-col gap-4">
        <header className="flex items-center justify-between">
          <h2 className="text-em-black font-bold text-lg">Lesson Plan Preview</h2>
          <div className="flex items-center gap-4">
            {fileSize && <p className="text-sm text-[#6B7280]">Size: {formatFileToReadableSize(fileSize)}</p>}
            {fileLink && (
              <a
                href={fileLink}
                download
                className="flex gap-1 items-center border border-grey-200 rounded-[5px] p-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <DocumentDownload size={16} color="#094989" />
                <span className="text-[#094989] font-medium text-[10.8px]">Download</span>
              </a>
            )}
          </div>
        </header>
        <article className="min-h-[200px] w-full">
          {fileLink ? (
            <embed
              src={`https://docs.google.com/gview?url=${encodeURIComponent(fileLink)}&embedded=true`}
              width="100%"
              height="400px"
              className="w-full h-[400px] border-none"
              style={{ border: "none" }}
            />
          ) : (
            <p className="text-center text-grey-500 mt-4">No preview available.</p>
          )}
        </article>
      </main>

      {/* Feedback Footer */}
      <footer className="flex flex-col gap-2 mt-4 bg-[#FBFCFE] p-4 rounded-[10px]">
        <h3 className="text-grey-500 text-base font-medium">Add a feedback</h3>
        <div className="border border-grey-300 px-4 py-3 h-[88px] flex flex-col justify-between rounded-[10px]">
          <input
            placeholder="Send a feedback on Curriculum"
            className="w-full outline-none text-grey-500 text-em-black"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
          <div className={`flex items-center ${file ? "justify-between" : "justify-end"}`}>
            {file ? (
              <div className="flex items-center gap-2 bg-[#F2F5F8] rounded px-3 py-2">
                <p className="truncate max-w-xs font-medium text-em-black">{file.name}</p>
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
        <Button onClick={handleSendFeedback} className="ml-auto mt-2 bg-primary-blue-300" disabled={fileLoading}>
          {loading ? "Submitting..." : "Send Feedback"}
        </Button>
      </footer>
    </div>
  );
};

export default ViewLessonPlan;
