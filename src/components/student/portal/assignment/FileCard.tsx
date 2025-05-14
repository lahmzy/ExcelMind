import { Button } from "@/components/ui/button";
import {DocumentUpload } from "iconsax-react";
import { FC, useCallback, useState } from "react";
import { FileRejection, useDropzone } from "react-dropzone";
import { toast } from "sonner";
import {Check} from "lucide-react"
import { useQuizStore } from "@/store/quiz-store";
import useFileUpload from "@/hooks/useFileUpload";

interface FileCardProp {
  id:string
  title: string;
  objective?: string;
  question: string;
  onFinish: () => void;
}

const FileCard: FC<FileCardProp> = ({ title, objective, question, onFinish,id }) => {
  const [file, setFile] = useState<File | null>(null);
  const { upsertSubmission } = useQuizStore();
  const { initiateFileUpload, loading: isFileUploading } = useFileUpload();

  const onDrop = useCallback((acceptedFiles: File[], fileRejections: FileRejection[]) => {
    if (fileRejections.length > 0) {
      toast.error(`Unsupported file type: ${fileRejections[0].file.name}`);
      return;
    }
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);



  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      "image/jpeg": [".jpeg", ".jpg"],
      "image/png": [".png"],
      "application/pdf": [".pdf"],
    },
  });

  const handleSubmit = async () => {
    if (!file) return;

    let fileUploadUrl = "";
    if (file && typeof file === "object" && "size" in file) {
      fileUploadUrl = (await initiateFileUpload(file)) || "";
    }

    // TODO: replace with real upload logic and URL
    const fileUrl = file.name;
    upsertSubmission({
      questionId: id,
      questionType: "file",
      answerFileUrl: fileUploadUrl,
    });
    onFinish();
  };


  return (
    <div className="w-full bg-background rounded-[25px] px-7 pt-[23px] pb-[43px] flex flex-col gap-4">
      <header className="flex flex-col gap-[9px]">
        <h2 className="text-error-red font-medium text-sm">{title}</h2>
        <div className="flex flex-col gap-[15px]">
          <p className="font-medium text-sm text-foreground">{objective}</p>
          <p className="font-medium text-sm text-foreground">{question}</p>
        </div>
      </header>
      <main>
        <div
          {...getRootProps()}
          className={`
          border-2 border-dashed border-grey-400 min-h-[204px] flex flex-col items-center justify-center
          rounded-lg p-8 text-center cursor-pointer
          transition-colors duration-200 ease-in-out
          ${file ? "bg-[#E4F4E3]" : "bg-[#F2F5F8]"}
        `}
        >
          <input {...getInputProps()} />

          {file ? <Check size={38} color="#4BB543" /> : <DocumentUpload size={20} color="#8999A9" />}

          <div className="mt-4 text-gray-700">
            {file
              ? <p className="text-em-black font-medium text-sm">Uploaded: <span className="font-normal">{file.name}</span></p>
              : isDragActive
                ? <span className="text-em-black font-normal text-sm">Release to upload</span>
                :<div className="flex flex-col gap-2">
                     <p className="text-em-black font-normal text-sm">Drag & drop or <span className="text-[#0000EE] font-bold">Choose file</span> to upload </p>
                     <span className="inilne-block font-medium text-xs text-grey-400">jpg. pdf. jpeg. png. files supported</span>
                </div>}
          </div>
        </div>
      </main>
      <footer className="mt-[59px]">
        <Button
          onClick={handleSubmit}
          disabled={!file}
          className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] w-full rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
        >
          Submit
        </Button>
      </footer>
    </div>
  );
};

export default FileCard;
