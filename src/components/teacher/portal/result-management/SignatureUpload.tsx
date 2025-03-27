import UploadProgress from "@/components/admin/dashboard/AddUsers/UploadProgress";
import React from "react";
import { Form, useForm } from "react-hook-form";
import UploadSignatureForm from "./UploadSignatureForm";

const SignatureUpload = ({
  form,
  fileInfo,
  handleFiles,
  setFileInfo,
}: {
  form: ReturnType<typeof useForm>;
  fileInfo: FileInfo | null;
  setFileInfo: React.Dispatch<React.SetStateAction<FileInfo | null>>;
  handleFiles: (file: File) => void;
}) => {
  return (
    <div>
      <Form {...form}>
        <form className="">
          {fileInfo?.name ? (
            <UploadProgress setFileInfo={setFileInfo} progress={100} fileName={fileInfo.name} fileSize={fileInfo.size} />
          ) : (
            <UploadSignatureForm handleFiles={handleFiles} form={form} />
          )}
        </form>
      </Form>
    </div>
  );
};

export default SignatureUpload;
