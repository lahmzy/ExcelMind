import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { useAdminGetStaffAttendanceConfig } from "@/hooks/graphql/queries/admin/hr-administration/staff-attendance/useAdminGetStaffAttendanceConfig";
import { to24HourFormat } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { Add, Category2, MessageQuestion } from "iconsax-react";
import { Loader } from "lucide-react";
import React, { FC, useEffect } from "react";
import { Control, useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { staffOptions } from "./staffAttendanceData";

const FormSchema = z.object({
  configs: z.array(
    z.object({
      category: z.string().min(2, "Attendance Type is required"),
      id: z.string().optional(),
      attendanceStartTime: z.string().min(1, "Attendance Start Time is required"),
      attendanceEndTime: z.string().min(1, "Attendance End Time is required"),
      lateMarkingStartTime: z.string().min(1, "Late Marking Start Time is required"),
      lateMarkingEndTime: z.string().min(1, "Late Marking End Time is required"),
      // allowManualUpdate: z.boolean(),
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
        <div className="">
          {/* <SelectField
            control={control}
            name={`configs.${index}.category`}
            options={staffOptions}
            className="placeholder:text-sm rounded-[5px] text-sm "
            placeholder="Attendance Staff Type"
            disabled
          /> */}
          <p className=" flex whitespace-nowrap flex-col justify-center items-center border border-grey-200 px-4 h-[51px] rounded-[5px]">
            {index === 0 ? "Teachers" : "Other Staff"}
          </p>
        </div>
      </header>
      <main className="bg-background rounded-b-[10px] py-2 px-5 pb-8 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <InputField
            type="time"
            control={form.control}
            name={`configs.${index}.attendanceStartTime`}
            label="Attendance Start Time"
          />
          <InputField
            type="time"
            control={form.control}
            name={`configs.${index}.attendanceEndTime`}
            label="Attendance End Time"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <InputField
            type="time"
            control={form.control}
            name={`configs.${index}.lateMarkingStartTime`}
            label="Late Marking Start Time"
          />
          <InputField
            type="time"
            control={form.control}
            name={`configs.${index}.lateMarkingEndTime`}
            label="Late Marking End Time"
          />
        </div>
        {/* <FormField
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
        /> */}
      </main>
    </section>
  );
});

FormSection.displayName = "FormSection";

interface AttendanceConfigurationFormProp {
  onSubmit: (data: FormType) => void;
}

const AttendanceConfigurationForm: FC<AttendanceConfigurationFormProp> = ({ onSubmit }) => {
  const { data: attendanceConfigData, loading } = useAdminGetStaffAttendanceConfig();

  console.log(attendanceConfigData);

  const form = useForm<FormType>({
    defaultValues: {
      configs: [
        {
          category: "TEACHER",
          attendanceStartTime: "",
          attendanceEndTime: "",
          lateMarkingStartTime: "",
          lateMarkingEndTime: "",
          id: "",
        },
        {
          category: "OTHER",
          attendanceStartTime: "",
          attendanceEndTime: "",
          lateMarkingStartTime: "",
          lateMarkingEndTime: "",
          id: "",
        },
      ],
    },
    resolver: zodResolver(FormSchema),
  });

  useEffect(() => {
    if (attendanceConfigData && attendanceConfigData.length > 0) {
      const mappedData = attendanceConfigData.map((item, index) => ({
        category: item.category,
        attendanceStartTime: to24HourFormat(item.attendanceStartTime),
        attendanceEndTime: to24HourFormat(item.attendanceEndTime),
        lateMarkingStartTime: to24HourFormat(item.lateMarkingStartTime),
        lateMarkingEndTime: to24HourFormat(item.lateMarkingEndTime),
        allowManualUpdate: false,
        id: `backend-id-${index}`,
      }));

      form.reset({ configs: mappedData });
    }
  }, [attendanceConfigData, form]);

  const { append, fields, remove } = useFieldArray({
    name: "configs",
    control: form.control,
  });

  return (
    <Form {...form}>
      <form id="attendanceConfiguration" onSubmit={form.handleSubmit(onSubmit)} className="border space-y-12 mt-8">
        {loading ? (
          <div className="flex justify-center py-8">
            <Loader className="animate-spin" />
          </div>
        ) : (
          <>
            {fields?.map((field, index) => (
              <FormSection key={field.id} index={index} control={form.control} form={form} />
            ))}
            {/* <Badge
              onClick={() =>
                append({
                  category: "",
                  attendanceStartTime: "",
                  attendanceEndTime: "",
                  lateMarkingStartTime: "",
                  lateMarkingEndTime: "",
                  // allowManualUpdate: false,
                  id: `new-id-${fields.length + 1}`,
                })
              }
              className="flex items-center gap-2 cursor-pointer text-foreground group bg-background rounded-full px-4 py-2 w-[145px] ml-auto whitespace-nowrap mr-4"
            >
              <Add size={24} color="#107FEF" />
              <span className="inline-block text-foreground group-hover:text-white font-medium text-xs">Add department</span>
            </Badge> */}
          </>
        )}
      </form>
    </Form>
  );
};

export default AttendanceConfigurationForm;
