"use client";

import AutoComplete from "@/components/form/AutoComplete";
import DatePicker from "@/components/form/DatePicker";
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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Modal } from "@mui/material";
import { borderRadius } from "@mui/system";
import { ArrowDown2, DocumentUpload, GoogleDrive, Link, VolumeHigh, Youtube } from "iconsax-react";
import { Loader } from "lucide-react";
import dynamic from "next/dynamic";
import React from "react";
import { useForm } from "react-hook-form";
import "react-quill-new/dist/quill.snow.css";
import { z } from "zod";
import RecipientSelector from "./RecipientSelector";

const ReactQuill = dynamic(() => import("react-quill-new"), {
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
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  days: z.array(z.string()).optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
});

type FormType = z.infer<typeof FormSchema>;
// const CreateAnnouncement = () => {
//   const form = useForm<FormType>({
//     defaultValues: {
//       title: "",
//       recipients: [],
//       content: "",
//       isRecurring: false,
//     },
//     resolver: zodResolver(FormSchema),
//   });

//   const isRecurring = form.watch("isRecurring");
//   const frameworks = [
//     "Next.js",
//     "SvelteKit",
//     "Nuxt",
//     "Remix",
//     "Astro",
//     "Gatsby",
//     "SolidStart",
//     "Qwik",
//     "Angular",
//     "Lit",
//     "Vue",
//     "Preact",
//     "Laravel",
//     "Rails",
//     "Express",
//     "Django",
//     "Flask",
//     "FastAPI",
//     "Spring Boot",
//     "ASP.NET",
//   ];

//   const [open, setOpen] = React.useState(false);
//   const [value, setValue] = React.useState("");

//   return (
//     <Dialog>
//       <DialogTrigger asChild>
//         <Button className="bg-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm">
//           <VolumeHigh color="#FFF" size={20} />
//           Create New Announcement
//         </Button>
//       </DialogTrigger>

//       <DialogContent className="p-0 xl:w-full  max-h-[95vh] max-w-[762px]">
//         <DialogHeader className="py-4 px-8">
//           <DialogTitle className="text-[#1A1A1A] font-medium text-2xl tracking-[0%]">Create An Announcement</DialogTitle>
//         </DialogHeader>
//         <Separator />
//         <div className="pt-6 px-8 max-h-[582px] overflow-y-auto">
//           <Form {...form}>
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="outline" className="w-full justify-between">
//                   Open Dropdown
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent
//                 className="w-[calc(100%-64px)]" // Accounts for parent padding
//                 align="start"
//                 side="bottom"
//                 sideOffset={5}
//                 style={{
//                   maxHeight: "200px", // Fixed height instead of variable
//                   overflowY: "auto",
//                   zIndex: 100, // Ensures dropdown appears above other content
//                 }}
//               >
//                 {frameworks.map((framework) => (
//                   <DropdownMenuItem key={framework}>{framework}</DropdownMenuItem>
//                 ))}
//               </DropdownMenuContent>
//             </DropdownMenu>
//             <form className="space-y-6">
//               <FormField
//                 control={form.control}
//                 name="recipients"
//                 render={() => (
//                   <FormItem>
//                     <FormLabel className="font-medium text-sm tracking-[0%] text-black">For</FormLabel>
//                     <RecipientSelector />
//                   </FormItem>
//                 )}
//               />
//               <InputField control={form.control} name="title" label="Title" />

//               <FormField
//                 name="content"
//                 control={form.control}
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormControl>
//                       <ReactQuill
//                         theme="snow"
//                         {...field}
//                         className="min-h-[172px] flex flex-col-reverse bg-grey-100 rounded-[8px]"
//                         placeholder="Create An Announcement"
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//               <FormField
//                 control={form.control}
//                 name="isRecurring"
//                 render={({ field }) => (
//                   <FormItem className="flex border-b-0 flex-row items-center justify-between rounded-lg">
//                     <div className="space-y-0.5">
//                       <FormLabel className="font-medium text-sm tracking-[0%] text-black">Make Event Recurring</FormLabel>
//                       <FormDescription className="text-xs font-medium text-grey-500 tracking-[0px]">
//                         Enable this option to automatically repeat the event at regular intervals
//                       </FormDescription>
//                     </div>
//                     <FormControl>
//                       <Switch checked={field.value} onCheckedChange={field.onChange} className="w-[26.67px] h-[21.71px]" />
//                     </FormControl>
//                   </FormItem>
//                 )}
//               />
//               {isRecurring && (
//                 <>
//                   <div className="grid grid-cols-2 gap-6">
//                     <DatePicker control={form.control} name="startDate" label="Start Date" />
//                     <DatePicker control={form.control} name="endDate" label="End Date" />
//                   </div>
//                   <div>
//                     <AutoComplete
//                       control={form.control}
//                       data={[{ title: "Monday", value: "Monday" }]}
//                       name="days"
//                       label="Days"
//                       placeholder="Days"
//                       inputStyles={{
//                         paddingBlock: ".75rem !important",
//                       }}
//                     />
//                   </div>
//                   <div className="grid grid-cols-2 gap-6">
//                     <InputField type="time" control={form.control} name="startTime" label="Start Time" />
//                     <InputField type="time" control={form.control} name="endTime" label="End Time" />
//                   </div>
//                 </>
//               )}
//             </form>
//           </Form>
//         </div>
// <DialogFooter className="justify-between flex-row items-center sm:justify-between w-full px-8 sm:space-x-0 py-4">
//   <div className="flex items-center gap-6">
//     <div className="size-12 rounded-full bg-[#FBFDFE] border-[0.5px] border-grey-300 flex justify-center items-center ">
//       <GoogleDrive size={24} color="#094989" />
//     </div>
//     <div className="size-12 rounded-full bg-[#FBFDFE] border-[0.5px] border-grey-300 flex justify-center items-center ">
//       <Youtube size={24} color="#094989" />
//     </div>
//     <div className="size-12 rounded-full bg-[#FBFDFE] border-[0.5px] border-grey-300 flex justify-center items-center ">
//       <DocumentUpload size={24} color="#094989" />
//     </div>
//     <div className="size-12 rounded-full bg-[#FBFDFE] border-[0.5px] border-grey-300 flex justify-center items-center ">
//       <Link size={24} color="#094989" />
//     </div>
//   </div>
//   <div className="flex justify-end gap-[10px]">
//     <DialogClose className="text-custom-blue font-medium text-sm tracking-[0%] border-[0.5px] border-custom-blue bg-white rounded-[5px] py-[10px] px-4">
//       Cancel
//     </DialogClose>
//     <div className="w-fit">
//       <FormButton className="rounded-[5px] flex gap-2 justify-center items-center bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4">
//         <ArrowDown2 size={16} color="#fff" />
//         Post
//       </FormButton>
//     </div>
//   </div>
// </DialogFooter>{" "}
//       </DialogContent>
//     </Dialog>
//   );
// };

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  borderRadius: "8px",
  bgcolor: "background.paper",
  // border: "2px solid #000",
  boxShadow: 24,
};
function CreateAnnouncement() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const form = useForm<FormType>({
    defaultValues: {
      title: "",
      recipients: [],
      content: "",
      isRecurring: false,
    },
    resolver: zodResolver(FormSchema),
  });

  const isRecurring = form.watch("isRecurring");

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
          <div className="pt-6 px-8 max-h-[582px] overflow-y-auto">
            <Form {...form}>
              <form className="space-y-6">
                <FormField
                  control={form.control}
                  name="recipients"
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
                  <>
                    <div className="grid grid-cols-2 gap-6">
                      <DatePicker control={form.control} name="startDate" label="Start Date" />
                      <DatePicker control={form.control} name="endDate" label="End Date" />
                    </div>
                    <div>
                      <AutoComplete
                        control={form.control}
                        data={[{ title: "Monday", value: "Monday" }]}
                        name="days"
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
              </form>
            </Form>
          </div>
          <div className="justify-between flex-row flex items-center sm:justify-between w-full px-8 sm:space-x-0 py-4">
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
            <div className="flex items-center justify-end gap-[10px]">
              <Button
                onClick={handleClose}
                className="text-custom-blue font-medium text-sm tracking-[0%] border-[0.5px] border-custom-blue bg-white rounded-[5px] py-[15.5px] px-4 h-auto hover:bg-custom-blue hover:text-white"
              >
                Cancel
              </Button>
              <div className="w-fit">
                <FormButton className="rounded-[5px] flex gap-2 justify-center items-center bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4">
                  <ArrowDown2 size={16} color="#fff" />
                  Post
                </FormButton>
              </div>
            </div>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
export default CreateAnnouncement;
