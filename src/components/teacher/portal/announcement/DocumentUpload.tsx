"use client";
import FileUpload from "@/components/form/FileUpload";
import FormButton from "@/components/form/FormButton";
import { Dialog, DialogContent, DialogFooter, DialogOverlay, DialogTrigger } from "@/components/ui/dialog";
import useFileUpload from "@/hooks/useFileUpload";
import { DocumentUpload } from "iconsax-react";
import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { FormType } from "../../../shared/CreateAnnouncement";

const DocUpload = () => {
  const [open, setOpen] = useState(false);
  const form = useFormContext<FormType>();
  const { loading, initiateFileUpload } = useFileUpload();
  const file = form.watch("file");

  async function handleClick() {
    if (file) {
      const response = await initiateFileUpload(file);
      if (response) {
        const attachments = form.getValues("attachmentUrls");

        form.setValue("attachmentUrls", [
          ...attachments,
          {
            link: response,
            name: file.name,
            size: file.size,
            type: file.type,
          },
        ]);
        setOpen(false);
      }
    }
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="size-12 rounded-full bg-[#FBFDFE] border-[0.5px] border-grey-300 flex justify-center items-center ">
        <DocumentUpload size={24} color="#094989" />
      </DialogTrigger>
      <DialogOverlay style={{ zIndex: 1000 }}>
        <DialogContent className="max-w-[763px] rounded-lg lg:w-full" style={{ zIndex: 1500 }}>
          <div className="space-y-3">
            <FileUpload control={form.control} name="file" accept="*/*" supportedFilesLabel="Supported formats: jpeg, png, mp4" />
            <p className="text-xs text-grey-500 tracking-[0%]">Maximum size: 5MB</p>
          </div>
          <DialogFooter>
            <FormButton isLoading={loading} onClick={handleClick} type="button" className="w-fit">
              Upload
            </FormButton>
          </DialogFooter>
        </DialogContent>
      </DialogOverlay>
    </Dialog>
  );
};

export default DocUpload;
