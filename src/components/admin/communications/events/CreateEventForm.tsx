"use client";

import AutoComplete from "@/components/form/AutoComplete";
import DatePicker from "@/components/form/DatePicker";
import FileUpload from "@/components/form/FileUpload";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import Modal from "@/components/modal/Modal";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogClose, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { CREATE_EVENT } from "@/hooks/graphql/mutations/admin/auth/mutations";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { GET_SCHOOL_EVENTS } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import useFileUpload from "@/hooks/useFileUpload";
// import Message from "@/lib/icons/Message";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Message } from "iconsax-react";
import { Loader } from "lucide-react";
import moment from "moment";
import React, { useEffect, useMemo, useState } from "react";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const FormSchema = z.object({
  date: z.date({ required_error: "Please enter a valid date" }).transform((val) => new Date(val).toISOString()),
  description: z.string(),
  endTime: z.string().nonempty({ message: "Please enter a valid end time" }),
  eventBannerUrl: z.instanceof(File).nullish(),
  isRecurring: z.boolean(),
  location: z.string().optional(),
  parentClassLevelIds: z
    .array(z.object({ title: z.string(), value: z.string() }))
    .nonempty({ message: "Parents list must not be empty" }),
  recurrenceType: z.enum(["CUSTOM", "DAILY", "MONTHLY", "WEEKLY"]).optional(),
  repeatDates: z.array(z.string()).optional(),
  repeatDays: z.array(z.string()),
  repeatInterval: z
    .number()
    .or(z.string().transform((val) => parseFloat(val)))
    .refine((val) => !isNaN(val), "'Interval' must be a valid number")
    .optional(),
  sendAs: z.array(z.string()).nonempty({ message: "Please select at least one channel" }),
  skipWeekends: z.boolean().optional(),
  startTime: z.string().nonempty({ message: "Please enter a valid start time" }),
  studentClassLevelIds: z
    .array(z.object({ title: z.string(), value: z.string() }))
    .nonempty({ message: "Students list must not be empty" }),
  teacherClassLevelIds: z
    .array(z.object({ title: z.string(), value: z.string() }))
    .nonempty({ message: "Teachers list must not be empty" }),
  title: z.string().min(2, { message: "Title must be a minimum of 2 characters" }).nonempty(),
});

type FormType = z.infer<typeof FormSchema>;

const radioOptions = [
  {
    label: "In-app notification",
    Icon: <Message size={16} color="#EB6449" />,
    value: "IN_APP",
  },
  {
    label: "Email",
    Icon: <Message size={16} color="#EB6449" />,
    value: "EMAIL",
  },
  {
    label: "WhatsApp",
    Icon: <Message size={16} color="#EB6449" />,
    value: "WHATSAPP",
  },
  {
    label: "SMS",
    Icon: <Message size={16} color="#EB6449" />,
    value: "SMS",
  },
];

const eventRecurringOption = [
  {
    label: "Daily",
    value: "DAILY",
  },
  {
    label: "Weekly",
    value: "WEEKLY",
  },
  {
    label: "Monthly",
    value: "MONTHLY",
  },
  // {
  //   label: "Termly",
  //   value: "termly",
  // },
  {
    label: "Custom",
    value: "CUSTOM",
  },
];

const CreateEventForm = () => {
  const { isLoading } = useClassWithArms();
  const { classLevels } = useClassLevels();
  const [open, setOpen] = useState(false);

  const { loading, initiateFileUpload } = useFileUpload();

  const classes = useMemo(() => {
    if (classLevels) {
      return classLevels.map((item) => ({
        title: item.className,
        value: item.id,
      }));
    }
    return [];
  }, [classLevels?.length]);

  const form = useForm<FormType>({
    defaultValues: {
      description: "",
      endTime: "",
      isRecurring: false,
      location: "",
      parentClassLevelIds: [],
      repeatDates: [],
      repeatDays: [],
      sendAs: [],
      startTime: "",
      studentClassLevelIds: [],
      teacherClassLevelIds: [],
      title: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const isRecurring = form.watch("isRecurring");
  const recurrenceType = form.watch("recurrenceType");
  console.log(form.getValues());
  console.log(form.formState.errors);

  useEffect(() => {
    if (recurrenceType === "CUSTOM") {
      setOpen(true);
    }
  }, [recurrenceType]);

  const [createEvent, { loading: isPending }] = useMutation(CREATE_EVENT, {
    onCompleted: (data) => {
      toast.success(data.createEvent.message);
      form.reset({
        date: "",
        description: "",
        endTime: "",
        isRecurring: false,
        location: "",
        parentClassLevelIds: [],
        repeatDates: [],
        repeatDays: [],
        sendAs: [],
        startTime: "",
        studentClassLevelIds: [],
        teacherClassLevelIds: [],
        title: "",
        eventBannerUrl: null,
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
    refetchQueries: [{ query: GET_SCHOOL_EVENTS }],
  });

  async function send(val: FormType) {
    const payload = {
      ...val,
      eventBannerUrl: "",
      startTime: moment(val.startTime, "HH:mm").format("h:mm A"),
      endTime: moment(val.endTime, "HH:mm").format("h:mm A"),
      parentClassLevelIds: val.parentClassLevelIds.flatMap((item) => item.value),
      teacherClassLevelIds: val.teacherClassLevelIds.flatMap((item) => item.value),
      studentClassLevelIds: val.studentClassLevelIds.flatMap((item) => item.value),
    };

    if (val.eventBannerUrl) {
      const response = await initiateFileUpload(val.eventBannerUrl);
      if (response) {
        payload.eventBannerUrl = response;
      }
    }

    createEvent({
      variables: {
        createEventInput: payload,
      },
    });
  }

  return (
    <div>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(send)}>
          <div className="grid grid-cols-2 gap-16">
            <div className="space-y-4">
              <FileUpload control={form.control} name="eventBannerUrl" label="Event Banner (Optional)" />
              <InputField control={form.control} name="title" label="Event Title" placeholder="e.g. PTA Meeting" />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="mb-2 font-medium text-xs lg:text-sm text-gray-500">Event Description</FormLabel>
                    <FormControl>
                      <textarea
                        className="border p-3 text-black font-medium rounded-[5px] border-grey-200 px-4 placeholder:text-grey-400 focus:ring-0 focus:outline-none w-full resize-none placeholder:font-medium"
                        placeholder="Type your message here"
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <div className="rounded-[10px] border border-grey-200 space-y-4 p-4">
                <DatePicker control={form.control} name="date" label="Date" placeholder="DD/MM/YYYY" className="text-gray-400" />
                <div className="grid sm:grid-cols-2 gap-4 items-end">
                  <InputField control={form.control} name="startTime" type="time" label="Start Time" placeholder="00:00 AM" />
                  <InputField control={form.control} name="endTime" type="time" label="End Time" placeholder="00:00 AM" />
                </div>
                <FormField
                  control={form.control}
                  name="isRecurring"
                  render={({ field }) => (
                    <FormItem className="flex border-b-0 flex-row items-center justify-between rounded-lg">
                      <div className="space-y-0.5">
                        <FormLabel className="font-medium text-sm tracking-[0%] text-black">Make Event Recurring</FormLabel>
                        <FormDescription className="text-xs font-medium text-grey-500 tracking-[0px]">
                          Enable this option to automatically repeat the event at regular intervals
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} className="w-[26.67px] h-[21.71px]" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                {isRecurring && (
                  <SelectField control={form.control} label="Repeat event" name="recurrenceType" options={eventRecurringOption} />
                )}
              </div>
            </div>
            <div className="space-y-4">
              {isLoading ? (
                <Loader className="animate-spin" />
              ) : (
                <>
                  <div className="">
                    <AutoComplete
                      control={form.control}
                      name="studentClassLevelIds"
                      label="Add Students"
                      placeholder=""
                      data={classes}
                      inputStyles={{
                        paddingBlock: ".75rem !important",
                      }}
                    />
                  </div>
                  <div>
                    <AutoComplete
                      control={form.control}
                      name="teacherClassLevelIds"
                      label="Add Teachers"
                      placeholder=""
                      data={classes}
                      inputStyles={{
                        paddingBlock: ".75rem !important",
                      }}
                    />
                  </div>
                  <div>
                    <AutoComplete
                      control={form.control}
                      name="parentClassLevelIds"
                      label="Add Parents"
                      placeholder=""
                      data={classes}
                      inputStyles={{
                        paddingBlock: ".75rem !important",
                      }}
                    />
                  </div>
                </>
              )}
              <InputField control={form.control} name="location" label="Location" placeholder="e.g School Auditorium" />
              <FormField
                control={form.control}
                name="sendAs"
                render={() => (
                  <FormItem>
                    <FormLabel className="font-medium text-sm tracking-[0%] text-black">Send As</FormLabel>
                    <div className="flex gap-4 flex-wrap">
                      {radioOptions.map((item) => (
                        <FormField
                          key={item.value}
                          control={form.control}
                          name="sendAs"
                          render={({ field }) => {
                            return (
                              <FormItem key={item.value} className="flex flex-row items-start space-x-3 space-y-0 mb-2">
                                <FormLabel className="font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-[10px]">
                                  <span className="flex flex-1  items-center gap-3 min-w-[100px]">
                                    {item.Icon}
                                    <span className="text-black font-medium">{item.label}</span>
                                  </span>
                                  <FormControl>
                                    <Checkbox
                                      className="size-4 bg-white data-[state=checked]:bg-primary-blue-300 border-[1.5px] border-grey-400"
                                      checked={field.value?.includes(item.value)}
                                      onCheckedChange={(checked) => {
                                        const currentValues = [...(field.value || [])];
                                        if (checked) {
                                          field.onChange([...currentValues, item.value]);
                                        } else {
                                          field.onChange(currentValues.filter((value) => value !== item.value));
                                        }
                                      }}
                                    />
                                  </FormControl>
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <div className="flex justify-end gap-[15px] mt-[31px]">
            <DialogClose className=" h-auto text-primary-blue-300 bg-white border border-grey-200 rounded-[5px] py-[14px] px-4">
              Cancel
            </DialogClose>
            <FormButton className="w-fit">Send Event</FormButton>
          </div>
          <CustomEvent open={open} setOpen={setOpen} />
        </form>
      </FormProvider>
    </div>
  );
};

const frequencyOptions = ["Days", "Week", "Month", "Year", "Term"];

const daysOfWeek = [
  {
    label: "Mon",
    value: "MONDAY",
  },
  {
    label: "Tue",
    value: "TUESDAY",
  },
  {
    label: "Weds",
    value: "WEDNESDAY",
  },
  {
    label: "Thurs",
    value: "THURSDAY",
  },
  {
    label: "Fri",
    value: "FRIDAY",
  },
  {
    label: "Sat",
    value: "SATURDAY",
  },
  {
    label: "Sun",
    value: "SUNDAY",
  },
];
function CustomEvent({ open, setOpen }: { open: boolean; setOpen: React.Dispatch<React.SetStateAction<boolean>> }) {
  const { terms } = useTerms();
  const [val, setVal] = useState({
    repeatTimes: "",
    repeatFrequency: "",
    repeatDays: [],
  });

  const form = useFormContext<FormType>();

  const termOptions = useMemo(() => {
    return terms.map((term) => ({
      label: term.name,
      value: term.name,
    }));
  }, [terms?.length]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Modal contentProps={{ className: "max-w-[425px] min-w-max mx-auto" }}>
        <DialogTitle className="mb-4 font-bold text-xl tracking-[0%] text-black">Set Custom Recurrence for Event</DialogTitle>
        <Separator className="mb-6" />
        <div className="space-y-5">
          <div className="border-b border-grey-100 pb-6 flex gap-4 items-center">
            <span className="font-bold text-sm tracking-[0%] text-black">Repeat every</span>
            <div className="flex gap-2">
              <InputField control={form.control} name="repeatInterval" placeholder="e.g. 1" />
              {/* <Input
                className="px-2 py-[9px] text-base font-medium tracking-[0%] border-[0.5px] border-grey-200 text-black rounded"
                placeholder="e.g. 1"
                type="number"
                name="repeatTimes"
                value={val.repeatTimes}
                onChange={(e) => setVal({ ...val, repeatTimes: e.target.value })}
              /> */}
              <Select onValueChange={(item) => setVal({ ...val, repeatFrequency: item })}>
                <SelectTrigger className="px-4 py-[9px]">
                  <SelectValue placeholder="Select value" />
                </SelectTrigger>
                <SelectContent>
                  {frequencyOptions.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          {val.repeatFrequency === "Week" && (
            <div className="border-b border-grey-100 pb-6 flex gap-4 items-center">
              <FormField
                control={form.control}
                name="repeatDays"
                render={() => (
                  <FormItem className="w-full space-y-3">
                    <FormLabel className="font-bold text-sm tracking-[0%] text-black">Repeat on</FormLabel>
                    <div className="flex  gap-6">
                      {daysOfWeek.map((item) => (
                        <FormField
                          key={item.value}
                          control={form.control}
                          name="repeatDays"
                          render={({ field }) => {
                            return (
                              <FormItem key={item.value} className="flex flex-row items-start">
                                <FormLabel className="font-normal gap-1 flex items-center ">
                                  <FormControl>
                                    <Checkbox
                                      className="size-4 bg-white data-[state=checked]:bg-primary-blue-300 border-[1.5px] border-grey-400"
                                      checked={field.value?.includes(item.value)}
                                      onCheckedChange={(checked) => {
                                        const currentValues = [...(field.value || [])];
                                        if (checked) {
                                          field.onChange([...currentValues, item.value]);
                                        } else {
                                          field.onChange(currentValues.filter((value) => value !== item.value));
                                        }
                                      }}
                                    />
                                  </FormControl>

                                  <span className="text-black font-medium">{item.label}</span>
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}
          {val.repeatFrequency === "Term" && (
            <div className="border-b border-grey-100 pb-6 flex gap-4 items-center">
              <FormField
                control={form.control}
                name="repeatDays"
                render={() => (
                  <FormItem className="w-full space-y-3">
                    <FormLabel className="font-bold text-sm tracking-[0%] text-black">Repeat on</FormLabel>
                    <div className="flex gap-6">
                      {termOptions.map((item) => (
                        <FormField
                          key={item.value}
                          control={form.control}
                          name="repeatDays"
                          render={({ field }) => {
                            return (
                              <FormItem key={item.value} className="flex flex-row items-start">
                                <FormLabel className="font-normal gap-1 flex items-center ">
                                  <FormControl>
                                    <Checkbox
                                      className="size-4 bg-white data-[state=checked]:bg-primary-blue-300 border-[1.5px] border-grey-400"
                                      checked={field.value?.includes(item.value)}
                                      onCheckedChange={(checked) => {
                                        const currentValues = [...(field.value || [])];
                                        if (checked) {
                                          field.onChange([...currentValues, item.value]);
                                        } else {
                                          field.onChange(currentValues.filter((value) => value !== item.value));
                                        }
                                      }}
                                    />
                                  </FormControl>

                                  <span className="text-black font-medium">{item.label}</span>
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}
          <div className="border-b border-grey-100 pb-6 gap-4 space-y-3">
            {/* <FormField
              control={form.control}
              name="skipWeekends"
              render={({ field }) => (
                <FormItem className="flex border-b-0 flex-row items-center justify-between rounded-lg">
                  <div className="space-y-0.5">
                    <FormLabel className="font-medium text-xs tracking-[0%] text-black">Skip public holidays</FormLabel>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} className="w-[26.67px] h-[21.71px]" />
                  </FormControl>
                </FormItem>
              )}
            />
            <Separator /> */}
            <FormField
              control={form.control}
              name="skipWeekends"
              render={({ field }) => (
                <FormItem className="flex border-b-0 flex-row items-center justify-between rounded-lg">
                  <div className="space-y-0.5">
                    <FormLabel className="font-medium text-xs tracking-[0%] text-black">Skip weekends</FormLabel>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} className="w-[26.67px] h-[21.71px]" />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </div>

        <DialogFooter className="flex justify-end gap-[10px] mt-8">
          <DialogClose className=" h-auto text-primary-blue-300 bg-white border border-grey-200 rounded-[5px] py-[14px] px-4">
            Cancel
          </DialogClose>
          <FormButton className="w-fit">Save</FormButton>
        </DialogFooter>
      </Modal>
    </Dialog>
  );
}
export default CreateEventForm;
