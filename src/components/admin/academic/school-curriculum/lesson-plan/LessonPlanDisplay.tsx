import ControlledModal from "@/components/modal/ControlledModal";
import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import useAdminGetLessonPlanSubmissions from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetLessonPlanSubmissions";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import { Notification, Setting2 } from "iconsax-react";
import Link from "next/link";
import { useState } from "react";
import { lessonPlans } from "../data";
import LessonPlanCard from "./LessonPlanCard";
import NoLessonPlanYet from "./NoLessonPlanYet";
import RequestLessonPlan from "./RequestLessonPlan";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { getWeeksArray } from "@/lib/utils";
import { ADMIN_REQUEST_LESSON_PLAN_SUBMISSION } from "@/hooks/graphql/mutations/admin/academics/school-curriculum/mutation";

const LessonPlanDisplay = () => {
  const [modal, setModal] = useState(false);

  const handleOpenModal = (state: boolean) => {
    setModal(state);
  };

  const { classLevels } = useClassWithArms();

  const {terms:schoolTerm} = useTerms()

  const { data: schoolSubjects } = useSchoolSubjects();

  const [filterOptions, setFilterOptions] = useState<{ class: string; subject: string; status: string; week: number }>({
    class: "",
    subject: "",
    status: "",
    week: 0,
  });

  const { data: curriculumSubmissions, loading } = useAdminGetLessonPlanSubmissions({
    classId: filterOptions?.class ?? undefined,
    weekNumber: filterOptions?.week ?? undefined,
    subjectId: filterOptions?.subject ?? undefined,
    status:
      filterOptions?.status === "APRROVED"
        ? "APPROVED"
        : filterOptions?.status === "NOT_SUBMITTED"
          ? "NOT_SUBMITTED"
          : filterOptions?.status === "SUBMITTED"
            ? "SUBMITTED"
            : filterOptions?.status === "REJECTED"
              ? "REJECTED"
              : filterOptions?.status === "OVERDUE"
                ? "OVERDUE"
                : undefined,
  });

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string|number) => {
    setFilterOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const currentTerm = schoolTerm.find((term) => term.isActive);

  const transformedLevels = classLevels?.map((item) => ({
    value: item?.id,
    label: `${item?.className}`,
  }));

  const transformedSchoolSubjects = schoolSubjects.map((item) => ({ label: item?.subjectName, value: item?.id }));
  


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

          <Button
            onClick={() => handleOpenModal(true)}
            className="flex items-center bg-primary-blue-300 text-background h-[39px] px-4 py-[10px]"
          >
            <Notification size={16} color="#fff" />
            <span>Request Lesson Plan</span>
          </Button>
        </div>
      </header>
      <main className="flex flex-col gap-4 mt-4">
        <div className="flex gap-3">
          <CustomSelect
             value={filterOptions?.week}
            name="week"
            options={getWeeksArray(currentTerm?.startDate,currentTerm?.endDate)}
            label="Week"
            onChange={(e) => handleFilterOptions("week", Number(e.target.value))}
          />
          <CustomSelect
            value={filterOptions?.week}
            name="class"
            options={transformedLevels}
            label="Class"
            onChange={(e) => handleFilterOptions("class", e.target.value)}
          />
          <CustomSelect
            value={filterOptions?.subject}
            name="subject"
            options={transformedSchoolSubjects}
            label="Subject"
            onChange={(e) => handleFilterOptions("subject", e.target.value)}
          />
          <CustomSelect
            value={filterOptions?.status}
            name="status"
            options={[
              { label: "Approved", value: "APPROVED" },
              { label: "Submitted", value: "SUBMITTED" },
              { label: "Not Submitted", value: "NOT_SUBMITTED" },
              { label: "Rejected", value: "REJECTED" },
              { label: "Overdue", value: "OVERDUE" },
            ]}
            label="Status"
            onChange={(e) => handleFilterOptions("status", e.target.value)}
          />
        </div>
        <div className="grid grid-cols-3 gap-4">
          { loading ? <p className="text-em-black font-medium min-h-200px">Loading Lesson Plan</p> : lessonPlans?.length ? curriculumSubmissions.map((item, index) => <LessonPlanCard uploadedOn={item?.submittedAt || ""} subject={item?.subject?.subjectName} teacherClass={item?.teacher?.classLevel?.className || ""} status={item?.status || ""} lessonPlanTitle={item?.lessonPlan?.title || ""} week={item?.lessonPlan?.weekNumber || 0} key={index} teacherName={item?.publisher?.fullName} avatarUrl={item?.publisher?.avatarUrl || ""} />) : <NoLessonPlanYet />}
        </div>
      </main>
      <ControlledModal
        className="max-h-[90vh] sm:max-w-[820px] overflow-y-scroll default-scroll"
        open={modal}
        handleOpen={(state) => handleOpenModal(state)}
        content={<RequestLessonPlan transformedSchoolSubjects={transformedSchoolSubjects} handleOpenModal={handleOpenModal} />}
      />
    </div>
  );
};

export default LessonPlanDisplay;
