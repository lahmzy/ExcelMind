import Modal from "@/components/modal/Modal";
import { Dialog, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import React from "react";
import CreateEventForm from "./CreateEventForm";

const CreateEvent = () => {
  return (
    <Dialog>
      <DialogTrigger className="font-medium text-base text-white bg-primary-blue-300 rounded-[5px] py-[14px] px-4">
        Create Event
      </DialogTrigger>
      <Modal contentProps={{ className: "w-full max-w-[1124px]" }} cardClassName="p-12">
        <div className="">
          <DialogTitle className="font-bold text-lg text-black mb-1">Create Event</DialogTitle>
          <DialogDescription className="sr-only">Create school event</DialogDescription>
        </div>
        <hr className="mt-4 mb-8" />
        <div>
          <CreateEventForm />
        </div>
      </Modal>
    </Dialog>
  );
};

export default CreateEvent;
