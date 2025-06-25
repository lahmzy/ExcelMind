import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, DocumentUpload, MessageQuestion,CloseCircle } from "iconsax-react";
import { FC,useState,useCallback,useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { ControllerRenderProps, useForm } from "react-hook-form";
import { z } from "zod";
import { submissionDayOfWeekOptions, submissionFrequencyOptions } from "../data";
import useFileUpload from "@/hooks/useFileUpload";
import useAdminGetLessonPlanStructure from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetLessonPlanStructure";

const FormSchema = z.object({
  lessonPlanTemplate: typeof window === "undefined" ? z.any() : z.union([z.instanceof(File), z.string().min(1, "Lesson Plan Template is required")]),
  submissionFrequency: z.string().min(1,"Submission Frequency is Required"),
  deadlineDayOfWeek: z.string().min(1,"Deadline Day is Required"),
  deadlineTimeOfWeek: z.string().min(1,"Deadline Time is Required"),
  autoRemindTeacher: z.boolean().optional(),
  specialInstruction: z.string().optional(),
});

export type FormType = z.infer<typeof FormSchema>;

interface UploadDropzoneProps {
  field: ControllerRenderProps<FormType, `lessonPlanTemplate`>;
  error?: string;
}

const LessonTemplateUploadDropzone = ({ field, error }: UploadDropzoneProps) => {
   const { initiateFileUpload, loading } = useFileUpload();
  
    const [originalName, setOriginalName] = useState<string | null>(null);
  
    const onDrop = useCallback(
      async (acceptedFiles: File[]) => {
        if (!acceptedFiles.length) return;
  
        const file = acceptedFiles[0];
        setOriginalName(file.name); // save the name
        const uploadedUrl = await initiateFileUpload(file); // upload
        if (uploadedUrl) {
          field.onChange(uploadedUrl); // store URL in RHF
        }
      },
      [field, initiateFileUpload],
    );
  
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
      onDrop,
      multiple: false,
      accept: {
        "image/jpeg": [".jpeg", ".jpg"],
        "image/png": [".png"],
        "application/pdf": [".pdf"],
      },
    });
  
    return (
      <div className="space-y-2">
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed border-[#0000EE] min-h-[120px]
            flex flex-col items-center justify-center
            rounded-lg p-4 text-center cursor-pointer
            transition-colors
            ${field.value ? "bg-[#E4F4E3]" : "bg-[#fff]"}
          `}
        >
          <input {...getInputProps()} />
          {field.value ? (
            <div className="flex items-center gap-2">
              <Check size={24} />
              <span className="font-medium">{originalName}</span>
              <button
                type="button"
                onClick={() => {
                  field.onChange(null);
                  setOriginalName(null);
                }}
                className="ml-2"
              >
                <CloseCircle size={20} color="#E53E3E" />
              </button>
            </div>
          ) : isDragActive ? (
            <span className="font-normal">Release to upload</span>
          ) : (
            <div className="flex flex-col gap-1 items-center">
              <DocumentUpload size={20} color="#8999A9" />
              <p className="text-sm">
                Drag & drop or <span className="text-[#0000EE] font-medium">Choose file</span> to upload
              </p>
              <span className="text-xs text-grey-400">PDF or Word documents only (max. 10MB)</span>
            </div>
          )}
        </div>
        {error && <p className="text-xs text-red-600">{error}</p>}
      </div>
    );
};

interface LessonPlanConfigurationProp {
  onSubmit: (data: FormType) => void;
}




const LessonPlanConfigurationForm: FC<LessonPlanConfigurationProp> = ({ onSubmit }) => {
  const form = useForm<FormType>({
    defaultValues: {
      lessonPlanTemplate: "",
      submissionFrequency: "",
      deadlineDayOfWeek: "",
      deadlineTimeOfWeek: "",
      autoRemindTeacher: false,
      specialInstruction: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const {data:lessonPlanStructure,loading} = useAdminGetLessonPlanStructure()

  function formatDay(day:string) {
  if (!day || typeof day !== "string") return "";
  return day.toUpperCase();
}

  useEffect(() => {
    if (!loading && lessonPlanStructure) {
      form.reset({
        lessonPlanTemplate:
          lessonPlanStructure.templateUrls?.[0] ?? "",
        submissionFrequency:
          lessonPlanStructure.submissionFrequency,
        deadlineDayOfWeek:
          formatDay(lessonPlanStructure.submissionDayOfTheWeek),
        deadlineTimeOfWeek:
          lessonPlanStructure.timeOfTheDay,
        autoRemindTeacher:
          lessonPlanStructure.autoRemindTeachers,
        specialInstruction:
          lessonPlanStructure.specialInstructions ?? "",
      });
    }
  }, [
    loading,
    lessonPlanStructure,
    form.reset,
  ]);


  return (
    <div>
      <Form {...form}>
        <form id="lessonPlan" onSubmit={form.handleSubmit(onSubmit)} className="w-full mx-auto bg-background rounded-lg mt-6 p-8 ">
          <Accordion className="flex flex-col gap-4" type="single" collapsible>
            <AccordionItem className="bg-[#FAFBFC] px-3 border-b-0" value="lesson-plan-structure">
              <AccordionTrigger className="">
               <div className="flex items-center gap-2">
                 <span className="text-base font-bold text-black">Define Lesson Plan Structure</span>
                <MessageQuestion size={20} color="#107FEF" />
               </div>
              </AccordionTrigger>
              <AccordionContent className="">
                <FormField
                  control={form.control}
                  name={`lessonPlanTemplate`}
                  render={({ field }) => (
                    <FormItem className="bg-[#FBFCFE] py-8 px-12">
                      <FormLabel className="text-base text-grey-500 font-medium">Upload Template</FormLabel>
                      <FormControl className="">
                        <LessonTemplateUploadDropzone
                          field={field}
                          error={typeof form?.formState?.errors?.lessonPlanTemplate?.message === "string"
                            ? form.formState.errors.lessonPlanTemplate?.message
                            : undefined}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </AccordionContent>
            </AccordionItem>
            <AccordionItem className="bg-[#FAFBFC] px-3 border-b-0" value="submission-frequency">
              <AccordionTrigger className="text-base font-bold text-black">Set Submission Frequency</AccordionTrigger>
              <AccordionContent className="px-4 flex flex-col gap-4">
                <SelectField
                  control={form.control}
                  name={"submissionFrequency"}
                  options={submissionFrequencyOptions}
                  className="placeholder:text-sm rounded-[5px] text-sm focus:outline-none"
                  placeholder="Weeekly"
                  label="Lesson Plan Submission Frequency"
                  labelClassName="font-medium text-em-black lg:text-base"
                />
                <section className="flex flex-col gap-2">
                  <h3 className="text-base font-medium text-em-black">Deadline for Submission</h3>
                  <div className="flex items-center gap-4">
                    <SelectField
                      control={form.control}
                      name={"deadlineDayOfWeek"}
                      options={submissionDayOfWeekOptions}
                      className="placeholder:text-sm rounded-[5px] text-sm h-[54px]"
                      placeholder="Weeekly"
                      label="Day Of Week"
                    />
                    <InputField
                      className="inline-block h-[54px] min-w-[200px]"
                      type="time"
                      control={form.control}
                      name={`deadlineTimeOfWeek`}
                      label="Time"
                    />
                  </div>
                </section>
                <FormField
                  control={form.control}
                  name="autoRemindTeacher"
                  render={({ field }) => (
                    <FormItem className="flex justify-between items-center rounded-[5px]">
                      <FormLabel className="text-em-black text-base font-medium">
                        Auto-remind teachers before submission deadline
                      </FormLabel>
                      <FormControl className="">
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="data-[state=checked]:bg-success-green"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </AccordionContent>
            </AccordionItem>
            <AccordionItem className="bg-[#FAFBFC] px-3 border-b-0" value="special-instruction">
              <AccordionTrigger className="text-base font-bold text-black">
                Special Instructions (Add special instructions if needed)
              </AccordionTrigger>
              <AccordionContent>
                <FormField
                  control={form.control}
                  name={"specialInstruction"}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className=" font-medium text-base text-grey-500">Instruction</FormLabel>
                      <FormControl>
                        <textarea
                          {...field}
                          className="w-full h-[71px] p-2  border border-grey-200 rounded-md focus:outline-none "
                          placeholder="Science plans should include practical"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </form>
      </Form>
    </div>
  );
};

export default LessonPlanConfigurationForm;
