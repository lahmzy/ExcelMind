import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { useSchoolClasses } from "@/store/class-arms-store";
import { Loader, Loader2 } from "lucide-react";
import DataTable, { TableColumn } from "react-data-table-component";
import EnrollmentOptions from "./EnrollmentOptions";

type TableType = CreateTeacher;

const TeachersTable = () => {
  const { teachers, setTeachers } = useAdminCreateUserStore();

  const { isLoading, classLevels } = useClassLevels();

  const { data, isLoading: isSchoolSubjectLoading } = useSchoolSubjects();

  const { data: classesWithArms, } = useSchoolClasses();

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
      cell: (row: TableType) => {
        const response = row.assignedClasses
          .map((item) => item.subjectIds.flatMap((subj) => data?.find((cls) => cls.id === subj)?.subjectName))
          .join(", ");

        return <div>{isSchoolSubjectLoading ? <Loader2 className="animate-spin" /> : <p className="my-3">{response}</p>}</div>;
      },
    },
    {
      name: "Assigned Classes",
      cell: (row: TableType) => {
        const result = row.assignedClasses
          .map((item, index) => {
            const classWithName = classesWithArms.find((clsLevel) => clsLevel.classId === item.classId);
            return classWithName?.formattedClassName;
          })
          .join(", ");

        return (
          <p>
            <span className="my-3">{result}</span>
          </p>
        );
      },
    },
    {
      name: "Class Teacher for",
      cell: (row: TableType) => {
        const result = row.classTeacherFor
          .map((item) => classesWithArms.find((c) => c.armId === item))
          ?.flatMap((vl) => vl?.formattedArmTitle)
          .join(", ");
        return result || <span className="text-grey-400">None</span>;
      },
    },
    {
      name: "Enrollment Permission",
      cell: (row: TableType) => <EnrollmentOptions row={row} />,
    },
  ];

  function handleAllowAll(val: boolean) {
    if (val) {
      setTeachers(
        teachers.map((item) => ({
          ...item,
          canEnroll: "yes",
        })),
      );
    } else {
      setTeachers(
        teachers.map((item) => ({
          ...item,
          canEnroll: "no",
        })),
      );
    }
  }

  return (
    <div>
      <div className="flex justify-between gap-4 flex-wrap mb-[15px]">
        <div className="flex gap-[10px]">
          <Checkbox id={"allow-all"} className="border border-grey-400 size-[14px]" onCheckedChange={handleAllowAll} />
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
        progressPending={isLoading}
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
