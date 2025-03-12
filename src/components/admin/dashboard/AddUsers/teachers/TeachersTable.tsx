import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import React, { useState } from "react";
import DataTable, { TableColumn } from "react-data-table-component";
import EnrollmentOptions from "./EnrollmentOptions";

type TableType = CreateTeacher;

const subjects = [
  {
    id: "1",
    title: "Mathematics",
  },
  {
    id: "2",
    title: "English",
  },
  {
    id: "3",
    title: "Yoruba",
  },
];

const TeachersTable = () => {
  const { teachers } = useAdminCreateUserStore();

  const { data } = useSchoolSubjects();
  const { classesWithArms } = useClassWithArms();

  console.log({ classesWithArms });
  const columns: TableColumn<TableType>[] = [
    {
      name: "Full name",
      selector: (row: TableType) => row.fullName,
    },
    {
      name: "Email",
      selector: (row: TableType) => row.email,
    },
    {
      name: "Subjects Teaching",
      cell: (row: TableType) => (
        <p>
          {row.subjects
            .map((item) => {
              const subject = data?.find((sub) => sub?.id === item);
              return subject?.subjectName || item;
            })
            .join(", ")}
        </p>
      ),
    },
    {
      name: "Assigned Classes",
      cell: (row: TableType) => (
        <p>
          {row.assignedClasses
            .map((item) => {
              const classWithArm = classesWithArms.find((cls) => cls.classId === item);
              return classWithArm ? classWithArm.title : item;
            })
            .join(", ")}
        </p>
      ),
    },
    {
      name: "Class Teacher for",
      selector: (row: TableType) => row.classTeacherFor,
      cell: (row: TableType) => <p>{classesWithArms.find((item) => item.armId === row.classTeacherFor)?.armTitle}</p>,
    },
    {
      name: "Enrollment Permission",
      cell: (row: TableType) => <EnrollmentOptions row={row} />,
    },
  ];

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
          {teachers?.length ?? 0} <span className="text-grey-400">Teachers Added</span>
        </p>
      </div>
      <DataTable
        columns={columns}
        data={teachers ?? []}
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
