import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Check, TickCircle } from "iconsax-react";
import React from "react";
import DialogCloseX from "./AddUsers/DialogCloseX";

const SuccessModal = ({ onCancel, onSave, open, setOpen }: any) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className=" rounded-lg  max-w-2xl bg-transparent gap-4 p-0 border-none shadow-none">
        <div className="flex justify-end ">
          <DialogCloseX />
        </div>
          <div className="w-full rounded-lg   flex flex-col bg-white  p-5">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Success!</h1>
              <p className="text-gray-600">Staffs HR details added successfully</p>
              <div className="w-full h-px bg-gray-200 mt-4"></div>
            </div>

            {/* Success Icon */}
            <div className="mb-8">
              <div className="  rounded-full flex items-center justify-center mx-auto ">
                <TickCircle color="green" className="w-14 h-14"/>
              </div>
            </div>

            {/* Success Message */}
            <div className="mb-8 text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">You added 40 staffs records</h2>
              <p className="text-gray-600 leading-relaxed max-w-lg mx-auto">
                All uploaded details have been processed and added to the system. You can review or make further edits in the
                staff records section.
              </p>
            </div>

            {/* Action Button */}
            <button className="bg-[#094989] place-self-center hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors">
              Go to dashboard
            </button>
          </div>
      </DialogContent>
    </Dialog>
  );
};

export default SuccessModal;
