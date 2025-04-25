import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import ClassIcon from "@/components/icons/ClassIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Form } from "@/components/ui/form";
import { useClassStructure } from "@/hooks/graphql/queries/admin/useClassStructure";
import { CLASS_STRUCTURE, CLASSES } from "@/lib/data";
import { zodResolver } from "@hookform/resolvers/zod";
import { Add } from "iconsax-react";
import { Loader } from "lucide-react";
import React, { useEffect } from "react";
import { Control, useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  classStructure: z.array(
    z.object({
      structureType: z.string().min(2, "Class Type is required"),
      id: z.string().optional(),
      classLevels: z.array(
        z.object({
          className: z.string().min(2, "'Class Name' is required"),
          classArms: z.array(z.object({ name: z.string().min(1, "'Class Arm' is required"), id: z.string().optional() })),
          id: z.string().optional(),
        }),
      ),
    }),
  ),
});

type FormType = z.infer<typeof FormSchema>;

interface Field {
  id: string;
}

interface SectionProps {
  index: number;
  control: Control<FormType>;
  form: ReturnType<typeof useForm<FormType>>;
  removeStructure: (val: number) => void;
}

interface ClassFormProps {
  onSubmit: (data: FormType) => void;
}

const FormSection = React.memo(({ control, removeStructure, index, form }: SectionProps) => {
  const { append, fields, remove } = useFieldArray({
    control,
    name: `classStructure.${index}.classLevels`,
  });

  const selectedStructure = form.watch(`classStructure.${index}.structureType`);
  return (
    <section className="bg-white">
      <div className="flex justify-between items-center">
        <div className="flex gap-3 p-5 font-semibold bg-white items-center ">
          <ClassIcon />
          <div className="sm:min-w-[219px]">
            <SelectField
              control={control}
              name={`classStructure.${index}.structureType`}
              options={CLASS_STRUCTURE}
              className="placeholder:text-sm rounded-[5px] text-sm !p-2"
              placeholder="Class Structure Type"
            />
          </div>
        </div>
        {/* <button
          type="button"
          onClick={() => {
            removeStructure(index);
            toast.success("You removed a class structure");
          }}
          className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 "
          // disabled={fields.length === 1}
        >
          <TrashIcon />
        </button> */}
      </div>

      <div className="bg-[#DBE5F0] text-sm px-10 py-4 grid grid-cols-2 gap-6 font-semibold">
        <h1>Class Name</h1>
        <h1>Class Arms</h1>
      </div>

      {fields.map((field, classIndex) => (
        <div key={field.id} className="bg-white mb-6 p-5 relative">
          <div className="grid grid-cols-2 gap-4 text-sm bg-[#F2F5F8] p-5 rounded-md w-[95%]">
            <SelectField
              control={form.control}
              name={`classStructure.${index}.classLevels.${classIndex}.className`}
              options={CLASSES[selectedStructure] ?? []}
              placeholder={`e.g. JSS1" or "SS1`}
            />
            <ArmsSection control={control} form={form} formIndex={index} index={classIndex} />
          </div>

          {fields.length > 1 && (
            <button
              type="button"
              onClick={() => remove(classIndex)}
              className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 absolute bottom-4 right-5"
              disabled={fields.length === 1}
            >
              <TrashIcon />
            </button>
          )}
        </div>
      ))}

      <div className="p-5 border-t">
        <button
          type="button"
          onClick={() => append({ className: "", classArms: [{ name: "" }] })}
          className="bg-[#CFE5FC] font-medium rounded-full px-4 py-2 flex gap-1 text-xs items-center"
        >
          <PlusIcon />
          Add Class
        </button>
      </div>
    </section>
  );
});

FormSection.displayName = "FormSection";

interface ArmsProps {
  index: number;
  formIndex: number;
  control: Control<FormType>;
  form: ReturnType<typeof useForm<FormType>>;
}

const ArmsSection = React.memo(({ control, index, formIndex, form }: ArmsProps) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `classStructure.${formIndex}.classLevels.${index}.classArms`,
  });

  return (
    <div className="flex-col flex justify-center gap-4">
      {fields.map((arm, armIndex) => (
        <div key={arm.id} className="flex gap-2 items-center justify-between">
          <div className="w-full flex-grow">
            <InputField
              name={`classStructure.${formIndex}.classLevels.${index}.classArms.${armIndex}.name`}
              placeholder={`e.g. Gold or Science`}
              control={form.control}
            />
          </div>

          {fields.length > 1 && (
            <button
              type="button"
              onClick={() => remove(armIndex)}
              className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2"
              disabled={fields.length === 1}
            >
              <TrashIcon />
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={() => append({ name: "" })}
        className="bg-[#CFE5FC] hover:bg-blue-200 rounded-full p-2 w-fit mx-auto"
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
});

export const formatClassName = (className: string) => {
  const classMapping: { [key: string]: string } = {
    CRECHE: "CRE",
    NURSERY_1: "NUR1",
    NURSERY_2: "NUR2",
    PRIMARY_1: "PRY1",
    PRIMARY_2: "PRY2",
    PRIMARY_3: "PRY3",
    PRIMARY_4: "PRY4",
    PRIMARY_5: "PRY5",
    PRIMARY_6: "PRY6",
    JSS1: "JSS1",
    JSS2: "JSS2",
    JSS3: "JSS3",
    SS1: "SS1",
    SS2: "SS2",
    SS3: "SS3",
    KINDERGARTEN_1: "KG1",
    KINDERGARTEN_2: "KG2",
  };

  return classMapping[className] || className;
};

ArmsSection.displayName = "ArmsSection";
const ClassForm = ({ onSubmit }: ClassFormProps) => {
  const { data, isLoading } = useClassStructure();

  const form = useForm<FormType>({
    defaultValues: {
      classStructure: [{ structureType: "", classLevels: [{ className: "", classArms: [{ name: "" }] }] }],
    },
    resolver: zodResolver(FormSchema),
  });

  const { append, fields, remove } = useFieldArray({
    name: "classStructure",
    control: form.control,
  });

  useEffect(() => {
    if (data.length > 0) {
      form.reset({
        classStructure: data.map((structure) => ({
          structureType: structure.structureType,
          id: structure.id,
          classLevels: structure.classLevels.map((level) => {
            const className = formatClassName(level.className);
            return {
              className: className,

              classArms: level.classArms.map((arm) => ({ name: arm.classArmName, id: arm.id })),
              id: level.id,
            };
          }),
        })),
      });
    }
  }, [data?.length]);

  if (isLoading)
    return (
      <div className="flex justify-center items-center">
        <Loader className="animate-spin" />
      </div>
    );
  return (
    <>
      <Form {...form}>
        <form id="classStructureForm" onSubmit={form.handleSubmit(onSubmit)} className="border space-y-12">
          {fields?.map((field, index) => (
            <FormSection removeStructure={remove} key={field.id} index={index} control={form.control} form={form} />
          ))}
        </form>
      </Form>
      <button
        type="button"
        onClick={() => append({ structureType: "", classLevels: [{ className: "", classArms: [{ name: "" }] }] })}
        className=" bg-white  ml-auto font-medium rounded-full px-4 py-2 flex gap-1 text-xs items-center"
      >
        <Add color="#107FEF" size={18} />
        Add School
      </button>
    </>
  );
};

export default ClassForm;
