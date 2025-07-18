import ControlledModal from "@/components/modal/ControlledModal";
import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import useAdminGetTeacherCurriculum from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetTeacherCurriculum";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import { Notification } from "iconsax-react";
import { useState } from "react";
import RequestCurriculum from "./RequestCurriculum";
import TeacherCurriculumTable from "./TeacherCurriculumTable";

const TeacherCurriculum = () => {
  const [modals, setModals] = useState({
    viewCurriculum: false,
    approveCurriculum: false,
    rejectCurriculum: false,
    requestCurriculum: false,
  });

  const handleOpenModal = (modal: keyof typeof modals, state: boolean) => {
    setModals((prev) => ({
      viewCurriculum: false,
      approveCurriculum: false,
      rejectCurriculum: false,
      requestCurriculum: false,
      [modal]: state,
    }));
  };

  const { classLevels } = useClassWithArms();

  const { data: schoolSubjects } = useSchoolSubjects();

  const [filterOptions, setFilterOptions] = useState<{ class: string; subject: string; status: string }>({
    class: "",
    subject: "",
    status: "",
  });

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
    setFilterOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const transformedLevels = classLevels?.map((item) => ({
    value: item?.id,
    label: `${item?.className}`,
  }));

  const transformedSchoolSubjects = schoolSubjects.map((item) => ({ label: item?.subjectName, value: item?.id }));

  const { data, loading } = useAdminGetTeacherCurriculum({
    ...(filterOptions?.subject !== "" && { subjectId: filterOptions.subject }),
    ...(filterOptions?.class !== "" && { classLevel: filterOptions.class }),
    status:
      filterOptions?.status === "APPROVED"
        ? "APPROVED"
        : filterOptions?.status === "PENDING"
          ? "PENDING"
          : filterOptions?.status === "REJECTED"
            ? "REJECTED"
            : filterOptions?.status === "DRAFT"
              ? "DRAFT"
              : undefined,
  });

  return (
    <div className="">
      <header className="flex justify-end">
        <Button
          onClick={() => handleOpenModal("requestCurriculum", true)}
          className="flex items-center bg-primary-blue-300 text-background h-[39px] px-4 py-[10px]"
        >
          <Notification size={16} color="#fff" />
          <span>Request Curriculum</span>
        </Button>
      </header>
      <main className="flex flex-col gap-4 mt-4">
        <div className="flex gap-3">
          <CustomSelect
            value={filterOptions?.class}
            name="class"
            options={[{ label: "All", value: "" }, ...transformedLevels]}
            label="Class"
            onChange={(e) => handleFilterOptions("class", e.target.value)}
          />
          <CustomSelect
            value={filterOptions?.subject}
            name="Subject"
            options={[{ label: "All", value: "" }, ...transformedSchoolSubjects]}
            label="Subject"
            onChange={(e) => handleFilterOptions("subject", e.target.value)}
          />
          <CustomSelect
            value={filterOptions?.status}
            name="class"
            options={[
              { label: "All", value: "" },
              { label: "Approved", value: "APPROVED" },
              { label: "Pending", value: "PENDING" },
              { label: "Draft", value: "DRAFT" },
              { label: "Rejected", value: "REJECTED" },
            ]}
            label="Status"
            onChange={(e) => handleFilterOptions("status", e.target.value)}
          />
        </div>
        <div>
          <TeacherCurriculumTable
            isLoading={loading}
            modals={modals}
            curriculums={data || []}
            handleOpenModal={handleOpenModal}
          />
        </div>
      </main>

      <ControlledModal
        className="max-h-[90vh] sm:max-w-[820px] overflow-y-scroll default-scroll"
        open={modals.requestCurriculum}
        handleOpen={(state) => handleOpenModal("requestCurriculum", state)}
        content={
          <RequestCurriculum
            transformedSchoolSubjects={transformedSchoolSubjects}
            transformedLevels={transformedLevels}
            handleOpenModal={handleOpenModal}
          />
        }
      />
    </div>
  );
};

export default TeacherCurriculum;
