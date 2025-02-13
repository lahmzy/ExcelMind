import ComboBox from "@/components/form/ComboBox";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import ClassIcon from "@/components/icons/ClassIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Form } from "@/components/ui/form";
import { CLASS_STRUCTURE, CLASSES } from "@/lib/data";
import { zodResolver } from "@hookform/resolvers/zod";
import { Add } from "iconsax-react";
import React from "react";
import { Control, useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  classStructure: z.array(
    z.object({
      structureType: z.string().min(2, "Class Type is required"),
      classLevels: z.array(
        z.object({
          className: z.string().min(2, "'Class Name' is required"),
          arms: z.array(z.string().min(2, "'Class Arm' is required")),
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
}

interface ClassFormProps {
  onSubmit: (data: FormType) => void;
}

const FormSection = React.memo(({ control, index, form }: SectionProps) => {
  const { append, fields, remove } = useFieldArray({
    control,
    name: `classStructure.${index}.classLevels`,
  });

  const selectedStructure = form.watch(`classStructure.${index}.structureType`);

  return (
    <section className="bg-white">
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
            {/* <InputField
              name={`classStructure.${index}.classLevels.${classIndex}.className`}
              placeholder={`e.g. JSS1" or "SS1`}
              control={form.control}
            /> */}
            <ArmsSection control={control} form={form} formIndex={index} index={classIndex} />
          </div>

          <button
            type="button"
            onClick={() => remove(classIndex)}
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
          onClick={() => append({ className: "", arms: [""] })}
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
    name: `classStructure.${formIndex}.classLevels`,
    control,
  });

  const arms = form.watch(`classStructure.${formIndex}.classLevels.${index}.arms`) || [];

  const addArm = () => {
    const currentArms = form.getValues(`classStructure.${formIndex}.classLevels.${index}.arms`) || [];
    form.setValue(`classStructure.${formIndex}.classLevels.${index}.arms`, [...currentArms, ""]);
  };

  const removeArm = (armIndex: number) => {
    const currentArms = form.getValues(`classStructure.${formIndex}.classLevels.${index}.arms`) || [];
    form.setValue(
      `classStructure.${formIndex}.classLevels.${index}.arms`,
      currentArms.filter((_, i) => i !== armIndex),
    );
  };
  return (
    <div className="flex-col flex justify-center gap-4">
      {arms.map((_, armIndex) => (
        <div key={armIndex} className="flex gap-2 items-center justify-between">
          <div className="w-full flex-grow">
            <InputField
              name={`classStructure.${formIndex}.classLevels.${index}.arms.${armIndex}`}
              placeholder={`e.g. Gold or Science`}
              control={form.control}
            />
          </div>

          <button
            type="button"
            onClick={() => removeArm(armIndex)}
            className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2"
            disabled={arms.length === 1}
          >
            <TrashIcon />
          </button>
        </div>
      ))}

      <button type="button" onClick={addArm} className="bg-[#CFE5FC] hover:bg-blue-200 rounded-full p-2 w-fit mx-auto">
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
});

ArmsSection.displayName = "ArmsSection";
const ClassForm = ({ onSubmit }: ClassFormProps) => {
  const form = useForm<FormType>({
    defaultValues: {
      classStructure: [{ structureType: "Junior Secondary School", classLevels: [{ className: "", arms: [""] }] }],
    },
    resolver: zodResolver(FormSchema),
  });

  console.log(form.getValues());
  const { append, fields, remove } = useFieldArray({
    name: "classStructure",
    control: form.control,
  });

  return (
    <>
      <Form {...form}>
        <form id="classStructureForm" onSubmit={form.handleSubmit(onSubmit)} className="border space-y-12">
          {fields?.map((field, index) => <FormSection key={field.id} index={index} control={form.control} form={form} />)}
        </form>
      </Form>
      <button
        type="button"
        onClick={() => append({ structureType: "", classLevels: [{ className: "", arms: [""] }] })}
        className=" bg-white  ml-auto font-medium rounded-full px-4 py-2 flex gap-1 text-xs items-center"
      >
        <Add color="#107FEF" size={18} />
        Add School
      </button>
    </>
  );
};

export default ClassForm;
