"use client";

import CustomSelect from "@/components/select/CustomSelect";
import { useStaffRecords } from "@/hooks/graphql/queries/admin/hr-administration/staff-records/useStaffRecords";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import { useState } from "react";
import StaffTable from "./StaffTable";

const StaffRecordsTable = () => {
  const { orgInfo } = useOrganizationInfo();

  const { data, isLoading } = useStaffRecords({ input: {}, organizationId: orgInfo?.id || "" });

  console.log(data);

  const [filterOptions, setFilterOptions] = useState<{ date: string; classLevelId: string; log: string; role: string }>({
    date: "",
    classLevelId: "",
    log: "",
    role: "",
  });

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
    setFilterOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="flex flex-col">
      <header className="flex items-center gap-3 px-3">
        <CustomSelect
          value=""
          name="Department"
          options={[{ value: "Academics", label: "Academics" }]}
          label="Department"
          onChange={(e) => handleFilterOptions("date", e.target.value)}
        />
        <CustomSelect
          value=""
          options={[
            { value: "TEACHER", label: "Teachers" },
            { value: "STAFF", label: "Staff" },
          ]}
          label="Position"
          onChange={(e) => handleFilterOptions("role", e.target.value)}
        />
      </header>
      <main className="pl-3 flex gap-7">
        <StaffTable filterOptions={filterOptions} />
      </main>
    </div>
  );
};

export default StaffRecordsTable;
