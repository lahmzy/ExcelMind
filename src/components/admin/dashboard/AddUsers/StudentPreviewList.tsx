import { GET_CLASSES } from "@/hooks/graphql/mutations/admin/add-users/queries";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { useQuery } from "@apollo/client";
import React from "react";
import DataTable, { TableColumn } from "react-data-table-component";

type TableType = CreateStudent;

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
    name: "Class",
    selector: (row: TableType) => row.classLevelId,
    cell: (row: TableType) => <ClassLevelIDToName id={row.classLevelId} />,
  },
  {
    name: "Admission Number",
    selector: (row: TableType) => row.admissionNumber,
  },
  {
    name: "Parent's Phone Number",
    selector: (row: TableType) => row.parentContact,
  },
];

function ClassLevelIDToName({ id }: { id: string }) {
  const { loading, data } = useQuery(GET_CLASSES, {
    nextFetchPolicy: "cache-first",
  });

  console.log({ data, loading });

  return <span>{id}</span>;
}
const StudentPreviewList = () => {
  const { students } = useAdminCreateUserStore();
  return (
    <div>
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
