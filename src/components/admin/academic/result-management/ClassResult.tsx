import useAdminGetClassResults from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResults";
import { FC, useState } from "react";
import ClassResultTable from "./ClassResultTable";
import Stats from "./Stats";
import { mockClassResultItems } from "./teacher/teacherData";
import { ClassResultStatus } from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResults";

interface ClassResultProp {
  termId: string;
}

const ClassResult: FC<ClassResultProp> = ({ termId }) => {

  function parseResultStatus(raw?: string): ClassResultStatus | undefined {
  switch (raw) {
    case "APPROVED":
      return "APPROVED";
    case "AWAITING_FEEDBACK":
      return "AWAITING_FEEDBACK";
    case "NO_SUBMISSION":
      return "NO_SUBMISSION";
    case "PENDING_REVIEW":
      return "PENDING_REVIEW";
    default:
      return undefined;
  }
}


  const [filterOptions, setFilterOptions] = useState<{ resultStatus: string; classLevelId: string }>({
    classLevelId: "all",
    resultStatus: "all",
  });

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
    setFilterOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const { data, loading } = useAdminGetClassResults({ termId,classLevelId: filterOptions?.classLevelId === "all" ? undefined : filterOptions?.classLevelId, resultStatus: parseResultStatus(filterOptions?.resultStatus)});

  const mockSummaryStats = {
    approvedCount: 0,
    awaitingFeedbackCount: 0,
    noSubmissionCount: 0,
    pendingReviewCount: 0,
    totalResults: 0,
  };

  return (
    <div className="px-12 py-[39px] space-y-8">
      <Stats summaryStats={data?.summaryStats || mockSummaryStats} />
      <ClassResultTable
        handleFilterOptions={handleFilterOptions}
        termId={termId}
        classResultItem={data?.data?.items || []}
        isLoading={loading}
      />
    </div>
  );
};

export default ClassResult;
