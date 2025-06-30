"use client";

import AutoComplete from "@/components/form/AutoComplete";
import DatePicker from "@/components/form/DatePicker";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { CREATE_OR_EDIT_ANNOUNCEMENT } from "@/hooks/graphql/mutations/announcements";
import { GET_ANNOUNCEMENT } from "@/hooks/graphql/queries/useAnnouncements";
import { GET_ADMIN_ANNOUNCEMENTS } from "@/hooks/graphql/queries/admin/useAdminAnnouncements";
import { cn, formatFileSize } from "@/lib/utils";
import { useMutation, DocumentNode } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Modal } from "@mui/material";
import { Document, DocumentText, Link1, Message, PresentionChart, Trash } from "iconsax-react";
import { Loader } from "lucide-react";
import moment from "moment";
import dynamic from "next/dynamic";
import React, { PropsWithChildren } from "react";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import "react-quill-new/dist/quill.snow.css";
import { toast } from "sonner";
import { z } from "zod";
import DocUpload from "../teacher/portal/announcement/DocumentUpload";
import RecipientSelector from "../teacher/portal/announcement/RecipientSelector";
import ScheduleAnnouncement from "../teacher/portal/announcement/ScheduleAnnouncement";
import UploadLink from "../teacher/portal/announcement/UploadLink";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";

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
const FormSchema = z.object({
  attachmentUrls: z.array(
    z.object({
      name: z.string(),
      size: z.number().optional(),
      link: z.string(),
      type: z.string(),
    }),
  ),
  classLevelIds: z.array(z.string()),
  content: z.string().min(2, "Content is required"),
  daysOfTheWeek: z.array(z.object({ title: z.string(), value: z.string() })).optional(),
  endDate: z
    .date()
    .transform((val) => moment(val).format("YYYY-MM-DD"))
    .optional(),
  endTime: z.string().optional(),
  id: z.string().optional(),
  isDraft: z.boolean().default(false).optional(),
  isReoccuring: z.boolean(),
  notificationChannels: z.array(z.enum(["EMAIL", "IN_APP", "PUSH", "SMS", "WHATSAPP"])).nonempty({ message: "Select a channel" }),
  scheduledPublishDate: z
    .date()
    .transform((val) => moment(val).format("YYYY-MM-DD"))
    .optional(),
  scheduledPublishTime: z.string().optional(),
  startDate: z
    .date()
    .transform((val) => moment(val).format("YYYY-MM-DD"))
    .optional(),
  startTime: z.string().optional(),
  targetUserIds: z.array(z.object({ fullName: z.string(), id: z.string() })),
  title: z.string().nonempty({ message: "Title cannot be empty" }),
  file: typeof window === 'undefined' ? z.any() : z.union([z.instanceof(File), z.null()]).optional(),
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
function CreateAnnouncement({ 
  children, 
  isAdminContext = false
}: PropsWithChildren & { 
  isAdminContext?: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const handleClose = () => setOpen(false);
  
  // Use context-based query selection
  const announcementQuery = isAdminContext ? GET_ADMIN_ANNOUNCEMENTS : GET_ANNOUNCEMENT;

  const form = useForm<FormType>({
    defaultValues: {
      title: "",
      targetUserIds: [],
      content: "",
      attachmentUrls: [],
      classLevelIds: [],
      daysOfTheWeek: [],
      isReoccuring: false,
      isDraft: false,
    },
    resolver: zodResolver(FormSchema),
  });
  const isRecurring = form.watch("isReoccuring");

  const [createAnnouncement, { loading }] = useMutation(CREATE_OR_EDIT_ANNOUNCEMENT, {
    onCompleted: (data) => {
      toast.success(data.createUpdateAnnouncement.message);
      form.reset({
        title: "",
        targetUserIds: [],
        content: "",
        attachmentUrls: [],
        classLevelIds: [],
        daysOfTheWeek: [],
        isReoccuring: false,
        isDraft: false,
      });
      handleClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    refetchQueries: [
      {
        query: announcementQuery,
        variables: {
          filters: {
            isPublished: true,
          },
        },
      },
      {
        query: announcementQuery,
        variables: {
          filters: {
            isDraft: true,
            classIds: [],
          },
        },
      },
    ],
  });

  async function submit(val: FormType) {
    const payload = {
      ...val,
      isDraft: false,
      attachmentUrls: val.attachmentUrls.flatMap((item) => item.link),
      classLevelIds: val.classLevelIds,
      daysOfTheWeek: val.daysOfTheWeek ? val.daysOfTheWeek.flatMap((item) => item.value) : [],
      endDate: val.endDate || "",
      endTime: val.endTime ? val.endTime + ":00" : "",
      notificationChannels: val.notificationChannels,
      scheduledPublishDate: val.scheduledPublishDate || "",
      scheduledPublishTime: val.scheduledPublishTime ? val.scheduledPublishTime + ":00" : "",
      startDate: val.startDate || "",
      startTime: val.startTime ? val.startTime + ":00" : "",
      targetUserIds: val.targetUserIds.flatMap((user) => user.id),
      title: val.title,
    };
    delete payload.file;
    const cleanedPayload = Object.fromEntries(
      Object.entries(payload).filter(([_, value]) => Array.isArray(value) || value !== ""),
    );

    try {
      await createAnnouncement({
        variables: {
          createUpdateAnnouncementInput: cleanedPayload,
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  async function SaveAsDraft() {
    const val = form.getValues();
    const payload = {
      ...val,
      isDraft: true,
      attachmentUrls: val.attachmentUrls.flatMap((item) => item.link),
      classLevelIds: val.classLevelIds,
      daysOfTheWeek: val.daysOfTheWeek ? val.daysOfTheWeek.flatMap((item) => item.value) : [],
      endDate: val.endDate || "",
      endTime: val.endTime ? val.endTime + ":00" : "",
      notificationChannels: val.notificationChannels,
      scheduledPublishDate: val.scheduledPublishDate || "",
      scheduledPublishTime: val.scheduledPublishTime ? val.scheduledPublishTime + ":00" : "",
      startDate: val.startDate || "",
      startTime: val.startTime ? val.startTime + ":00" : "",
      targetUserIds: val.targetUserIds.flatMap((user) => user.id),
      title: val.title,
    };
    delete payload.file;
    const cleanedPayload = Object.fromEntries(
      Object.entries(payload).filter(([_, value]) => Array.isArray(value) || value !== ""),
    );

    try {
      if (!val.title) {
        toast.error("Title is required");
        return;
      }
      if (!val.content) {
        toast.error("Content is required");
        return;
      }
      await createAnnouncement({
        variables: {
          createUpdateAnnouncementInput: cleanedPayload,
        },
      });
    } catch (error) {
      console.log(error);
    }
  }

  const selectedUsers = form.watch("targetUserIds");
  return (
    <div>
      <Button onClick={() => setOpen(true)} className="bg-transparent p-0 h-auto shadow-none">
        {children}
      </Button>
      <Modal
        disablePortal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="p-0 xl:w-full w-full max-h-[95vh] max-w-[762px] overflow-y-auto">
          <FormProvider {...form}>
            <form className="" id="createEventForm" onSubmit={form.handleSubmit(submit)}>
              <header className="py-4 px-8">
                <h1 className="text-[#1A1A1A] font-medium text-2xl tracking-[0%]">Create An Announcement</h1>
              </header>
              <Separator />
              <div className="pt-6 px-8 max-h-[582px]">
                <div className="space-y-6 h-full">
                  <FormField
                    control={form.control}
                    name="targetUserIds"
                    render={() => (
                      <FormItem>
                        <FormLabel className="font-medium text-sm tracking-[0%] text-black">For</FormLabel>
                        <RecipientSelector isAdminContext={isAdminContext} />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {selectedUsers.length > 0 && (
                    <div className="flex gap-2 overflow-x-auto">
                      {selectedUsers?.map((user) => {
                        function removeFromList() {
                          const list = [...selectedUsers];
                          const filtered = list.filter((usr) => usr.id !== user.id);
                          form.setValue("targetUserIds", filtered);
                        }
                        return (
                          <div
                            key={user.id}
                            className="flex min-w-fit gap-3 justify-center items-center p-3 border border-[#F48C06] bg-[#F48C0633] rounded-[100px]"
                          >
                            <span className="font-medium text-xs text-black tracking-[0%]">{user.fullName}</span>
                            <Button type="button" variant="link" className="h-auto p-0 shadow-none" onClick={removeFromList}>
                              X
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  )}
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
                  <Attachments />
                  <FormField
                    control={form.control}
                    name="notificationChannels"
                    render={() => (
                      <FormItem>
                        <FormLabel className="font-medium text-sm tracking-[0%] text-black">Send As</FormLabel>
                        <div className="flex gap-4 flex-wrap">
                          {radioOptions.map((item) => (
                            <FormField
                              key={item.value}
                              control={form.control}
                              name="notificationChannels"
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
                                          className="size-4 bg-white data-[state=checked]:bg-success-green border-[1.5px] border-grey-400"
                                          checked={(field.value as string[])?.includes(item.value)}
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
                  <FormField
                    control={form.control}
                    name="isReoccuring"
                    render={({ field }) => (
                      <FormItem className="flex border-b-0 flex-row items-center justify-between rounded-lg">
                        <div className="space-y-0.5">
                          <FormLabel className="font-medium text-sm tracking-[0%] text-black">
                            Make Announcement Recurring
                          </FormLabel>
                          <FormDescription className="text-xs font-medium text-grey-500 tracking-[0px]">
                            Enable this option to automatically repeat the announcement at regular intervals
                          </FormDescription>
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
                  {isRecurring && (
                    <>
                      <div className="grid grid-cols-2 gap-6">
                        <DatePicker control={form.control} name="startDate" label="Start Date" />
                        <DatePicker control={form.control} name="endDate" label="End Date" />
                      </div>
                      <div>
                        <AutoComplete
                          disableCloseOnSelect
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
                  <div className="bg-white justify-between flex-row flex items-center sm:justify-between w-full sm:space-x-0 py-4">
                    <div className="flex items-center gap-6">
                      <UploadLink type="drive" />
                      <UploadLink type="youtube" />
                      <DocUpload />
                      <UploadLink type="link" />
                    </div>
                    <div className="flex items-center justify-end gap-[10px]">
                      {!isAdminContext && (
                        <SaveDraft handleClose={handleClose} submit={SaveAsDraft} isSubmitting={loading} />
                      )}
                      <div className="w-fit text-white bg-[#094989] rounded-[5px] flex gap-2 justify-center items-center border border-grey-200">
                        <div className="py-[15.5px] pl-4">
                          <ScheduleAnnouncement loading={loading} />
                        </div>
                        <FormButton
                          isLoading={loading}
                          type="submit"
                          className="rounded-none p-1 py-[15.5px] bg-button font-medium text-sm text-white h-auto pr-4"
                        >
                          Post
                        </FormButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </FormProvider>
        </Box>
      </Modal>
    </div>
  );
}

function Attachments() {
  const form = useFormContext<FormType>();
  const attachments = form.watch("attachmentUrls");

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
    <div className="grid sm:grid-cols-2 gap-x-[10px] gap-y-6">
      {attachments.map((item, index) => (
        <div key={index} className="border-[0.5px] border-grey-300 rounded-[8px] p-2 flex gap-3 bg-white">
          <div className={cn("size-8 rounded p-1", generateBgColor(item.type))}>{generateIcon(item.type)}</div>
          <div className="flex-1">
            <p className="font-medium text-xs tracking-[0%] text-black">{item.name}</p>
            {item.type === "link" ? (
              <p className="line-clamp-1 font-medium text-[10px] sm:max-w-[200px] text-grey-400 tracking-[0%]">{item.link}</p>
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

function SaveDraft({
  handleClose,
  submit,
  isSubmitting,
}: {
  handleClose: VoidFunction;
  submit: VoidFunction;
  isSubmitting: boolean;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          // onClick={handleClose}
          className="text-custom-blue font-medium text-sm tracking-[0%] border-[0.5px] border-custom-blue bg-white rounded-[5px] py-[15.5px] px-4 h-auto hover:bg-custom-blue hover:text-white"
        >
          Cancel
        </Button>
      </AlertDialogTrigger>
      <AlertDialogOverlay>
        <AlertDialogContent style={{ zIndex: 3000 }} className="max-w-[762px] lg:w-full">
          <AlertDialogHeader className="space-y-0">
            <div className="">
              <AlertDialogTitle className="font-bold text-xl text-black">Save as a draft</AlertDialogTitle>
              <hr className="mt-4" />
              <AlertDialogDescription className="text-black py-[29px] ">
                Drafts let you save your edits, so that you can complete it later
              </AlertDialogDescription>
            </div>
          </AlertDialogHeader>
          <hr />
          <AlertDialogFooter className="flex justify-between md:justify-between mt-4">
            <AlertDialogCancel onClick={handleClose} className="text-custom-blue h-auto py-2.5 px-4 rounded-[5px] text-sm">
              <Trash size={16} color="#094989" />
              Discard
            </AlertDialogCancel>
            <div className="flex items-center gap-4">
              <AlertDialogCancel className="ml-auto text-custom-blue h-auto py-2.5 px-4 rounded-[5px] text-sm">
                Cancel
              </AlertDialogCancel>
              <FormButton
                type="button"
                onClick={submit}
                isLoading={isSubmitting}
                className="bg-primary-blue-300 text-white h-auto py-2.5 px-4 rounded-[5px] text-sm"
              >
                Confirm
              </FormButton>
            </div>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialogOverlay>
    </AlertDialog>
  );
}
export default CreateAnnouncement;
