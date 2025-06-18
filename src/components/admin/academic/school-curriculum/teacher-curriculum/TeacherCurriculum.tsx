import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { Notification } from "iconsax-react";
import Link from "next/link";
import { useState } from "react";
import TeacherCurriculumTable from "./TeacherCurriculumTable";
import ControlledModal from "@/components/modal/ControlledModal";
import ApproveCurriculum from "./ApproveCurriculum";
import RejectCurriculum from "./RejectCurriculum";
import ViewCurriculum from "./ViewCurriculum";
import RequestCurriculum from "./RequestCurriculum";

const TeacherCurriculum = () => {
  const [modals, setModals] = useState({
    viewCurriculum: false,
    approveCurriculum: false,
    rejectCurriculum: false,
    requestCurriculum:false
  });

  const handleOpenModal = (modal: keyof typeof modals, state: boolean) => {
    setModals((prev) => ({
      viewCurriculum: false,
      approveCurriculum: false,
      rejectCurriculum: false,
      requestCurriculum:false,
      [modal]: state,
    }));
  };

  console.log(modals)
  return (
    <div className="">
      <header className="flex justify-end">
        
          <Button onClick={() => handleOpenModal("requestCurriculum",true)} className="flex items-center bg-primary-blue-300 text-background h-[39px] px-4 py-[10px]">
            <Notification size={16} color="#fff" />
            <span>Request Curriculum</span>
          </Button>

      </header>
      <main className="flex flex-col gap-4 mt-4">
        <div className="flex gap-3">
          <CustomSelect
            //  value={filterOptions?.date}
            name="class"
            options={[
              { label: "JSS 1", value: "jss1" },
              { label: "JSS 2", value: "jss2" },
            ]}
            label="Class"
            //   onChange={(e) => handleFilterOptions("date", e.target.value)}
          />
          <CustomSelect
            //  value={filterOptions?.date}
            name="Subject"
            options={[
              { label: "Chemistry", value: "001" },
              { label: "Physics", value: "002" },
            ]}
            label="Class:"
            //   onChange={(e) => handleFilterOptions("date", e.target.value)}
          />
           <CustomSelect
          //  value={filterOptions?.date}
          name="class"
          options={[
            { label: "Pending", value: "pending" },
            { label: "Approved", value: "approved" },
            { label: "Rejected", value: "rejected" },
          ]}
          label="Status"
          //   onChange={(e) => handleFilterOptions("date", e.target.value)}
        />
        </div>
        <div>
          <TeacherCurriculumTable handleOpenModal={handleOpenModal} />
        </div>
      </main>
      <ControlledModal open={modals.approveCurriculum} handleOpen={(state) => handleOpenModal("approveCurriculum", state)} content={<ApproveCurriculum />} />
       <ControlledModal open={modals.rejectCurriculum} handleOpen={(state) => handleOpenModal("rejectCurriculum", state)} content={<RejectCurriculum />} />
      <ControlledModal className="max-h-[90vh] sm:max-w-[820px] overflow-y-scroll default-scroll" open={modals.viewCurriculum} handleOpen={(state) => handleOpenModal("viewCurriculum", state)} content={<ViewCurriculum avatarUrl="" curriculumSubject="Mathematics Curriculum" teacherName="Jacob Jones" uploadDate="24-02-2024" fileSize="1.8Mb" curriculumDescription="Mathematics - Junior Secondary School 1" />} />
      <ControlledModal className="max-h-[90vh] sm:max-w-[820px] overflow-y-scroll default-scroll" open={modals.requestCurriculum} handleOpen={(state) => handleOpenModal("requestCurriculum", state)} content={<RequestCurriculum handleOpenModal={handleOpenModal} />} />
    </div>
  );
};

export default TeacherCurriculum;
