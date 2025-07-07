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
import { TEACHER_UPDATE_CURRICULUM } from "@/hooks/graphql/mutations/teacher/teachings/curriculum";
import { useTeacherCurrentAcademicSession } from "@/hooks/graphql/queries/teacher/useAcademicSession";
import { useTeacherClassLevels } from "@/hooks/graphql/queries/teacher/useTeacherClassLevels";
import { Curriculum, GET_TEACHER_CURRICULUM } from "@/hooks/graphql/queries/teacher/useTeacherCurriculum";
import { useTeacherGetAllSubjects } from "@/hooks/graphql/queries/teacher/useTeacherGetAllSubjects";
import useFileUpload from "@/hooks/useFileUpload";
import useUserInfo from "@/hooks/useUserInfo";
import { cn, formatFileSize } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { CloseCircle, Document, DocumentText, Edit2, Link1, Link2, PresentionChart } from "iconsax-react";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  title: z.string(),
  classLevel: z.string(),
  description: z.string(),
  resources: z.array(
    z.object({
      fileName: z.string().optional(),
      title: z.string(),
      fileSize: z.number().optional(),
      fileType: z.string().optional(),
      url: z.string(),
      type: z.enum(["FILE", "LINK"]),
    }),
  ),
  subjectId: z.string(),
  file: typeof window === "undefined" ? z.any() : z.union([z.instanceof(File), z.null()]).optional(),
  link_url: z.string(),
});

type FormType = z.infer<typeof FormSchema>;

const TeachingCurriculumEdit = ({
  academicSession,
  classLevel,
  description,
  resources: fileResources,
  subject,
  id,
  title,
}: Omit<Curriculum, "comments" | "approvedBy" | "approvedAt" | "status" | "createdBy" | "created_at" | "updated_at">) => {
  const [open, setOpen] = useState(false);
  const user = useUserInfo();
  const { academicYear, isLoading: isAcademicYearLoading } = useTeacherCurrentAcademicSession();

  const form = useForm<FormType>({
    defaultValues: {
      title: "",
      description: "",
      resources: [],
    },
    resolver: zodResolver(FormSchema),
  });

  const selectedClass = form.watch("classLevel");

  const { classLevels, isLoading } = useTeacherClassLevels();
  const { subjects, isLoading: isSubjectsLoading } = useTeacherGetAllSubjects(selectedClass);

  const classList = classLevels?.map((cls) => ({
    label: cls.className,
    value: cls.id,
  }));

  const subjectsList = subjects.map((subject) => ({
    label: subject?.subjectName || "",
    value: subject.id,
  }));

  useEffect(() => {
    if (id) {
      form.reset({
        title: title,
        classLevel: classLevel,
        description,
        subjectId: subject?.id,
        resources: fileResources
          .filter((item) => item.type !== "LINK")
          ?.map((res) => ({
            url: res.url,
            fileName: res.fileName,
            title: res.title,
            fileSize: Number(res.fileSize),
            fileType: res.fileType,
            type: res.type as "LINK" | "FILE",
          })),
      });
    }
  }, [id, subject]);

  const { loading: isFileLoading, initiateFileUpload } = useFileUpload();

  const resources = form.watch("resources");

  const file = form.watch("file");

  async function handleUpload() {
    if (file) {
      const response = await initiateFileUpload(file);
      if (response) {
        const resources = form.getValues("resources");

        form.setValue("resources", [
          ...resources,
          {
            url: response,
            fileName: file.name,
            title: file.name,
            fileSize: file.size,
            fileType: file.type,
            type: "FILE",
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

  const [editCurriculum, { loading }] = useMutation(TEACHER_UPDATE_CURRICULUM, {
    onCompleted: (res) => {
      if (res?.teacher_updateCurriculum.status !== "success") {
        toast.error(res?.teacher_updateCurriculum.message);
        return;
      }
      toast.success(res?.teacher_updateCurriculum.message);
      form.reset({
        classLevel: "",
        description: "",
        file: null,
        link_url: "",
        resources: [],
        subjectId: "",
        title: "",
      });
      setOpen(false);
    },
    onError: (err) => toast.error(err.message),
    refetchQueries: [
      {
        query: GET_TEACHER_CURRICULUM,
        variables: {
          filters: {
            teacherId: user?.userId,
          },
        },
      },
    ],
  });

  function handleSubmit(val: FormType) {
    const link = val.link_url;
    const payload = {
      academicSessionId: academicSession.id,
      classLevel: val.classLevel,
      description: val.description,
      resources: val.resources,
      subjectId: val.subjectId,
      title: val.title,
    };
    if (link) {
      const resources = [...val.resources];
      const linkResource = {
        title: "Link",
        url: link,
        type: "LINK" as "FILE" | "LINK",
      };
      resources.push(linkResource);
      payload.resources = resources;
    }

    console.log({ payload });
    // mutate
    editCurriculum({
      variables: {
        teacherUpdateCurriculumId: id,
        input: payload,
      },
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary-blue-300 text-white p-2 h-auto text-[10.794px]">
          <Edit2 size={14.392} color="#FFF" /> Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[762px] lg:w-full max-h-[95%] overflow-y-scroll">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <DialogTitle className="text-2xl font-medium text-[#1A1A1A]">Edit Curriculum</DialogTitle>
              <p className="text-base font-normal text-[#1A1A1A]">Upload your subject-specific curriculum for approval.</p>
            </div>

            <Button variant="ghost" onClick={() => setOpen(false)}>
              <CloseCircle size={24} color="#292D32" />
            </Button>
          </div>
        </DialogHeader>
        <hr />
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)}>
            <div className="space-y-6">
              <InputField
                control={form.control}
                name="title"
                label="Curriculum Title"
                placeholder="Enter Curriculum Title"
                className="py-3 lg:py-4"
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
              <div className="grid sm grid-cols-2 gap-6">
                {isLoading ? (
                  <Loader2 className="animate-spin" size={14} />
                ) : (
                  <SelectField
                    control={form.control}
                    name="classLevel"
                    label="Class"
                    placeholder="Select Class"
                    className="py-3 lg:py-4"
                    options={classList || []}
                  />
                )}
                <SelectField
                  control={form.control}
                  name="subjectId"
                  label="Subject"
                  placeholder="Select Subject"
                  className="py-3 lg:py-4"
                  options={subjectsList || []}
                />
              </div>
              {resources.map((item, index) => (
                <div key={index} className="border-[0.5px] border-grey-300 rounded-[8px] p-2 flex gap-3 bg-white">
                  <div className={cn("size-8 rounded p-1", generateBgColor(item.type))}>{generateIcon(item.type)}</div>
                  <div className="flex-1">
                    <p className="font-medium text-xs tracking-[0%] text-black">{item.fileName}</p>
                    {item.type === "LINK" ? (
                      <p className="line-clamp-1 font-medium text-[10px] sm:max-w-[200px] text-grey-400 tracking-[0%]">
                        {item.url}
                      </p>
                    ) : (
                      <div className="flex items-center gap-1">
                        <p className="uppercase font-medium text-grey-400 text-[10px] tracking-[0%]">
                          {formatFileSize(item.fileSize || 0)}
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
                  accept="application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  supportedFilesLabel="Supported formats: PDF, DOCX, PPTX (Max 10MB)"
                />
                {file && (
                  <div className="flex justify-end">
                    <Button
                      disabled={isFileLoading}
                      className="h-auto bg-primary-blue-300 text-white font-medium text-sm"
                      onClick={handleUpload}
                    >
                      Upload
                    </Button>
                  </div>
                )}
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
                        <div className="h-auto lg:h-14 p-3 lg:p-4 flex bg-[#EDF8FF] items-center justify-center">
                          <Link2 size={24} color="#566676" />
                        </div>
                        <Input
                          {...field}
                          value={field.value}
                          onChange={field.onChange}
                          className="h-auto p-3 lg:p-4 lg:h-14 border-none outline-none focus:border-none focus:outline-none focus-visible:outline-none focus-visible:border-none font-medium text-base placeholder:font-medium "
                          placeholder="Send a reply"
                        />
                      </div>
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-end mt-[46px]">
              <FormButton isLoading={loading} className="w-fit text-sm font-medium h-auto py-2.5">
                Submit For Approval
              </FormButton>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
export default TeachingCurriculumEdit;
