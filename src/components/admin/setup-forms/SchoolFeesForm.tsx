"use client";

import AutoComplete from "@/components/form/AutoComplete";
import InputField from "@/components/form/InputField";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon } from "lucide-react";
import { Control, useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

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
      classLevelIds: z.array(z.string()),
      allowInstallment: z.boolean().default(false),
      disableAfterDueDate: z.boolean().default(false),
    }),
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
      classLevelIds: z.array(z.string()),
      allowInstallment: z.boolean().default(false),
      disableAfterDueDate: z.boolean().default(false),
    }),
  ),
});

export type FormType = z.infer<typeof FormSchema>;

interface SchoolFeesFormProps {
  onSubmit: (data: FormType) => void;
}

const SchoolFeesForm = ({ onSubmit }: SchoolFeesFormProps) => {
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
          classLevelIds: [],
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
          classLevelIds: [],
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

  return (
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
              classLevelIds: [],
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
              classLevelIds: [],
              allowInstallment: false,
              disableAfterDueDate: false,
            })
          }
          onRemove={removeSecondary}
        />
      </form>
    </Form>
  );
};

export default SchoolFeesForm;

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

const data = [
  { title: "Parents with unpaid fees", id: 1 },
  {
    title: "Parents with outstanding balances",
    id: 2,
  },
  {
    title: "Parents of top-performing students",
    id: 3,
  },
];
const FeeSection = ({ type, fields, control, onAppend, onRemove }: FeeSectionProps) => {
  const title = type === "juniorSecondary" ? "Junior secondary school" : "Senior secondary school";

  return (
    <section className="bg-white rounded-lg p-6 space-y-6">
      <h2 className="text-lg font-semibold">{title}</h2>

      {fields.map((field, index) => (
        <div key={field.id} className="bg-gray-50 w-[97%] p-6 rounded-lg space-y-6 relative">
          <div className="space-y-4">
            {/* Applicable Classes */}
            <div className="w-full">
              <AutoComplete
                control={control}
                data={[
                  { title: "JSS 1A", value: "1", id: "1" },
                  { title: "JSS 2A", value: "2", id: "2" },
                  { title: "JSS 3A", value: "3", id: "3" },
                ]}
                name={`${type}.${index}.classLevelIds`}
                label="Applicable Classes"
                placeholder="Select classes"
                className="bg-white px-5 py-2 lg:p-3"
                inputStyles={{
                  padding: "8px !important",
                  "@media (min-width: 1024px)": {
                    paddingBlock: "12px !important",
                    paddingInline: "5px !important",
                  },
                }}
              />
            </div>

            {/* Fee Name and Amount */}
            <div className="flex gap-4">
              <div className="flex-1">
                <InputField
                  name={`${type}.${index}.feeName`}
                  control={control}
                  label="Name of fees"
                  placeholder="e.g. Tuition"
                  className="bg-white"
                />
              </div>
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
                  <InputField name={`${type}.${index}.dueDate`} control={control} type="date" className="bg-white pr-10" />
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
              <FormField
                control={control}
                name={`${type}.${index}.allowInstallment`}
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between w-fit gap-[35px]">
                    <FormLabel className="text-sm font-normal">Allow payment by installment (applied on total fees)</FormLabel>

                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} className="w-[26.67px] h-[21.71px]" />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={control}
                name={`${type}.${index}.disableAfterDueDate`}
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between w-fit gap-[35px]">
                    <FormLabel className="text-sm font-normal">Disable fees after period for payment passes</FormLabel>

                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} className="w-[26.67px] h-[21.71px]" />
                    </FormControl>
                  </FormItem>
                )}
              />
              {/* <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  {...control.register(`${type}.${index}.allowInstallment`)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm">Allow payment by installment (applied on total fees)</span>
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  {...control.register(`${type}.${index}.disableAfterDueDate`)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm">Disable fees after period for payment passes</span>
              </label> */}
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
