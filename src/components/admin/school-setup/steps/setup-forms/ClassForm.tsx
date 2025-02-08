import InputField from "@/components/form/InputField";
import ClassIcon from "@/components/icons/ClassIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useCallback } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  juniorSecondary: z
    .array(
      z.object({
        className: z
          .string()
          .min(2, "'Class Name' is required")
          .regex(/^JSS[1-3]$/, "Class name must be JSS1, JSS2, or JSS3"),
        classArms: z.array(z.string().min(2, "'Class Arm' is required")),
      }),
    )
    .min(1, "At least one junior secondary class is required"),
  secondarySchool: z
    .array(
      z.object({
        className: z
          .string()
          .min(2, "'Class Name' is required")
          .regex(/^SS[1-3]$/, "Class name must be SS1, SS2, or SS3"),
        classArms: z.array(z.string().min(2, "'Class Arm' is required")),
      }),
    )
    .min(1, "At least one senior secondary class is required"),
});

type FormType = z.infer<typeof FormSchema>;

interface Field {
  id: string;
}

interface SectionProps {
  title: string;
  fields: Field[];
  appendClass: () => void;
  removeClass: (index: number) => void;
  basePath: "juniorSecondary" | "secondarySchool";
  form: ReturnType<typeof useForm<FormType>>;
}

interface ClassFormProps {
  onSubmit: (data: FormType) => void;
}

const FormSection = React.memo(({ title, fields, appendClass, removeClass, basePath, form }: SectionProps) => {
  const handleAddClassArm = useCallback(
    (classIndex: number) => {
      const classArms = form.getValues(`${basePath}.${classIndex}.classArms`);
      form.setValue(`${basePath}.${classIndex}.classArms`, [...classArms, ""]);
    },
    [form, basePath],
  );

  const handleDeleteClassArm = useCallback(
    (classIndex: number, armIndex: number) => {
      const classArms = form.getValues(`${basePath}.${classIndex}.classArms`);
      if (classArms.length > 1) {
        form.setValue(
          `${basePath}.${classIndex}.classArms`,
          classArms.filter((_, i) => i !== armIndex),
        );
      }
    },
    [form, basePath],
  );

  return (
    <section className="bg-white">
      <div className="flex gap-3 p-5 font-semibold bg-white">
        <ClassIcon />
        <h1>{title}</h1>
      </div>

      <div className="bg-[#DBE5F0] text-sm px-10 py-4 grid grid-cols-2 gap-6 font-semibold">
        <h1>Class Name</h1>
        <h1>Class Arms</h1>
      </div>

      {fields.map((field, classIndex) => (
        <div key={field.id} className="bg-white mb-6 p-5 relative">
          <div className="grid grid-cols-2 gap-4 text-sm bg-[#F2F5F8] p-5 rounded-md w-[95%]">
            <InputField
              name={`${basePath}.${classIndex}.className`}
              placeholder={`e.g. ${basePath === "juniorSecondary" ? "JSS1" : "SS1"}`}
              control={form.control}
            />

            <div className="flex-col flex justify-center gap-4">
              {form.watch(`${basePath}.${classIndex}.classArms`).map((_, armIndex) => (
                <div key={armIndex} className="flex gap-2 items-center justify-between">
                  <div className="w-full flex-grow">
                    <InputField
                      name={`${basePath}.${classIndex}.classArms.${armIndex}`}
                      placeholder={`e.g. ${basePath === "juniorSecondary" ? "Gold" : "Science"}`}
                      control={form.control}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteClassArm(classIndex, armIndex)}
                    className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2"
                    disabled={form.watch(`${basePath}.${classIndex}.classArms`).length === 1}
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={() => handleAddClassArm(classIndex)}
                className="bg-[#CFE5FC] hover:bg-blue-200 rounded-full p-2 w-fit mx-auto"
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => removeClass(classIndex)}
            className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 absolute bottom-4 right-5"
            disabled={fields.length === 1}
          >
            <TrashIcon />
          </button>
        </div>
      ))}

      <div className="p-5 border-t">
        <button
          type="button"
          onClick={appendClass}
          className="bg-[#CFE5FC] font-medium rounded-full px-4 py-2 flex gap-1 text-sm items-center"
        >
          <PlusIcon />
          Add Class
        </button>
      </div>
    </section>
  );
});

FormSection.displayName = "FormSection";

const ClassForm = ({ onSubmit }: ClassFormProps) => {
  const form = useForm<FormType>({
    defaultValues: {
      juniorSecondary: [{ className: "", classArms: [""] }],
      secondarySchool: [{ className: "", classArms: [""] }],
    },
    resolver: zodResolver(FormSchema),
  });

  const {
    fields: juniorFields,
    append: appendJunior,
    remove: removeJunior,
  } = useFieldArray({
    control: form.control,
    name: "juniorSecondary",
  });

  const {
    fields: secondaryFields,
    append: appendSecondary,
    remove: removeSecondary,
  } = useFieldArray({
    control: form.control,
    name: "secondarySchool",
  });

  return (
    <Form {...form}>
      <form id="classStructureForm" onSubmit={form.handleSubmit(onSubmit)} className="border space-y-12">
        <FormSection
          title="Junior Secondary School"
          fields={juniorFields}
          appendClass={() => appendJunior({ className: "", classArms: [""] })}
          removeClass={removeJunior}
          basePath="juniorSecondary"
          form={form}
        />

        <FormSection
          title="Secondary School"
          fields={secondaryFields}
          appendClass={() => appendSecondary({ className: "", classArms: [""] })}
          removeClass={removeSecondary}
          basePath="secondarySchool"
          form={form}
        />
      </form>
    </Form>
  );
};

export default ClassForm;
