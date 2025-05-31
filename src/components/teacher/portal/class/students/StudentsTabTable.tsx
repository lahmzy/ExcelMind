import SheetModal from "@/components/modal/SheetModal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import { studentsData } from "../classData";
import StudentProfileDetail from "./StudentProfileDetail";

const headers = ["Student Name", "Email", "Phone Number", "Avg Attendance", "Positions", ""];

const StudentsTabTable = () => {
  return (
    <Table className="rounded-lg">
      <TableHeader className="bg-grey-100">
        <TableRow>
          {headers.map((item, index) => (
            <TableHead
              key={index}
              className={`text-grey-500 font-medium text-sm leading-[18.9px] py-6  
          ${index === 2 ? "border-r border-r-grey-200" : ""} 
          ${index === 3 || index === 5 ? "border-r border-r-grey-200" : ""}
          `}
            >
              {index === 0 ? (
                <div className="flex items-center gap-2">
                  <input className="inline-block w-5 h-5 rounded-sm border border-gray-300" type="checkbox" />
                  <span>{item}</span>
                </div>
              ) : (
                item
              )}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {studentsData.map((student, index) => (
          <TableRow key={index} className="items-center border-b-grey-300">
            <TableCell className="flex items-center gap-2 py-4">
              <input type="checkbox" className="inline-block w-5 h-5 rounded-sm border border-gray-300" id={student.subText} />
              <div className="flex items-center gap-3">
                <Image src={student.image} alt={student.name} width={44} height={44} className="rounded-full" />
                <div className="flex flex-col gap-1">
                  <label htmlFor={student.subText} className="font-bold text-em-black text-sm">
                    {student.name}
                  </label>
                  <p className="text-xs font-medium text-em-black">{student.subText}</p>
                </div>
              </div>
            </TableCell>
            <TableCell className="py-4">{student.email}</TableCell>
            <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student.phone}</TableCell>
            <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student.attendance}</TableCell>
            <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student.position}</TableCell>
            <TableCell className="text-primary-blue-200 font-bold">
              <SheetModal className="lg:min-w-[658px]" side="right" content={<StudentProfileDetail />}>
                <Button className="font-bold" variant="ghost">
                  <ArrowRight2 size={16} fontWeight="700" fontSize={16} color="#566676" />
                </Button>
              </SheetModal>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default StudentsTabTable;
