import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import React from "react";
import DataTable, { TableColumn } from "react-data-table-component";

const data = [
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    subjects: "Chemistry, Biology, Mathematics",
    assignedClasses: "JSS1-Gold, JSS 2 - Silver",
    classTeacher: "JSS1-Gold",
    canEnroll: true,
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    subjects: "Chemistry, Biology, Mathematics",
    assignedClasses: "JSS1-Gold, JSS 2 - Silver",
    classTeacher: "JSS1-Gold",
    canEnroll: true,
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    subjects: "Chemistry, Biology, Mathematics",
    assignedClasses: "JSS1-Gold, JSS 2 - Silver",
    classTeacher: "JSS1-Gold",
    canEnroll: true,
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    subjects: "Chemistry, Biology, Mathematics",
    assignedClasses: "JSS1-Gold, JSS 2 - Silver",
    classTeacher: "JSS1-Gold",
    canEnroll: true,
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    subjects: "Chemistry, Biology, Mathematics",
    assignedClasses: "JSS1-Gold, JSS 2 - Silver",
    classTeacher: "JSS1-Gold",
    canEnroll: true,
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    subjects: "Chemistry, Biology, Mathematics",
    assignedClasses: "JSS1-Gold, JSS 2 - Silver",
    classTeacher: "JSS1-Gold",
    canEnroll: true,
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    subjects: "Chemistry, Biology, Mathematics",
    assignedClasses: "JSS1-Gold, JSS 2 - Silver",
    classTeacher: "JSS1-Gold",
    canEnroll: true,
  },
];

type TableType = (typeof data)[0];

const columns: TableColumn<TableType>[] = [
  {
    name: "Full name",
    selector: (row: TableType) => row.fullname,
  },
  {
    name: "Email",
    selector: (row: TableType) => row.email,
  },
  {
    name: "Subjects Teaching",
    selector: (row: TableType) => row.subjects,
  },
  {
    name: "Assigned Classes",
    selector: (row: TableType) => row.assignedClasses,
  },
  {
    name: "Class Teacher for",
    selector: (row: TableType) => row.classTeacher,
  },
  {
    name: "Enrollment Permission",
    cell: (row) => (
      <select name="permission" id="permission" className="border-none outline-transparent" value={String(row.canEnroll)}>
        <option value="true">Can Enroll</option>
        <option value="false">Cannot Enroll</option>
      </select>
    ),
  },
];

const TeachersTable = () => {
  return (
    <div>
      <div className="flex justify-between gap-4 flex-wrap mb-[15px]">
        <div className="flex gap-[10px]">
          <Checkbox id={"allow-all"} className="border border-grey-400 size-[14px]" />
          <Label htmlFor="allow-all" className="font-semibold text-xs text-black leading-[16.34px]">
            Grant all teachers permission to enroll students into the platform.{" "}
          </Label>
        </div>
        <p className="text-black font-medium">
          20 <span className="text-grey-400">Teachers Added</span>
        </p>
      </div>
      <DataTable
        columns={columns}
        data={[...data, ...data]}
        responsive
        fixedHeader
        fixedHeaderScrollHeight="408px"
        customStyles={customStyles}
      />
    </div>
  );
};

export default TeachersTable;

const customStyles = {
  table: {
    style: {
      border: "1px solid #DBE5F0",
      borderTop: 0,
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
    },
  },
  headRow: {
    style: {
      background: "#DBE5F0",
      borderTopLeftRadius: 9,
      borderTopRightRadius: 9,
    },
  },
  head: {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: "#566676",
    },
  },
  cells: {
    style: {
      paddingBlock: 16,
    },
  },
};
