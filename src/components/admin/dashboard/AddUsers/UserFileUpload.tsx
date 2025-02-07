import { Form } from "@/components/ui/form";
import React from "react";
import { useForm } from "react-hook-form";
import UploadForm from "./UploadForm";
import UploadProgress from "./UploadProgress";



const UserFileUpload = ({
  form,
  fileInfo,
  handleFiles,
  setFileInfo
}: {
  form: ReturnType<typeof useForm>;
  fileInfo: FileInfo | null;
  setFileInfo: React.Dispatch<React.SetStateAction<FileInfo | null>>
  handleFiles: (file: File) => void;
}) => {
  return (
    <div>
      <Form {...form}>
        <form className="">
          {fileInfo?.name ? (
            <UploadProgress setFileInfo={setFileInfo} progress={100} fileName={fileInfo.name} fileSize={fileInfo.size} />
          ) : (
            <UploadForm handleFiles={handleFiles} form={form} />
          )}
        </form>
      </Form>
    </div>
  );
};

export default UserFileUpload;
