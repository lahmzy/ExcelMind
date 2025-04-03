import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { Add, Category2, MessageQuestion } from "iconsax-react";
import { Loader } from "lucide-react";
import React, { FC, useEffect } from "react";
import { Control, useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { staffOptions } from "./staffAttendanceData";

const FormSchema = z.object({
  attendanceStructure: z.array(
    z.object({
      attendanceType: z.string().min(2, "Attendance Type is required"),
      id: z.string().optional(),
      attendanceStartTime: z.string().min(1, "Attendance Start Time is required"),
      attendanceEndTime: z.string().min(1, "Attendance End Time is required"),
      lateMarkingStartTime: z.string().min(1, "Late Marking Start Time is required"),
      lateMarkingEndTime: z.string().min(1, "Late Marking End Time is required"),
      allowManualUpdate: z.boolean(),
    }),
  ),
});

interface SectionProps {
  index: number;
  control: Control<FormType>;
  form: ReturnType<typeof useForm<FormType>>;
}

export type FormType = z.infer<typeof FormSchema>;

const FormSection = React.memo(({ control, index, form }: SectionProps) => {
  return (
    <section className="flex flex-col gap-4 px-5">
      <header className="bg-background rounded-t-[10px] flex items-center gap-2 py-6 px-5">
        <Category2 size={20} color="#8999A9" />
        <div className="sm:min-w-[219px]">
          <SelectField
            control={control}
            name={`attendanceStructure.${index}.attendanceType`}
            options={staffOptions}
            className="placeholder:text-sm rounded-[5px] text-sm "
            placeholder="Attendance Staff Type"
          />
        </div>
      </header>
      <main className="bg-background rounded-b-[10px] py-2 px-5 pb-8 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <InputField
            type="time"
            control={form.control}
            name={`attendanceStructure.${index}.attendanceStartTime`}
            label="Attendance Start Time"
          />
          <InputField
            type="time"
            control={form.control}
            name={`attendanceStructure.${index}.attendanceEndTime`}
            label="Attendance End Time"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <InputField
            type="time"
            control={form.control}
            name={`attendanceStructure.${index}.lateMarkingStartTime`}
            label="Late Marking Start Time"
          />
          <InputField
            type="time"
            control={form.control}
            name={`attendanceStructure.${index}.lateMarkingEndTime`}
            label="Late Marking End Time"
          />
        </div>
        <FormField
          control={form.control}
          name={`attendanceStructure.${index}.allowManualUpdate`}
          render={({ field }) => (
            <FormItem className="flex items-center gap-2">
              <div className="flex gap-2 items-center">
                <MessageQuestion size={16} color={"#107FEF"} />
                <FormLabel className="font-medium text-sm tracking-[0%] text-black">Allow Manual Update of attendance</FormLabel>
              </div>
              <FormControl className="!mb-2 bg-yellow-500">
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="data-[state=checked]:bg-success-green"
                />
              </FormControl>
            </FormItem>
          )}
        />
      </main>
    </section>
  );
});

FormSection.displayName = "FormSection";

interface AttendanceConfigurationFormProp {
  onSubmit: (data: FormType) => void;
}

const AttendanceConfigurationForm: FC<AttendanceConfigurationFormProp> = ({ onSubmit }) => {
  const form = useForm<FormType>({
    defaultValues: {
      attendanceStructure: [
        {
          attendanceType: "teachers",
          attendanceStartTime: "08:00",
          attendanceEndTime: "10:00",
          lateMarkingStartTime: "10:01",
          lateMarkingEndTime: "10:30",
          allowManualUpdate: false,
          id: "dummy-id-1",
        },
        {
          attendanceType: "other_staff",
          attendanceStartTime: "12:00",
          attendanceEndTime: "14:00",
          lateMarkingStartTime: "14:01",
          lateMarkingEndTime: "14:30",
          allowManualUpdate: true,
          id: "dummy-id-2",
        },
      ],
    },
    resolver: zodResolver(FormSchema),
  });



  const { append, fields, remove } = useFieldArray({
    name: "attendanceStructure",
    control: form.control,
 
  });

  
  return (
    <Form {...form}>
      <form id="attendanceConfiguration" onSubmit={form.handleSubmit(onSubmit)} className="border space-y-12 mt-8">
        {fields?.map((field, index) => <FormSection key={field.id} index={index} control={form.control} form={form} />)}
        <Badge
          onClick={() =>
            append({
              attendanceType: "",
              attendanceStartTime: "",
              attendanceEndTime: "",
              lateMarkingStartTime: "",
              lateMarkingEndTime: "",
              allowManualUpdate: false,
              id: `dummy-id-${fields.length + 1}`,
            })
          }
          className="flex items-center gap-2 cursor-pointer  text-foreground group bg-background rounded-full px-4 py-2 w-[145px] ml-auto whitespace-nowrap mr-4"
        >
          <Add size={24} color="#107FEF" />
          <span className="inline-block text-foreground group-hover:text-white font-medium text-xs">Add department</span>
        </Badge>
      </form>
    </Form>
  );
};

export default AttendanceConfigurationForm;
