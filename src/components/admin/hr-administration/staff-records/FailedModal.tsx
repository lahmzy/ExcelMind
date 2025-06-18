import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Check, TickCircle, Warning2 } from "iconsax-react";
import React from "react";
import DialogCloseX from "./AddUsers/DialogCloseX";

const FailedModal = ({ onCancel, onSave, open, setOpen }: any) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className=" rounded-lg  max-w-2xl bg-transparent gap-4 p-0 border-none shadow-none">
        <div className="flex justify-end ">
          <DialogCloseX />
        </div>
        <div className="w-full rounded-lg   flex flex-col bg-white  p-5">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Incomplete Staff Records</h1>
            <div className="w-full h-px bg-gray-200 mt-4"></div>
          </div>

          {/* Success Icon */}
          <div className="mb-5">
            <div className="  rounded-full flex items-center justify-center mx-auto ">
              <Warning2 color="red" className="w-14 h-14" />
            </div>
          </div>

          {/* Success Message */}
          <div className="mb-8 text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">15 incomplete staffs records</h2>
            <p className="text-gray-600 leading-relaxed max-w-lg mx-auto">
              Some staff records are incomplete. Updating nowv will move them to &apos;Pending Staff Records.&apos; Complete missing details
              for accurate staff management.
            </p>
          </div>

          {/* Action Button */}
          <div className="flex items-center justify-center gap-5 mb-4">
            <Button
              variant="outline"
              className=" place-self-center  text-[#4A40BF] font-medium px-6 py-3 rounded-lg transition-colors"
            >
              Continue to Dashboard
            </Button>
            <Button className="bg-[#094989] place-self-center hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors">
              Go back and complete
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FailedModal;
