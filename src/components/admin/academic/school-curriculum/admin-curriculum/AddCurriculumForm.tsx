import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import useFileUpload from "@/hooks/useFileUpload";
import { zodResolver } from "@hookform/resolvers/zod";
import { Add, Building4, Check, CloseCircle, DocumentUpload, Link2, Trash } from "iconsax-react";
import { Loader2 } from "lucide-react";
import { FC, useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Control, ControllerRenderProps, useFieldArray, UseFieldArrayRemove, useForm, useFormContext } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  curriculum: z.array(
    z.object({
      schoolLevel: z.string().min(1, "School Level is required"),
      title: z.string().min(2, "School Curriculum  Title is required"),
      id: z.string().optional(),
      fileSize: z.number().optional(),
      fileType: z.string().optional(),
      description: z.string().min(1, "Curriculum Description is required"),
      curriculumUpload:
        typeof window === "undefined"
          ? z.string()
          : z.union([z.instanceof(File), z.string().min(1, "Curriculum upload is required")]),
      externalLink: z
        .string()
        .optional()
        .refine((value) => !value || /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w- .\/?%&=]*)?$/.test(value), {
          message: "Must be a valid URL (e.g., google.com or www.google.com)",
        }), //
    }),
  ),
});

export type FormType = z.infer<typeof FormSchema>;

type CurriculumUploadField = File | string;

const CurriculumUploadDropzone = ({ field, error, index }: CurriculumUploadDropzoneProps) => {
  const { initiateFileUpload, loading } = useFileUpload();
  const { setValue } = useFormContext<FormType>();
  const [originalName, setOriginalName] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (!acceptedFiles.length) return;

      const file = acceptedFiles[0];
      setOriginalName(file.name);
      const uploadedUrl = await initiateFileUpload(file);
      if (uploadedUrl) {
        field.onChange(uploadedUrl);
        setValue(`curriculum.${index}.fileSize`, file.size);
        setValue(`curriculum.${index}.fileType`, file.type);
      }
    },
    [field, initiateFileUpload, index, setValue],
  );

  const onDropRejected = () => {
    toast.error("Only PDF or Word documents are allowed");
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    onDropRejected,
    multiple: false,
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
  });
  return (
    <div className="space-y-2">
      {loading ? (
        <div className="flex justify-center">
          <Loader2 className="animate-spin" size={14} />
        </div>
      ) : (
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
      )}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
};

interface CurriculumUploadDropzoneProps {
  field: ControllerRenderProps<FormType, `curriculum.${number}.curriculumUpload`>;
  error?: any;
  index: number;
}

interface SectionProps {
  index: number;
  control: Control<FormType>;
  form: ReturnType<typeof useForm<FormType>>;
  transformedArms: { label: string; value: string }[];
  remove: UseFieldArrayRemove;
  editMode?: boolean;
}

const FormSection = ({ control, index, form, transformedArms, remove, editMode }: SectionProps) => {
  const error = form.formState.errors.curriculum?.[index]?.curriculumUpload?.message;
  return (
    <section className="flex items-end gap-4 px-5">
      <div className="flex flex-1 flex-col gap-4">
        <header className="bg-background rounded-t-[10px] flex items-center gap-2 py-6 px-5">
          <Building4 size={20} color="#8999A9" />
          <div className="">
            <SelectField
              control={control}
              name={`curriculum.${index}.schoolLevel`}
              options={transformedArms}
              className="placeholder:text-sm rounded-[5px] text-sm "
              placeholder="School Class Level"
            />
          </div>
        </header>
        <main className="bg-background rounded-b-[10px] py-2 px-5 pb-8 flex flex-col gap-4">
          <InputField
            labelClassName="text-grey-500 font-medium text-base lg:text-base"
            type="text"
            control={form.control}
            name={`curriculum.${index}.title`}
            placeholder="Curriculum title"
            label="Curriculum Title"
            className="text-grey-500"
          />
          <FormField
            control={form.control}
            name={`curriculum.${index}.description`}
            render={({ field }) => (
              <FormItem>
                <FormLabel className=" font-medium text-base text-grey-500">Curriculum Description</FormLabel>
                <FormControl>
                  <textarea
                    {...field}
                    className="w-full h-24 p-2  border border-grey-200 rounded-md focus:outline-none font-medium text-grey-500 "
                    placeholder="Description"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name={`curriculum.${index}.curriculumUpload`}
            render={({ field }) => (
              <FormItem className="bg-[#FBFCFE] py-8 px-12">
                <FormLabel className="text-base text-grey-500 font-medium">Upload Curriculum</FormLabel>
                <FormControl className="">
                  <CurriculumUploadDropzone index={index} field={field} error={error} />
                </FormControl>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name={`curriculum.${index}.externalLink`}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-base font-medium text-grey-500 ">Attach External Link</FormLabel>
                <FormControl>
                  <div className="flex h-[56px] border border-[#DBE5F0] rounded-[5px]">
                    <p className="size-[56px] flex items-center text-grey-500 justify-center border-r border-r-[#DBE5F0] bg-[#F2F5F8]">
                      <Link2 size={24} color="#566676" className="transform rotate-90" />
                    </p>
                    <input
                      placeholder="google.com"
                      {...field}
                      className="inline-block h-full w-full px-4 focus:outline-none font-medium text-grey-500"
                      type="url"
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </main>
      </div>
      {!editMode && (
        <footer className="flex justify-start items-center gap-4 px-5 py-3">
          <Trash onClick={() => remove(index)} size={24} color="#E53E3E" />
        </footer>
      )}
    </section>
  );
};

interface AddCurriculumFormProp {
  onSubmit: (data: FormType) => void;
  transformedArms: { label: string; value: string }[];
  classLevel?: string;
  description?: string;
  fileSize?: number;
  fileType?: string;
  resources?: string;
  subject?: string;
  title?: string;
  externalLink?: string;
  editMode?: boolean;
}

const AddCurriculumForm: FC<AddCurriculumFormProp> = ({
  onSubmit,
  transformedArms,
  classLevel,
  description,
  fileSize,
  fileType,
  resources,
  title,
  subject,
  externalLink,
  editMode,
}) => {
  const form = useForm<FormType>({
    defaultValues: {
      curriculum: [
        {
          schoolLevel: classLevel ?? "",
          title: title ?? "",
          id: "",
          description: description ?? "",
          curriculumUpload: resources ?? "",
          externalLink: externalLink ?? "",
          fileSize: fileSize ?? undefined, // ← new
          fileType: fileType ?? undefined, // ← new
        },
      ],
    },
    resolver: zodResolver(FormSchema),
  });

  const { append, fields, remove } = useFieldArray({
    name: "curriculum",
    control: form.control,
  });

  return (
    <Form {...form}>
      <form
        id="addCurriculum"
        onSubmit={form.handleSubmit(
          (values) => onSubmit(values),
          (errors) => {
            console.log("Validation Errors:", errors);
          },
        )}
        className="border space-y-12 mt-8"
      >
        <>
          {fields?.map((field, index) => (
            <FormSection
              remove={remove}
              transformedArms={transformedArms}
              key={field.id}
              index={index}
              control={form.control}
              form={form}
              editMode={editMode}
            />
          ))}
          <div className="flex ml-4 justify-between items-center">
            {/* <Trash onClick={() => remove(index)} size={24} color="#000" /> */}
            {!editMode && (
              <Badge
                onClick={() =>
                  append({
                    schoolLevel: "",
                    title: "",
                    id: undefined,
                    description: "",
                    curriculumUpload: "", // empty string matches the z.string branch
                    externalLink: "", // empty array matches the schema
                  })
                }
                className="flex items-center gap-2 cursor-pointer text-foreground group bg-background rounded-full px-4 py-2 w-[145px] ml-auto whitespace-nowrap mr-4"
              >
                <Add size={24} color="#107FEF" />
                <span className="inline-block text-foreground group-hover:text-white font-medium text-xs">Add Class</span>
              </Badge>
            )}
          </div>
        </>
      </form>
    </Form>
  );
};

export default AddCurriculumForm;
