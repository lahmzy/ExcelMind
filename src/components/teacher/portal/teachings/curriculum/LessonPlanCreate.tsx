"use client";

import FileUpload from "@/components/form/FileUpload";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useTeacherCurrentAcademicSession } from "@/hooks/graphql/queries/teacher/useAcademicSession";
import { useTeacherClassLevels } from "@/hooks/graphql/queries/teacher/useTeacherClassLevels";
import { useTeacherGetAllSubjects } from "@/hooks/graphql/queries/teacher/useTeacherGetAllSubjects";
import useFileUpload from "@/hooks/useFileUpload";
import { cn, formatFileSize } from "@/lib/utils";
import { CloseCircle, Document, DocumentText, Link1, Link2, PresentionChart } from "iconsax-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  classId: z.string(),
  curriculumId: z.string(),
  fileName: z.string().optional(),
  fileSize: z.string(),
  fileType: z.string().optional(),
  fileUrl: z.string().optional(),
  notes: z.string().optional(),
  subjectId: z.string(),
  termId: z.string(),
  title: z.string(),
  weekNumber: z.string(),
  file: typeof window === "undefined" ? z.any() : z.union([z.instanceof(File), z.null()]).optional(),
  link_url: z.string(),
});

type FormType = z.infer<typeof FormSchema>;

const LessonPlanCreate = () => {
  const [open, setOpen] = useState(false);

  const { academicYear, isLoading: isAcademicYearLoading } = useTeacherCurrentAcademicSession();

  const form = useForm<FormType>({});

  const { loading, initiateFileUpload } = useFileUpload();

  const selectedClass = form.watch("classId");

  const { classLevels, isLoading } = useTeacherClassLevels();
  const { subjects, isLoading: isSubjectsLoading } = useTeacherGetAllSubjects(selectedClass);

  const classList = classLevels?.map((cls) => ({
    label: cls.className,
    value: cls.id,
  }));

  const subjectsList = subjects.map((subject) => ({
    label: subject.subjectName,
    value: subject.id,
  }));

  // const attachments = form.watch("");
  const file = form.watch("file");

  async function handleClick() {
    if (file) {
      const response = await initiateFileUpload(file);
      // if (response) {
      //   const attachments = form.getValues("attachments");

      //   form.setValue("attachments", [
      //     ...attachments,
      //     {
      //       link: response,
      //       name: file.name,
      //       size: file.size,
      //       type: file.type,
      //     },
      //   ]);
      // }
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
        <Button className="bg-primary-blue-300 text-white p-2 h-auto text-[10.794px]">Create New Lesson Plan</Button>
      </DialogTrigger>
      <DialogContent className="max-w-[762px] lg:w-full h-[95%] overflow-y-scroll">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <DialogTitle className="text-2xl font-medium text-[#1A1A1A]">Create New Lesson Plan</DialogTitle>
              <p className="text-base font-normal text-[#1A1A1A]">Fill in the details to create a new lesson plan</p>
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
                name="curriculumId"
                label="Curriculum Title"
                placeholder="Enter Curriculum Title"
              />
              <div className="grid sm:grid-cols-2 gap-2.5">
                <SelectField control={form.control} name="classId" label="Class" placeholder="Select Class" options={[]} />
                <SelectField control={form.control} name="subjectId" label="Subject" placeholder="Select Subject" options={[]} />
                <SelectField control={form.control} name="termId" label="Term" placeholder="Select Term" options={[]} />
                <SelectField control={form.control} name="weekNumber" label="Week" placeholder="Select Week" options={[]} />
              </div>

              {/* {attachments.map((item, index) => (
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
              ))} */}
              <div className="space-y-3">
                <FileUpload
                  control={form.control}
                  name="file"
                  accept="*/*"
                  supportedFilesLabel="Supported formats: jpeg, png, mp4"
                />
                {/* <p className="text-xs text-grey-500 tracking-[0%]">Maximum size: 5MB</p> */}
              </div>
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
export default LessonPlanCreate;
