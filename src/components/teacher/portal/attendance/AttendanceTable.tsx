"use client";

import Table from "@/components/datatable/Table";
import ControlledModal from "@/components/modal/ControlledModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TEACHER_CREATE_ATTENDANCE } from "@/hooks/graphql/mutations/teacher/attendance/mutation";
import useClassAttendanceSummary from "@/hooks/graphql/queries/teacher/useClassAttendanceSummary"
import { cn } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { format } from "date-fns";
import { Message2, Record, RecordCircle, TicketExpired } from "iconsax-react";
import { Ban, CalendarIcon, Check, Loader } from "lucide-react";
import Image from "next/image";
import React, { FC, useEffect, useState } from "react";
import { TableColumn } from "react-data-table-component";
import { toast } from "sonner";
import jacobJones from "../../../../../public/images/jacobJones.png";
import Message from "./Message";
import useTeacherClassWithArms from "@/hooks/graphql/queries/teacher/useTeacherClassWithArms";
import useTransfomedToFitTable from "@/hooks/graphql/queries/teacher/useTransfomedToFitTable";
import { getInitials } from "@/lib/utils";

type TableContent = {
  id: string;
  students: string;
  status: string;
  totalPresent: string;
  totalLate: string;
  totalAbsent: string;
  class: string;
  avatarUrl:string | null
};

interface AttendanceTableProp {
  handleAttendanceTaken: (value:boolean) => void;
  attendanceTaken:boolean
  date: string | null
  setDate: React.Dispatch<React.SetStateAction<string | null>>
  classGrade: string
  setClassGrade: React.Dispatch<React.SetStateAction<string>>

}

const AttendanceTable: FC<AttendanceTableProp> = ({ handleAttendanceTaken,attendanceTaken,date,setDate,classGrade,setClassGrade }) => {
  const [open, setOpen] = useState(false);
  const [presentIds, setPresentIds] = useState<string[]>([]);
  const [absentIds, setAbsentIds] = useState<string[]>([]);
  const [markAll, setMarkAll] = useState("");

  const [studentStatuses,setStudentStatuses] = useState<{studentId:string,status:string}[]>([])


  const {classesWithArms} = useTeacherClassWithArms()

  console.log({ classesWithArms });


  const {data:studentList,loading,refetch} = useClassAttendanceSummary({classLevelId:classGrade ? classGrade : "",attendanceDate: date ?? ""})

  const transformedTable = useTransfomedToFitTable(studentList?.data||[])

  const updateStudentStatus = (id: string, status: "PRESENT" | "ABSENT") => {
    setStudentStatuses((prev) => {
      const exists = prev.find((entry) => entry.studentId === id);
      if (exists) {
        return prev.map((entry) =>
          entry.studentId === id ? { ...entry, status } : entry
        );
      } else {
        return [...prev, { studentId: id, status }];
      }
    });
  }
  

  const markPresent = (id: string) => {  
    updateStudentStatus(id, "PRESENT");
    setPresentIds((prev) => (prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]));
    setAbsentIds((prev) => prev.filter((sid) => sid !== id)); // Ensure it's removed from absent
    
  };

  const markAbsent = (id:string) => {
    updateStudentStatus(id, "ABSENT");
    setAbsentIds((prev) => (prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]));
    setPresentIds((prev) => prev.filter((sid) => sid !== id)); // Ensure it's removed from present
  };

  const markAllPresent = () => {
    if (markAll === "Present") {
      setPresentIds([]);
      setMarkAll("");
      setStudentStatuses([])
    } else {
      setPresentIds(transformedTable.map((s: { id: any }) => s.id));
      setStudentStatuses(
        transformedTable.map((student: { id: any }) => ({
          studentId: student.id,
          status: "PRESENT",
        })),
      );
      setMarkAll("Present");
      setAbsentIds([]);
    }
  };

  const markAllAbsent = () => {
    if (markAll === "Absent") {
      setAbsentIds([]);
      setMarkAll("");
      setStudentStatuses([])
    } else {
      setAbsentIds(transformedTable.map((s) => s.id));
      setStudentStatuses(
        transformedTable.map((student) => ({
          studentId: student.id,
          status: "ABSENT",
        })),
      );
      setMarkAll("Absent");
      setPresentIds([]);
    }
  };

  useEffect(() => {
    // Reset markAll state when date changes
    setMarkAll("");
    
    handleAttendanceTaken(studentList?.attendanceTaken ?? false)
    refetch()
    if (!studentList || studentList?.data.length === 0) return;
    
    const addToPresentIds = studentList?.data.filter((item) => (item.status === "PRESENT")).map((item) => item.id);
    const addToAbsentIds = studentList?.data.filter((item) => (item.status === "ABSENT")).map((item) => item.id);

    setPresentIds(addToPresentIds);
    setAbsentIds(addToAbsentIds);
    
    const newStatuses = studentList?.data
      .filter(item => item.status === "PRESENT" || item.status === "ABSENT")
      .map(item => ({
        studentId: item.id,
        status: item.status
      }));
    
    setStudentStatuses(newStatuses);
    
  }, [date, classGrade, studentList]);

  

  const columns: TableColumn<TableContent>[] = [
    {
      name: "Students",
      selector: (row: TableContent) => row.students,
      cell: (row: TableContent) => {
    const initials = getInitials(row.students);

    return (
      <div className="flex items-center gap-2 min-w-[170px]">
        {row.avatarUrl ? (
          <Image
            src={row.avatarUrl}
            alt={row.students}
            width={44}
            height={44}
            className="w-11 h-11 rounded-full"
          />
        ) : (
          <div
            className="
              w-11 h-11 rounded-full
              bg-gray-200
              flex items-center justify-center
              text-sm font-medium text-gray-600
            "
          >
            {initials}
          </div>
        )}
        <div>
          <p className="font-medium text-sm  text-black leading-[18.9px] whitespace-nowrap">
            {row.students}
          </p>
          <span className="inline-block text-em-black font-medium text-sm">
            {row.class}
          </span>
        </div>
      </div>
    );
  },
      sortable: true,
    },
    {
      name: "Status",
      selector: (row: TableContent) => row.status,
      cell: (row: TableContent) => (
        <div className=" flex items-center gap-2">
          <Badge
            onClick={() => markPresent(row.id)}
            className={`border bg-background hover:bg-accent whitespace-nowrap flex gap-2 rounded-[5px]  ${presentIds.includes(row.id) ? "text-success-green border-success-green" : "text-grey-500 border-grey-300"} text-xs font-medium p-2`}
          >
            Present
            {presentIds.includes(row.id) ? <RecordCircle size={16} color="#4BB543" /> : <Record size={16} color="#566676" />}
          </Badge>
          <Badge
            onClick={() => markAbsent(row.id)}
            className={`border hover:bg-accent bg-background whitespace-nowrap flex gap-2 rounded-[5px] ${absentIds.includes(row.id) ? "text-error-red border-error-red" : " border-grey-300 text-grey-500"}  text-xs font-medium p-2`}
          >
            Absent
            {absentIds.includes(row.id) ? <RecordCircle size={16} color="#DB4A35" /> : <Record size={16} color="#566676" />}
          </Badge>
        </div>
      ),
      sortable: true,
    },
    {
      name: "Total Present to Date",
      selector: (row: TableContent) => row.totalPresent,
      cell: (row: TableContent) => <p className="text-sm font-medium text-em-black">{row.totalPresent}</p>,
      sortable: true,
    },
    {
      name: "Total Lateness to Date",
      selector: (row: TableContent) => row.totalLate,
      cell: (row: TableContent) => <p className="text-sm font-medium text-em-black">{row.totalLate}</p>,
      sortable: true,
    },
    {
      name: "Total Absent to Date",
      selector: (row: TableContent) => row.totalAbsent,
      cell: (row: TableContent) => <p className="text-sm font-medium text-em-black">{row.totalAbsent}</p>,
      sortable: true,
    },
    {
      name: "",
      selector: (row: TableContent) => row.id,
      cell: (row: TableContent) => <Message2 onClick={() => setOpen(true)} size={16} color="#8999A9" />,
      sortable: true,
    },
  ];

  const handleOpen = (state: boolean) => {
    setOpen(state);
  };

  const [submitAttendance, { loading: submitLoading }] = useMutation(TEACHER_CREATE_ATTENDANCE, {
    onCompleted: (data) => {
      refetch()
      toast.success(data.teacher_createStudentAttendance.message);
      handleAttendanceTaken(true);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();


    if (!date) {
      toast.error("Please select a date for attendance.");
      return;
    }

    if (!classGrade) {
      toast.error("Please select a class level.");
      return;
    }

    const hasNoStudents = !presentIds.length && !absentIds.length;
    if (hasNoStudents) {
      toast.error("No students selected. Please mark attendance.");
      return;
    }

    await submitAttendance({
      variables: {
        createStudentAttendanceInput: {
          attendanceDate: date,
          classLevelId: classGrade,
          studentStatuses: studentStatuses
        },
      },
    });
  };

  const formattedDateForHeader = date && format(new Date(date), "do MMM yyyy");
  const [calendarOpen, setCalendarOpen] = useState(false);
  return (
    <div className="bg-background mt-[38px] rounded-[5px]">
      <header className="">
        <div className="flex justify-between items-center border-b border-b-grey-300 p-4">
          <h3 className="text-lg font-bold text-em-black">{formattedDateForHeader}</h3>
          <div className="flex items-center gap-2">
            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
              <PopoverTrigger className="max-w-[160px]" asChild>
                <Button
                  variant={"outline"}
                  className={cn("min-w-[160px] justify-start text-left font-normal truncate", !date && "text-muted-foreground")}
                >
                  <CalendarIcon />
                  {date ? format(date, "yyyy-MM-dd") : <span className="max-w-[130px]">Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date ? new Date(date) : undefined}
                  onSelect={(selectedDate) => {
                    if (selectedDate) {
                      setDate(format(selectedDate, "yyyy-MM-dd"));
                      setCalendarOpen(false); // Close popover after selection
                    }
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <Select value={classGrade} onValueChange={(value) => setClassGrade(value)}>
              <SelectTrigger className="max-w-[126px] rounded-[5px] bg-transparent text-em-black font-medium text-xs p-4">
                <SelectValue className="text-grey-400 font-medium text-base" placeholder="Choose Grade" />
              </SelectTrigger>
              <SelectContent className="bg-grey-100">
                {classesWithArms.map((item, index) => (
                  <SelectItem className="text-em-black font-medium text-xs " key={index} value={item.armId}>
                    {item.armTitle}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex justify-between items-center p-4">
          <h3 className="text-lg font-medium text-em-black">Mark all as</h3>
          <div className="flex gap-3 items-center">
            <div
              className={`flex justify-between gap-4 items-center border ${markAll === "Present" ? "border-success-green" : "border-grey-300"} px-2 py-3 rounded-lg `}
            >
              <p className="flex gap-2 items-center">
                <Check size={16} color="#566676" /> <span className="text-grey-500 text-xs font-semibold">Mark All Present</span>
              </p>
              {markAll === "Present" ? (
                <RecordCircle onClick={markAllPresent} size={16} color="#4BB543" />
              ) : (
                <Record onClick={markAllPresent} size={16} color="#566676" />
              )}
            </div>
            <div
              className={`flex justify-between gap-4 items-center border ${markAll === "Absent" ? "border-error-red" : "border-grey-300"} px-2 py-3 rounded-lg`}
            >
              <p className="flex gap-2 items-center">
                <Ban size={16} color="#566676" /> <span className="text-grey-500 text-xs font-semibold">Mark All Absent</span>
              </p>
              {markAll === "Absent" ? (
                <RecordCircle onClick={markAllAbsent} size={16} color="#DB4A35" />
              ) : (
                <Record onClick={markAllAbsent} size={16} color="#566676" />
              )}
            </div>
          </div>
        </div>
      </header>
      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[200px]">Loading.... Class Students</div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-2">
          <Table columns={columns} data={transformedTable} customStyles={customStyles} />
          <div className="p-4 border-x border-x-grey-200  flex flex-col">
            <Button
              disabled={submitLoading || attendanceTaken}
              className="px-4 self-end h-[39px] min-w-[153px] text-background bg-primary-blue-300 rounded-[5px]"
            >
              {submitLoading ? <Loader className="animate-spin" /> : "Submit Attendance"}
            </Button>
          </div>
        </form>
      )}
      <ControlledModal
        className="sm:max-h-[90vh] md:max-h-[90vh] overflow-scroll default-scroll"
        open={open}
        handleOpen={handleOpen}
        content={<Message />}
      />
    </div>
  );
};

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
      background: "#D4F4F7",
      paddingTop: 16,
      paddingBottom: 16,
    },
  },
  headCells: {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: "#566676",
      paddingTop: 16, // Padding for the header cells
      paddingBottom: 16,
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

export default AttendanceTable;
