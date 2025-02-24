import FormButton from "@/components/form/FormButton";
import Modal from "@/components/modal/Modal";
import { Dialog, DialogClose, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import React from "react";

const DisapproveResult = () => {
  return (
    <Dialog>
      <DialogTrigger className="rounded-[5px] bg-[#FAD1D1] text-[#E51A1A] border border-error-red py-[10px] px-4 text-sm tracking-[0%]">
        Disapprove Result
      </DialogTrigger>
      <Modal>
        <div className="space-y-6">
          <DialogTitle className="font-bold text-xl tracking-[0%] text-black">Disapprove Result</DialogTitle>
          <Separator />
          <div className="rounded-[5px] py-3 px-4 bg-grey-200">
            <p className="font-normal text-base tracking-[0%] text-black">
              Your comments will be sent to the class teacher of the JSS 1 - GOLD
            </p>
          </div>
          <form>
            <div className="space-y-2">
              <Label className="text-grey-500 text-base font-medium tracking-[0%] leading-[21.6px]">
                Reasons for disapproval
              </Label>
              <Textarea
                className="p-4 placeholder:font-medium placeholder:tracking-[0%] placeholder:text-grey-400 border-grey-200 rounded-5px"
                placeholder="e.g. Matthew doesn’t have C.A scores for Mathematics "
                rows={4}
              />
            </div>
            <div className="flex justify-end gap-[10px] mt-6">
              <DialogClose className="text-[#4A40BF] font-medium text-sm tracking-[0%] border border-grey-200 bg-white rounded-[5px] py-[10px] px-4">
                Cancel
              </DialogClose>
              <div className="w-fit">
                <FormButton className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4">
                  Send to class teacher
                </FormButton>
              </div>
            </div>
          </form>
        </div>
      </Modal>
    </Dialog>
  );
};

export default DisapproveResult;
