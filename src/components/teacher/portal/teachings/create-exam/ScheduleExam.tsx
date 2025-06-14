// "use client";

// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Checkbox } from "@/components/ui/checkbox";
// import { Label } from "@/components/ui/label";
// import { useState } from "react";
// import { useFormContext } from "react-hook-form";
// import { QuizFormType } from "./ExamMain";
// import FormButton from "@/components/form/FormButton";
// import { Calendar } from "@/components/ui/calendar";
// import { cn } from "@/lib/utils";
// import { format } from "date-fns";
// import { Calendar as CalendarIcon } from "lucide-react";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";

// const ScheduleExam= () => {
//   const [date, setDate] = useState<Date>();
//   const [time, setTime] = useState("12:00");
//   const [open, setOpen] = useState(false);
//   const form = useFormContext<QuizFormType>();
//   const [isDraft, setIsDraft] = useState(false);

//   function onDateSelect(date: Date | undefined) {
//     if (!date) return;
//     setDate(date);
//     updateDateTime(date, time);
//   }

//   function onTimeChange(newTime: string) {
//     setTime(newTime);
//     if (date) {
//       updateDateTime(date, newTime);
//     }
//   }

//   function updateDateTime(selectedDate: Date, selectedTime: string) {
//     const [hours, minutes] = selectedTime.split(':').map(Number);
//     const dateWithTime = new Date(selectedDate);
//     dateWithTime.setHours(hours, minutes, 0, 0);
//     form.setValue("dueDate", dateWithTime);
//   }

//   function onSave() {
//     form.setValue("isDraft", isDraft);
//     setOpen(false);
//   }

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>
//         <Button className="shadow-none bg-transparent text-white font-medium text-sm">
//           Schedule
//         </Button>
//       </DialogTrigger>
//       <DialogContent className="sm:max-w-[425px]">
//         <DialogHeader>
//           <DialogTitle>Schedule Exam</DialogTitle>
//           <DialogDescription>
//             Configure when you want to schedule this Exam.
//           </DialogDescription>
//         </DialogHeader>
//         <div className="mt-4 flex flex-col gap-4">
//           <div className="flex items-center space-x-2">
//             <Checkbox
//               id="draft"
//               checked={isDraft}
//               onCheckedChange={(checked) => setIsDraft(checked as boolean)}
//             />
//             <Label htmlFor="draft">Save as draft</Label>
//           </div>

//           <div className="flex flex-col gap-2">
//             <Label htmlFor="dueDate">Due Date</Label>
//             <div className="flex gap-3">
//               <Popover>
//                 <PopoverTrigger asChild>
//                   <Button
//                     variant={"outline"}
//                     className={cn(
//                       "w-full justify-start text-left font-normal",
//                       !date && "text-muted-foreground"
//                     )}
//                   >
//                     <CalendarIcon className="mr-2 h-4 w-4" />
//                     {date ? format(date, "PPP") : <span>Pick a date</span>}
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent className="w-auto p-0">
//                   <Calendar
//                     mode="single"
//                     selected={date}
//                     onSelect={(selectedDate) => {
//                       if (selectedDate) onDateSelect(selectedDate);
//                     }}
//                     initialFocus
//                   />
//                 </PopoverContent>
//               </Popover>
//             </div>
//           </div>

//           <div className="flex flex-col gap-2">
//             <Label htmlFor="dueTime">Due Time</Label>
//             <Input
//               id="dueTime"
//               type="time"
//               value={time}
//               onChange={(e) => onTimeChange(e.target.value)}
//               className="w-full"
//             />
//           </div>

//           <FormButton
//             type="button"
//             onClick={onSave}
//             className="w-full bg-primary-blue-300 text-white mt-4"
//           >
//             Save
//           </FormButton>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default ScheduleExam;


import DatePicker from "@/components/form/DatePicker";
import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { AlertDialogHeader } from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ArrowDown2 } from "iconsax-react";
import moment from "moment";
import { useFormContext } from "react-hook-form";
import { AssignmentFormType } from "../CreateAssignment/AssignmentMain";

const ScheduleExam =() => {
  const form = useFormContext<AssignmentFormType>();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const scheduleDate = form.watch("scheduledPublishDate");
  const scheduleTime = form.watch("scheduledPublishTime");

  return (
    <Dialog>
      <DialogTrigger>
        <ArrowDown2 size={16} color="#fff" />
      </DialogTrigger>
      <DialogOverlay style={{ zIndex: 1000 }}>
        <DialogContent className="max-w-[763px] rounded-lg lg:w-full px-0" style={{ zIndex: 1500 }}>
          <AlertDialogHeader className="px-8">
            <DialogTitle className="font-medium text-2xl text-[#1A1A1A] tracking-[0px] flex items-center gap-1">
              Schedule Post
            </DialogTitle>
            <DialogDescription className="font-normal text-grey-400 tracking-[0%]">{timeZone}</DialogDescription>
          </AlertDialogHeader>
          <Separator />
          <div className="px-8 py-6">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <DatePicker control={form.control} name="scheduledPublishDate" label="" />
              <InputField type="time" control={form.control} name="scheduledPublishTime" label="" />
            </div>
          </div>
          <DialogFooter className="px-6">
            <DialogClose>Cancel</DialogClose>
            {scheduleDate && scheduleTime && (
              <FormButton
                className="rounded-[5px] flex gap-2 justify-center items-center bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[10px] px-[18px] w-fit"
                type="submit"
                // isLoading={loading}
                form="createEventForm"
              >
                {`Post ${moment(`${new Date(scheduleDate).toDateString()} ${scheduleTime}`).fromNow()}`}
              </FormButton>
            )}
          </DialogFooter>
        </DialogContent>
      </DialogOverlay>
    </Dialog>
  );
};

export default ScheduleExam

