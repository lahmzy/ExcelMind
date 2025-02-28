"use client";

import AutoComplete from "@/components/form/AutoComplete";
import DatePicker from "@/components/form/DatePicker";
import FormButton from "@/components/form/FormButton";
import FormRadio from "@/components/form/FormRadio";
import InputField from "@/components/form/InputField";
import { DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import Message from "@/lib/icons/Message";
import Mobile from "@/lib/icons/Mobile";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  date: z.string(),
  description: z.string(),
  endTime: z.string(),
  eventBannerUrl: z.string().optional(),
  isRecurring: z.boolean(),
  location: z.string(),
  parentClassLevelIds: z.array(z.string()),
  repeatDates: z.array(z.string()),
  repeatDays: z.array(z.string()),
  sendAs: z.string(),
  startTime: z.string(),
  studentClassLevelIds: z.array(z.string()),
  teacherClassLevelIds: z.array(z.string()),
  title: z.string(),
});

type FormType = z.infer<typeof FormSchema>;

const radioOptions = [
  {
    label: "Mail",
    Icon: <Message color="#24B7C9" />,
    value: "mail",
  },
  {
    label: "SMS",
    Icon: <Mobile color="#24B7C9" />,
    value: "sms",
  },
];

const CreateEventForm = () => {
  const form = useForm<FormType>({
    defaultValues: {
      date: "",
      description: "",
      endTime: "",
      eventBannerUrl: "",
      isRecurring: false,
      location: "",
      parentClassLevelIds: [],
      repeatDates: [],
      repeatDays: [],
      sendAs: "",
      startTime: "",
      studentClassLevelIds: [],
      teacherClassLevelIds: [],
      title: "",
    },
    resolver: zodResolver(FormSchema),
  });

  function send() {}
  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(send)}>
          <div className="space-y-4">
            <InputField control={form.control} name="title" label="Event Title" placeholder="e.g. PTA Meeting" />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="mb-2 font-medium text-xs lg:text-sm text-gray-500">Event Description</FormLabel>
                  <FormControl>
                    <textarea
                      className="border p-3 text-grey-400  rounded-[5px] border-grey-200 px-4 placeholder:text-grey-400 focus:ring-0 focus:outline-none w-full resize-none placeholder:font-medium"
                      placeholder="Type your message here"
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 items-end">
              <DatePicker control={form.control} name="date" label="Date" placeholder="DD/MM/YYYY" className="text-gray-400" />
              <InputField control={form.control} name="startTime" type="time" label="Start Time" placeholder="00:00 AM" />
              <InputField control={form.control} name="endTime" type="time" label="End Time" placeholder="00:00 AM" />
            </div>
            <InputField control={form.control} name="location" label="Location" placeholder="e.g School Auditorium" />
            <AutoComplete
              control={form.control}
              name="studentClassLevelIds"
              label="Participants"
              placeholder="e.g School Auditorium"
              data={[
                { title: "JSS 1A", value: "JSS 1A" },
                { title: "JSS 2A", value: "JSS 2A" },
                { title: "JSS 3A", value: "JSS 3A" },
              ]}
            />
            <FormRadio control={form.control} label="Send As" name="sendAs" placeholder="Send As" options={radioOptions} />
            {/* <SelectField
              control={form.control}
              label="Send Reminder"
              name="sendReminders"
              options={[
                { value: "User 1", label: "School Auditorium" },
                { value: "User 2", label: "School Cafeteria" },
              ]}
            /> */}
          </div>
          <div className="flex justify-end gap-[15px] mt-[31px]">
            <DialogClose className=" h-auto text-primary-blue-300 bg-white border border-grey-200 rounded-[5px] py-[14px] px-4">
              Cancel
            </DialogClose>
            <FormButton className="w-fit">Send Event</FormButton>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default CreateEventForm;
