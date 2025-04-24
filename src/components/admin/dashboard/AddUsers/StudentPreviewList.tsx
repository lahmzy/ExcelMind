import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import DataTable, { TableColumn } from "react-data-table-component";

const columns: TableColumn<CreateStudent>[] = [
  {
    name: "Full name",
    selector: (row: CreateStudent) => row.fullName,
  },
  {
    name: "Email",
    selector: (row: CreateStudent) => row.email,
  },
  {
    name: "Class",
    selector: (row: CreateStudent) => row.classLevelId,
    cell: (row: CreateStudent) => <ClassLevelIDToName id={row.classLevelId} />,
  },
  {
    name: "Admission Number",
    selector: (row: CreateStudent) => row.admissionNumber,
  },
  {
    name: "Parent's Name",
    selector: (row: CreateStudent) => row.parentFullName,
  },
  {
    name: "Parent's Email",
    selector: (row: CreateStudent) => row.parentEmail,
  },

  {
    name: "Parent's Phone Number",
    selector: (row: CreateStudent) => row.parentPhone,
  },
];

function ClassLevelIDToName({ id }: { id: string }) {
  const { classesWithArms } = useClassWithArms();

  const selectedClass = classesWithArms?.find((item) => item.armId === id);
  return <span>{selectedClass?.formattedArmTitle ?? ""}</span>;
}
const StudentPreviewList = () => {
  const { students } = useAdminCreateUserStore();
  return (
    <div>
      <div className="flex justify-end mb-3">
        <p className=" font-medium text-base text-grey-400">
          <span className="text-black mr-1">{students?.length}</span>
          Students Added
        </p>
      </div>
      <DataTable
        columns={columns}
        data={students}
        responsive
        fixedHeader
        fixedHeaderScrollHeight="408px"
        customStyles={customStyles}
      />
    </div>
  );
};

export default StudentPreviewList;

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
