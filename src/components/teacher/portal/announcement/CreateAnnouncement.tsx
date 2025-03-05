"use client";

import AutoComplete from "@/components/form/AutoComplete";
import DatePicker from "@/components/form/DatePicker";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { CREATE_OR_UPDATE_ANNOUNCEMENT } from "@/hooks/graphql/mutations/teacher/announcement/mutations";
import { cn, formatFileSize } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Modal } from "@mui/material";
import { Document, DocumentText, Link1, PresentionChart, VolumeHigh } from "iconsax-react";
import { Loader } from "lucide-react";
import dynamic from "next/dynamic";
import React from "react";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import "react-quill-new/dist/quill.snow.css";
import { toast } from "sonner";
import { z } from "zod";
import DocUpload from "./DocumentUpload";
import RecipientSelector from "./RecipientSelector";
import ScheduleAnnouncement from "./ScheduleAnnouncement";
import UploadLink from "./UploadLink";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  loading: () => (
    <div className="grid w-full place-items-center">
      <Loader className="mr-3 size-5 motion-safe:animate-spin" size={42} />
    </div>
  ),
});

const daysOfTheWeek = [
  {
    title: "Sunday",
    value: "SUNDAY",
  },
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
];
const FormSchema = z.object({
  attachmentUrls: z.array(
    z.object({
      name: z.string(),
      size: z.number().optional(),
      link: z.string(),
      type: z.string(),
    }),
  ),
  classLevelIds: z.array(z.object({ title: z.string(), value: z.string() })),
  content: z.string(),
  daysOfTheWeek: z.array(z.object({ title: z.string(), value: z.string() })),
  endDate: z.string(),
  endTime: z.string(),
  id: z.string().optional(),
  isReocurring: z.boolean(),
  notificationChannels: z.array(z.enum(["EMAIL", "IN_APP", "PUSH", "SMS", "WHATSAPP"])),
  scheduledPublishDate: z.string().optional(),
  scheduledPublishTime: z.string().optional(),
  startDate: z.string(),
  startTime: z.string(),
  targetUserIds: z.array(z.string()),
  title: z.string(),
  file: z.union([z.instanceof(File), z.null()]),
});

export type FormType = z.infer<typeof FormSchema>;

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  borderRadius: "8px",
  bgcolor: "background.paper",
  boxShadow: 24,
};
function CreateAnnouncement() {
  const [open, setOpen] = React.useState(false);
  const handleClose = () => setOpen(false);

  const form = useForm<FormType>({
    defaultValues: {
      title: "",
      targetUserIds: [],
      content: "",
      attachmentUrls: [],
      classLevelIds: [],
      daysOfTheWeek: [],
      endDate: "",
      endTime: "",
    },
    resolver: zodResolver(FormSchema),
  });
  const isRecurring = form.watch("isReocurring");

  const [createAnnouncement, { loading }] = useMutation(CREATE_OR_UPDATE_ANNOUNCEMENT, {
    onCompleted: (data) => {
      toast.success(data.createOrUpdateAnnouncement.message);
      form.reset({
        title: "",
        targetUserIds: [],
        content: "",
        attachmentUrls: [],
        classLevelIds: [],
        daysOfTheWeek: [],
        endDate: "",
        endTime: "",
      });
      handleClose();
    },
    onError: (error) => {
      console.error("Announcement creation failed:", error.message);
      toast.error(error.message);
    },
  });
  console.log("errors", form.formState.errors);
  console.log("form", form.getValues());

  async function submit(val: FormType) {
    console.log("submit", val);
    const payload = {
      ...val,
      attachmentUrls: val.attachmentUrls.flatMap((item) => item.link),
      classLevelIds: val.classLevelIds,
      daysOfTheWeek: val.daysOfTheWeek.flatMap((item) => item.value),
      endDate: new Date(val.endDate).toISOString(),
      endTime: val.endTime,
      isReocurring: val.isReocurring,
      notificationChannels: val.notificationChannels,
      scheduledPublishDate: val.scheduledPublishDate ? new Date(val.scheduledPublishDate).toISOString() : "",
      scheduledPublishTime: val.scheduledPublishTime || "",
      startDate: new Date(val.startDate).toISOString(),
      startTime: z.string(),
      targetUserIds: val.targetUserIds,
      title: val.title,
    };
    try {
      await createAnnouncement({
        variables: {
          createOrUpdateAnnouncementInput: payload,
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <Button
        onClick={() => setOpen(true)}
        className="bg-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm"
      >
        <VolumeHigh color="#FFF" size={20} />
        Create New Announcement
      </Button>
      <Modal
        disablePortal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="p-0 xl:w-full w-full max-h-[95vh] max-w-[762px]">
          <header className="py-4 px-8">
            <h1 className="text-[#1A1A1A] font-medium text-2xl tracking-[0%]">Create An Announcement</h1>
          </header>
          <Separator />
          <div className="pt-6 px-8">
            <FormProvider {...form}>
              <form className="" onSubmit={form.handleSubmit(submit)}>
                <div className="space-y-6 max-h-[582px] overflow-y-auto">
                  <FormField
                    control={form.control}
                    name="targetUserIds"
                    render={() => (
                      <FormItem>
                        <FormLabel className="font-medium text-sm tracking-[0%] text-black">For</FormLabel>
                        <RecipientSelector />
                      </FormItem>
                    )}
                  />
                  <InputField control={form.control} name="title" label="Title" />
                  <FormField
                    name="content"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <ReactQuill
                            theme="snow"
                            {...field}
                            className="min-h-[172px] flex flex-col-reverse bg-grey-100 rounded-[8px]"
                            placeholder="Create An Announcement"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {}
                  <Attachments />
                  <FormField
                    control={form.control}
                    name="isReocurring"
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
                    <>
                      <div className="grid grid-cols-2 gap-6">
                        <DatePicker control={form.control} name="startDate" label="Start Date" />
                        <DatePicker control={form.control} name="endDate" label="End Date" />
                      </div>
                      <div>
                        <AutoComplete
                          control={form.control}
                          data={daysOfTheWeek}
                          name="daysOfTheWeek"
                          label="Days"
                          placeholder="Days"
                          inputStyles={{
                            paddingBlock: ".75rem !important",
                          }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <InputField type="time" control={form.control} name="startTime" label="Start Time" />
                        <InputField type="time" control={form.control} name="endTime" label="End Time" />
                      </div>
                    </>
                  )}
                </div>
                <div className="justify-between flex-row flex items-center sm:justify-between w-full sm:space-x-0 py-4">
                  <div className="flex items-center gap-6">
                    <UploadLink type="drive" />
                    <UploadLink type="youtube" />
                    <DocUpload />
                    <UploadLink type="link" />
                  </div>
                  <div className="flex items-center justify-end gap-[10px]">
                    <Button
                      onClick={handleClose}
                      className="text-custom-blue font-medium text-sm tracking-[0%] border-[0.5px] border-custom-blue bg-white rounded-[5px] py-[15.5px] px-4 h-auto hover:bg-custom-blue hover:text-white"
                    >
                      Cancel
                    </Button>
                    <div className="w-fit text-white bg-[#094989] rounded-[5px] flex gap-2 justify-center items-center border border-grey-200 py-[15.5px] px-4 ">
                      <ScheduleAnnouncement />
                      <FormButton type="button" className="rounded-none p-0  bg-button font-medium text-sm text-white h-auto ">
                        Post
                      </FormButton>
                    </div>
                  </div>
                </div>
              </form>
            </FormProvider>
          </div>
        </Box>
      </Modal>
    </div>
  );
}

function Attachments() {
  const form = useFormContext<FormType>();
  const attachments = form.watch("attachmentUrls");
  console.log({ attachments });

  function generateIcon(fileType: string) {
    switch (fileType) {
      case "link":
        return <Link1 size={24} color="#FFF" />;
      case "ppt":
        return <PresentionChart size={24} color="#FFF" />;
      case "docx":
        return <Document size={24} color="#FFF" />;
      default:
        return <DocumentText size={24} color="#FFF" />;
    }
  }
  function generateBgColor(fileType: string) {
    switch (fileType) {
      case "link":
        return "bg-accent-orange-200";
      case "ppt":
        return "bg-warning-yellow";
      case "docx":
        return "bg-primary-blue-200";
      default:
        return "bg-primary-teal-300";
    }
  }

  return (
    <div className="grid grid-cols-2 gap-x-[10px] gap-y-6">
      {attachments.map((item, index) => (
        <div key={index} className="border-[0.5px] border-grey-300 rounded-[8px] p-2 flex gap-3 bg-white">
          <div className={cn("size-8 rounded p-1", generateBgColor(item.type))}>{generateIcon(item.type)}</div>
          <div className="flex-1">
            <p className="font-medium text-xs tracking-[0%] text-black">{item.name}</p>
            {item.type === "link" ? (
              <p className="line-clamp-1 font-medium text-[10px] text-grey-400 tracking-[0%]">{item.link}</p>
            ) : (
              <div className="flex items-center gap-1">
                <p className="uppercase font-medium text-grey-400 text-[10px] tracking-[0%]">{formatFileSize(item.size || 0)}</p>
                <div className="size-1 rounded-full bg-[#000]"></div>
                <p className="uppercase font-medium text-grey-400 text-[10px] tracking-[0%]">{item.type}</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
export default CreateAnnouncement;
