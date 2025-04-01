import Modal from "@/components/modal/Modal";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DialogDescription } from "@radix-ui/react-dialog";
import React, { PropsWithChildren } from "react";
import TimetableForm from "./TimetableForm";

interface Props extends PropsWithChildren {
  structureExists?: boolean;
}

const CreateTimetable = ({ children, structureExists }: Props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <Modal
        contentProps={{
          className: "xl:w-full max-w-[1124px]",
        }}
      >
        <div className="">
          <DialogTitle className="font-bold  text-lg text-black mb-1">Create Timetable Structure</DialogTitle>
          <DialogDescription className="sr-only">Create school timetable</DialogDescription>
        </div>
        <hr className="mt-4 mb-8" />
        <div>
          <TimetableForm />
        </div>
      </Modal>
    </Dialog>
  );
};

export default CreateTimetable;
