import { Form } from "@/components/ui/form";
import React from "react";
import { useForm } from "react-hook-form";
import UploadForm from "./UploadForm";
import UploadProgress from "./UploadProgress";

const UserFileUpload = ({
  form,
  fileInfo,
  progress,
  handleFiles,
}: {
  form: ReturnType<typeof useForm>;
  fileInfo: { name: string; size: number };
  progress: number;
  handleFiles: (file: File) => void;
}) => {
  return (
    <div>
      <Form {...form}>
        <form className="">
          {fileInfo?.name ? (
            <UploadProgress progress={progress} fileName={fileInfo.name} fileSize={fileInfo.size} />
          ) : (
            <UploadForm handleFiles={handleFiles} form={form} />
          )}
        </form>
      </Form>
    </div>
  );
};

export default UserFileUpload;
