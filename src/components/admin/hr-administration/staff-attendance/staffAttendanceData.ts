import { StatusIndicatorProps } from "./StatusIndicator";

export const staffOptions = [
  { value: "teachers", label: "Teachers" },
  { value: "other_staff", label: "Other Staff" },
  { value: "food_vendors", label: "Food Vendors" },
];

export const statusIndicator:Array<"Present" | "Absent" | "Late"> = ["Present", "Absent", "Late"]

export const departmentAttendanceData = [
  {
    departmentName: "Academic",
    percentPresent: 80,
    percentAbsent: 10,
    percentLate: 10,
  },
  {
    departmentName: "Administration",
    percentPresent: 70,
    percentAbsent: 15,
    percentLate: 15,
  },
  {
    departmentName: "IT",
    percentPresent: 90,
    percentAbsent: 5,
    percentLate: 5,
  },
  {
    departmentName: "Finance",
    percentPresent: 85,
    percentAbsent: 5,
    percentLate: 10,
  },
  {
    departmentName: "Maintenance",
    percentPresent: 75,
    percentAbsent: 20,
    percentLate: 5,
  },
];

export const staffAvailability = [
  { label: "All", value: "all" },
  { label: "Present", value: "present" },
  { label: "Absent", value: "absent" },
  { label: "Late", value: "late" },
];

export const teacherStaff = [
  {
    id: "1",
    avatarUrl: "",
    name: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    classInfo: {
      subjectTitle: ["Mathematics", "Physics", "Chemistry"],
      classArms: ["JSS1 GOLD", "JSS2 GOLD", "JSS3 SILVER"],
    },
    checkInTime: "00:00 AM",
    status: "Absent",
  },
  {
    id: "2",
    avatarUrl: "",
    name: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    classInfo: {
      subjectTitle: ["Mathematics", "Physics", "Chemistry"],
      classArms: ["JSS1 GOLD", "JSS2 GOLD", "JSS3 SILVER"],
    },
    checkInTime: "07:30 AM",
    status: "Present",
  },
  {
    id: "3",
    avatarUrl: "",
    name: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    classInfo: {
      subjectTitle: ["Mathematics", "Physics", "Chemistry"],
      classArms: ["JSS1 GOLD", "JSS2 GOLD", "JSS3 SILVER"],
    },
    checkInTime: "07:30 AM",
    status: "Present",
  },
  {
    id: "4",
    avatarUrl: "",
    name: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    classInfo: {
      subjectTitle: ["Mathematics", "Physics", "Chemistry"],
      classArms: ["JSS1 GOLD", "JSS2 GOLD", "JSS3 SILVER"],
    },
    checkInTime: "07:30 AM",
    status: "Present",
  },
  {
    id: "5",
    avatarUrl: "",
    name: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    classInfo: {
      subjectTitle: ["Mathematics", "Physics", "Chemistry"],
      classArms: ["JSS1 GOLD", "JSS2 GOLD", "JSS3 SILVER"],
    },
    checkInTime: "10:30 AM",
    status: "Late",
  },
  {
    id: "6",
    avatarUrl: "",
    name: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    classInfo: {
      subjectTitle: ["Mathematics", "Physics", "Chemistry"],
      classArms: ["JSS1 GOLD", "JSS2 GOLD", "JSS3 SILVER"],
    },
    checkInTime: "00:00 AM",
    status: "Absent",
  },
];

export const departmentOption = [
  { label: "Academic", value: "academic" },
  { label: "Administration", value: "administration" },
  { label: "IT", value: "it" },
  { label: "Finance", value: "finance" },
  { label: "Maintenance", value: "maintenance" },
];

export const positionOption = [
  { label: "Secretary", value: "secretary" },
  { label: "Driver", value: "driver" },
  { label: "Nurse", value: "nurse" },
  { label: "Coach", value: "coach" },
];

export const otherStaff = [
  {
    id: "os1",
    avatarUrl: "",
    staffName: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    department: "Administration",
    position: "Secretary",
    checkInTime: "00:00",
    status: "Absent",
  },
  {
    id: "os2",
    avatarUrl: "",
    staffName: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    department: "Administration",
    position: "Secretary",
    checkInTime: "07:30",
    status: "Present",
  },
  {
    id: "os3",
    avatarUrl: "",
    staffName: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    department: "Administration",
    position: "Secretary",
    checkInTime: "07:30",
    status: "Present",
  },
  {
    id: "os4",
    avatarUrl: "",
    staffName: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    department: "Administration",
    position: "Secretary",
    checkInTime: "07:30",
    status: "Present",
  },
  {
    id: "os5",
    avatarUrl: "",
    staffName: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    department: "Administration",
    position: "Secretary",
    checkInTime: "10:30",
    status: "Late",
  },
  {
    id: "os6",
    avatarUrl: "",
    staffName: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    department: "Administration",
    position: "Secretary",
    checkInTime: "09:00",
    status: "Present",
  },
  {
    id: "os7",
    avatarUrl: "",
    staffName: "Jacob Jones",
    email: "JacobJones123@gmail.com",
    department: "Administration",
    position: "Secretary",
    checkInTime: "09:00",
    status: "Absent",
  },
];

export const attendanceRecordArray = [
  { date: "Jan 21, 2023", clockIn: "7:30 AM", status: "Present" },
  { date: "Jan 22, 2023", clockIn: "7:30 AM", status: "Absent" },
  { date: "Jan 23, 2023", clockIn: "7:00 AM", status: "Late" },
  { date: "Jan 24, 2023", clockIn: "7:30 AM", status: "Absent" },
  { date: "Jan 25, 2023", clockIn: "7:00 AM", status: "Late" },
  { date: "Jan 26, 2023", clockIn: "7:30 AM", status: "Present" },
  { date: "Jan 27, 2023", clockIn: "7:30 AM", status: "Present" }
];



