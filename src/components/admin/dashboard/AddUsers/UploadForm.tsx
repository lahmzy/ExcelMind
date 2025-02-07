import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const UploadForm = ({ form, handleFiles }: { form: ReturnType<typeof useForm>; handleFiles: (files: File) => void }) => {
  const [dragging, setDragging] = useState(false);

  function handleDragEnter(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    setDragging(true);
  }
  
  function handleDragLeave(e:React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
  }


  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);

    const file = e.dataTransfer.files[0];
    const fileType = file.name.split(".").pop()?.toLowerCase();
    if (!["csv", "xlsx", "xls"].includes(fileType || "")) {
      toast.error("Invalid file type. Please upload a CSV or an Excel file");
      return;
    }

    handleFiles(file);
  };

  const fileRef = form.register("file");

  return (
    <>
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`
          min-h-[139px] 
          rounded-lg 
          border-2 
          border-dashed 
          p-8
          flex 
          flex-col 
          items-center 
          justify-center
          transition-colors
          cursor-pointer
          ${dragging ? "border-[#0000EE] bg-blue-50" : "border-gray-300 bg-white"}
        `}
      >
        <div className="text-center">
          {dragging ? (
            <p>Drop files here</p>
          ) : (
            <div className="mt-3 inline-flex items-center gap-1 text-center text-black text-base">
              Drag &amp; drop or
              <div className="relative flex cursor-pointer items-center">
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
                  <Button variant="link" className="text-[#0000EE] p-0 h-auto font-semibold">
                    Choose file
                  </Button>
                </div>
              </div>
              to upload
            </div>
          )}
          <p className="mt-2 text-center text-xs text-grey-500">Supported formats: XLS, XLSX</p>
        </div>
      </div>
      <div className="mt-3">
        <p className="text-xs text-grey-500">Maximum size: 5MB</p>
      </div>
    </>
  );
};

export default UploadForm;
