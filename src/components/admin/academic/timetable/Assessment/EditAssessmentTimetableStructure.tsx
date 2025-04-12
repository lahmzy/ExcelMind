import Modal from "@/components/modal/Modal";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Edit2 } from "iconsax-react";
import React from "react";
import EditAssessmentTimetableStructureForm from "./EditAssessmentTimetableStructureForm";

const EditAssessmentTimetableStructure = ({ timetableStructureId }: { timetableStructureId: string }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="flex gap-2 px-4 py-2.5 rounded-[5px] bg-white border border-grey-200 font-medium text-[#094989]">
          <Edit2 size={16} color="#094989" /> Edit Structure
        </Button>
      </DialogTrigger>
      <Modal
        contentProps={{
          className: "xl:w-full max-w-[1124px]",
        }}
      >
        <div className="">
          <DialogTitle className="font-bold  text-lg text-black mb-1">Edit Assessment Timetable </DialogTitle>
        </div>
        <hr className="mt-4 mb-8" />
        <div>
          <EditAssessmentTimetableStructureForm timetableStructureId={timetableStructureId} />
        </div>
      </Modal>
    </Dialog>
  );
};

export default EditAssessmentTimetableStructure;
