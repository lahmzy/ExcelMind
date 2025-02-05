"use client";

import CustomSelect from "@/components/select/CustomSelect";
import CustomTabs from "@/components/tabs/Tabs";
import React from "react";
import Stats from "./Stats";

const tabHeader = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Junior Secondary School",
    value: "junior-school",
  },
  {
    label: "Senior Secondary School",
    value: "senior-school",
  },
];
const tabContent = [
  {
    content: <Stats />,
    key: "all",
  },
  {
    content: "",
    key: "junior-school",
  },
  {
    content: "",
    key: "senior-school",
  },
];

const classList = [
  { label: "All", value: "all" },
  { label: "Class 1", value: "class-1" },
  { label: "Class 2", value: "class-2" },
  { label: "Class 3", value: "class-3" },
  { label: "Class 4", value: "class-4" },
  { label: "Class 5", value: "class-5" },
  { label: "Class 6", value: "class-6" },
];
const termsList = [
  { label: "Term 1", value: "term-1" },
  { label: "Term 2", value: "term-2" },
];
const Overview = () => {
  return (
    <div className="px-12 py-[39px]">
      <CustomTabs tabHeader={tabHeader} tabContent={tabContent}>
        <div className="flex gap-4">
          <CustomSelect label="Class: " options={classList} />
          <CustomSelect label=" Term: " options={termsList} />
        </div>
      </CustomTabs>
    </div>
  );
};

export default Overview;
