import FormButton from "@/components/form/FormButton";
import SelectField from "@/components/form/SelectField";
import Modal from "@/components/modal/Modal";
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
import { Form, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { REPORT_TIMETABLE_CONFLICT } from "@/hooks/graphql/mutations/teacher/timetable/mutations";
import { useTeacherTimetable } from "@/hooks/graphql/queries/teacher/useTeacherTimetable";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Information } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const ConflictFormSchema = z.object({
  alternativeDay: z.string(),
  alternativeTime: z.string(),
  reasonForUnavailability: z.string(),
});

type ConflictFormType = z.infer<typeof ConflictFormSchema>;

interface ClassInfoProps {
  children: React.ReactNode;
  id: string;
}
function FlagTimePeriod({ id, children }: ClassInfoProps) {
  const { data: allTimetable } = useTeacherTimetable();

  const timePeriods = allTimetable?.[0]?.days?.[0]?.periods?.map((item) => ({
    title: `${moment(item.startTime, "HH:mm").format("hh:mmA")} - ${moment(item.endTime, "HH:mm").format("hh:mmA")}`,
    value: item.id,
  }));

  const form = useForm<ConflictFormType>({
    defaultValues: {
      alternativeDay: "",
      alternativeTime: "",
      reasonForUnavailability: "",
    },
    resolver: zodResolver(ConflictFormSchema),
  });

  const [reportConflict, { loading }] = useMutation(REPORT_TIMETABLE_CONFLICT, {
    onCompleted: (data) => {
      if (data?.teacher_flagTimetablePeriodAsConflict?.status === "success") {
        toast.success(data.teacher_flagTimetablePeriodAsConflict.message);
      } else {
        toast.error(data.teacher_flagTimetablePeriodAsConflict.message);
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  function submit(val: ConflictFormType) {
    reportConflict({
      variables: {
        flagTimetablePeriodAsConflict: {
          conflictMeta: {
            alternativeDay: val.alternativeDay,
            alternativeTime: val.alternativeTime,
            alternativePeriodId: timePeriods?.find((item) => item.title === val.alternativeTime)?.value,
            reasonForUnavailability: val.reasonForUnavailability,
          },
          periodId: id,
        },
      },
    });
  }
  return (
    <Dialog>
      <DialogTrigger className="font-medium text-sm text-black" asChild>
        {children}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <div className="flex gap-3 bg-[#E1F8F9] rounded-[5px] p-3">
            <Information color="#08CCD5" size={16} />
            <DialogTitle className="text-black font-normal text-sm">
              Approve if the schedule works for you, flag a conflict if you’re unavailable, or suggest an alternative time.
            </DialogTitle>
          </div>
        </DialogHeader>
        <div className="space-y-2">
          <Button className="flex h-auto bg-white gap-2 items-center font-semibold text-black text-sm p-3 rounded-[5px] border border-grey-100 w-full justify-start">
            <Image src="/icons/checkbox.svg" alt="checkbox icon" width={16} height={16} />
            Approve Schedule
          </Button>
          <Dialog>
            <DialogTrigger className="flex gap-2 items-center font-semibold text-black text-sm p-3 rounded-[5px] border border-grey-100 w-full">
              <Information color="#DB4A35" size={16} />
              Flag Conflict
            </DialogTrigger>
            <Modal>
              <DialogHeader>
                <div className="flex gap-3 bg-[#DB4A3533] items-center rounded-[5px] p-3">
                  <Information color="#DB4A35" size={16} />
                  <DialogTitle className="text-black font-bold text-lg">Flag a Conflict</DialogTitle>
                </div>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(submit)}>
                  <div className="space-y-8 pt-8">
                    <FormField
                      control={form.control}
                      name="reasonForUnavailability"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium text-base text-grey-500">Reason for unavailability</FormLabel>
                          <Textarea disabled={loading} placeholder="Give reason for raising a conflict" {...field}></Textarea>
                        </FormItem>
                      )}
                    />
                    <div className="space-y-2">
                      <p className="font-medium text-base text-grey-500">Suggest alternative period</p>
                      <div className="grid grid-cols-2 gap-x-8">
                        <SelectField
                          control={form.control}
                          name="alternativeDay"
                          disabled={loading}
                          options={[
                            {
                              label: "Monday",
                              value: "MONDAY",
                            },
                            {
                              label: "Tuesday",
                              value: "TUESDAY",
                            },
                            {
                              label: "Wednesday",
                              value: "WEDNESDAY",
                            },
                            {
                              label: "Thursday",
                              value: "THURSDAY",
                            },
                            {
                              label: "Friday",
                              value: "FRIDAY",
                            },
                          ]}
                        />
                        <SelectField
                          control={form.control}
                          name="alternativeTime"
                          disabled={loading}
                          options={
                            timePeriods?.map((item) => ({
                              label: item.title,
                              value: item.title,
                            })) || []
                          }
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <DialogClose className="border border-grey-200 p-4 rounded-[5px]">Cancel</DialogClose>
                      <FormButton isLoading={loading} className="w-fit">
                        Send Feedback
                      </FormButton>
                    </DialogFooter>
                  </div>
                </form>
              </Form>
            </Modal>
          </Dialog>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default FlagTimePeriod;
