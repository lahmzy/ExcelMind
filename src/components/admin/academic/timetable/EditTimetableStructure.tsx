import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DialogDescription } from "@radix-ui/react-dialog";
import React, { PropsWithChildren, useState } from "react";
import EditTimetableStructureForm from "./EditTimetableStructureForm";

interface Props extends PropsWithChildren {
  selectedClassId: string;
}

const EditTimetableStructure = ({ children, selectedClassId }: Props) => {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="xl:w-full max-w-[1124px] overscroll-y-auto max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="font-bold text-lg text-black mb-1">Edit Timetable Structure</DialogTitle>
          <DialogDescription className="sr-only">Edit class timetable</DialogDescription>
        </DialogHeader>
        <hr className="mt-4 mb-8" />
        <div>
          <EditTimetableStructureForm selectedClassId={selectedClassId} open={open} setOpen={setOpen} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditTimetableStructure;
