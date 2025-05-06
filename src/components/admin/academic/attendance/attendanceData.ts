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
    value: "2025-04-15",
    label: "Apr 15,2025",
  },

  {
    value: "jan 20,2025",
    label: "Jan 20,2025",
  },

  {
    value: "jan 22,2025",
    label: "Jan 22,2025",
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
    value:"PRESENT",
    label:"Present"
  },
  {
    value:"LATE",
    label:"late"
  },
  {
    value:"ABSENT",
    label:"absent"
  }
]

export const studentSchoolDetailLogOptions = [
  {
    value:"all",
    label:"All"
  },
  {
    value:"PRESENT",
    label:"Present"
  },
  {
    value:"ABSENT",
    label:"absent"
  }
]

export const teacherLogOptions = [
  {
    value:"All",
    label:"All"
  },
  {
    value:"PRESENT",
    label:"Present"
  },
  {
    value:"LATE",
    label:"Late"
  },
  {
    value:"ABSENT",
    label:"Absent"
  },
]


export const studentsAttendanceData = [
  {
    name: "Jacob Jones",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic"],
      classArms: ["JSS1 GOLD","JSS2 Silver","JSS3 Bronze"],
    },
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0, // 30 - 30
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Renald Richards",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic"],
      classArms: ["JSS1 GOLD"],
    },
    classesToBeTaken: 30,
    classesAttened: 29,
    classesMissed: 1, // 30 - 29
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Kathryn Murphy",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic"],
      classArms: ["JSS1 GOLD"],
    },
    classesToBeTaken: 30,
    classesAttened: 28,
    classesMissed: 2, // 30 - 28
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Cameron Williamson",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic"],
      classArms: ["JSS1 GOLD"],
    },
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Kristin Watson",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic"],
      classArms: ["JSS1 GOLD"],
    },
    classesToBeTaken: 30,
    classesAttened: 26,
    classesMissed: 4, // 30 - 26
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Leslie Alexander",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic"],
      classArms: ["JSS1 GOLD"],
    },
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Jerome Bell",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic"],
      classArms: ["JSS1 GOLD"],
    },
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Floyd Miles",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic Science"],
      classArms: ["JSS1 SILVER"],
    },
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Brooklyn Simmons",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic Science"],
      classArms: ["JSS1 SILVER"],
    },
    classesToBeTaken: 30,
    classesAttened: 25,
    classesMissed: 5, // 30 - 25
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Savannah Nguyen",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic Science"],
      classArms: ["JSS1 SILVER"],
    },
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Darlene Robertson",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic Science"],
      classArms: ["JSS1 SILVER"],
    },
    classesToBeTaken: 30,
    classesAttened: 28,
    classesMissed: 2, // 30 - 28
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Courtney Henry",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic Science"],
      classArms: ["JSS1 SILVER"],
    },
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    classesTuaght: "18/20",
    avatar: ronald,
  },
  {
    name: "Wade Warren",
    classInfo: {
      subjectTitle: ["Mathematics", "English", "Basic Science"],
      classArms: ["JSS1 SILVER"],
    },
    classesToBeTaken: 30,
    classesAttened: 23,
    classesMissed: 7, // 30 - 23
    classesTuaght: "18/20",
    avatar: ronald,
  },
];

export const slimmedAttendanceData = [
  {
    name: "Jacob Jones",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    attendanceInfo: "30 / 0",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Renald Richards",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 29,
    classesMissed: 1,
    attendanceInfo: "29 / 1",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Kathryn Murphy",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 28,
    classesMissed: 2,
    attendanceInfo: "28 / 2",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Cameron Williamson",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    attendanceInfo: "30 / 0",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Kristin Watson",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 26,
    classesMissed: 4,
    attendanceInfo: "26 / 4",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Leslie Alexander",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    attendanceInfo: "30 / 0",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Jerome Bell",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    attendanceInfo: "30 / 0",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Floyd Miles",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    attendanceInfo: "30 / 0",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Brooklyn Simmons",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 25,
    classesMissed: 5,
    attendanceInfo: "25 / 5",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Savannah Nguyen",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    attendanceInfo: "30 / 0",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Darlene Robertson",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 28,
    classesMissed: 2,
    attendanceInfo: "28 / 2",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Courtney Henry",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 30,
    classesMissed: 0,
    attendanceInfo: "30 / 0",
    classesTakenThisTerm: "18/20",
  },
  {
    name: "Wade Warren",
    avatar: ronald,
    classesToBeTaken: 30,
    classesAttened: 23,
    classesMissed: 7,
    attendanceInfo: "23 / 7",
    classesTakenThisTerm: "18/20",
  },
];


export const gaugeData: GuageCardProps[] = [
  { status: "Present", amount: 100, bgColor: "green" },
  { status: "Late", amount: 15, bgColor: "yellow" },
  { status: "Absent", amount: 13, bgColor: "red" },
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
  status: "Attended" | "Absent" | "Taught" | "Missed" | "LATE" | "MISSED" | "TAUGHT" | "ABSENT" | "PRESENT"
  timeRange?: string
};

// export const attendanceDetailTableData: AttendanceRecord[] = [
//   {
//     date: "Jan 20, 2025",
//     subject: "Basic Science",
//     startTime: "9:00 AM",
//     endTime: "9:40 AM",
//     status: "Attended",
//   },
//   {
//     date: "Jan 20, 2025",
//     subject: "Basic Science",
//     startTime: "9:00 AM",
//     endTime: "9:40 AM",
//     status: "Absent",
//   },
//   {
//     date: "Jan 20, 2025",
//     subject: "Basic Science",
//     startTime: "9:00 AM",
//     endTime: "9:40 AM",
//     status: "Attended",
//   },
//   {
//     date: "Jan 20, 2025",
//     subject: "Basic Science",
//     startTime: "9:00 AM",
//     endTime: "9:40 AM",
//     status: "Attended",
//   },
// ];

// export const attendanceTeachersDetailTableData: AttendanceRecord[] = [
//   {
//     date: "Jan 20, 2025",
//     subject: "Chemistry",
//     startTime: "9:00 AM",
//     endTime: "9:40 AM",
//     status: "Taught",
//   },
//   {
//     date: "Jan 20, 2025",
//     subject: "Mathematics",
//     startTime: "9:00 AM",
//     endTime: "9:40 AM",
//     status: "Taught",
//   },
//   {
//     date: "Jan 20, 2025",
//     subject: "Basic Science",
//     startTime: "9:00 AM",
//     endTime: "9:40 AM",
//     status: "Missed",
//   },
//   {
//     date: "Jan 20, 2025",
//     subject: "Mathematics",
//     startTime: "9:00 AM",
//     endTime: "9:40 AM",
//     status: "Taught",
//   },
// ];

export const subjects = [
  { label: "Mathematics", value: "mathematics" },
  { label: "English Language", value: "english" },
  { label: "Biology", value: "biology" },
  { label: "Chemistry", value: "chemistry" },
  { label: "Physics", value: "physics" },
];

export const schoolTableDetail = [
  { date: "Jan 01, 2025", status: "Present" },
  { date: "Jan 02, 2025", status: "Late" },
  { date: "Jan 03, 2025", status: "Absent" },
  { date: "Jan 04, 2025", status: "Present" },
  { date: "Jan 05, 2025", status: "Late" },
  { date: "Jan 06, 2025", status: "Absent" },
  { date: "Jan 07, 2025", status: "Present" },
  { date: "Jan 08, 2025", status: "Absent" },
  { date: "Jan 09, 2025", status: "Present" },
  { date: "Jan 10, 2025", status: "Late" },
];

