import { z } from "zod";
import { useForm, useFieldArray, Control } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import InputField from "@/components/form/InputField";
import { CalendarIcon } from "lucide-react";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";

// Types and Schema definitions remain the same
type SchoolFeesType = {
  step: string;
};

const FormSchema = z.object({
  juniorSecondary: z.array(
    z.object({
      applicableClasses: z.string().min(2, "Applicable classes are required"),
      feeName: z.string().min(2, "Fee name is required"),
      amount: z.string().min(1, "Amount is required"),
      dueDate: z.string().min(1, "Due date is required"),
      duration: z.string().min(1, "Duration is required"),
      category: z.string().min(1, "Category is required"),
      description: z.string().optional(),
      allowInstallment: z.boolean().default(false),
      disableAfterDueDate: z.boolean().default(false),
    })
  ),
  secondarySchool: z.array(
    z.object({
      applicableClasses: z.string().min(2, "Applicable classes are required"),
      feeName: z.string().min(2, "Fee name is required"),
      amount: z.string().min(1, "Amount is required"),
      dueDate: z.string().min(1, "Due date is required"),
      duration: z.string().min(1, "Duration is required"),
      category: z.string().min(1, "Category is required"),
      description: z.string().optional(),
      allowInstallment: z.boolean().default(false),
      disableAfterDueDate: z.boolean().default(false),
    })
  ),
});

type FormType = z.infer<typeof FormSchema>;

interface FeeField {
  id: string;
  applicableClasses: string;
  feeName: string;
  amount: string;
  dueDate: string;
  duration: string;
  category: string;
  description?: string;
  allowInstallment: boolean;
  disableAfterDueDate: boolean;
}

interface FeeSectionProps {
  type: "juniorSecondary" | "secondarySchool";
  fields: FeeField[];
  control: Control<FormType>;
  onAppend: () => void;
  onRemove: (index: number) => void;
}

const SchoolFees = ({ step }: SchoolFeesType) => {
  const form = useForm<FormType>({
    defaultValues: {
      juniorSecondary: [
        {
          applicableClasses: "All Junior Secondary School Classes",
          feeName: "",
          amount: "",
          dueDate: "",
          duration: "",
          category: "",
          description: "",
          allowInstallment: false,
          disableAfterDueDate: false,
        },
      ],
      secondarySchool: [
        {
          applicableClasses: "All Senior Secondary School Classes",
          feeName: "",
          amount: "",
          dueDate: "",
          duration: "",
          category: "",
          description: "",
          allowInstallment: false,
          disableAfterDueDate: false,
        },
      ],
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

  function onSubmit(val: FormType) {
    console.log("Form Values:", val);
  }

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="classStructureForm" />

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker step={step} />

        <div className="lg:col-span-2 bg-[#DBE5F0] rounded-md shadow-sm p-2 lg:p-6 space-y-6">
          <div className="block lg:flex justify-between items-center">
            <h1 className="font-semibold opacity-80">Fees Setup</h1>

            <div className="flex items-center text-sm gap-4 justify-between w-fit bg-white rounded-full shadow-sm border-2 border-white">
              <div className="text-gray-900 text-sm lg:text-base pl-4 pr-2">
                Current academic session:
              </div>

              <div className="flex p-2 font-medium rounded-full items-center gap-2 bg-[#FCE8E3]">
                <span className="px-4 py-1 rounded-full text-gray-900">
                  2025/2026
                </span>
                <span className="text-red-500">•</span>
                <span className="text-gray-900 px-4 py-1 rounded-full">
                  Term 1
                </span>
              </div>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FeeSection
                type="juniorSecondary"
                fields={juniorFields}
                control={form.control}
                onAppend={() =>
                  appendJunior({
                    applicableClasses: "All Junior Secondary School Classes",
                    feeName: "",
                    amount: "",
                    dueDate: "",
                    duration: "",
                    category: "",
                    description: "",
                    allowInstallment: false,
                    disableAfterDueDate: false,
                  })
                }
                onRemove={removeJunior}
              />

              <FeeSection
                type="secondarySchool"
                fields={secondaryFields}
                control={form.control}
                onAppend={() =>
                  appendSecondary({
                    applicableClasses: "All Senior Secondary School Classes",
                    feeName: "",
                    amount: "",
                    dueDate: "",
                    duration: "",
                    category: "",
                    description: "",
                    allowInstallment: false,
                    disableAfterDueDate: false,
                  })
                }
                onRemove={removeSecondary}
              />
            </form>
          </Form>
        </div>
      </section>
    </main>
  );
};

export default SchoolFees;

const FeeSection = ({
  type,
  fields,
  control,
  onAppend,
  onRemove,
}: FeeSectionProps) => {
  const title =
    type === "juniorSecondary"
      ? "Junior secondary school"
      : "Senior secondary school";

  return (
    <section className="bg-white rounded-lg p-6 space-y-6">
      <h2 className="text-lg font-semibold">{title}</h2>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="bg-gray-50 w-[97%] p-6 rounded-lg space-y-6 relative"
        >
          <div className="space-y-4">
            {/* Applicable Classes */}
            <div className="w-full">
              <InputField
                name={`${type}.${index}.applicableClasses`}
                control={control}
                placeholder="Select classes"
                className="bg-white"
              />
            </div>

            {/* Fee Name and Amount */}
            <div className="grid grid-cols-2 gap-4">
              <InputField
                name={`${type}.${index}.feeName`}
                control={control}
                label="Name of fees"
                placeholder="e.g. Tuition"
                className="bg-white"
              />
              <InputField
                name={`${type}.${index}.amount`}
                control={control}
                label="Amount in Naira (₦)"
                placeholder="20,000"
                className="bg-white"
              />
            </div>

            {/* Due Date, Duration and Category */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm mb-2 block">Due Date</label>
                <div className="relative">
                  <InputField
                    name={`${type}.${index}.dueDate`}
                    control={control}
                    type="date"
                    className="bg-white pr-10"
                  />
                  <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                </div>
              </div>

              <InputField
                name={`${type}.${index}.duration`}
                control={control}
                label="Duration of fees"
                placeholder="e.g. Termly"
                className="bg-white"
              />

              <InputField
                name={`${type}.${index}.category`}
                control={control}
                label="Category"
                placeholder="Mandatory fees"
                className="bg-white"
              />
            </div>

            {/* Description */}
            <div>
              <InputField
                name={`${type}.${index}.description`}
                control={control}
                label="Description of Fees (Optional)"
                placeholder="e.g. This fee is for all students of Junior Secondary School"
                className="bg-white"
              />
            </div>

            {/* Toggles */}
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  {...control.register(`${type}.${index}.allowInstallment`)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm">
                  Allow payment by installment (applied on total fees)
                </span>
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  {...control.register(`${type}.${index}.disableAfterDueDate`)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm">
                  Disable fees after period for payment passes
                </span>
              </label>
            </div>
          </div>

          {/* Delete Fee Button */}
          {fields.length > 1 && (
            <button
              type="button"
              onClick={() => onRemove(index)}
              className="bg-[#EFDBDB] hover:bg-red-50 rounded-full p-2 absolute bottom-4 -right-10"
            >
              <TrashIcon />
            </button>
          )}
        </div>
      ))}

      {/* Add Fee Button */}
      <button
        type="button"
        onClick={onAppend}
        className="bg-[#CFE5FC] font-medium rounded-full px-4 py-2 flex gap-1 text-sm items-center"
      >
        <PlusIcon />
        <span>Add new fee</span>
      </button>
    </section>
  );
};
