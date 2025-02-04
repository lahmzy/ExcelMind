import React from "react";
import DataTable, { TableColumn } from "react-data-table-component";

const data = [
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    class: "SS3-Gold",
    parentName: "Johnson Adamson",
    parentEmail: "jadams@mail.com",
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    class: "SS3-Gold",
    parentName: "Johnson Adamson",
    parentEmail: "jadams@mail.com",
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    class: "SS3-Gold",
    parentName: "Johnson Adamson",
    parentEmail: "jadams@mail.com",
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    class: "SS3-Gold",
    parentName: "Johnson Adamson",
    parentEmail: "jadams@mail.com",
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    class: "SS3-Gold",
    parentName: "Johnson Adamson",
    parentEmail: "jadams@mail.com",
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    class: "SS3-Gold",
    parentName: "Johnson Adamson",
    parentEmail: "jadams@mail.com",
  },
  {
    fullname: "Joshua Adamson",
    email: "joshuamsad@mail.com",
    class: "SS3-Gold",
    parentName: "Johnson Adamson",
    parentEmail: "jadams@mail.com",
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
    name: "Class",
    selector: (row: TableType) => row.class,
  },
  {
    name: "Parent's Name",
    selector: (row: TableType) => row.parentName,
  },
  {
    name: "Parent's Email",
    selector: (row: TableType) => row.email,
  },
];

const StudentPreviewList = () => {
  return (
    <div>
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
