"use client";

import FileUpload from "@/components/form/FileUpload";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { TEACHER_CREATE_LESSON_PLAN, TEACHER_UPDATE_LESSON_PLAN } from "@/hooks/graphql/mutations/teacher/teachings/curriculum";
import { useTeacherClassLevels } from "@/hooks/graphql/queries/teacher/useTeacherClassLevels";
import { useTeacherCurriculum } from "@/hooks/graphql/queries/teacher/useTeacherCurriculum";
import { useTeacherGetAllSubjects } from "@/hooks/graphql/queries/teacher/useTeacherGetAllSubjects";
import { GET_TEACHER_LESSON_PLANS, LessonPlanData } from "@/hooks/graphql/queries/teacher/useTeacherLessonPlans";
import { useTeacherTerms } from "@/hooks/graphql/queries/teacher/useTeacherTerms";
import useFileUpload from "@/hooks/useFileUpload";
import useUserInfo from "@/hooks/useUserInfo";
import { cn, formatFileSize } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { CloseCircle, Document, DocumentText, Edit2, Link1, PresentionChart } from "iconsax-react";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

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

const FormSchema = z.object({
  classId: z.string(),
  curriculumId: z.string(),
  fileName: z.string().optional(),
  fileSize: z.number().int().optional(),
  fileType: z.string().optional(),
  fileUrl: z.string().optional(),
  notes: z.string().optional(),
  subjectId: z.string(),
  termId: z.string(),
  title: z.string(),
  weekNumber: z
    .union([z.string(), z.number()])
    .transform((val) => (typeof val === "string" ? parseInt(val, 10) : val))
    .refine((val) => Number.isInteger(val), { message: "Must be an integer" })
    .optional(),
  file: typeof window === "undefined" ? z.any() : z.union([z.instanceof(File), z.null()]).optional(),
});

type FormType = z.infer<typeof FormSchema>;

const LessonPlanEdit = ({
  class: classInfo,
  curriculum,
  fileName,
  id,
  fileSize,
  fileType,
  fileUrl,
  subject,
  term,
  title,
  weekNumber,
}: Omit<
  LessonPlanData,
  | "createdBy"
  | "created_at"
  | "approvedAt"
  | "approvedBy"
  | "comments"
  | "evaluationMethods"
  | "instructionalMaterials"
  | "objectives"
  | "updated_at"
>) => {
  const [open, setOpen] = useState(false);

  const user = useUserInfo();
  const { data, isLoading: isCurriculumLoading } = useTeacherCurriculum({ teacherId: user?.userId });

  const { terms, isLoading } = useTeacherTerms();

  const form = useForm<FormType>({
    defaultValues: {
      classId: "",
      curriculumId: "",
      fileName: "",
      fileSize: 0,
      fileType: "",
      fileUrl: "",
      notes: "",
      subjectId: "",
      termId: "",
      title: "",
      file: null,
    },
    resolver: zodResolver(FormSchema),
  });

  console.log({ classInfo });
  const { loading: isFileLoading, initiateFileUpload } = useFileUpload();

  const selectedClass = form.watch("classId");

  const { classLevels, isLoading: isClassLevelsLoading } = useTeacherClassLevels();

  const { subjects, isLoading: isSubjectsLoading } = useTeacherGetAllSubjects(selectedClass);

  const classList = classLevels?.map((cls) => ({
    label: cls.className,
    value: cls.id,
  }));

  const subjectsList = subjects?.map((subject) => ({
    label: subject?.subjectName || "",
    value: subject?.id || "",
  }));

  const termList = terms?.map((item) => ({
    label: item?.name || "",
    value: item?.id || "",
  }));

  const curriculumList = data?.map((item) => ({
    label: item?.subject?.subjectName || "",
    value: item?.id || "",
  }));

  const file = form.watch("file");

  useEffect(() => {
    if (id) {
      form.reset({
        classId: classInfo?.id || "",
        curriculumId: curriculum?.id || "",
        fileName: fileName || "",
        fileSize: fileSize || 0,
        fileType: fileType || "",
        fileUrl: fileUrl || "",
        notes: "",
        subjectId: subject?.id || "",
        termId: term?.id || "",
        title: title || "",
        weekNumber: weekNumber || 1,
        file: null,
      });
    }
  }, [id]);

  async function handleUpload() {
    if (file) {
      const response = await initiateFileUpload(file);
      if (response) {
        form.setValue("fileName", file.name);
        form.setValue("fileSize", file.size);
        form.setValue("fileType", file.type);
        form.setValue("fileUrl", response);
      }
    }
  }

  const [editLessonPlan, { loading }] = useMutation(TEACHER_UPDATE_LESSON_PLAN, {
    onCompleted: (res) => {
      if (res?.teacher_updateLessonPlan.status !== "success") {
        toast.error(res?.teacher_updateLessonPlan.message);
        return;
      }
      toast.success(res?.teacher_updateLessonPlan.message);
      form.reset({});
      setOpen(false);
    },
    onError: (err) => toast.error(err.message),
    refetchQueries: [
      {
        query: GET_TEACHER_LESSON_PLANS,
        variables: {
          filters: {
            teacherId: user?.userId,
          },
        },
      },
    ],
  });

  console.log(form.getValues());

  function handleSubmit(val: FormType) {
    console.log(val);

    const payload = {
      classId: val.classId,
      curriculumId: val.curriculumId,
      fileName: val.fileName,
      fileSize: val.fileSize,
      fileType: val.fileType,
      fileUrl: val.fileUrl,
      notes: val.notes,
      subjectId: val.subjectId,
      termId: val.termId,
      title: val.title,
      weekNumber: Number(val.weekNumber),
    };

    console.log({ payload });
    if (!id) {
      toast.error("Lesson Plan ID is required for editing.");
      return;
    }
    editLessonPlan({
      variables: {
        teacherUpdateLessonPlanId: id,
        input: payload,
      },
    });
  }

  const currentFileUrl = form.watch("fileUrl");
  const currentFileName = form.watch("fileName");
  const currentFileSize = form.watch("fileSize");
  const currentFileType = form.watch("fileType");

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary-blue-300 text-white p-2 h-auto text-[10.794px]">
          <Edit2 size={14.392} color="#fff" />
          Edit Lesson Plan
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[762px] lg:w-full h-[95%] overflow-y-scroll">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <DialogTitle className="text-2xl font-medium text-[#1A1A1A]">Edit Lesson Plan</DialogTitle>
              <p className="text-base font-normal text-[#1A1A1A]">Fill in the details to edit a new lesson plan</p>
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
              <InputField control={form.control} name="title" label="Lesson Title" placeholder="Enter Lesson Title" />
              {isCurriculumLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <SelectField
                  control={form.control}
                  name="curriculumId"
                  label="Curriculum Title"
                  placeholder="Select Curriculum"
                  options={curriculumList || []}
                  key={Date.now()}
                />
              )}
              <div className="grid sm:grid-cols-2 gap-2.5">
                {isClassLevelsLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <SelectField
                    control={form.control}
                    name="classId"
                    label="Class"
                    placeholder="Select Class"
                    options={classList || []}
                    key={Date.now() + 1}
                  />
                )}
                {isSubjectsLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <SelectField
                    control={form.control}
                    name="subjectId"
                    label="Subject"
                    placeholder="Select Subject"
                    options={subjectsList || []}
                    key={Date.now() + 2}
                  />
                )}
                <SelectField
                  control={form.control}
                  name="termId"
                  label="Term"
                  placeholder="Select Term"
                  options={termList || []}
                  key={Date.now() + 3}
                />
                <InputField control={form.control} name="weekNumber" label="Week Number" placeholder="Enter Week Number" />
                {/* <SelectField control={form.control} name="weekNumber" label="Week" placeholder="Select Week" options={[]} /> */}
              </div>

              {currentFileUrl && currentFileName && currentFileSize && currentFileType && (
                <div className="border-[0.5px] border-grey-300 rounded-[8px] p-2 flex gap-3 bg-white">
                  <div className={cn("size-8 rounded p-1", generateBgColor(currentFileType))}>
                    {generateIcon(currentFileType)}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-xs tracking-[0%] text-black">{currentFileName}</p>
                    {currentFileType === "link" ? (
                      <p className="line-clamp-1 font-medium text-[10px] sm:max-w-[200px] text-grey-400 tracking-[0%]">
                        {currentFileUrl}
                      </p>
                    ) : (
                      <div className="flex items-center gap-1">
                        <p className="uppercase font-medium text-grey-400 text-[10px] tracking-[0%]">
                          {formatFileSize(currentFileSize || 0)}
                        </p>
                        <div className="size-1 rounded-full bg-[#000]"></div>
                        <p className="uppercase font-medium text-grey-400 text-[10px] tracking-[0%]">{currentFileType}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
              <div className="space-y-3">
                <FileUpload
                  control={form.control}
                  name="file"
                  accept="application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  supportedFilesLabel="Supported formats: PDF, DOCX, PPTX (Max 10MB)"
                />
                {/* <p className="text-xs text-grey-500 tracking-[0%]">Maximum size: 5MB</p> */}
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
              </div>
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
export default LessonPlanEdit;
