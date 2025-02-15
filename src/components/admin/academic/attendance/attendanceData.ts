import ronald from "../../../../../public/images/ronald.png"
import { GuageCardProps } from "./GuageCard";

export const terms = [
  {
    value: "2025/2026 - Term 1",
    label: "2025/2026 - Term 1"
  },
  {
    value: "2025/2026 - Term 2",
    label: "2025/2026 - Term 2"
  },
  {
    value: "2025/2026 - Term 3",
    label: "2025/2026 - Term 3"
  }
]

const schedule = [
  {
    weekday: "Mon",
    subjects: [
      { subjectTitle: "Basic Science", startTime: "08:00 AM", endTime: "09:00 AM" },
      { subjectTitle: "Basic Science", startTime: "09:00 AM", endTime: "10:00 AM" },
      { subjectTitle: "Basic Science", startTime: "10:00 AM", endTime: "11:00 AM" },
      { subjectTitle: "Basic Science", startTime: "11:00 AM", endTime: "12:00 PM" },
    ],
  },
  {
    weekday: "Tue",
    subjects: [
      { subjectTitle: "Basic Science", startTime: "08:00 AM", endTime: "09:00 AM" },
      { subjectTitle: "Basic Science", startTime: "09:00 AM", endTime: "10:00 AM" },
      { subjectTitle: "Basic Science", startTime: "10:00 AM", endTime: "11:00 AM" },
      { subjectTitle: "Basic Science", startTime: "11:00 AM", endTime: "12:00 PM" },
    ],
  },
  {
    weekday: "Wed",
    subjects: [
      { subjectTitle: "Basic Science", startTime: "08:00 AM", endTime: "09:00 AM" },
      { subjectTitle: "Basic Science", startTime: "09:00 AM", endTime: "10:00 AM" },
      { subjectTitle: "Basic Science", startTime: "10:00 AM", endTime: "11:00 AM" },
      { subjectTitle: "Basic Science", startTime: "11:00 AM", endTime: "12:00 PM" },
    ],
  },
  {
    weekday: "Thu",
    subjects: [
      { subjectTitle: "Basic Science", startTime: "08:00 AM", endTime: "09:00 AM" },
      { subjectTitle: "Basic Science", startTime: "09:00 AM", endTime: "10:00 AM" },
      { subjectTitle: "Basic Science", startTime: "10:00 AM", endTime: "11:00 AM" },
      { subjectTitle: "Basic Science", startTime: "11:00 AM", endTime: "12:00 PM" },
    ],
  },
  {
    weekday: "Fri",
    subjects: [
      { subjectTitle: "Basic Science", startTime: "08:00 AM", endTime: "09:00 AM" },
      { subjectTitle: "Basic Science", startTime: "09:00 AM", endTime: "10:00 AM" },
      { subjectTitle: "Basic Science", startTime: "10:00 AM", endTime: "11:00 AM" },
      { subjectTitle: "Basic Science", startTime: "11:00 AM", endTime: "12:00 PM" },
    ],
  },
  {
    weekday: "Sat",
    subjects: [
      { subjectTitle: "Basic Science", startTime: "08:00 AM", endTime: "09:00 AM" },
      { subjectTitle: "Basic Science", startTime: "09:00 AM", endTime: "10:00 AM" },
      { subjectTitle: "Basic Science", startTime: "10:00 AM", endTime: "11:00 AM" },
    ],
  },
  {
    weekday: "Sun",
    subjects: [
      { subjectTitle: "Basic Science", startTime: "08:00 AM", endTime: "09:00 AM" },
      { subjectTitle: "Basic Science", startTime: "09:00 AM", endTime: "10:00 AM" },
      { subjectTitle: "Basic Science", startTime: "10:00 AM", endTime: "11:00 AM" },
    ],
  },
];

export default schedule;

export const jSSOptions = [
  {
    value: "jss-1",
    label: "JSS 1",
  },
  {
    value: "jss-2",
    label: "JSS 2",
  },
  {
    value: "jss-3",
    label: "JSS 3",
  },
];

export const armOption = [
  {
    value: "gold",
    label: "Gold",
  },
  {
    value: "silver",
    label: "Silver",
  },
  {
    value: "bronze",
    label: "Bronze",
  },
];

export const JssArm = [
  {
    value: "jss-1 gold",
    label: "JSS 1 Gold",
  },
  {
    value: "jss-2 Silver",
    label: "JSS 2 Silver",
  },
  {
    value: "jss-3 Bronze",
    label: "JSS 3 bronze",
  },
];

export const dateOptions = [
  
    {
      value:"jan 21,2025",
      label:"Jan 21,2025"
   },
   
   {
    value:"jan 20,2025",
    label:"Jan 20,2025"
 },
 
 {
  value:"jan 22,2025",
  label:"Jan 22,2025"
},
  
];

export const teachersDateOption = [
  {
    value:"001",
    label:"Today"
  },
  {
    value:"002",
    label:"Yesterday"
  },
  {
    value:"003",
    label:"Last Week"
  }
]

export const logOptions = [
  {
    value:"all",
    label:"All"
  },
  {
    value:"present",
    label:"Present"
  },
  {
    value:"Late",
    label:"late"
  },
  {
    value:"Absent",
    label:"absent"
  }
]

export const studentsAttendanceData = [
  {
    name: "Jacob Jones",
    arm: "JSS1 GOLD",
    status: "Present",
    classes: "30",
    attended: "30",
    avatar: ronald,
  },
  {
    name: "Renald Richards",
    arm: "JSS1 GOLD",
    status: "Late",
    classes: "30",
    attended: "29",
    avatar: ronald,
  },
  {
    name: "Kathryn Murphy",
    arm: "JSS1 GOLD",
    status: "Absent",
    classes: "30",
    attended: "28",
    avatar: ronald,
  },
  {
    name: "Cameron Williamson",
    arm: "JSS1 GOLD",
    status: "Present",
    classes: "30",
    attended: "30",
    avatar: ronald,
  },
  {
    name: "Kristin Watson",
    arm: "JSS1 GOLD",
    status: "Late",
    classes: "30",
    attended: "26",
    avatar: ronald,
  },
  {
    name: "Leslie Alexander",
    arm: "JSS1 GOLD",
    status: "Present",
    classes: "30",
    attended: "30",
    avatar: ronald,
  },
  {
    name: "Jerome Bell",
    arm: "JSS1 GOLD",
    status: "Present",
    classes: "30",
    attended: "30",
    avatar: ronald,
  },
  {
    name: "Floyd Miles",
    arm: "JSS1 SILVER",
    status: "Present",
    classes: "30",
    attended: "30",
    avatar: ronald,
  },
  {
    name: "Brooklyn Simmons",
    arm: "JSS1 SILVER",
    status: "Absent",
    classes: "30",
    attended: "25",
    avatar: ronald,
  },
  {
    name: "Savannah Nguyen",
    arm: "JSS1 SILVER",
    status: "Present",
    classes: "30",
    attended: "30",
    avatar: ronald,
  },
  {
    name: "Darlene Robertson",
    arm: "JSS1 SILVER",
    status: "Late",
    classes: "30",
    attended: "28",
    avatar: ronald,
  },
  {
    name: "Courtney Henry",
    arm: "JSS1 SILVER",
    status: "Present",
    classes: "30",
    attended: "30",
    avatar: ronald,
  },
  {
    name: "Wade Warren",
    arm: "JSS1 SILVER",
    status: "Absent",
    classes: "30",
    attended: "23",
    avatar: ronald,
  },
];

export const gaugeData: GuageCardProps[] = [
  { status: "Present", amount: "100", bgColor: "green" },
  { status: "Late", amount: "15", bgColor: "yellow" },
  { status: "Absent", amount: "13", bgColor: "red" },
];

export const classInfoData = [
  {
    stats:"Class Attendance Rate",
    info:"85%",
  },
  {
    stats:"Total Classes Attended",
    info:"40",
  },
  {
    stats:"Total Classes Absent",
    info:"12",
  }
]

export type AttendanceRecord = {
  date: string;
  subject: string;
  startTime: string;
  endTime: string;
  status: "Attended" | "Absent" | "Taught" | "Missed";
};

export const attendanceDetailTableData: AttendanceRecord[] = [
  {
    date: "Jan 20, 2025",
    subject: "Basic Science",
    startTime: "9:00 AM",
    endTime: "9:40 AM",
    status: "Attended",
  },
  {
    date: "Jan 20, 2025",
    subject: "Basic Science",
    startTime: "9:00 AM",
    endTime: "9:40 AM",
    status: "Absent",
  },
  {
    date: "Jan 20, 2025",
    subject: "Basic Science",
    startTime: "9:00 AM",
    endTime: "9:40 AM",
    status: "Attended",
  },
  {
    date: "Jan 20, 2025",
    subject: "Basic Science",
    startTime: "9:00 AM",
    endTime: "9:40 AM",
    status: "Attended",
  },
];

export const attendanceTeachersDetailTableData: AttendanceRecord[] = [
  {
    date: "Jan 20, 2025",
    subject: "Chemistry",
    startTime: "9:00 AM",
    endTime: "9:40 AM",
    status: "Taught",
  },
  {
    date: "Jan 20, 2025",
    subject: "Mathematics",
    startTime: "9:00 AM",
    endTime: "9:40 AM",
    status: "Taught",
  },
  {
    date: "Jan 20, 2025",
    subject: "Basic Science",
    startTime: "9:00 AM",
    endTime: "9:40 AM",
    status: "Missed",
  },
  {
    date: "Jan 20, 2025",
    subject: "Mathematics",
    startTime: "9:00 AM",
    endTime: "9:40 AM",
    status: "Taught",
  },
];

