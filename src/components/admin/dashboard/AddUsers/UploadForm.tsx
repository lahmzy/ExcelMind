import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const UploadForm = ({ form, handleFiles }: { form: ReturnType<typeof useForm>; handleFiles: (files: File) => void }) => {
  const [dragging, setDragging] = useState(false);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];

    const fileType = file.name.split(".").pop()?.toLowerCase();
    if (!["csv", "xlsx", "xls"].includes(fileType || "")) {
      toast.error("Invalid file type. Please upload a CSV or an Excel file");
      return;
    }

    handleFiles(file);
  };

  function handleDragLeave() {
    setDragging(false);
  }

  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(true);
  }

  const fileRef = form.register("file");

  return (
    <>
      <div
        id="upload users"
        onDrag={handleDrop}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        className={cn(
          "border-2 border-dashed rounded-[3.79px]  border-[#0000EE] text-center grid place-items-center ",
          dragging && "border-active"
        )}
      >
        <div className="relative flex size-full cursor-pointer items-center px-12 py-8">
          <Input
            id="file"
            type="file"
            multiple
            {...fileRef}
            accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
            onChange={(e) => {
              if (e.target.files) {
                handleFiles(e.target.files[0]);
              }
            }}
            className="absolute inset-0 size-full opacity-0 "
            // wrapperClassName="size-full absolute inset-0 opacity-0"
          />
          <div className="flex w-full flex-col items-center">
            <Image src="/icons/uploadIcon.svg" width={20} height={20} alt="cloud upload icon" />
            <p className="mt-3 text-center text-black text-base">
              Drag & drop or <span className="text-[#0000EE] font-semibold">Choose file</span> to upload
            </p>
            <p className="mt-2 text-center text-xs text-grey-500">Supported formats: XLS, XLSX</p>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <p className="text-xs text-grey-500">Maximum size: 32MB</p>
      </div>
    </>
  );
};

export default UploadForm;
