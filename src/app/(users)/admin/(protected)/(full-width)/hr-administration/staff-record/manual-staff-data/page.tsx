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
import FailedModal from "@/components/admin/hr-administration/staff-records/FailedModal";
import StaffDetailsModal from "@/components/admin/hr-administration/staff-records/StaffDetailsModal";
import SuccessModal from "@/components/admin/hr-administration/staff-records/SuccessModal";
import { Input } from "@/components/ui/input";
import { isToday } from "date-fns";
import { Plus } from "lucide-react";
import ManualStaffDetailsModal from "@/components/admin/hr-administration/staff-records/ManualStaffDetailsModal";

const Page = () => {
  const [open, setOpen] = useState(false);
  const [openSuccess, setOpenSuccess] = useState(false);
  const [openFailed, setOpenFailed] = useState(false);
  const [tableData, setTableData] = useState([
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
  ]);

  const loading = false;
  const headers = ["Full name", "Email", "Gender", "DOB", "Marital Status", "Employment type"];

  // Check if there's no data
  const hasNoData = !tableData || tableData.length === 0;

  const toMinutes = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  // Function to add a new row
  const addNewRow = () => {
    const newRow = {
      full_name: "",
      email: "",
      gender: "",
      dob: "",
      marital_status: "",
      employment_type: "",
      doe: "",
      contact_details: "",
    };
    setTableData([...tableData, newRow]);
  };

  // Function to update a specific field in a row
  const updateRowField = (rowIndex: number, field: string, value: string) => {
    const updatedData = tableData.map((row, index) => {
      if (index === rowIndex) {
        return { ...row, [field]: value };
      }
      return row;
    });
    setTableData(updatedData);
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
                  {hasNoData ? (
                    // Show a single row with disabled inputs when no data
                    <TableRow className="items-center">
                      <TableCell className="text-sm font-medium text-grey-500 py-4">
                        <Input value="" placeholder="Full name" disabled className="bg-grey-100 text-grey-400" />
                      </TableCell>
                      <TableCell className="text-sm font-medium text-grey-500 py-4">
                        <Input value="" placeholder="Email" disabled className="bg-grey-100 text-grey-400" />
                      </TableCell>
                      <TableCell className="text-sm font-medium text-grey-500 py-4">
                        <Input value="" placeholder="Gender" disabled className="bg-grey-100 text-grey-400" />
                      </TableCell>
                      <TableCell className="text-sm font-medium text-grey-500 py-4">
                        <Input value="" placeholder="DOB" disabled className="bg-grey-100 text-grey-400" />
                      </TableCell>
                      <TableCell className="text-sm font-medium text-grey-500 py-4">
                        <Input value="" placeholder="Marital Status" disabled className="bg-grey-100 text-grey-400" />
                      </TableCell>
                      <TableCell className="text-sm font-medium text-grey-500 py-4">
                        <Input value="" placeholder="Employment type" disabled className="bg-grey-100 text-grey-400" />
                      </TableCell>
                      <TableCell className="text-sm font-medium text-grey-500 py-4 items-center">
                        <Button variant="ghost" type="button" size="sm" className="text-red-500 rounded-[5px]" disabled>
                          Complete Details <ArrowRight2 color="grey" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ) : (
                    // Show actual data rows
                    tableData?.map((staff, index) => {
                      return (
                        <TableRow key={index} className="items-center">
                          <TableCell className="text-sm font-medium text-grey-500 py-4">
                            <Input
                              value={staff.full_name}
                              placeholder="Full name"
                              onChange={(e) => updateRowField(index, "full_name", e.target.value)}
                            />
                          </TableCell>
                          <TableCell className="text-sm font-medium text-grey-500 py-4">
                            <Input
                              value={staff.email}
                              placeholder="Email"
                              onChange={(e) => updateRowField(index, "email", e.target.value)}
                            />
                          </TableCell>
                          <TableCell className="text-sm font-medium text-grey-500 py-4">
                            <Input
                              value={staff.gender}
                              placeholder="Gender"
                              onChange={(e) => updateRowField(index, "gender", e.target.value)}
                            />
                          </TableCell>
                          <TableCell className="text-sm font-medium text-grey-500 py-4">
                            <Input
                              value={staff.dob}
                              placeholder="DOB"
                              onChange={(e) => updateRowField(index, "dob", e.target.value)}
                            />
                          </TableCell>
                          <TableCell className="text-sm font-medium text-grey-500 py-4">
                            <Input
                              value={staff.marital_status}
                              placeholder="Marital Status"
                              onChange={(e) => updateRowField(index, "marital_status", e.target.value)}
                            />
                          </TableCell>
                          <TableCell className="text-sm font-medium text-grey-500 py-4">
                            <Input
                              value={staff.employment_type}
                              placeholder="Employment type"
                              onChange={(e) => updateRowField(index, "employment_type", e.target.value)}
                            />
                          </TableCell>

                          <TableCell className="text-sm font-medium text-grey-500 py-4 items-center">
                            <Button
                              variant="ghost"
                              type="button"
                              size="sm"
                              className="text-red-500 rounded-[5px]"
                              onClick={() => setOpen(true)}
                            >
                              Complete Details <ArrowRight2 color="red" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
              <div
                className="flex items-center p-2 bg-[#CFE5FC] w-fit text-sm rounded-full gap-2 cursor-pointer hover:bg-[#B8DAFC] transition-colors"
                onClick={addNewRow}
              >
                <Plus size={15} /> Add another row
              </div>
            </div>
          </section>
        )}
      </main>
      <SuccessModal open={openSuccess} setOpen={setOpenSuccess} />
      <ManualStaffDetailsModal open={open} setOpen={setOpen} onSuccess={openSuccess} setSuccess={setOpenSuccess} />
      <FailedModal open={openFailed} setOpen={setOpenFailed} />
    </form>
  );
};

export default Page;
