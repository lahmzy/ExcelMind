import Modal from "@/components/modal/Modal";
import { Dialog, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import CreateAnnouncementForm from "./CreateAnnouncementForm";

const CreateAnnouncement = () => {
  return (
    <Dialog>
      <DialogTrigger className="font-medium text-base text-white bg-primary-blue-300 rounded-[5px] py-[14px] px-4">
        Create Announcement
      </DialogTrigger>
      <Modal contentProps={{ className: "w-full max-w-[800px]" }} cardClassName="p-12">
        <div className="">
          <DialogTitle className="font-bold text-lg text-black mb-1">Create Announcement</DialogTitle>
        </div>
        <hr className="mt-4 mb-8" />
        <div>
          <CreateAnnouncementForm />
        </div>
      </Modal>
    </Dialog>
  );
};

export default CreateAnnouncement;
