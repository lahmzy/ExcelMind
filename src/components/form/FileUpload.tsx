"use client";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { ImageIcon, X } from "lucide-react";
import Image from "next/image";
import React, { useCallback, useEffect, useState } from "react";
import { Control, ControllerRenderProps, FieldValues, Path } from "react-hook-form";

interface FileUploadProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  control: Control<T>;
  className?: string;
  accept?: string;
  maxSize?: number; // in MB
  onFileSelect?: (file: File | null) => void;
  supportedFilesLabel?: string;
  initialImage?: string | null;
}

const FileUpload = <T extends FieldValues>({
  name,
  label,
  control,
  className,
  accept = "image/jpeg,image/jpg,image/png",
  maxSize = 5, // 5MB default
  onFileSelect,
  supportedFilesLabel = "jpg, jpeg, png files supported",
  initialImage,
}: FileUploadProps<T>) => {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(initialImage || null);
  const [fileName, setFileName] = useState<string | null>(null);

  useEffect(() => {
    if (initialImage) {
      setPreview(initialImage);
    }
  }, [initialImage]);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const validateFile = (file: File): string | null => {
    // Check file type
    if (!accept.split(",").some((type) => file.type === type)) {
      return "File type not supported";
    }

    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      return `File size should be less than ${maxSize}MB`;
    }

    return null;
  };

  const handleFile = useCallback(
    (file: File | null, field: ControllerRenderProps<T, Path<T>>) => {
      if (!file) {
        field.onChange(null);
        setPreview(null);
        setFileName(null);
        onFileSelect?.(null);
        return;
      }

      if (accept !== "*/*") {
        const error = validateFile(file);
        if (error) {
          field.onChange(null);
          setPreview(null);
          setFileName(null);
          onFileSelect?.(null);
          return;
        }
      }

      // Create preview for images
      const reader = new FileReader();
      reader.onloadend = () => {
        if (file.type.includes("image")) {
          setPreview(reader.result as string);
        }
      };
      reader.readAsDataURL(file);

      setFileName(file.name);
      field.onChange(file);
      onFileSelect?.(file);
    },

    [accept, maxSize, onFileSelect, preview],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent, field: ControllerRenderProps<T, Path<T>>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      handleFile(file, field);
    },
    [handleFile],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, field: ControllerRenderProps<T, Path<T>>) => {
      const file = e.target.files?.[0] || null;
      handleFile(file, field);
    },
    [handleFile],
  );

  const handleRemove = useCallback(
    (field: ControllerRenderProps<T, Path<T>>) => {
      handleFile(null, field);
    },
    [handleFile],
  );

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel className="mb-2 font-medium text-xs lg:text-base text-gray-500">{label}</FormLabel>}
          <FormControl>
            <div className="relative">
              <div
                className={cn(
                  "border-2 border-dashed rounded-lg transition-colors",
                  isDragging ? "border-blue-500 bg-blue-50" : "border-gray-200",
                  className,
                )}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, field)}
              >
                <label className="flex flex-col items-center justify-center gap-2 p-6 cursor-pointer">
                  <input
                    type="file"
                    className="hidden"
                    accept={accept}
                    onChange={(e) => handleChange(e, field)}
                    onClick={(e) => {
                      const input = e.target as HTMLInputElement;
                      input.value = "";
                    }}
                  />
                  {preview ? (
                    <div className="relative ">
                      <Image
                        src={preview}
                        alt="Preview"
                        className="w-full h-full object-contain max-w-full rounded-md aspect-[16/9]"
                        width={1000}
                        height={1000}
                      />

                      <button
                        type="button"
                        onClick={() => handleRemove(field)}
                        className="absolute -top-2 -right-2 p-1 rounded-full bg-red-500 text-white hover:bg-red-600"
                      >
                        <X className="h-3 w-3 z-20" />
                      </button>
                    </div>
                  ) : (
                    <ImageIcon className="h-8 w-8 text-gray-400" />
                  )}

                  {!preview && (
                    <>
                      <p className="text-sm text-gray-500">
                        Drag & drop or <span className="text-blue-500 hover:underline">Choose file</span> to upload
                      </p>
                      <p className="text-xs text-gray-400">{supportedFilesLabel}</p>
                    </>
                  )}

                    {fileName && field.value && <p className="text-sm text-gray-600 mt-2">{fileName}</p>}
                </label>
              </div>
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FileUpload;
