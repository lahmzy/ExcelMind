import CustomSelect from "@/components/select/CustomSelect";
import useTimetableStore from "@/store/attendance-store";
import React from "react";
import TimeTableDisplay from "./TimeTableDisplay";

const jSSOptions = [
  {
    value: "jss-1",
    label: "JSS 1",
  },
  {
    value: "jss-2",
    label: "JSS 2",
  },
  {
    value: "jss-3",
    label: "JSS 3",
  },
];

const armOption = [
  {
    value: "gold",
    label: "Gold",
  },
  {
    value: "silver",
    label: "Silver",
  },
  {
    value: "bronze",
    label: "Bronze",
  },
];

const TimeTable = () => {
  return (
    <div className="flex flex-col -mt-6">
      ``{" "}
      <header className="flex items-center gap-3 px-3">
        <div className="flex gap-3 rounded-full bg-[#FBFCFE] border p-[0.6px] pb-[1px] border-grey-200"></div>
        <CustomSelect options={jSSOptions} label="Class:" />
        <CustomSelect options={armOption} label="Arm:" />
      </header>
      <main className="pl-3">
        <TimeTableDisplay />
      </main>
    </div>
  );
};

export default TimeTable;
