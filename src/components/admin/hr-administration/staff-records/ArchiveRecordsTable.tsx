"use client";

import CustomSelect from "@/components/select/CustomSelect";
import { useState } from "react";
import ArchiveTable from "./ArchiveTable";
import PendingTable from "./PendingTable";
import StaffTable from "./StaffTable";
import { Search } from "lucide-react";

const ArciveRecordsTable = () => {
  const [filterOptions, setFilterOptions] = useState<{ date: string; classLevelId: string; log: string }>({
    date: "",
    classLevelId: "",
    log: "",
  });

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
    setFilterOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="flex flex-col space-y-5">
      <p className="p-4 bg-[#FCE8E3]">Archived staff no longer appear in active records or reports</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 px-3">
          <CustomSelect
            value="ee"
            name="Reason for Achive"
            options={[{ value: "Reason for Achive", label: "Reason for Achive" }]}
            label="Reason for Achive"
            onChange={(e) => handleFilterOptions("date", e.target.value)}
          />
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search employees"
            className="w-full px-4 py-2 pr-12 text-gray-700 bg-white border border-gray-200 rounded-lg shadow-sm  focus:border-transparent transition-all duration-200 placeholder-gray-400"
          />
          <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200">
            <Search size={20} />
          </button>
        </div>
      </div>

      <main className="pl-3 flex gap-7">
        <ArchiveTable />
      </main>
    </div>
  );
};

export default ArciveRecordsTable;
