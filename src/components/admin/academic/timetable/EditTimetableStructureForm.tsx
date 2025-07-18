"use client";

import AutoComplete from "@/components/form/AutoComplete";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { UPDATE_TIMETABLE_STRUCTURE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import {
  GET_TIMETABLE_STRUCTURE,
  useTimetableStructures,
} from "@/hooks/graphql/queries/admin/academics/timetable/useTimetableStructure";
import { useTempTimetableStore } from "@/store/admin-tempTimetable-store";
import { ApolloQueryResult, OperationVariables, useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Add, Information } from "iconsax-react";
import { Loader } from "lucide-react";
import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const TimetableFormSchema = z.object({
  assemblyDays: z.array(z.object({ title: z.string(), value: z.string() })),
  assemblyEndTime: z.string(),
  assemblyStartTime: z.string(),
  breakPeriods: z.array(
    z.object({
      name: z.string(),
      startTime: z.string(),
      endTime: z.string(),
    }),
  ),
  //   classLevelId: z.string(),
  id: z.string().min(1, "Timetable structure ID is required"),
  schoolActivitiesEndTime: z.string(),
  schoolActivitiesStartTime: z.string(),
  schoolDays: z.array(z.object({ title: z.string(), value: z.string() })),
  isDefault: z.boolean(),
  totalPeriodsPerDay: z.union([
    z.string(),
    z
      .number()
      .or(z.string().transform((val) => parseFloat(val)))
      .refine((val) => !isNaN(val), "'Total Period Per Day' must be a valid number"),
  ]),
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

const EditTimetableStructureForm = ({
  selectedClassId,
  open,
  setOpen,
  refetchTimetable,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedClassId: string;
  refetchTimetable: any;
}) => {
  const { data: timetableStructure, isLoading: structureLoading } = useTimetableStructures();
  const { replaceTimetableIds } = useTempTimetableStore();

  const form = useForm<TimetableFormType>({
    defaultValues: {
      assemblyDays: [
        { value: "MONDAY", title: "monday" },
        { value: "TUESDAY", title: "tuesday" },
        { value: "WEDNESDAY", title: "wednesday" },
        { value: "THURSDAY", title: "thursday" },
        { value: "FRIDAY", title: "friday" },
      ],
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

  const { fields, append } = useFieldArray({
    name: "breakPeriods",
    control: form.control,
  });

  const classPeriods = Array.from({ length: 14 }, (_, i) => ({
    label: (i + 1).toString(),
    value: (i + 1).toString(),
  }));

  useEffect(() => {
    if (selectedClassId && timetableStructure && !structureLoading) {
      // reset form values when class template changes
      const selectedStructure = timetableStructure?.find((item) => item.id === selectedClassId);

      if (selectedStructure) {
        form.reset({
          assemblyDays:
            selectedStructure?.assemblyDays?.map(
              (day) => daysOfWeek.find((d) => d.value?.toLowerCase() === day.toLowerCase()) || { title: "", value: "" },
            ) || [],
          assemblyEndTime: selectedStructure?.assemblyEndTime || "",
          assemblyStartTime: selectedStructure?.assemblyStartTime || "",
          breakPeriods: selectedStructure?.breakPeriods || [{ name: "", startTime: "", endTime: "" }],
          isDefault: selectedStructure?.isDefault || false,
          schoolActivitiesStartTime: selectedStructure?.schoolActivitiesStartTime || "",
          schoolActivitiesEndTime: selectedStructure?.schoolActivitiesEndTime || "",
          schoolDays:
            selectedStructure?.schoolDays?.map(
              (day) => daysOfWeek.find((d) => d.value?.toLowerCase() === day.toLowerCase()) || { title: "", value: "" },
            ) || [],
          id: selectedStructure?.id,
          totalPeriodsPerDay: selectedStructure?.totalPeriodsPerDay.toString() || "1",
        });
      } else if (!structureLoading) {
        // Only show error if not loading
        console.error("Timetable structure not found with ID:", selectedClassId);
        toast.error("Timetable structure not found. Please refresh and try again.");
      }
    }
  }, [selectedClassId, timetableStructure, structureLoading]);

  const [updateTimetableStructure, { loading }] = useMutation(UPDATE_TIMETABLE_STRUCTURE, {
    onCompleted: (data) => {
      if (data?.admin_updateTimetableStructure.status === "success") {
        toast.success(data?.admin_updateTimetableStructure.message);
        console.log("REPLACED IDS", data?.admin_updateTimetableStructure.data.regeneratedTimetableIds);
        replaceTimetableIds(data?.admin_updateTimetableStructure.data.regeneratedTimetableIds);
        refetchTimetable();
        setOpen(false); // Close the modal after successful update
      } else {
        toast.error(data?.admin_updateTimetableStructure.message);
      }
    },
    onError: (error) => {
      toast.error(error.message);
      console.error("Error updating timetable structure", error);
    },
    refetchQueries: [{ query: GET_TIMETABLE_STRUCTURE }],
  });

  function submit(val: TimetableFormType) {
    // Validate that we have a valid ID before submitting
    if (!val.id || val.id.trim() === "") {
      toast.error("Unable to update: Timetable structure ID is missing. Please refresh and try again.");
      return;
    }

    const payload = {
      ...val,
      assemblyDays: val.schoolDays.flatMap((day) => day.value), //for time period consistency, each school day will have an assembly
      schoolDays: val.schoolDays.flatMap((day) => day.value),
      totalPeriodsPerDay: Number(val.totalPeriodsPerDay),
    };

    updateTimetableStructure({
      variables: { updateTimetableStructure: payload },
    });
  }

  return (
    <Form {...form}>
      {structureLoading ? (
        <div className="flex items-center justify-center">
          <Loader className="animate-spin" size={24} />
        </div>
      ) : (
        <form>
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
                key={Date.now()}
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
                      key={Date.now()}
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
              <FormButton isLoading={loading} onClick={form.handleSubmit(submit)} type="button" className="w-fit">
                Update Timetable Structure
              </FormButton>
            </div>
          </div>
        </form>
      )}
    </Form>
  );
};

export default EditTimetableStructureForm;
