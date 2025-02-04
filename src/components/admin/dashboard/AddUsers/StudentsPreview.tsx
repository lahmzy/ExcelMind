import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { ChevronLeft, X } from "lucide-react";
import React from "react";
import StudentPreviewList from "./StudentPreviewList";

const StudentsPreview = ({}) => {
  const { setStep } = useAdminCreateUserStore();
  return (
    <DialogContent
      showCloseButton={false}
      className={"bg-transparent gap-4 p-0 border-none shadow-none w-full max-w-[1200px] max-h-[95vh] overflow-y-auto"}
    >
      <div className="flex justify-end ">
        <DialogClose className="bg-white rounded-full size-10 flex justify-center items-center">
          <X size={20} color="#506375" />
        </DialogClose>
      </div>
      <div className="bg-white rounded-lg px-8 py-12">
        <div className="">
          <div className="flex gap-4">
            <Button className="size-8 border border-[#d9d8de] bg-white p-2 rounded-full">
              <ChevronLeft color="#302F37" size={10} />
            </Button>
            <div className="">
              <DialogTitle className="font-bold text-lg text-black mb-1 leading-[24.3px]">Preview Students Data</DialogTitle>
              <DialogDescription className="font-medium text-grey-500 text-sm leading-[18.9px]">Manual entry</DialogDescription>
            </div>
          </div>
          <hr className="mt-4 mb-6" />
        </div>
        <div>
          <StudentPreviewList />
        </div>
        <div className="flex justify-end gap-[10px] mt-6">
          <DialogClose className="rounded-[5px] bg-white border border-grey-200 font-medium text-sm text-[#4A40BF] h-auto py-[15.5px] px-4">
            Close
          </DialogClose>
          <Button
            onClick={() => setStep(4)}
            className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
          >
            Add students(s)
          </Button>
        </div>
      </div>
    </DialogContent>
  );
};

export default StudentsPreview;
