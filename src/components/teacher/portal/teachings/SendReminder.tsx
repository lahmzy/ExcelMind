"use client";

import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import Modal from "@/components/modal/Modal";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { Message } from "iconsax-react";
import { Loader } from "lucide-react";
import dynamic from "next/dynamic";
import React, { PropsWithChildren, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import "react-quill-new/dist/quill.snow.css";
import { z } from "zod";
import DocUpload from "../announcement/DocumentUpload";
import ScheduleAnnouncement from "../announcement/ScheduleAnnouncement";
import UploadLink from "../announcement/UploadLink";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  loading: () => (
    <div className="grid w-full place-items-center">
      <Loader className="mr-3 size-5 motion-safe:animate-spin" size={42} />
    </div>
  ),
});

const userTypeOption = [
  {
    label: "Haven't submitted yet",
    value: "HAVENT_SUBMITTED_YET",
  },
  {
    label: "Haven't been graded yet",
    value: "HAVENT_BEEN_GRADED_YET",
  },
  {
    label: "Scored less than",
    value: "SCORED_LESS_THAN",
  },
  {
    label: "Scored greater than",
    value: "SCORED_GREATER_THAN",
  },
  {
    label: "Student Present in class",
    value: "STUDENT_PRESENT_IN_CLASS",
  },
  {
    label: "Student Late in class",
    value: "STUDENT_LATE_IN_CLASS",
  },
  {
    label: "Student Absent in class",
    value: "STUDENT_ABSENT_IN_CLASS",
  },
];

const sendAsOption = [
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

const FormSchema = z.object({
  userType: z.enum(userTypeOption.map((option) => option.value) as [string, ...string[]]),
  subject: z.string().optional(),
  sendTo: z.array(z.string()).optional(),
  sendAs: z.array(z.string()).optional(),
  message: z.string().optional(),
});

export type FormType = z.infer<typeof FormSchema>;

const radioOptions = [
  {
    label: "Students",
    Icon: <Message size={16} color="#EB6449" />,
    value: "STUDENTS",
  },
  {
    label: "Parents",
    Icon: <Message size={16} color="#EB6449" />,
    value: "PARENTS",
  },
  {
    label: "School Admin",
    Icon: <Message size={16} color="#EB6449" />,
    value: "SCHOOL_ADMIN",
  },
];

const SendReminder = ({ children }: PropsWithChildren) => {
  const form = useForm<FormType>({
    defaultValues: {
      userType: "HAVENT_SUBMITTED_YET",
      subject: "",
      sendTo: [],
      sendAs: [],
      message: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const [open, setOpen] = useState(false);
  const [sendToChecked, setSendToChecked] = useState(false);
  const [sendAsChecked, setSendAsChecked] = useState(false);

  async function submit(val: FormType) {
    console.log(val);
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <Modal contentProps={{ className: "w-full max-w-[1124px]" }} cardClassName="p-12">
        <div className="">
          <DialogTitle className="font-bold text-lg text-black mb-1">Message Student for Assignment 1</DialogTitle>
          <DialogDescription className="sr-only">Message Student</DialogDescription>
        </div>
        <hr className="mt-4 mb-8" />
        <div className="">
          <FormProvider {...form}>
            <form className="" id="createEventForm" onSubmit={form.handleSubmit(submit)}>
              <div className="space-y-4">
                <SelectField control={form.control} label="Students who Assignment 1" name="userType" options={userTypeOption} />
                <InputField control={form.control} name="subject" label="Subject" placeholder="e.g Maths" />
                <FormField
                  control={form.control}
                  name="sendTo"
                  render={() => (
                    <FormItem>
                      <FormLabel className="font-medium text-sm tracking-[0%] text-black">Send to</FormLabel>
                      <div className="flex gap-4 flex-wrap items-center justify-between">
                        <div className="flex gap-4 flex-wrap">
                          {radioOptions.map((item) => (
                            <FormField
                              key={item.value}
                              control={form.control}
                              name="sendTo"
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

                        <FormControl>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-grey-500">Select all</span>
                            <Switch
                              checked={sendToChecked}
                              onCheckedChange={(checked) => {
                                setSendToChecked(checked);
                                if (checked) {
                                  form.setValue("sendTo", radioOptions.map((item) => item.value) as [string, ...string[]]);
                                } else {
                                  form.setValue("sendTo", []);
                                }
                              }}
                              className="data-[state=checked]:bg-success-green"
                            />
                          </div>
                        </FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="sendAs"
                  render={() => (
                    <FormItem>
                      <FormLabel className="font-medium text-sm tracking-[0%] text-black">Send as</FormLabel>
                      <div className="flex gap-4 flex-wrap items-center justify-between">
                        <div className="flex gap-4 flex-wrap">
                          {sendAsOption.map((item) => (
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

                        <FormControl>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-grey-500">Select all</span>
                            <Switch
                              checked={sendAsChecked}
                              onCheckedChange={(checked) => {
                                setSendAsChecked(checked);
                                if (checked) {
                                  form.setValue("sendAs", sendAsOption.map((item) => item.value) as [string, ...string[]]);
                                } else {
                                  form.setValue("sendAs", []);
                                }
                              }}
                              className="data-[state=checked]:bg-success-green"
                            />
                          </div>
                        </FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  name="message"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <ReactQuill
                          theme="snow"
                          {...field}
                          className="min-h-[172px] flex flex-col-reverse bg-grey-100 rounded-[8px]"
                          placeholder="Type your message here"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="justify-between flex-row flex items-center sm:justify-between w-full sm:space-x-0 pt-10 py-4">
                <div className="flex items-center gap-6">
                  <UploadLink type="drive" />
                  <UploadLink type="youtube" />
                  <DocUpload />
                  <UploadLink type="link" />
                </div>
                <div className="flex items-center justify-end gap-[10px]">
                  <div>
                    <Button
                      onClick={() => setOpen(false)}
                      className="text-custom-blue font-medium text-sm tracking-[0%] border-[0.5px] border-custom-blue bg-white rounded-[5px] py-[15.5px] px-4 h-auto hover:bg-custom-blue hover:text-white"
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="w-[100px] text-white bg-[#094989] rounded-[5px] flex gap-2 justify-center items-center border border-grey-200">
                    <FormButton
                      //   isLoading={loading}
                      type="submit"
                      className="rounded-none p-1 py-[15.5px] bg-button font-medium text-sm text-white h-auto pr-4"
                    >
                      Send
                    </FormButton>
                  </div>
                </div>
              </div>
            </form>
          </FormProvider>
        </div>
      </Modal>
    </Dialog>
  );
};

export default SendReminder;
