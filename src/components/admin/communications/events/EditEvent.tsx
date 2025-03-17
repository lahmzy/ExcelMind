import Modal from "@/components/modal/Modal";
import { DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Events } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import EditEventsForm from "./EditEventsForm";

const EditEvent = ({ data }: { data: Events }) => {
  return (
    <>
      <DialogTrigger className="py-1.5 px-2  w-full flex justify-start hover:bg-grey-100 text-base">Edit</DialogTrigger>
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
    </>
  );
};

export default EditEvent;
