import ControlledModal from "@/components/modal/ControlledModal";
import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { LessonPlanSubmission } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetLessonPlanSubmissions";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { getWeeksArray } from "@/lib/utils";
import { Notification, Setting2 } from "iconsax-react";
import Link from "next/link";
import { FC, useState } from "react";
import LessonPlanCard from "./LessonPlanCard";
import NoLessonPlanYet from "./NoLessonPlanYet";
import RequestLessonPlan from "./RequestLessonPlan";
import { AdminGetLessonPlanByFilterResponse } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetLessonPlanByFilter";
import type { ApolloQueryResult, OperationVariables } from "@apollo/client";
import { LessonPlanType } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetLessonPlanByFilter";

interface LessonDisplayProps {
  lessonPlanSubmissions: LessonPlanType[]
  isLoading: boolean;
  filterOptions: {
    class: string;
    subject: string;
    status: string;
    week: number;
  };
  handleFilterOptions: (name: "class" | "week" | "subject" | "status", value: string | number) => void;
 refetch: (variables?: Partial<OperationVariables> | undefined) => Promise<ApolloQueryResult<AdminGetLessonPlanByFilterResponse>>
}

const LessonPlanDisplay: FC<LessonDisplayProps> = ({ refetch,lessonPlanSubmissions, isLoading, filterOptions, handleFilterOptions }) => {
  const [modal, setModal] = useState(false);

  const handleOpenModal = (state: boolean) => {
    setModal(state);
  };

  const { classLevels } = useClassWithArms();

  const { terms: schoolTerm } = useTerms();

  const { data: schoolSubjects } = useSchoolSubjects();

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
            options={[ { label: "All", value: "" },...getWeeksArray(currentTerm?.startDate, currentTerm?.endDate)]}
            label="Week"
            onChange={(e) => handleFilterOptions("week", Number(e.target.value))}
          />
          <CustomSelect
            value={filterOptions?.class}
            name="class"
            options={[{ label: "All", value: "" },...transformedLevels]}
            label="Class"
            onChange={(e) => handleFilterOptions("class", e.target.value)}
          />
          <CustomSelect
            value={filterOptions?.subject}
            name="subject"
            options={[{ label: "All", value: "" },...transformedSchoolSubjects]}
            label="Subject"
            onChange={(e) => handleFilterOptions("subject", e.target.value)}
          />
          <CustomSelect
            value={filterOptions?.status}
            name="status"
            options={[
              { label: "All", value: "" },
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
        <div className={`grid gap-4 ${lessonPlanSubmissions?.length ? "grid-cols-3" : "grid-cols-1"}`}>
          {isLoading ? (
            <p className="text-em-black font-medium min-h-200px">Loading Lesson Plan</p>
          ) : lessonPlanSubmissions?.length ? (
            lessonPlanSubmissions.map((item, index) => (
              <LessonPlanCard
                lessonPlanId={item?.id || ""}
                fileSize={item?.fileSize || 0}
                fileLink={item?.fileUrl || ""}
                uploadedOn={item?.created_at|| ""}
                subject={item?.subject?.subjectName || ""}
                teacherClass={item?.class?.classArmName|| ""}
                state={item?.status || ""}
                lessonPlanTitle={item?.title || ""}
                week={item?.weekNumber || 0}
                key={index}
                teacherName={item?.createdBy?.fullName || ""}
                avatarUrl={item?.createdBy?.avatarUrl || ""}
                status={item?.status || ""}
                refetch={refetch}
              />
            ))
          ) : (
            <NoLessonPlanYet />
          )}
        </div>
      </main>
      <ControlledModal
        className="max-h-[90vh] sm:max-w-[820px] overflow-y-scroll default-scroll"
        open={modal}
        handleOpen={(state) => handleOpenModal(state)}
        content={
          <RequestLessonPlan
            transformedLevels={transformedLevels}
            transformedSchoolSubjects={transformedSchoolSubjects}
            handleOpenModal={handleOpenModal}
          />
        }
      />
    </div>
  );
};

export default LessonPlanDisplay;
