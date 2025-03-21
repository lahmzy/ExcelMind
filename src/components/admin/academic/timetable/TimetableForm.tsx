"use client";

import AutoComplete from "@/components/form/AutoComplete";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { Information } from "iconsax-react";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

const TimetableFormSchema = z.object({
  sameForAll: z.boolean(),
  daysOfTheWeek: z.array(z.string()),
  startTime: z.string(),
  endTime: z.string(),
  assemblyDays: z.array(z.string()),
  assemblyStartTime: z.string(),
  assemblyEndTime: z.string(),
  periodPerDay: z
    .number()
    .or(z.string().transform((val) => parseFloat(val)))
    .refine((val) => !isNaN(val), "'Total Score' must be a valid number"),
  breakPeriod: z.array(
    z.object({
      name: z.string(),
      startTime: z.string(),
      endTime: z.string(),
    }),
  ),
});

type TimetableFormType = z.infer<typeof TimetableFormSchema>;

const daysOfWeek = [
  {
    title: "Monday",
    value: "MONDAY",
  },
  {
    title: "Tuesday",
    value: "TUESDAY",
  },
  {
    title: "Wednesday",
    value: "WEDNESDAY",
  },
  {
    title: "Thursday",
    value: "THURSDAY",
  },
  {
    title: "Friday",
    value: "FRIDAY",
  },
  {
    title: "Saturday",
    value: "SATURDAY",
  },
  {
    title: "Sunday",
    value: "SUNDAY",
  },
];

const TimetableForm = () => {
  const router = useRouter();
  const form = useForm<TimetableFormType>({
    defaultValues: {
      assemblyDays: [],
      assemblyEndTime: "",
      assemblyStartTime: "",
      breakPeriod: [{ name: "", startTime: "", endTime: "" }],
      daysOfTheWeek: [],
      endTime: "",
      periodPerDay: 1,
      sameForAll: false,
      startTime: "",
    },
    resolver: zodResolver(TimetableFormSchema),
  });

  const { fields, append } = useFieldArray({
    name: "breakPeriod",
    control: form.control,
  });
  return (
    <Form {...form}>
      <form>
        <div className="space-y-8">
          <FormField
            control={form.control}
            name="sameForAll"
            render={({ field }) => (
              <FormItem className="flex items-center border-b-0 flex-row justify-between p-3 bg-[#E1F8F9] rounded-[5px]">
                <div className="space-y-0.5 flex gap-3 items-center">
                  <Information size={16} color="#08CCD5" />
                  <FormLabel className="font-medium text-base tracking-[0%] text-black">
                    Use the same timetable structure for all classes
                  </FormLabel>
                </div>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} className="w-[26.67px] h-[21.71px]" />
                </FormControl>
              </FormItem>
            )}
          />
          <section className="space-y-6 px-8">
            <AutoComplete
              control={form.control}
              name="daysOfTheWeek"
              label="School Days Per Week"
              placeholder=""
              data={daysOfWeek}
              inputStyles={{
                paddingBlock: ".95rem !important",
              }}
            />
            <div className="grid grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="startTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-medium text-xs lg:text-sm text-black">School Activities Start Time</FormLabel>
                    <FormControl>
                      <input
                        type="time"
                        id="startTime"
                        className="w-full text-black placeholder:text-sm px-5 py-2 lg:p-3 border bg-background font-medium lg:text-base rounded-[5px] border-grey-200 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="endTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-medium text-xs lg:text-sm text-black">School Activities End Time</FormLabel>
                    <FormControl>
                      <input
                        type="time"
                        id="endTime"
                        className="w-full text-black placeholder:text-sm px-5 py-2 lg:p-3  border  bg-background font-medium lg:text-base rounded-[5px] border-grey-200 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            <div className="px-4 py-3 bg-[#FBFDFE] border border-grey-100">
              <Label className="font-medium text-xs lg:text-sm text-black mb-3 block">Assembly Period</Label>
              <hr />
              <div className="mt-5 space-y-5">
                <AutoComplete
                  control={form.control}
                  name="assemblyDays"
                  //   label="School Days Per Week"
                  placeholder=""
                  data={daysOfWeek}
                  inputStyles={{
                    paddingBlock: ".75rem !important",
                  }}
                />
                <div className="flex gap-4">
                  <FormField
                    control={form.control}
                    name="startTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-medium text-xs lg:text-sm text-grey-500">Start Time</FormLabel>
                        <FormControl>
                          <input
                            type="time"
                            id="startTime"
                            className="w-full text-black placeholder:text-sm px-5 py-2 lg:p-3 border bg-background font-medium lg:text-base rounded-[5px] border-grey-200 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="endTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-medium text-xs lg:text-sm text-grey-500">End Time</FormLabel>
                        <FormControl>
                          <input
                            type="time"
                            id="endTime"
                            className="w-full text-black placeholder:text-sm px-5 py-2 lg:p-3 border bg-background font-medium lg:text-base rounded-[5px] border-grey-200 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-2">
                  <SelectField
                    control={form.control}
                    name="periodPerDay"
                    placeholder="Choose total periods to be taken a day"
                    label="Total Periods Per Day"
                    options={[
                      { label: "1", value: "1" },
                      { label: "2", value: "2" },
                    ]}
                    className="placeholder:text-sm px-5 py-2 lg:p-3 h-auto"
                  />
                </div>
              </div>
            </div>
            <div className="px-4 py-3 bg-[#FBFDFE] border border-grey-100 space-y-5">
              <Label className="font-medium text-xs lg:text-sm text-black mb-3 block">Break Period</Label>
              <hr />
              <div className="items-center text-sm border-b-0 flex gap-3 p-3 bg-[#E1F8F9] rounded-[5px]">
                <Information size={16} color="#08CCD5" />
                Select a name and time period for the break, you can create more than one
              </div>
              <div className="">
                {fields?.map((field, index) => (
                  <div className="grid grid-cols-2 gap-4" key={index}>
                    <InputField
                      control={form.control}
                      name={`breakPeriod.${index}.name`}
                      label="Break Name"
                      placeholder="e.g. Lunch"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <FormField
                        control={form.control}
                        name={`breakPeriod.${index}.startTime`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-medium text-xs lg:text-sm text-grey-500">Start Time</FormLabel>
                            <FormControl>
                              <input
                                type="time"
                                id="startTime"
                                className="w-full text-black placeholder:text-sm px-5 py-2 lg:p-3 border bg-background font-medium lg:text-base rounded-[5px] border-grey-200 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`breakPeriod.${index}.endTime`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-medium text-xs lg:text-sm text-grey-500">End Time</FormLabel>
                            <FormControl>
                              <input
                                type="time"
                                id="endTime"
                                className="w-full text-black placeholder:text-sm px-5 py-2 lg:p-3  border  bg-background font-medium lg:text-base rounded-[5px] border-grey-200 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <div className="flex justify-end gap-4">
            <DialogClose className="font-medium text-[#094989] py-[14px] px-4 border border-grey-200 rounded-[5px]">
              Cancel
            </DialogClose>
            <FormButton type="button" className="w-fit" onClick={() => router.push("/admin/academic/timetable/create-timetable")}>
              Create Timetable Structure
            </FormButton>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default TimetableForm;
