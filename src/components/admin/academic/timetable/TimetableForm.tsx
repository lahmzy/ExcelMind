"use client";

import AutoComplete from "@/components/form/AutoComplete";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import CustomSelect from "@/components/select/CustomSelect";
import CustomTabs from "@/components/tabs/Tabs";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CREATE_TIMETABLE_STRUCTURE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import { useTimetableStructures } from "@/hooks/graphql/queries/admin/useTimetableStructure";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Add, Information } from "iconsax-react";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const TimetableFormSchema = z.object({
  assemblyDays: z.array(z.string()),
  assemblyEndTime: z.string(),
  assemblyStartTime: z.string(),
  breakPeriods: z.array(
    z.object({
      name: z.string(),
      startTime: z.string(),
      endTime: z.string(),
    }),
  ),
  schoolActivitiesEndTime: z.string(),
  schoolActivitiesStartTime: z.string(),
  schoolDays: z.array(z.object({ title: z.string(), value: z.string() })),
  isDefault: z.boolean(),
  totalPeriodsPerDay: z
    .number()
    .or(z.string().transform((val) => parseFloat(val)))
    .refine((val) => !isNaN(val), "'Total Period Per Day' must be a valid number"),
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

function TemplateComp() {
  const { data: timetableStructure, isLoading: structureLoading } = useTimetableStructures();

  console.log({ timetableStructure });
  return (
    <div className="w-fit mb-8">
      <CustomSelect label="Templates Available" options={[{ label: "JSS1", value: "Jss 2" }]} />
    </div>
  );
}

const TimetableForm = () => {
  const router = useRouter();

  const { data: timetableStructure, isLoading: structureLoading } = useTimetableStructures();

  const form = useForm<TimetableFormType>({
    defaultValues: {
      assemblyDays: ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"],
      assemblyEndTime: "",
      assemblyStartTime: "",
      breakPeriods: [{ name: "", startTime: "", endTime: "" }],
      isDefault: false,
      schoolActivitiesStartTime: "",
      schoolActivitiesEndTime: "",
      schoolDays: [],
      totalPeriodsPerDay: 1,
    },
    resolver: zodResolver(TimetableFormSchema),
  });

  const tabs = [
    {
      id: "all",
      label: "Use an Existing Template",
      component: <TemplateComp />,
    },
    {
      id: "draft",
      label: "Create New Timetable Structure",
      component: <p></p>,
    },
  ];

  const { fields, append } = useFieldArray({
    name: "breakPeriods",
    control: form.control,
  });

  const classPeriods = Array.from({ length: 14 }, (_, i) => ({
    label: (i + 1).toString(),
    value: (i + 1).toString(),
  }));

  const [createTimetableStructure, { loading }] = useMutation(CREATE_TIMETABLE_STRUCTURE, {
    onCompleted: (data) => {
      if (data?.admin_createTimetableStructure.status === "success") {
        toast.success(data?.admin_createTimetableStructure.message);
        router.push(`/admin/academic/timetable/create-timetable?id=${data?.admin_createTimetableStructure.data.id}`);
      } else {
        toast.error(data?.admin_createTimetableStructure.message);
      }
    },
    onError: (error) => {
      toast.success(error.message);
      console.error("Error creating timetable structure", error);
    },
  });

  function submit(val: TimetableFormType) {
    const payload = {
      ...val,
      schoolDays: val.schoolDays.flatMap((day) => day.value),
    };

    console.log({ payload });
    // createTimetableStructure({
    //   variables: { createTimetableStructureInput: payload },
    // });
  }

  console.log(form.formState.errors);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(submit)}>
        {timetableStructure && timetableStructure?.length > 0 && (
          <div className="">
            <Tabs defaultValue={tabs[0].id} className="w-full">
              <TabsList className="border-none w-full flex justify-start gap-5 bg-grey-100 rounded-none h-auto px-10">
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="data-[state=active]:border-b-2 text-grey-400 font-bold data-[state=active]:border-primary-blue-200 data-[state=active]:shadow-none py-3 my-0
                        data-[state=active]:text-black tracking-[0px] rounded-none px-4  
                        data-[state=active]:bg-transparent hover:text-black transition-colors"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {tabs.map((tab) => (
                <TabsContent key={tab.id} value={tab.id} className="mt-6">
                  <div className="">{tab.component}</div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        )}
        <div className="space-y-8">
          {!timetableStructure && (
            <FormField
              control={form.control}
              name="isDefault"
              render={({ field }) => (
                <FormItem className="flex items-center border-b-0 flex-row justify-between p-3 bg-[#E1F8F9] rounded-[5px]">
                  <div className="space-y-0.5 flex gap-3 items-center">
                    <Information size={16} color="#08CCD5" />
                    <FormLabel className="font-medium text-base tracking-[0%] text-black">
                      Use the same timetable structure for all classes
                    </FormLabel>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="data-[state=checked]:bg-success-green"
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          )}
          <section className="space-y-6 px-8">
            <AutoComplete
              control={form.control}
              name="schoolDays"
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
                name="schoolActivitiesStartTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-medium text-xs lg:text-sm text-black">School Activities Start Time</FormLabel>
                    <FormControl>
                      <input
                        type="time"
                        id="schoolActivitiesStartTime"
                        className="w-full text-black placeholder:text-sm px-5 py-2 lg:p-3 border bg-background font-medium lg:text-base rounded-[5px] border-grey-200 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="schoolActivitiesEndTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-medium text-xs lg:text-sm text-black">School Activities End Time</FormLabel>
                    <FormControl>
                      <input
                        type="time"
                        id="schoolActivitiesEndTime"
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
                {/* <AutoComplete
                  control={form.control}
                  name="assemblyDays"
                  //   label="School Days Per Week"
                  placeholder=""
                  data={daysOfWeek}
                  inputStyles={{
                    paddingBlock: ".75rem !important",
                  }}
                /> */}
                <div className="flex gap-4">
                  <FormField
                    control={form.control}
                    name="assemblyStartTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-medium text-xs lg:text-sm text-grey-500">Start Time</FormLabel>
                        <FormControl>
                          <input
                            type="time"
                            id="assemblyStartTime"
                            className="w-full text-black placeholder:text-sm px-5 py-2 lg:p-3 border bg-background font-medium lg:text-base rounded-[5px] border-grey-200 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="assemblyEndTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-medium text-xs lg:text-sm text-grey-500">End Time</FormLabel>
                        <FormControl>
                          <input
                            type="time"
                            id="assemblyEndTime"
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
                    name="totalPeriodsPerDay"
                    placeholder="Choose total periods to be taken a day"
                    label="Total Periods Per Day"
                    options={classPeriods}
                    className="placeholder:text-sm px-5 py-2 lg:p-3 h-auto"
                  />
                </div>
              </div>
            </div>
            <div className="px-4 py-3 bg-[#FBFDFE] border border-grey-100 space-y-5">
              <div className="flex justify-between items-center">
                <Label className="font-medium text-xs lg:text-sm text-black mb-3 block">Break Period</Label>
                <Button
                  type="button"
                  className="p-2 rounded-full size-[30px] flex justify-center items-center bg-primary-blue-100"
                  onClick={() => append({ endTime: "", name: "", startTime: "" })}
                >
                  <Add size={14} color="#107FEF" />
                </Button>
              </div>
              <hr />
              <div className="items-center text-sm border-b-0 flex gap-3 p-3 bg-[#E1F8F9] rounded-[5px]">
                <Information size={16} color="#08CCD5" />
                Select a name and time period for the break, you can create more than one
              </div>
              <div className="space-y-4">
                {fields?.map((_, index) => (
                  <div className="grid grid-cols-2 gap-4" key={index}>
                    <InputField
                      control={form.control}
                      name={`breakPeriods.${index}.name`}
                      label="Break Name"
                      placeholder="e.g. Lunch"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <FormField
                        control={form.control}
                        name={`breakPeriods.${index}.startTime`}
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
                        name={`breakPeriods.${index}.endTime`}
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
            <FormButton isLoading={loading} className="w-fit">
              Create Timetable Structure
            </FormButton>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default TimetableForm;
