"use client"


import CustomSelect from "@/components/select/CustomSelect";
import StaffTable from "./StaffTable";
import { useState } from "react";
import PendingTable from "./PendingTable";




const PendingRecordsTable = () => {
  
 const [filterOptions, setFilterOptions] = useState<{ date: string; classLevelId: string; log: string }>({
    date:"",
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
      <header className="flex items-center gap-3 px-3">
       
      </header>
      <main className="pl-3 flex gap-7">
        <PendingTable />
      </main>
    </div>
  );
};

export default PendingRecordsTable;
