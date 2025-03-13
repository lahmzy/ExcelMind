"use client";

import DatePicker from "@/components/form/DatePicker";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useMemo, useState } from "react";
import { Control, FieldValues, FormProvider, useFieldArray, UseFieldArrayAppend, useForm, useFormContext } from "react-hook-form";
import { z } from "zod";
import ClassListAutoComplete from "../dashboard/ClassListAutoComplete";

const duration = [
  {
    label: "Sessional",
    value: "SESSIONALLY",
  },
  {
    label: "Termly",
    value: "TERMLY",
  },
];

const category = [
  {
    label: "Mandatory",
    value: "MANDATORY",
  },
  {
    label: "Optional",
    value: "OPTIONAL",
  },
];
const installmentFrequency = [
  {
    label: "Weekly",
    value: "WEEKLY",
  },
  {
    label: "Bi-weekly",
    value: "BI_WEEKLY",
  },
  {
    label: "Monthly",
    value: "MONTHLY",
  },
];

const FormSchema = z.object({
  fields: z.array(
    z.object({
      name: z.string(),
      fees: z.array(
        z.object({
          name: z.string().min(2, "Fee name is required"),
          academicSessionId: z.string().nonempty({ message: "Academic Year is not yet set" }),
          amount: z
            .number()
            .or(z.string().transform((val) => parseFloat(val)))
            .refine((val) => !isNaN(val), "'Amount' must be a valid number"),
          dueDate: z.date().transform((val) => new Date(val).toISOString()),
          duration: z.string().min(1, "Duration is required"),
          category: z.string().min(1, "Category is required"),
          description: z.string().optional(),
          classLevelIds: z.array(z.string()),
          allowInstallmentPayment: z.boolean().default(false),
          disableFeesAfterPaymentPeriod: z.boolean().default(false),
          // installmentFrequency: z.string().optional(),
          // basePayment: z
          //   .number()
          //   .or(z.string().transform((val) => parseFloat(val)))
          //   .refine((val) => !isNaN(val), "'Base Payment' must be a valid number")
          //   .optional(),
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
  const [selectedTerm, setSelectedTerm] = useState(0);
  const { terms, isLoading } = useTerms();
  const { academicYear } = useCurrentAcademicSession();

  const form = useForm<FormType>({
    defaultValues: {
      fields: [
        {
          name: "Term 1",
          fees: [
            {
              name: "",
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

  useEffect(() => {
    // set fields based on term length
    if (terms) {
      const initialValue = terms.map((item) => ({
        name: item.name,
        fees: [
          {
            name: "",
            dueDate: "",
            duration: "",
            category: "",
            classLevelIds: [],
            description: "",
            academicSessionId: academicYear?.id || "",
          },
        ],
      }));
      form.reset({ fields: initialValue });
    }
  }, [terms?.length, academicYear?.id]);

  function appendNewFee(index: number) {
    const currentValues = [...form.getValues().fields];
    currentValues[index].fees.push({
      name: "",
      amount: 0,
      dueDate: "",
      duration: "",
      category: "",
      classLevelIds: [],
      description: "",
      allowInstallmentPayment: false,
      disableFeesAfterPaymentPeriod: false,
      academicSessionId: academicYear?.id || "",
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

  return (
    <div className="lg:col-span-2 bg-[#DBE5F0] rounded-[20px] shadow-sm p-2 lg:p-6 space-y-6">
      {isLoading ? (
        <p>Loading ...</p>
      ) : (
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" id="schoolFeesForm">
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
      )}
    </div>
  );
};

export default SchoolFeesForm;

interface FeeField {
  name: string;
  amount: number;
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
  const { terms, isLoading } = useTerms();
  const { academicYear } = useCurrentAcademicSession();

  const options = useMemo(() => {
    return terms.map((item) => {
      return {
        label: item.name,
        value: item.name,
      };
    });
  }, [terms.length]);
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
          {fields[index]?.fees?.map((val, fieldIndex) => (
            <div key={fieldIndex} className="bg-[#DBE5F0] w-[97%] p-6 rounded-lg space-y-6 relative">
              <div className="bg-gray-50 w-[97%] p-6 rounded-lg space-y-6 relative">
                <div className="space-y-4">
                  {/* Fee Name and Amount */}
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <InputField
                        name={`fields.${index}.fees.${fieldIndex}.name`}
                        control={control}
                        label="Name of fees"
                        placeholder={"e.g. Tuition"}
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
                      <label className="mb-2 font-medium text-xs lg:text-sm text-gray-500 block">Due Date</label>
                      <DatePicker
                        name={`fields.${index}.fees.${fieldIndex}.dueDate`}
                        control={control}
                        className="flex-1 border-grey-200 rounded-[5px] text-sm"
                      />
                    </div>

                    <SelectField
                      name={`fields.${index}.fees.${fieldIndex}.duration`}
                      control={control}
                      label="Duration of fees"
                      placeholder="e.g. Termly"
                      className="bg-white"
                      options={duration}
                    />

                    <SelectField
                      name={`fields.${index}.fees.${fieldIndex}.category`}
                      control={control}
                      label="Category"
                      placeholder="Mandatory fees"
                      className="bg-white"
                      options={category}
                    />
                  </div>

                  {/* Applicable Classes */}
                  <FormField
                    name={`fields.${index}.fees.${fieldIndex}.classLevelIds`}
                    control={control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="mb-2 font-medium text-xs lg:text-sm text-gray-500">Applicable Classes</FormLabel>
                        <FormControl>
                          <ClassListAutoComplete
                            name={`fields.${index}.fees.${fieldIndex}.classLevelIds`}
                            defaultValues={field.value}
                            onFieldChange={(val) => field.onChange(val)}
                            className=" bg-white h-full px-5 py-2 lg:p-3"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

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
                      name: "",
                      amount: 0,
                      academicSessionId: academicYear?.id || "",
                      dueDate: "",
                      duration: "",
                      category: "",
                      description: "",
                      classLevelIds: [],
                      allowInstallmentPayment: false,
                      disableFeesAfterPaymentPeriod: false,
                    })
                  }
                  className="bg-[#CFE5FC] font-medium rounded-full px-4 py-2 flex gap-1 text-sm items-center"
                >
                  <PlusIcon />
                  <span>Add new fee</span>
                </button>
              </div>
              <div className="bg-white rounded-lg p-6 ">
                <div className="space-y-2 mb-4">
                  <FormField
                    control={control}
                    name={`fields.${index}.fees.${fieldIndex}.disableFeesAfterPaymentPeriod`}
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
                    name={`fields.${index}.fees.${fieldIndex}.allowInstallmentPayment`}
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between w-fit gap-[35px]">
                        <FormLabel className="text-sm font-normal">
                          Allow payment by installment (applied on total fees)
                        </FormLabel>
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} className="w-[26.67px] h-[21.71px]" />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                <InstallmentForm control={control} fieldIndex={fieldIndex} index={index} />
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

interface Props {
  fieldIndex: number;
  control: Control<FieldValues>;
  index: number;
}

function InstallmentForm({ control, index, fieldIndex }: Props) {
  const { watch } = useFormContext();

  const allowsInstallment = watch(`fields.${index}.fees.${fieldIndex}.allowInstallmentPayment`);

  if (!allowsInstallment) {
    return null;
  }

  return (
    <div className="bg-grey-100 py-3 px-6 grid grid-cols-2 gap-4 rounded-[10px]">
      <SelectField
        name={`fields.${index}.fees.${fieldIndex}.installmentFrequency`}
        control={control}
        label="Installment Frequency"
        placeholder="e.g. Weekly"
        className="bg-white"
        options={installmentFrequency}
      />
      <InputField
        name={`fields.${index}.fees.${fieldIndex}.basePayment`}
        control={control}
        label="Base Payment (₦)"
        placeholder="10000"
        className="bg-white"
      />
    </div>
  );
}
