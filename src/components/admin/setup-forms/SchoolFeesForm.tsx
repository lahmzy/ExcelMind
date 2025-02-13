"use client";

import AutoComplete from "@/components/form/AutoComplete";
import DatePicker from "@/components/form/DatePicker";
import InputField from "@/components/form/InputField";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { Control, FormProvider, useFieldArray, UseFieldArrayAppend, useForm, useFormContext } from "react-hook-form";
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
        }),
      ),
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
  const [selectedTerm, setSelectedTerm] = useState(0);

  const form = useForm<FormType>({
    defaultValues: {
      fields: [
        {
          name: "Term 1",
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
            },
          ],
        },
        {
          name: "Term 2",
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
            },
          ],
        },
        {
          name: "Term 3",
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
            },
          ],
        },
      ],
    },
    resolver: zodResolver(FormSchema),
  });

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
    });
    form.reset({ fields: currentValues });
  }

  function removeFee(index: number, feeIndex: number) {
    const currentValues = [...form.getValues().fields];
    currentValues[index].fees.splice(feeIndex, 1);
    form.reset({ fields: currentValues });
  }

  const { fields } = useFieldArray({
    control: form.control,
    name: "fields",
  });

  console.log(form.getValues());

  return (
    <div className="lg:col-span-2 bg-[#DBE5F0] rounded-[20px] shadow-sm p-2 lg:p-6 space-y-6">
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FeeSection
            key={selectedTerm}
            index={selectedTerm}
            fields={fields}
            control={form.control}
            appendField={() => appendNewFee(selectedTerm)}
            onRemove={removeFee}
            setSelectedTerm={setSelectedTerm}
            selectedTerm={selectedTerm}
          />
        </form>
      </FormProvider>
    </div>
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
}

interface FeeSectionProps {
  fields: { name: string; fees: FeeField[] }[];
  control: Control<FormType>;
  onRemove: (index: number, fieldIndex: number) => void;
  index: number;
  appendField: UseFieldArrayAppend<FormType>;
  selectedTerm: number;
  setSelectedTerm: React.Dispatch<React.SetStateAction<number>>;
}

const FeeSection = ({ index, setSelectedTerm, fields, selectedTerm, onRemove, appendField }: FeeSectionProps) => {
  const options = [
    {
      label: "Term 1",
      value: "t-1",
    },
    {
      label: "Term 2",
      value: "t-2",
    },
    {
      label: "Term 3",
      value: "t-3",
    },
  ];
  const { control } = useFormContext();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg p-6">
        {/* NOT PART OF THE FORM */}
        <div className="w-fit mb-6">
          <Select
            onValueChange={(value) => {
              setSelectedTerm(Number(value));
            }}
            value={String(selectedTerm)}
          >
            <FormControl>
              <SelectTrigger
                className={cn(
                  "flex h-auto text-black py-2 px-3 w-full text-sm border bg-white ring-offset-white focus-visible:ring-[1px] focus:border-0 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium lg:text-base rounded-md border-gray-300",
                )}
              >
                <SelectValue placeholder="Select Term" />
              </SelectTrigger>
            </FormControl>

            <SelectContent>
              {options.map((option, index) => (
                <SelectItem key={option.value} value={String(index)} className="font-medium">
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <section className="space-y-6">
          {fields[index].fees?.map((val, fieldIndex) => (
            <div key={fieldIndex} className="bg-gray-50 w-[97%] p-6 rounded-lg space-y-6 relative">
              <div className="space-y-4">
                {/* Fee Name and Amount */}
                <div className="flex gap-4">
                  <div className="flex-1">
                    <InputField
                      name={`fields.${index}.fees.${fieldIndex}.feeName`}
                      control={control}
                      label="Name of fees"
                      placeholder={"e.g. Tuition" + index}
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

                {/* Applicable Classes */}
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
              <button
                type="button"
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
            </div>
          ))}
        </section>
      </div>
      <div className="bg-white rounded-lg p-6 ">
        <div className="space-y-2">
          <FormField
            control={control}
            name={`fields.${index}.disableAfterDueDate`}
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between w-fit gap-[35px]">
                <FormLabel className="text-sm font-normal">Disable fees after period for payment passes</FormLabel>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} className="w-[26.67px] h-[21.71px]" />
                </FormControl>
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`fields.${index}.allowInstallment`}
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between w-fit gap-[35px]">
                <FormLabel className="text-sm font-normal">Allow payment by installment (applied on total fees)</FormLabel>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} className="w-[26.67px] h-[21.71px]" />
                </FormControl>
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );
};
