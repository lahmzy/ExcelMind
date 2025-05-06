import FormButton from "@/components/form/FormButton";
import Modal from "@/components/modal/Modal";
import { Dialog, DialogClose, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Like, Like1, LikeDislike } from "iconsax-react";
import React from "react";

const ApproveResult = () => {

  
  return (
    <Dialog>
      <DialogTrigger className="rounded-[5px] bg-[#094989] text-white py-[10px] px-4 text-sm tracking-[0%]">
        Approve Result
      </DialogTrigger>
      <Modal>
        <div className="space-y-6">
          <DialogTitle className="font-bold text-xl tracking-[0%] text-black">Approve Result</DialogTitle>
          <Separator />
          <p className="">This will approve the results for JSS 1 - GOLD for 2025/2026 - Term 1</p>
          <div>
            <div className="rounded-[5px] py-3 px-4 bg-primary-teal-100 space-y-3">
              <div className="flex gap-3 ">
                <Like1 color="#24B7C9" size={16} />
                <span className="font-medium text-xs tracking-[0%] text-black">
                  Ensure all results have been reviewed properly for errors
                </span>
              </div>
              <div className="flex gap-3">
                <LikeDislike color="#24B7C9" size={16} />
                <span className="font-medium text-xs tracking-[0%] text-black">
                  Once you approve a result, you can&apos;t disapprove it
                </span>
              </div>
            </div>
            <div className="flex justify-end gap-[10px] mt-6">
              <DialogClose className="text-[#4A40BF] font-medium text-sm tracking-[0%] border border-grey-200 bg-white rounded-[5px] py-[10px] px-4">
                Cancel
              </DialogClose>
              <div className="w-fit">
                <FormButton className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4">
                  Approve
                </FormButton>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </Dialog>
  );
};

export default ApproveResult;
