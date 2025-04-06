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
