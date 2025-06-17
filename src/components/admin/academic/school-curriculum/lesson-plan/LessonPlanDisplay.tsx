import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { Notification, Setting2 } from "iconsax-react";
import Link from "next/link";
import NoLessonPlanYet from "./NoLessonPlanYet";
import { useState } from "react";
import LessonPlanCard from "./LessonPlanCard";
import { lessonPlans } from "../data";
import ControlledModal from "@/components/modal/ControlledModal";
import RequestLessonPlan from "./RequestLessonPlan";

const LessonPlanDisplay = () => {

  const [modal,setModal] = useState(false)

  const handleOpenModal = (state:boolean) => {
    setModal(state)
  }
  
  return (
    <div className="">
      <header className="flex justify-end">
        <div className="flex items-center gap-3">
          <Link href="/admin/academic/school-curriculum/lesson-plan">
            <Button className="flex items-center text-primary-blue-300 bg-background rounded-[5px] border border-grey-200 h-[39px] px-4 py-[10px]">
              <Setting2 size={16} color="#094989" />
              <span>Lesson Plan configuration</span>
            </Button>
          </Link>
        
            <Button onClick={() => handleOpenModal(true)} className="flex items-center bg-primary-blue-300 text-background h-[39px] px-4 py-[10px]">
              <Notification size={16} color="#fff" />
              <span>Request Lesson Plan</span>
            </Button>

        </div>
      </header>
      <main className="flex flex-col gap-4 mt-4">
        <div className="flex gap-3">
          <CustomSelect
            //  value={filterOptions?.date}
            name="week"
            options={[
              { label: "Week 1", value: "week1" },
              { label: "Week 2", value: "week2" },
            ]}
            label="Week"
            //   onChange={(e) => handleFilterOptions("date", e.target.value)}
          />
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
            name="subject"
            options={[
              { label: "Chemistry", value: "001" },
              { label: "Physics", value: "002" },
            ]}
            label="Subject"
            //   onChange={(e) => handleFilterOptions("date", e.target.value)}
          />
          <CustomSelect
            //  value={filterOptions?.date}
            name="status"
            options={[
              { label: "Pending", value: "pending" },
              { label: "Approved", value: "approved" },
              { label: "Rejected", value: "rejected" },
            ]}
            label="Status"
            //   onChange={(e) => handleFilterOptions("date", e.target.value)}
          />
        </div>
        <div className="grid grid-cols-3 gap-4">
          {lessonPlans?.length ? lessonPlans.map((item,index) => <LessonPlanCard key={index} {...item} />) : <NoLessonPlanYet />  } 
        </div>
      </main>
 <ControlledModal className="max-h-[90vh] sm:max-w-[820px] overflow-y-scroll default-scroll" open={modal} handleOpen={(state) => handleOpenModal(state)} content={<RequestLessonPlan handleOpenModal={handleOpenModal} />} />
    </div>
  );
};

export default LessonPlanDisplay;
