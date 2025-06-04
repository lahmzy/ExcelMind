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

const ScheduleTest=() => {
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

export default ScheduleTest
