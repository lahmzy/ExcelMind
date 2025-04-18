import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { useSchoolClasses } from "@/store/class-arms-store";
import DataTable, { TableColumn } from "react-data-table-component";
import EnrollmentOptions from "./EnrollmentOptions";

type TableType = CreateTeacher;

const TeachersTable = () => {
  const { teachers, setTeachers } = useAdminCreateUserStore();

  const { classLevels, isLoading } = useClassLevels();

  const { data } = useSchoolSubjects();

  const { data: classesWithArms } = useSchoolClasses();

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
        <div>
          {row.assignedClasses.map((item, index) => {
            const result = item.subjectIds.map((subject) => {
              const namedSubjects = data?.find((cls) => cls.id === subject);
              return namedSubjects?.subjectName || "";
            });
            return (
              <p key={index} className="my-3">
                {result.join(", ")}
              </p>
            );
          })}
        </div>
      ),
    },
    {
      name: "Assigned Classes",
      cell: (row: TableType) => (
        <p>
          {row.assignedClasses.map((item, index) => {
            const classWithName = classLevels.find((clsLevel) => clsLevel.id === item.classId);
            return (
              <span key={index} className="my-3">
                {classWithName?.className}
              </span>
            );
          })}
        </p>
      ),
    },
    {
      name: "Class Teacher for",
      cell: (row: TableType) => {
        const result = row.classTeacherFor
          .map((item) => classesWithArms.find((c) => c.armId === item))
          ?.flatMap((vl) => vl?.armTitle)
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
