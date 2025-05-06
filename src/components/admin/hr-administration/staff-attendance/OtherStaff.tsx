import SheetModal from "@/components/modal/SheetModal";
import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ADMIN_SAVE_MANUAL_STAFF_ATTENDANCE } from "@/hooks/graphql/mutations/admin/hr-administaration/mutation";
import useAdminGetGetManualStaffAttendance from "@/hooks/graphql/queries/admin/hr-administration/staff-attendance/useAdminGetManualStaffAttendance";
import { useAdminGetStaffAttendanceConfig } from "@/hooks/graphql/queries/admin/hr-administration/staff-attendance/useAdminGetStaffAttendanceConfig";
import {
  capitalizeFirstLetter,
  convertTo12HourFormat,
  formatToISOStartOfDay,
  getTodayDate,
  isSameDay,
  to24HourFormat,
} from "@/lib/utils";
import { useManualStaffRecord } from "@/store/admin-save-manual-records-store";
import { useMutation } from "@apollo/client";
import { ArrowRight2 } from "iconsax-react";
import { Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FC, useEffect,useState } from "react";
import { toast } from "sonner";
import ronald from "../../../../../public/images/ronald.png";
import { departmentOption, positionOption, staffAvailability } from "./staffAttendanceData";
import TeacherStaffDetail from "./TeacherStaffDetail";
import { useTotalStaffSummary } from "@/store/total-staff-summary-store";
import NoAttendanceTaken from "../../academic/attendance/NoAttendanceTaken";
import moment from "moment";
import { CloseCircle } from "iconsax-react";

const headers = ["Staff Name", "Email", "Department", "Position", "Check in Time", "status"];

interface OtherStaffProps {
  currentDate: string;
}

const OtherStaff: FC<OtherStaffProps> = ({ currentDate }) => {

   const [filterOptions, setFilterOptions] = useState<{ log: string }>({
      log: "All",
    });
  
    const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
      setFilterOptions((prev) => ({
        ...prev,
        [name]: value,
      }));
    };
  

  const { data: staffAttendanceList, loading, refetch } = useAdminGetGetManualStaffAttendance({
    date: formatToISOStartOfDay(currentDate),
    category: "OTHER",
    log: filterOptions?.log === "ABSENT" ? "ABSENT" : filterOptions?.log === "PRESENT" ? "PRESENT" : filterOptions?.log === "LATE" ? "LATE" : undefined 
  });
  const { records, setRecords, updateRecordTime } = useManualStaffRecord();
  const { data: attendanceConfigData, loading: configLoading } = useAdminGetStaffAttendanceConfig();

   const { setSummary } = useTotalStaffSummary()

  useEffect(() => {
    if (staffAttendanceList?.data?.length) {
      const transformed = staffAttendanceList?.data.map((item) => ({
        staffId: item.staffId,
        checkInTime: item.checkInTime ?? "",
        category: "TEACHER" as const,
      }));
      setRecords(transformed);
      setSummary(staffAttendanceList?.summary)
    } else if (!loading) {
      setRecords([]);
    }
  }, [staffAttendanceList, loading, setRecords]);

    const [attendanceTaken, setAttendanceTaken] = useState<{ status: boolean; lastTimeTaken: string }>({
      status: false,
      lastTimeTaken: "",
    });

    const [showNotification,setShowNotification] = useState(false)
  
  
    const handleAttendanceTaken = (value: boolean) => {
      const formattedTime = moment().format("h:mmA"); // e.g. "10:20AM"
      if (value) {
        setShowNotification(true);
      }
      setAttendanceTaken({
        status: value,
        lastTimeTaken: formattedTime,
      });
    };

  const [saveAttendance, { loading: saveAttendanceLoading }] = useMutation(ADMIN_SAVE_MANUAL_STAFF_ATTENDANCE, {
    onCompleted: (data) => {
      toast.success(data.admin_saveManualStaffAttendance.message);
      refetch()
      handleAttendanceTaken(true)
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const markedStaff = records.filter((record) => record.checkInTime !=="")

    const formattedRecords = markedStaff.map((record) => ({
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

  const staffConfig = attendanceConfigData.find((item) => item.category === "OTHER");

  const attendanceEndTime = to24HourFormat(staffConfig?.attendanceEndTime || "");
  const lateMarkingEndTime = to24HourFormat(staffConfig?.lateMarkingEndTime || "");

  return ( 
    <div>
        {showNotification && (
        <div className="relative flex my-8 items-center justify-between px-6 rounded-[4px] h-10 bg-[#CCF2E3]">
          <p className="text-base text-black font-normal">
            You have successfully takens teachers attendance for today.{" "}
            <span className="font-medium">Last Saved at ${attendanceTaken?.lastTimeTaken}</span>
          </p>
          <CloseCircle className="cursor-pointer" onClick={() => setShowNotification(false)} size={16} color="#1F2D3B" />
          <span className="block absolute bg-[##4BB543] h-full left-0 w-1"></span>
        </div>
      )}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <CustomSelect defaultValue="" label="Staff Availabilility" options={staffAvailability} onChange={(e) => handleFilterOptions("log",e.target.value)} />
          <CustomSelect defaultValue="" label="Department" options={departmentOption} />
          <CustomSelect defaultValue="" label="Position" options={positionOption} />
        </div>
        {isSameDay(currentDate, getTodayDate(true)) ? (
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
           {attendanceTaken.status ? (
              <Button
                type="button"
                className="h-[50px] bg-background px-4 rounded-[5px] text-primary-blue-300 border border-grey-200"
                onClick={() => handleAttendanceTaken(false)}
              >
                Edit Attendance
              </Button>
            ) : (
              <Link href="/admin/staff-record/manual-teacher-record-entry">
                <Button
                  type="button"
                  className={`h-[50px] bg-background px-4 rounded-[5px]  text-primary-blue-300 border border-grey-200`}
                >
                  Preview Attendance
                </Button>
              </Link>
            )}
          </form>
        ) : (
          ""
        )}
      </header>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <main className="mt-4 border border-grey-200 rounded-xl">
          {!staffAttendanceList?.data.length ? <NoAttendanceTaken headers={headers} /> : <Table className="rounded-lg">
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
              {staffAttendanceList?.data?.map((staff, index) => {
                const toMinutes = (time: string) => {
                  const [hours, minutes] = time.split(":").map(Number);
                  return hours * 60 + minutes;
                };

                const isToday = isSameDay(currentDate, getTodayDate(true));

                const findSpecificStaff = records.find((item) => item.staffId === staff.staffId);

                const staffTime = findSpecificStaff?.checkInTime ? to24HourFormat(findSpecificStaff?.checkInTime) : "";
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
                      <Image src={staff.avatarUrl || ronald} alt="staff image" width={32} height={32} className="rounded-full" />
                      <div className="flex flex-col gap-1">
                        <p className="font-bold text-em-black text-sm">{staff.fullName || ""}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.email || ""}</TableCell>
                    <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.department || ""}</TableCell>
                    <TableCell className="text-sm font-medium text-grey-500 py-4">{staff?.jobRole || ""}</TableCell>
                    <TableCell className="text-sm font-medium text-grey-500 py-4">
                      <input
                        defaultValue={to24HourFormat(staff.checkInTime || "")}
                        className="inline-block grow bg-transparent rounded-[5px] h-9 p-4 border border-grey-200"
                        type="time"
                        disabled={!isSameDay(currentDate,getTodayDate(true)) || attendanceTaken?.status}
                      />
                    </TableCell>
                    <TableCell className="text-sm font-medium text-grey-500 py-4 items-center ">
                      <Button variant="ghost" size="sm" className={`w-[88px] rounded-[5px] ${statusColorClass}`}>
                        {capitalizeFirstLetter(statusText|| staff.status || "")}
                      </Button>
                    </TableCell>
                    <TableCell className="text-primary-blue-200 font-bold">
                      <SheetModal
                        side="right"
                        content={<TeacherStaffDetail currentDate={currentDate} staffId={staff?.staffId} staff="Other" />}
                      >
                        <Button className="font-bold" variant="ghost">
                          <span>Details</span> <ArrowRight2 size={16} fontWeight="700" fontSize={16} color="#107FEF" />
                        </Button>
                      </SheetModal>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>}
        </main>
      )}
    </div>
  );
};

export default OtherStaff;
