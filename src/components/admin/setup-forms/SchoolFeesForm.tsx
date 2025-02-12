"use client";

import AutoComplete from "@/components/form/AutoComplete";
import DatePicker from "@/components/form/DatePicker";
import InputField from "@/components/form/InputField";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon } from "lucide-react";
import { useCallback } from "react";
import { Control, useFieldArray, UseFieldArrayAppend, UseFieldArrayRemove, useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  fields: z.array(
    z.object({
      name: z.string(),
      fees: z.array(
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
      fields: [
        {
          name: "",
          fees: [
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
        },
      ],
    },
    resolver: zodResolver(FormSchema),
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "fields",
  });

  const formValues = form.getValues();

  function appendNewFee(index: number) {
    const currentValues = [...form.getValues().fields];
    currentValues[index].fees.push({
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
    });
    form.reset({ fields: currentValues });
  }

  function removeFee(index: number, feeIndex: number) {
    const currentValues = [...form.getValues().fields];
    currentValues[index].fees.splice(feeIndex, 1);
    form.reset({ fields: currentValues });
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {fields.map((_, groupIndex) => (
          <FeeSection
            key={groupIndex}
            index={groupIndex}
            fields={fields}
            control={form.control}
            appendField={() => appendNewFee(groupIndex)}
            onRemove={removeFee}
            // appendField={nestedFields[groupIndex].append}
            // removeField={nestedFields[groupIndex].remove}
            // onAppend={() => appendToGroup(groupIndex)}
          />
        ))}
      </form>
    </Form>
  );
};

export default SchoolFeesForm;

interface FeeField {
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
  fields: { name: string; fees: FeeField[] }[];
  control: Control<FormType>;
  onRemove: (index: number, fieldIndex: number) => void;
  index: number;
  appendField: UseFieldArrayAppend<FormType>;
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
const FeeSection = ({ index, fields, control, onRemove, appendField }: FeeSectionProps) => {
  const title = index === 0 ? "Junior secondary school" : "Senior secondary school";
  return (
    <section className="bg-white rounded-lg p-6 space-y-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      {fields[index].fees?.map((val, fieldIndex) => (
        <div key={fieldIndex} className="bg-gray-50 w-[97%] p-6 rounded-lg space-y-6 relative">
          <div className="space-y-4">
            <div className="w-full">
              <AutoComplete
                control={control}
                data={[
                  { title: "JSS 1A", value: "1", id: "1" },
                  { title: "JSS 2A", value: "2", id: "2" },
                  { title: "JSS 3A", value: "3", id: "3" },
                ]}
                name={`fields.${index}.fees.${fieldIndex}.classLevelIds`}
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
                  name={`fields.${index}.fees.${fieldIndex}.feeName`}
                  control={control}
                  label="Name of fees"
                  placeholder="e.g. Tuition"
                  className="bg-white"
                />
              </div>
              <InputField
                name={`fields.${index}.fees.${fieldIndex}.amount`}
                control={control}
                label="Amount in Naira (₦)"
                placeholder="20,000"
                className="bg-white"
              />
            </div>

            {/* Due Date, Duration and Category */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col justify-between ">
                <label className="text-sm mb-2 block">Due Date</label>
                <DatePicker
                  name={`fields.${index}.fees.${fieldIndex}.dueDate`}
                  control={control}
                  className="flex-1 border-grey-200 rounded-[5px] text-sm"
                />

                {/* <InputField name={`fields.${index}.fees.${fieldIndex}.dueDate`} control={control} type="date" className="bg-white pr-10" />
                  <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" /> */}
              </div>

              <InputField
                name={`fields.${index}.fees.${fieldIndex}.duration`}
                control={control}
                label="Duration of fees"
                placeholder="e.g. Termly"
                className="bg-white"
              />

              <InputField
                name={`fields.${index}.fees.${fieldIndex}.category`}
                control={control}
                label="Category"
                placeholder="Mandatory fees"
                className="bg-white"
              />
            </div>

            {/* Description */}
            <div>
              <InputField
                name={`fields.${index}.fees.${fieldIndex}.description`}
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
                name={`fields.${index}.fees.${fieldIndex}.allowInstallment`}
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
                name={`fields.${index}.fees.${fieldIndex}.disableAfterDueDate`}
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
          {fields[index].fees.length > 1 && (
            <button
              type="button"
              onClick={() => onRemove(index, fieldIndex)}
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
        // onClick={onAppend}
        onClick={() =>
          appendField({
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
        className="bg-[#CFE5FC] font-medium rounded-full px-4 py-2 flex gap-1 text-sm items-center"
      >
        <PlusIcon />
        <span>Add new fee</span>
      </button>
    </section>
  );
};
