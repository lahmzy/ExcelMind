import FileUpload from "@/components/form/FileUpload";
import FormButton from "@/components/form/FormButton";
import Modal from "@/components/modal/Modal";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import useFileUpload from "@/hooks/useFileUpload";
import { DocumentUpload } from "iconsax-react";
import React, { useState } from "react";
import { useFormContext, UseFormReturn } from "react-hook-form";
import { toast } from "sonner";
import { QuestionFormType } from "./CreateAssignmentStepTwo";

interface Props {
  form: UseFormReturn<QuestionFormType, any, undefined>;
}
const QuestionFile = ({ form }: Props) => {
  const [open, setOpen] = useState(false);
  const { initiateFileUpload, loading: isFileUploading } = useFileUpload();
  const file = form.watch("medialFile");

  async function handleUpload(e: React.MouseEvent<HTMLButtonElement>) {
    if (file) {
      const result = await initiateFileUpload(file);
      if (result) {
        form.setValue("mediaUrl", result);
        const mediaType = file.type.split("/")[0].toUpperCase() as "AUDIO" | "DOCUMENT" | "IMAGE" | "VIDEO";
        if (["IMAGE", "VIDEO", "AUDIO", "APPLICATION"].includes(mediaType)) {
          form.setValue("mediaType", mediaType);
          setOpen(false);
        } else {
          toast.error("Unsupported media type. upload supported formats");
          console.error("Unsupported media type");
        }
      }
    }
  }
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          type="button"
          className="text-grey-500 text-xs h-auto rounded-full border-[0.5px] border-grey-400 p-2 bg-transparent"
        >
          <DocumentUpload size={16} color="#566676" /> Add media
        </Button>
      </AlertDialogTrigger>
      <AlertDialogOverlay className="bg-[#0000]/40">
        <AlertDialogContent className=" lg:w-full max-w-[700px]">
          <AlertDialogHeader>
            <AlertDialogTitle className="sr-only">Add Media</AlertDialogTitle>
          </AlertDialogHeader>
          <FileUpload
            control={form.control}
            name="medialFile"
            maxSize={32}
            supportedFilesLabel="Supported formats: jpeg, png, mp4"
            accept="*/*"
          />
          <AlertDialogFooter>
            <AlertDialogCancel className=" h-auto border-none text-grey-500 font-medium text-sm tracking-[0%] rounded-[5px] py-[15.5px] px-4 ">
              Cancel
            </AlertDialogCancel>
            <FormButton
              type="button"
              onClick={handleUpload}
              className="w-fit  bg-transparent text-[#094989] h-auto border border-grey-200 py-[15.5px] px-4"
              isLoading={isFileUploading}
            >
              Upload
            </FormButton>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialogOverlay>
    </AlertDialog>
  );
};

export default QuestionFile;
