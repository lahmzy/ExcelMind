"use client";

import DatePicker from "@/components/form/DatePicker";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Checkbox } from "@/components/ui/checkbox";
import { DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { zodResolver } from "@hookform/resolvers/zod";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";

const data = [
  { title: "Parents with unpaid fees", id: 1 },
  {
    title: "Parents with outstanding balances",
    id: 2,
  },
  {
    title: "Parents of top-performing students",
    id: 3,
  },
  {
    title: "Parents of students with attendance issues",
    id: 4,
  },
  {
    title: "Parents of students with upcoming birthdays",
    id: 5,
  },
  {
    title: "Parents of students in extracurricular activities",
    id: 6,
  },
  {
    title: "Parents of new students",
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
                        className="border-gray-300 border-2 p-3  rounded-[5px] border-grey-200 px-4 placeholder:text-grey-400 focus:ring-0 focus:outline-none w-full resize-none placeholder:font-medium"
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
            <FormField
              control={form.control}
              name="sendAs"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel className="mb-2 font-medium text-xs lg:text-sm text-gray-500">Send As</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex h-full gap-4 justify-start"
                    >
                      <FormItem className="flex items-center  space-y-0 relative w-fit h-full">
                        <FormControl className="absolute left-0 right-0 opacity-0">
                          <RadioGroupItem value="messages" />
                        </FormControl>
                        <FormLabel className="font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-[10px]">
                          <span className="flex flex-1  items-center gap-3 min-w-[100px]">
                            <Image src="/icons/message.svg" alt="message icon" width={16} height={20} className="w-4 h-5" />
                            <span className="text-black font-medium">Messages</span>
                          </span>
                          <Checkbox
                            checked={field.value === "messages"}
                            className="size-4 bg-white data-[state=checked]:bg-primary-blue-300 border-[1.5px] border-grey-400 checked:bg-primary-300"
                          />
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center  space-y-0 relative w-fit h-full">
                        <FormControl className="absolute  left-0 right-0 opacity-0">
                          <RadioGroupItem value="email" />
                        </FormControl>
                        <FormLabel className="font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-[10px]">
                          <span className="flex flex-1 items-center gap-3 min-w-[100px]">
                            <Image src="/icons/message.svg" alt="message icon" width={16} height={20} className="w-4 h-5" />
                            <span className="text-black font-medium">Email</span>
                          </span>
                          <Checkbox
                            checked={field.value === "email"}
                            className="size-4 bg-white data-[state=checked]:bg-primary-blue-300 border-[1.5px] border-grey-400 checked:bg-primary-300"
                          />
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center  space-y-0 relative w-fit h-full">
                        <FormControl className="absolute  left-0 right-0 opacity-0">
                          <RadioGroupItem value="sms" />
                        </FormControl>
                        <FormLabel className="font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-[10px]">
                          <span className="flex flex-1 items-center gap-3 min-w-[100px]">
                            <Image src="/icons/mobile.svg" alt="message icon" width={16} height={20} className="w-4 h-5" />
                            <span className="text-black font-medium">SMS</span>
                          </span>
                          <Checkbox
                            checked={field.value === "sms"}
                            className="size-4 bg-white data-[state=checked]:bg-primary-blue-300 border-[1.5px] border-grey-400 checked:bg-primary-300"
                          />
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="">
              <p className="mb-2 font-medium text-xs lg:text-sm text-gray-500">Send to</p>
              <div className="">
                <FormField
                  control={form.control}
                  name="sendTo"
                  render={({ field }) => (
                    <FormControl>
                      <Autocomplete
                        multiple
                        id="send to"
                        options={data}
                        getOptionLabel={(option) => option.title}
                        filterSelectedOptions
                        isOptionEqualToValue={(option, value) => option.id === value?.id}
                        onChange={(_, val) => {
                          field.onChange(val);
                        }}
                        value={field.value}
                        disablePortal
                        renderTags={(value, getTagProps) =>
                          value.map((option, index) => (
                            <p
                              {...getTagProps({ index })}
                              key={index + option.id}
                              className="bg-[#F48C0633] border border-[#F48C06] rounded-[100px] px-2 py-1 text-xs text-black flex items-center gap-2"
                            >
                              {option.title}
                              <button
                                type="button"
                                onClick={() => {
                                  const newValue = field.value.filter((_, i) => i !== index);
                                  field.onChange(newValue);
                                }}
                                className="text-[#506375] "
                              >
                                &times;
                              </button>
                            </p>
                          ))
                        }
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label=""
                            placeholder="Send to"
                            className="placeholder:text-grey-400 rounded-[5px] border !border-grey-200"
                          />
                        )}
                      />
                    </FormControl>
                  )}
                />
              </div>
            </div>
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
