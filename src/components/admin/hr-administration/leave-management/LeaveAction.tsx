import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { InfoCircle } from "iconsax-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const FormSchema = z.object({
  rejectionReason: z.string().optional(),
});

type FormType = z.infer<typeof FormSchema>;

const LeaveAction = ({ id, isApproval = false }: { id: string; isApproval?: boolean }) => {
  const form = useForm<FormType>({
    defaultValues: {
      rejectionReason: "",
    },
  });

  function submit(val: FormType) {
    if (isApproval) {
      return;
    }
    console.log(val);
  }
  return (
    <>
      <DialogTrigger>{isApproval ? "Approve Leave" : "Reject Leave"}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isApproval ? "Approve Leave Request" : "Reject Leave Request"}</DialogTitle>
          <hr />
        </DialogHeader>
        <div className="space-y-8">
          {/* alert */}
          <div className="flex gap-2.5 items-start">
            <InfoCircle size={24} color={isApproval ? "#24B7C9" : "#DB4A35"} />
            <p className="text-base text-black ">
              {isApproval
                ? "You are about to approve this leave request. The leave will become effective starting from the leave start date. The staff will be marked as unavailable during the leave period."
                : "You are about to reject this leave request. The staff will be notified and will remain marked as available during the intended leave period."}
            </p>
          </div>
          {/* staff info */}
          <div className="space-y-4">
            <div className="flex gap-2">
              <span className="font-medium text-sm text-grey-500">Staff Name</span>
              <span className="font-medium text-base text-black">{id || ""}</span>
            </div>
            <div className="flex gap-2">
              <span className="font-medium text-sm text-grey-500">Leave Type</span>
              <span className="font-medium text-base text-black">Annual Leave</span>
            </div>
            <div className="flex gap-2">
              <span className="font-medium text-sm text-grey-500">Start Date</span>
              <span className="font-medium text-base text-black">January 13, 2024</span>
            </div>
            <div className="flex gap-2">
              <span className="font-medium text-sm text-grey-500">End Date</span>
              <span className="font-medium text-base text-black">February 12, 2024</span>
            </div>
          </div>

          <Form {...form}>
            <form>
              {/* rejection reason form if isApproval is false */}
              {!isApproval && (
                <div className="space-y-2">
                  <InputField
                    control={form.control}
                    name="rejectionReason"
                    label="Reason for Leave Rejection"
                    placeholder="Select reason for leave rejection"
                  />
                </div>
              )}

              <DialogFooter>
                <div className="flex justify-end">
                  <DialogClose className="text-[#4A40BF] font-medium text-sm tracking-[0%] border border-grey-200 bg-white rounded-[5px] py-[10px] px-4">
                    Cancel
                  </DialogClose>
                  <FormButton>{isApproval ? "Approve Request" : "Reject Leave Request"}</FormButton>
                </div>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </>
  );
};
export default LeaveAction;
