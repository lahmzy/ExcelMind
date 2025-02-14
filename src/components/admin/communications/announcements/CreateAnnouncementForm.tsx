"use client";

import AutoComplete from "@/components/form/AutoComplete";
import DatePicker from "@/components/form/DatePicker";
import FormButton from "@/components/form/FormButton";
import FormRadio from "@/components/form/FormRadio";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import Message from "@/lib/icons/Message";
import Mobile from "@/lib/icons/Mobile";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const data = [
  {
    title: "Parents with unpaid fees",
    value: "Parents with unpaid fees",
    id: 1,
  },
  {
    title: "Parents with outstanding balances",
    value: "Parents with outstanding balances",
    id: 2,
  },
  {
    title: "Parents of top-performing students",
    value: "Parents of top-performing students",
    id: 3,
  },
  {
    title: "Parents of students with attendance issues",
    value: "Parents of students with attendance issues",
    id: 4,
  },
  {
    title: "Parents of students with upcoming birthdays",
    value: "Parents of students with upcoming birthdays",
    id: 5,
  },
  {
    title: "Parents of students in extracurricular activities",
    value: "Parents of students in extracurricular activities",
    id: 6,
  },
  {
    title: "Parents of new students",
    value: "Parents of new students",
    id: 7,
  },
];

const templates = [
  {
    label: "Template 1",
    value: "1",
  },
  {
    label: "Template 2",
    value: "3",
  },
];

const radioOptions = [
  {
    label: "Message",
    Icon: <Message />,
    value: "message",
  },
  {
    label: "Mail",
    Icon: <Message />,
    value: "mail",
  },
  {
    label: "SMS",
    Icon: <Mobile />,
    value: "sms",
  },
];

const FormSchema = z.object({
  template: z.string(),
  body: z.string(),
  sendAs: z.string(),
  sendTo: z.array(z.object({ title: z.string(), id: z.number() })),
  date: z.date().optional(),
  time: z.string().optional(),
});

type FormType = z.infer<typeof FormSchema>;
const CreateAnnouncementForm = () => {
  const form = useForm<FormType>({
    defaultValues: {
      template: "",
      body: "",
      sendAs: "",
      sendTo: [],
      time: "",
    },
    resolver: zodResolver(FormSchema),
  });

  function send(val: FormType) {
    console.log(val);
  }

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(send)}>
          <div className="space-y-4">
            <SelectField
              control={form.control}
              name="template"
              label="Template"
              placeholder="eg.Fees Payment Reminder"
              options={templates}
            />

            <div className="space-y-2">
              <FormField
                control={form.control}
                name="body"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="mb-2 font-medium text-xs lg:text-sm text-gray-500">Body</FormLabel>
                    <FormControl>
                      <textarea
                        className="border p-3 text-grey-400 rounded-[5px] border-grey-200 px-4 placeholder:text-grey-400 focus:ring-0 focus:outline-none w-full resize-none placeholder:font-medium"
                        placeholder="Type your message here"
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <div className="bg-accent-orange-100 px-4 py-3">
                <div className="text-sm font-medium text-black leading-[18.9px]">
                  {`Available variables: {student_name}, {parent_name}, {date}, {amount}`}
                </div>
              </div>
            </div>
            <FormRadio control={form.control} label="Send As" name="sendAs" placeholder="Send As" options={radioOptions} />

            <AutoComplete control={form.control} data={data} name="sendTo" label="Send to" placeholder="Send To" />
            <div className="">
              <Label className="mb-4 font-medium text-xs block lg:text-sm text-gray-500">Schedule Message (Optional)</Label>
              <div className="grid grid-cols-2 gap-4">
                <DatePicker
                  control={form.control}
                  name="date"
                  label="Date"
                  placeholder=""
                  className="flex h-auto text-grey-400 placeholder:text-sm px-5 py-2 lg:p-3 w-full text-sm border bg-background ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-grey-400 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium lg:text-base rounded-[5px] border-grey-200"
                />
                <InputField control={form.control} name="time" label="Time" type="time" />
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-[15px] mt-[31px]">
            <DialogClose className=" h-auto text-primary-blue-300 bg-white border border-grey-200 rounded-[5px] py-[14px] px-4">
              Cancel
            </DialogClose>
            <FormButton className="w-fit">Send Announcement</FormButton>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default CreateAnnouncementForm;
