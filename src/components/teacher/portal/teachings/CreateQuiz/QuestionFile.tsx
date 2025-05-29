import FileUpload from "@/components/form/FileUpload";
import FormButton from "@/components/form/FormButton";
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
import useFileUpload from "@/hooks/useFileUpload";
import { DocumentUpload } from "iconsax-react";
import React, { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { toast } from "sonner";
import { QuizQuestionFormType } from "./CreateQuizStepTwo";

interface Props {
  form: UseFormReturn<QuizQuestionFormType, any, undefined>;
}

const QuestionFile = ({ form }: Props) => {
  const [open, setOpen] = useState(false);
  const { initiateFileUpload, loading: isFileUploading } = useFileUpload();
  const file = form.watch("medialFile");

  async function handleUpload(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    if (file) {
      try {
        const result = await initiateFileUpload(file);
        if (result) {
          form.setValue("mediaUrl", result);
          
          // Extract the MIME type prefix
          const mimeTypePrefix = file.type.split("/")[0].toUpperCase();
          
          // Convert MIME type to valid media type
          let mediaType: "AUDIO" | "DOCUMENT" | "IMAGE" | "VIDEO";
          
          if (mimeTypePrefix === "IMAGE") {
            mediaType = "IMAGE";
          } else if (mimeTypePrefix === "VIDEO") {
            mediaType = "VIDEO";
          } else if (mimeTypePrefix === "AUDIO") {
            mediaType = "AUDIO";
          } else if (mimeTypePrefix === "APPLICATION") {
            mediaType = "DOCUMENT";
          } else {
            toast.error("Unsupported media type. Upload supported formats");
            console.error("Unsupported media type");
            return;
          }
          
          form.setValue("mediaType", mediaType);
          setOpen(false);
        }
      } catch (error: any) {
        toast.error(error.message || "Error uploading file");
      }
    } else {
      toast.error("Please select a file first");
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button className="shadow-none bg-transparent text-gray-500 font-medium text-sm border border-[#CDDBEA] hover:bg-white hover:text-[#566676]">
          <DocumentUpload size={16} className="mr-2" />
          Attach media
        </Button>
      </AlertDialogTrigger>
      <AlertDialogOverlay className="bg-black/20" />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Upload File</AlertDialogTitle>
        </AlertDialogHeader>
        <div className="my-4">
          <input
            type="file"
            accept="image/*,video/*,audio/*,application/pdf"
            onChange={(e) => {
              const selectedFile = e.target.files?.[0];
              if (selectedFile) {
                form.setValue("medialFile", selectedFile);
              }
            }}
            className="w-full p-2 border border-gray-300 rounded"
          />
          <small className="text-[10px] mt-1 block text-[#6B7280]">
            Supported formats: PNG, JPG, MP4, PDF, MP3 (Max size: 5MB)
          </small>
        </div>
        <AlertDialogFooter className="flex items-center justify-end w-full gap-3">
          <AlertDialogCancel asChild>
            <Button type="button" variant="outline" className="border-[#9BA6B0]">
              Cancel
            </Button>
          </AlertDialogCancel>

          <FormButton isLoading={isFileUploading} onClick={handleUpload}>
            Upload
          </FormButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default QuestionFile;
