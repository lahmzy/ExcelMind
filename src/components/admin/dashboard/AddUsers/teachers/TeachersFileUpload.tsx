import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, X } from "lucide-react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import DialogCloseButton from "../DialogCloseButton";
import StepControl from "../StepControl";
import UserFileUpload from "../UserFileUpload";
import DialogCloseX from "./TeacherDialogCloseX";

const FormSchema = z.object({
  file: typeof window === "undefined" ? z.any().nullish() : z.instanceof(FileList).nullish(),
});

export type FormType = z.infer<typeof FormSchema>;

const TeachersFileUpload = () => {
  const { setStep, teachers, clearTeachers } = useAdminCreateUserStore();

  const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);

  const form = useForm<FormType>({
    defaultValues: {
      file: null,
    },
    resolver: zodResolver(FormSchema),
    reValidateMode: "onChange",
  });

  function handleFiles(file: File) {
    if (file) {
      setFileInfo({ name: file.name, type: file.type, size: file.size });
    }
  }
  function closeModal() {
    setStep(1);
    clearTeachers();
  }
  return (
    <DialogContent
      showCloseButton={false}
      className={"bg-transparent gap-4 p-0 border-none shadow-none w-full max-w-[700px] max-h-[95vh] overflow-y-auto"}
    >
      <div className="flex justify-end ">
        <DialogCloseX />
      </div>
      <div className="bg-white rounded-lg px-8 py-12">
        <div className="">
          <div className="flex gap-4">
            <StepControl />
            <div className="">
              <DialogTitle className="font-bold text-lg text-black mb-1 leading-[24.3px]">Add teachers</DialogTitle>
              <DialogDescription className="font-medium text-grey-500 text-sm leading-[18.9px]">Upload CSV/XLS</DialogDescription>
            </div>
          </div>
          <hr className="mt-4 mb-6" />
        </div>
        <div>
          <UserFileUpload form={form} fileInfo={fileInfo} handleFiles={handleFiles} setFileInfo={setFileInfo} />
        </div>
        <div className="flex justify-end gap-[10px] mt-6">
          <DialogCloseButton />
          {fileInfo?.type && (
            <Button
              onClick={() => setStep(3)}
              className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
            >
              Extract Data
            </Button>
          )}
        </div>
      </div>
    </DialogContent>
  );
};

export default TeachersFileUpload;
