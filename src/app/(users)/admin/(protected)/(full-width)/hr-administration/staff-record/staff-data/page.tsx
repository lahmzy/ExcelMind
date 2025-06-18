"use client";
import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ADMIN_SAVE_MANUAL_STAFF_ATTENDANCE } from "@/hooks/graphql/mutations/admin/hr-administaration/mutation";
import useAdminGetGetManualStaffAttendance from "@/hooks/graphql/queries/admin/hr-administration/staff-attendance/useAdminGetManualStaffAttendance";
import { useAdminGetStaffAttendanceConfig } from "@/hooks/graphql/queries/admin/hr-administration/staff-attendance/useAdminGetStaffAttendanceConfig";
import { capitalizeFirstLetter, convertTo12HourFormat, getTodayDate, to24HourFormat } from "@/lib/utils";
import { useManualStaffRecord } from "@/store/admin-save-manual-records-store";
import { useMutation } from "@apollo/client";
import { format } from "date-fns";
import { ArrowRight2, Calendar, Information } from "iconsax-react";
import Image from "next/image";
import React, { useState } from "react";
import { toast } from "sonner";
// import ronald from "../../../../../../../../public/images/ronald.png";
import StaffDetailsModal from "@/components/admin/hr-administration/staff-records/StaffDetailsModal";
import SuccessModal from "@/components/admin/hr-administration/staff-records/SuccessModal";
import { isToday } from "date-fns";
import FailedModal from "@/components/admin/hr-administration/staff-records/FailedModal";

const Page = () => {
  const [open, setOpen] = useState(false);
  const [openSuccess, setOpenSuccess] = useState(false);
  const [openFailed, setOpenFailed] = useState(false);

  const loading = false;
  const headers = [
    "Full name",
    "Email",
    "Gender",
    "DOB",
    "Marital Status",
    "Employment type",
    "Date of Employment",
    "Contact Details",
  ];

  const data = [
    {
      full_name: "Joshua Adamson",
      email: "Joshylola123@gmail.com",
      gender: "Female",
      dob: "29/08/1998",
      marital_status: "Married",
      employment_type: "Full Time",
      doe: "22/02/2024",
      contact_details: "+2348160976353",
    },
  ];

  const toMinutes = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  return (
    <form id="save-other-staff" className="px-[54px] space-y-7">
      <StepHeader formId="save-other-staff" name="Add Staff" submitText="Update staff record" />

      <main>
        {loading ? (
          <p className="min-h-[200px] flex flex-col justify-center items-center">Loading attendance Preview...</p>
        ) : (
          <section className="rounded-[20px] bg-[#DBE5F0] p-8 border border-grey-100 mt-4">
            <div className="bg-background p-8 space-y-5">
              <div className="flex items-center gap-3 bg-[#FCE8E3] p-3 rounded-sm">
                <Information color="red" className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-black font-normal leading-6">
                  Bulk update successful. All teachers details have been updated. The remaining incomplete records only require
                  image and resume uploads, please complete now <br /> or it will be listed under &apos;Pending Staff Records&apos; for
                  completion.
                </div>
              </div>
              <Table className="rounded-lg">
                <TableHeader className="bg-grey-200">
                  <TableRow>
                    {headers.map((item, index) => (
                      <TableHead
                        className="text-grey-500 font-medium text-sm leading-[18.9px] first:rounded-tl-xl py-6"
                        key={index}
                      >
                        {item}
                      </TableHead>
                    ))}
                    <TableHead></TableHead>
                    <TableHead className="rounded-tr-xl"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.map((staff, index) => {
                    return (
                      <TableRow key={index} className="items-center">
                        <TableCell className="text-sm font-medium text-grey-500 py-4">{staff.full_name || ""}</TableCell>
                        <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.email || ""}</TableCell>
                        <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.gender || ""}</TableCell>
                        <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.dob || ""}</TableCell>
                        <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.marital_status}</TableCell>
                        <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.employment_type}</TableCell>
                        <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.doe}</TableCell>
                        <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.contact_details}</TableCell>

                        <TableCell className="text-sm font-medium text-grey-500 py-4 items-center ">
                          <Button
                            variant="ghost"
                            type="button"
                            size="sm"
                            className={` text-red-500 rounded-[5px] `}
                            onClick={() => setOpen(true)}
                          >
                            Complete Details <ArrowRight2 color="red" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </section>
        )}
      </main>
      <SuccessModal  open={openSuccess} setOpen={setOpenSuccess} />
      <StaffDetailsModal open={open} setOpen={setOpen}  onSuccess={openSuccess} setSuccess={setOpenSuccess}/>
      <FailedModal  open={openFailed} setOpen={setOpenFailed} />
    </form>
  );
};

export default Page;
