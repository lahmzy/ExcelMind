import CustomSelect from "@/components/select/CustomSelect";
import { departmentOption, otherStaff, positionOption, staffAvailability } from "./staffAttendanceData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowRight2, SearchNormal } from "iconsax-react";
import Image from "next/image";
import ronald from "../../../../../public/images/ronald.png";
import TeacherDetailSheet from "../../academic/attendance/TeacherDetailSheet";
import { to24HourFormat } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import SheetModal from "@/components/modal/SheetModal";
import TeacherStaffDetail from "./TeacherStaffDetail";


const headers = ["Staff Name", "Email", "Department", "Position", "Check in Time",];

const OtherStaff = () => {
  return (
    <div>
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <CustomSelect defaultValue="" label="Staff Availabilility" options={staffAvailability} />
          <CustomSelect defaultValue="" label="Department" options={departmentOption} />
          <CustomSelect defaultValue="" label="Position" options={positionOption} />
        </div>
        <div className="relative">
          <input
            placeholder="search employees"
            className="inline-block min-w-[298px] h-8 pb-1 border border-grey-200 px-4 focus:ouline-none rounded-[10px]"
            type="text"
          />
          <SearchNormal className="absolute right-4 bottom-2" color="#8999A9" size={16} />
        </div>
      </header>
      <main className="mt-4 border border-grey-200 rounded-xl">
        <Table className="rounded-lg">
          <TableHeader className="bg-grey-200">
            <TableRow>
              {headers.map((item, index) => (
                <TableHead className="text-grey-500 font-medium text-sm leading-[18.9px] first:rounded-tl-xl py-6" key={index}>
                  {item}
                </TableHead>
              ))}
              <TableHead></TableHead>
              <TableHead className="rounded-tr-xl"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="">
            {otherStaff.map((staff, index) => (
              <TableRow key={index} className="items-center">
                <TableCell className="flex items-center gap-3 py-4">
                  <Image src={ronald} alt={staff.staffName} width={32} height={32} className="rounded-full" />
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-em-black text-sm">{staff.staffName}</p>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium text-grey-500 py-4">{staff.email}</TableCell>
                <TableCell className="text-sm font-medium text-grey-500 py-4">{staff.department}</TableCell>
                <TableCell className="text-sm font-medium text-grey-500 py-4">
                    <input defaultValue={to24HourFormat(staff.checkInTime)} className="inline-block grow bg-transparent rounded-[5px] h-9 p-4 border border-grey-200" type="time" />
                </TableCell>
                <TableCell className="text-sm font-medium text-grey-500 py-4 items-center ">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-[88px] rounded-[5px] ${staff.status === "Present" ? "text-success-green bg-[#E4F4E3]" : staff.status === "Absent" ? "bg-[#FAE4E1] text-error-red" : "text-warning-yellow bg-[#FEF2DA]"}`}
                  >
                    {staff.status}
                  </Button>
                </TableCell>
                <TableCell className="text-primary-blue-200 font-bold">
                  <SheetModal side="right" content={<TeacherStaffDetail staff="Other" />}>
                    <Button className="font-bold" variant="ghost">
                      <span>Details</span> <ArrowRight2 size={16} fontWeight="700" fontSize={16} color="#107FEF" />
                    </Button>
                  </SheetModal>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </main>
    </div>
  );
};

export default OtherStaff;
