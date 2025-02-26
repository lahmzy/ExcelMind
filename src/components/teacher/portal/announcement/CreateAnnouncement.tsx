"use client";

import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowDown2, DocumentUpload, GoogleDrive, Link, VolumeHigh, Youtube } from "iconsax-react";
import { Loader } from "lucide-react";
import dynamic from "next/dynamic";
import React from "react";
import { useForm } from "react-hook-form";
import "react-quill/dist/quill.snow.css";
import { z } from "zod";
import Selections from "./Selections";

const ReactQuill = dynamic(() => import("react-quill"), {
  loading: () => (
    <div className="grid w-full place-items-center">
      <Loader className="mr-3 size-5 motion-safe:animate-spin" size={42} />
    </div>
  ),
});

const FormSchema = z.object({
  title: z.string(),
  recipients: z.array(z.string()),
  content: z.string(),
  isRecurring: z.boolean(),
});

type FormType = z.infer<typeof FormSchema>;
const CreateAnnouncement = () => {
  const form = useForm<FormType>({
    defaultValues: {
      title: "",
      recipients: [],
      content: "",
      isRecurring: false,
    },
    resolver: zodResolver(FormSchema),
  });
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm">
          <VolumeHigh color="#FFF" size={20} />
          Create New Announcement
        </Button>
      </DialogTrigger>
      <DialogContent className="p-0 xl:w-full max-w-[762px]">
        <DialogHeader className="py-4 px-8">
          <DialogTitle className="text-[#1A1A1A] font-medium text-2xl tracking-[0%]">Create An Announcement</DialogTitle>
        </DialogHeader>
        <Separator />
        <div className="pt-6 px-8 max-h-[762px] overflow-y-auto">
          <Form {...form}>
            <form className="space-y-6">
              <Selections />
              <InputField control={form.control} name="title" label="Title" />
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
              <FormField
                name="content"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    {/* <FormLabel className="text-sm font-medium tracking-negative-0.5 text-black-10"></FormLabel> */}
                    <FormControl>
                      {/* <ReactQuill theme="snow" {...field} className="min-h-[300px]" /> */}
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
        <DialogFooter className="justify-between items-center sm:justify-between w-full px-8 border sm:space-x-0 py-4">
          <div className="flex items-center gap-6">
            <div className="size-12 rounded-full bg-[#FBFDFE] border-[0.5px] border-grey-300 flex justify-center items-center ">
              <GoogleDrive size={24} color="#094989" />
            </div>
            <div className="size-12 rounded-full bg-[#FBFDFE] border-[0.5px] border-grey-300 flex justify-center items-center ">
              <Youtube size={24} color="#094989" />
            </div>
            <div className="size-12 rounded-full bg-[#FBFDFE] border-[0.5px] border-grey-300 flex justify-center items-center ">
              <DocumentUpload size={24} color="#094989" />
            </div>
            <div className="size-12 rounded-full bg-[#FBFDFE] border-[0.5px] border-grey-300 flex justify-center items-center ">
              <Link size={24} color="#094989" />
            </div>
          </div>
          <div className="flex justify-end gap-[10px]">
            <DialogClose className="text-custom-blue font-medium text-sm tracking-[0%] border-[0.5px] border-custom-blue bg-white rounded-[5px] py-[10px] px-4">
              Cancel
            </DialogClose>
            <div className="w-fit">
              <FormButton className="rounded-[5px] flex gap-2 justify-center items-center bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4">
                <ArrowDown2 size={16} color="#fff" />
                Post
              </FormButton>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateAnnouncement;
