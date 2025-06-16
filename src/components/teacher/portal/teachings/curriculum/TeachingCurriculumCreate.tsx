"use client";

import FileUpload from "@/components/form/FileUpload";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import useFileUpload from "@/hooks/useFileUpload";
import { cn, formatFileSize } from "@/lib/utils";
import { CloseCircle, Document, DocumentText, Link1, Link2, PresentionChart } from "iconsax-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  curriculumTitle: z.string(),
  description: z.string(),
  attachments: z.array(
    z.object({
      name: z.string(),
      size: z.number().optional(),
      link: z.string(),
      type: z.string(),
    }),
  ),
  file: typeof window === "undefined" ? z.any() : z.union([z.instanceof(File), z.null()]).optional(),
  link_url: z.string(),
});

type FormType = z.infer<typeof FormSchema>;

const TeachingCurriculumCreate = () => {
  const [open, setOpen] = useState(false);

  const form = useForm<FormType>({
    defaultValues: {
      curriculumTitle: "",
      description: "",
      attachments: [],
    },
  });

  const { loading, initiateFileUpload } = useFileUpload();
  const attachments = form.watch("attachments");
  const file = form.watch("file");

  async function handleClick() {
    if (file) {
      const response = await initiateFileUpload(file);
      if (response) {
        const attachments = form.getValues("attachments");

        form.setValue("attachments", [
          ...attachments,
          {
            link: response,
            name: file.name,
            size: file.size,
            type: file.type,
          },
        ]);
      }
    }
  }

  function generateIcon(fileType: string) {
    switch (fileType) {
      case "link":
        return <Link1 size={24} color="#FFF" />;
      case "ppt":
        return <PresentionChart size={24} color="#FFF" />;
      case "docx":
        return <Document size={24} color="#FFF" />;
      default:
        return <DocumentText size={24} color="#FFF" />;
    }
  }

  function generateBgColor(fileType: string) {
    switch (fileType) {
      case "link":
        return "bg-accent-orange-200";
      case "ppt":
        return "bg-warning-yellow";
      case "docx":
        return "bg-primary-blue-200";
      default:
        return "bg-primary-teal-300";
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary-blue-300 text-white p-2 h-auto text-[10.794px]">Upload New Curriculum</Button>
      </DialogTrigger>
      <DialogContent className="max-w-[762px] lg:w-full h-[95%] overflow-y-scroll">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <DialogTitle className="text-2xl font-medium text-[#1A1A1A]">Upload Curriculum</DialogTitle>
              <p className="text-base font-normal text-[#1A1A1A]">Upload your subject-specific curriculum for approval.</p>
            </div>
            
            <Button variant="ghost" onClick={() => setOpen(false)}>
              <CloseCircle size={24} color="#292D32" />
            </Button>
          </div>
        </DialogHeader>
        <hr />
        <Form {...form}>
          <form>
            <div className="space-y-6">
              <InputField
                control={form.control}
                name="curriculumTitle"
                label="Curriculum Title"
                placeholder="Enter Curriculum Title"
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-medium text-xs lg:text-sm text-grey-500 mb-2">Description</FormLabel>
                    <FormControl>
                      <Textarea {...field} className="" rows={5} placeholder="Enter Brief Description" />
                    </FormControl>
                  </FormItem>
                )}
              />
              {attachments.map((item, index) => (
                <div key={index} className="border-[0.5px] border-grey-300 rounded-[8px] p-2 flex gap-3 bg-white">
                  <div className={cn("size-8 rounded p-1", generateBgColor(item.type))}>{generateIcon(item.type)}</div>
                  <div className="flex-1">
                    <p className="font-medium text-xs tracking-[0%] text-black">{item.name}</p>
                    {item.type === "link" ? (
                      <p className="line-clamp-1 font-medium text-[10px] sm:max-w-[200px] text-grey-400 tracking-[0%]">
                        {item.link}
                      </p>
                    ) : (
                      <div className="flex items-center gap-1">
                        <p className="uppercase font-medium text-grey-400 text-[10px] tracking-[0%]">
                          {formatFileSize(item.size || 0)}
                        </p>
                        <div className="size-1 rounded-full bg-[#000]"></div>
                        <p className="uppercase font-medium text-grey-400 text-[10px] tracking-[0%]">{item.type}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div className="space-y-3">
                <FileUpload
                  control={form.control}
                  name="file"
                  accept="*/*"
                  supportedFilesLabel="Supported formats: jpeg, png, mp4"
                />
                {/* <p className="text-xs text-grey-500 tracking-[0%]">Maximum size: 5MB</p> */}
              </div>
              <FormField
                control={form.control}
                name="link_url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-medium text-xs lg:text-sm text-grey-500 mb-2">Link URL</FormLabel>
                    <FormControl>
                      <div className="flex border border-grey-200 rounded-lg">
                        <div className="h-14 p-4 flex bg-[#EDF8FF] items-center justify-center">
                          <Link2 size={24} color="#566676" />
                        </div>
                        <Input
                          className="h-14 border-none outline-none focus:border-none focus:outline-none focus-visible:outline-none focus-visible:border-none font-medium text-base placeholder:font-medium "
                          placeholder="Send a reply"
                        />
                      </div>
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-end mt-[46px]">
              <FormButton className="w-fit text-sm font-medium h-auto py-2.5">Submit For Approval</FormButton>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
export default TeachingCurriculumCreate;
