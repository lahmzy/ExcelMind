import Modal from "@/components/modal/Modal";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DialogDescription } from "@radix-ui/react-dialog";
import React, { PropsWithChildren } from "react";
import TimetableForm from "./TimetableForm";
import TimetableNewForm from "./TimetableNewForm";
import EditTimetableStructureForm from "./EditTimetableStructureForm";

interface Props extends PropsWithChildren {
  selectedClassId: string;
}

const EditTimetableStructure = ({ children, selectedClassId }: Props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <Modal
        contentProps={{
          className: "xl:w-full max-w-[1124px]",
        }}
      >
        <div className="">
          <DialogTitle className="font-bold  text-lg text-black mb-1">Edit Timetable Structure</DialogTitle>
          <DialogDescription className="sr-only">Edit class timetable</DialogDescription>
        </div>
        <hr className="mt-4 mb-8" />
        <div>
            <EditTimetableStructureForm selectedClassId={selectedClassId} />
        </div>
      </Modal>
    </Dialog>
  );
};

export default EditTimetableStructure;
