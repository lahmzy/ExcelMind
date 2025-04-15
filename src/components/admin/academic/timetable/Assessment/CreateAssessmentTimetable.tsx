import Modal from "@/components/modal/Modal";
import { Dialog, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PropsWithChildren } from "react";
import CreateAssessmentTimetableForm from "./CreateAssessmentTimetableForm";

interface Props extends PropsWithChildren {
  assessmentTypeId?: string;
}

const CreateAssessmentTimetable = ({ children, assessmentTypeId }: Props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <Modal
        contentProps={{
          className: "xl:w-full max-w-[1124px]",
        }}
      >
        <div className="">
          <DialogTitle className="font-bold  text-lg text-black mb-1">Create Assessment Timetable </DialogTitle>
        </div>
        <hr className="mt-4 mb-8" />
        <div>
          <CreateAssessmentTimetableForm assessmentTypeId={assessmentTypeId || ""} />
        </div>
      </Modal>
    </Dialog>
  );
};

export default CreateAssessmentTimetable;
