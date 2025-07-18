import Table from "@/components/datatable/Table";
import SheetModal from "@/components/modal/SheetModal";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useAdminGetStudentsSubjectClassAttendanceSummary } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentSubjectClassAttendanceSummary";
import { IQueryData, useStaffRecords } from "@/hooks/graphql/queries/admin/hr-administration/staff-records/useStaffRecords";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { useOrganizationInfo } from "@/hooks/graphql/queries/useOrganizationInfo";
import useTermSession from "@/store/attendance-store";
import { ArrowRight2, Calendar2 } from "iconsax-react";
import { EllipsisVertical } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FC, useState } from "react";
import { TableColumn } from "react-data-table-component";
import adamson from "../../../../../public/images/johson.png";
import ArchiveStaffRecordModal from "./ArchiveStaffRecordModal";
import ManualStaffDetailsModal from "./ManualStaffDetailsModal";
import NoResultFount from "./NoResultFount";
import StaffDetailsModal from "./StaffDetailsModal";

const headers = ["Staff Name", "Email", "Class Info", "Employment Type", "Date of Employment"];

interface StudentsClassAttendanceTableProp {
  filterOptions: { date: string; classLevelId: string; log: string; role: string };
}

const columns: TableColumn<IQueryData>[] = [
  {
    name: "Staff Name",
    selector: (row: IQueryData) => row.fullName,
  },
  {
    name: "Email",
    selector: (row: IQueryData) => row.email,
  },
  {
    name: "Class Info",
    selector: (row: IQueryData) => row.assignedClasses?.[0] || "",
  },
  {
    name: "Employment Type",
    selector: (row: IQueryData) => row.employmentType,
  },
  {
    name: "Date of Employment",
    selector: (row: IQueryData) => row.employmentStartDate,
  },
  {
    name: "",
    cell: (row: IQueryData) => (
      <Popover>
        <PopoverTrigger className="cursor-pointer" asChild>
          <EllipsisVertical />
        </PopoverTrigger>
        <PopoverContent className="max-w-[200px] text-sm " align="end">
          <div className="space-y-2">
            <p
              className="cursor-pointer p-2 w-full hover:bg-gray-100 rounded-sm"
              // onClick={() => setOpen(true)}
            >
              View Staff Card
            </p>

            <p
              className="cursor-pointer p-2 hover:bg-gray-100 rounded-sm"
              // onClick={() => setOpenManualSuccess(true)}
            >
              Edit Staff Details
            </p>

            <p
              className="cursor-pointer p-2 hover:bg-gray-100 rounded-sm"
              // onClick={() => setOpenArchive(true)}
            >
              Archive Staff Record
            </p>
          </div>
        </PopoverContent>
      </Popover>
    ),
  },
];

const TeachersTable: FC<StudentsClassAttendanceTableProp> = ({ filterOptions }) => {
  const { academicYear } = useCurrentAcademicSession();
  const { terms } = useTerms(); // from backend
  const { term: schoolTerm } = useTermSession(); //local zustaand
  const currentSchoolTerm = terms.find((item) => item.id === schoolTerm.termId);
  const [open, setOpen] = useState(false);
  const [openManualSuccess, setOpenManualSuccess] = useState(false);
  const [openArchive, setOpenArchive] = useState(false);

  const { orgInfo } = useOrganizationInfo();

  const { data, isLoading } = useStaffRecords({ input: {}, organizationId: orgInfo?.id || "" });

  // const data = [
  //   {
  //     staff_name: "james",
  //     email: "james@lo.com",
  //     class_info: "mathematics, physics, chemistry",
  //     employ_type: "full-time",
  //     doe: "23/02/2024",
  //   },
  // ];

  return (
    <main className="w-full mt-6 grow">
      <div className="rounded-xl border border-gray-200">
        {!data?.length ? (
          <NoResultFount headers={headers} />
        ) : (
          <Table columns={columns} data={data} />
          // <Table className="rounded-lg">
          //   <TableHeader className="bg-grey-200">
          //     <TableRow>
          //       {/* <TableHead className="rounded-tr-xl">
          //         <Checkbox />
          //       </TableHead> */}
          //       {headers.map((item, index) => (
          //         <TableHead className="text-grey-500 font-medium text-sm leading-[18.9px] first:rounded-tl-xl py-6" key={index}>
          //           {item}
          //         </TableHead>
          //       ))}
          //       <TableHead className="rounded-tr-xl"></TableHead>
          //     </TableRow>
          //   </TableHeader>
          //   <TableBody>
          //     {data.map((student, index) => (
          //       <TableRow key={index} className="items-center font-medium">
          //         <TableCell className="flex items-center gap-3 py-4">
          //           <p className=" text-em-black text-sm">{student?.staff_name || ""}</p>
          //         </TableCell>
          //         <TableCell className="text-sm font-medium text-grey-500 py-4">{student?.email} Classes</TableCell>
          //         <TableCell className="text-sm font-medium text-grey-500 py-4 text-semibold">{student.class_info}</TableCell>
          //         <TableCell className="text-sm font-medium text-grey-500 py-4 ">{student?.employ_type || ""}</TableCell>
          //         <TableCell className="font-medium ">{student.doe}</TableCell>
          //         <TableCell className=" ">
          //           <Popover>
          //             <PopoverTrigger className="cursor-pointer" asChild>
          //               <EllipsisVertical />
          //             </PopoverTrigger>
          //             <PopoverContent className="max-w-[200px] text-sm " align="end">
          //               <div className="space-y-2">
          //                 <p className="cursor-pointer p-2 w-full hover:bg-gray-100 rounded-sm" onClick={() => setOpen(true)}>
          //                   View Staff Card
          //                 </p>

          //                 <p
          //                   className="cursor-pointer p-2 hover:bg-gray-100 rounded-sm"
          //                   onClick={() => setOpenManualSuccess(true)}
          //                 >
          //                   Edit Staff Details
          //                 </p>

          //                 <p className="cursor-pointer p-2 hover:bg-gray-100 rounded-sm" onClick={() => setOpenArchive(true)}>
          //                   Archive Staff Record
          //                 </p>
          //               </div>
          //             </PopoverContent>
          //           </Popover>
          //         </TableCell>
          //       </TableRow>
          //     ))}
          //   </TableBody>
          // </Table>
        )}
      </div>
      <ManualStaffDetailsModal open={openManualSuccess} setOpen={setOpenManualSuccess} />
      <StaffDetailsModal showActionButtons={false} open={open} setOpen={setOpen} onSuccess={open} setSuccess={setOpen} />
      <ArchiveStaffRecordModal open={openArchive} setOpen={setOpenArchive} onSuccess={open} setSuccess={setOpen} />
    </main>
  );
};

export default TeachersTable;
