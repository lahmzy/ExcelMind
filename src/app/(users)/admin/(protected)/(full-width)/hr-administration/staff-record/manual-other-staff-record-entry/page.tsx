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
import { Calendar } from "iconsax-react";
import Image from "next/image";
import React from "react";
import { toast } from "sonner";
// import ronald from "../../../../../../../../public/images/ronald.png";
import { isToday } from "date-fns";

const Page = () => {
  const headers = ["Staff Name", "Email", "Department", "Position", "Check in Time", "Status"];
  const { data: staffAttendanceList, loading } = useAdminGetGetManualStaffAttendance({
    date: getTodayDate(),
    category: "OTHER",
  });
  const { records } = useManualStaffRecord();
  const date = new Date();

  const [saveAttendance, { loading: saveAttendanceLoading }] = useMutation(ADMIN_SAVE_MANUAL_STAFF_ATTENDANCE, {
    onCompleted: (data) => {
      toast.success(data.admin_saveManualStaffAttendance.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formattedRecords = records.map((record) => ({
      ...record,
      checkInTime: convertTo12HourFormat(record.checkInTime),
    }));

    await saveAttendance({
      variables: {
        input: {
          date: getTodayDate(),
          records: formattedRecords,
        },
      },
    });
  };

  const { data: attendanceConfigData, loading: configLoading } = useAdminGetStaffAttendanceConfig();
  const teachersConfig = attendanceConfigData?.find((item) => item.category === "OTHER");
  const attendanceEndTime = to24HourFormat(teachersConfig?.attendanceEndTime || "");
  const lateMarkingEndTime = to24HourFormat(teachersConfig?.lateMarkingEndTime || "");

  const toMinutes = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  return (
    <form id="save-other-staff" onSubmit={handleSubmit} className="px-[54px]">
      <StepHeader formId="save-other-staff" name="Other Staff Attendance" submitText="Save Attendance" />
      <main>
        <div className="flex items-center gap-2 mt-8 px-6">
          <Calendar color="#302F37" size={20} />
          <p className="font-medium text-base">{format(new Date(date), "do MMM yyyy")}</p>
        </div>
       {loading ? <p className="min-h-[200px] flex flex-col justify-center items-center">Loaading attendance Preview...</p> :  <section className="rounded-[20px] bg-[#DBE5F0] p-8 border border-grey-100 mt-4">
          <div className="bg-background p-8">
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
                {staffAttendanceList?.data?.map((staff, index) => {
                  const findSpecificStaff = records.find((item) => item.staffId === staff.staffId);

                  const staffTime = findSpecificStaff?.checkInTime ? to24HourFormat(findSpecificStaff.checkInTime) : "";
                  const staffTimeMinutes = staffTime ? toMinutes(staffTime) : 0;
                  const attendanceEndMinutes = attendanceEndTime ? toMinutes(attendanceEndTime) : 0;
                  const lateMarkingEndMinutes = lateMarkingEndTime ? toMinutes(lateMarkingEndTime) : 0;

                                   
                let statusColorClass = "bg-[#FAE4E1] text-error-red";
                let statusText = "ABSENT";

                if (staffTime && (staffTimeMinutes <= attendanceEndMinutes || (!isToday && staff.status === "PRESENT"))) {
                  statusColorClass = "text-success-green bg-[#E4F4E3]";
                  statusText = "PRESENT";
                } else if (
                  staffTime &&
                  (staffTimeMinutes <= lateMarkingEndMinutes || (!isToday && staff.status === "LATE"))
                ) {
                  statusColorClass = "text-warning-yellow bg-[#FEF2DA]";
                  statusText = "LATE";
                }
                  return (
                    <TableRow key={index} className="items-center">
                      <TableCell className="flex items-center gap-3 py-4">
                        {/* <Image
                          src={staff.avatarUrl || ronald}
                          alt="staff image"
                          width={32}
                          height={32}
                          className="rounded-full"
                        /> */}
                        <div className="flex flex-col gap-1">
                          <p className="font-bold text-em-black text-sm">{staff.fullName || ""}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.email || ""}</TableCell>
                      <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.department || ""}</TableCell>
                      <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.jobRole || ""}</TableCell>
                      <TableCell className="text-sm font-medium text-grey-500 py-4">
                        <input
                          defaultValue={to24HourFormat(findSpecificStaff?.checkInTime || "")}
                          className="inline-block grow bg-transparent rounded-[5px] h-9 p-4 border border-grey-200"
                          type="time"
                        />
                      </TableCell>
                      <TableCell className="text-sm font-medium text-grey-500 py-4 items-center ">
                        <Button
                          variant="ghost"
                          size="sm"
                          className={`w-[88px] rounded-[5px] ${statusColorClass}`}
                        >
                          {capitalizeFirstLetter(statusText)}
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </section>}
      </main>
    </form>
  );
};

export default Page;
