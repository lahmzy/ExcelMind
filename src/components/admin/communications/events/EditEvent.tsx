import Modal from "@/components/modal/Modal";
import { Dialog, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Events } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import React from "react";
import EditEventsForm from "./EditEventsForm";

const EditEvent = ({
  data,
  open,
  setOpen,
}: {
  data: Events;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Modal contentProps={{ className: "w-full max-w-[1124px]" }} cardClassName="p-12">
        <div className="">
          <DialogTitle className="font-bold text-lg text-black mb-1">Edit Event</DialogTitle>
          <DialogDescription className="sr-only">Edit school event</DialogDescription>
        </div>
        <hr className="mt-4 mb-8" />
        <div>
          <EditEventsForm data={data} />
        </div>
      </Modal>
    </Dialog>
  );
};

export default EditEvent;
