import jones from "../../../../../public/images/jacobJones.png"
import run from "../../../../../public/images/run.png"
import clap from "../../../../../public/images/clap.png"
import burner from "../../../../../public/images/burner.png"
import arm from "../../../../../public/images/arm.png"
import { AssessmentGuageCardProps } from "./students/assessment/AssessmentGuageCard"
import { AttendanceCardProp } from "./students/attendance/AttendanceCard"
import { TermPaymentCardProps } from "./students/payments/TermPaymentCard"

export const sortBy = [
    {
      value: "position",
      label: "Position"
    },
    {
      value: "attendance",
      label: "Attendance"
    },
  ]

export const studentsData = [
    {
        image:jones,
        name: "Jacob Jones",
        subText: "ANS/07019/078",
        email: "michalle.niora@example.com",
        phone: "(270) 555-0117",
        attendance: "88%",
        position: "1st",
      },
      {
        image: jones,
        name: "Ronald Richards",
        subText: "ANS/07019/079",
        email: "kenzi.lawson@example.com",
        phone: "(808) 555-0118",
        attendance: "88%",
        position: "2nd",
      },
      {
        image: jones,
        name: "Kathryn Murphy",
        subText: "ANS/07019/080",
        email: "sara.cruz@example.com",
        phone: "(219) 555-0114",
        attendance: "55%",
        position: "3rd",
      },
      {
        image: jones,
        name: "Floyd Miles",
        subText: "ANS/07019/081",
        email: "bill.anders@example.com",
        phone: "(907) 555-0133",
        attendance: "N/A",
        position: "4th",
      },
      {
        image: jones,
        name: "Curtis Weaver",
        subText: "ANS/07019/082",
        email: "curtis.weaver@example.com",
        phone: "(507) 555-0133",
        attendance: "N/A",
        position: "5th",
      },
      {
        image: jones,
        name: "Kathryn Murphy",
        subText: "ANS/07019/083",
        email: "artus.leason@example.com",
        phone: "(379) 555-0116",
        attendance: "N/A",
        position: "6th",
      },
  ];

export const basicInfo = [
    { label: "Class Position", value: "1st Position 🏅" },
    { label: "Registration Number", value: "ANS/2019/089" },
    { label: "Student’s Email", value: "lyka@gmail.com" },
    { label: "Student’s Phone Number", value: "+234800" },
    { label: "Gender", value: "Female" },
    { label: "Date of Birth", value: "12/12/2009" },
    { label: "Age", value: "16" },
    { label: "Address", value: "2, Western Avenue, Lagos." },
  ];

export const classAndYear = [
  { label: "Current Class", value: "Grade 2B" },
  { label: "Enrolled Since", value: "2019" },
  { label: "Department", value: "Science" },
  { label: "Subject Enrolled", value: "17" },
];

export const sujects = ["F/Mathematics", "Mathematics", "English", "Biology", "Physics", "Economics", "Geograpy","French", "History","Automech"]

export const sponsorDetails = [
  { label: "Sponsor’s Name", value: "Dr Williamson Peter" },
  { label: "Sponsor’s Email", value: "lyka@gmail.com" },
  { label: "Sponsor’s Phone Number", value: "+234800" },
  { label: "Relationship", value: "Mother" },
  { label: "Address", value: "2, Western Avenue, Lagos." },
];

export const achievements = [
  {
    image: clap,
    title: "Persistence",
    description: "Completed 4 weeks of classes without a break.",
    progress: "1/4",
  },
  {
    image: run,
    title: "Runner",
    description: "Completed 4 assignments without a break.",
    progress: "1/4",
  },
  {
    image: burner,
    title: "Tests - Burner",
    description: "Burned 7 tests in a week.",
    progress: "1/4",
  },
  {
    image: arm,
    title: "Physical",
    description: "Increased class ranking.",
    progress: "1/4",
  },
];

export const assignmentStatus: AssessmentGuageCardProps[] = [
  {
    status: "Total Assignment",
    amount: "16",
    bgColor: "deepBlue",
    itemIndex: 0,
  },
  {
    status: "Submitted",
    amount: "10",
    bgColor: "lightBlue",
    itemIndex: 1,
  },
  {
    status: "Graded",
    amount: "10",
    bgColor: "green",
    itemIndex: 2,
  },
  {
    status: "Not Graded",
    amount: "2",
    bgColor: "orange",
    itemIndex: 3,
  },
  {
    status: "Not Submitted",
    amount: "6",
    bgColor: "red",
    itemIndex: 4,
  }
];

export const assignmentsList = [
  {
    week: "Week 1 (12/02/2024 - 18/02/2024)",
    subject: "F/Mathematics",
    assignments: [
      {
        title: "Matrix - Assignment",
        dueDate: "08 Nov, 2025. 11:59PM",
        status: "SUBMITTED",
        graded: "Graded",
        score: "99/100",

      },
      {
        title: "Matrix - Assignment",
        dueDate: "08 Nov, 2025. 11:59PM",
        status: "SUBMITTED",
        graded: "Graded",
        score: "99/100",
        bgColor: "green",
      },
      {
        title: "Matrix - Assignment",
        dueDate: "08 Nov, 2025. 11:59PM",
        status: "SUBMITTED",
        graded: "NOT GRADED",
        score: null,
      },
      {
        title: "Matrix - Assignment",
        dueDate: "08 Nov, 2025. 11:59PM",
        status: "NOT SUBMITTED",
        graded: null,
        score: null,
      },
    ],
  },
  {
    week: "Week 2 (19/02/2024 - 25/02/2024)",
    subject: "F/Mathematics",
    assignments: [
      {
        title: "Matrix - Assignment",
        dueDate: "15 Nov, 2025. 11:59PM",
        status: "SUBMITTED",
        graded: "Graded",
        score: "95/100",
        bgColor: "green",
      },
    ],
  },
];

export const attendanceData: { week: string; subject: string; classes: AttendanceCardProp[] }[] = [
  {
    week: "Week 1 (12/02/2024 - 18/02/2024)",
    subject: "F/Mathematics",
    classes: [
      {
        weekDay: "Monday",
        media: "Live Class",
        instructor: "Cameron Williamson",
        date: "08 Nov, 2025",
        time: "11:00AM - 11:40AM",
        status: "Present",
      },
      {
        weekDay: "Wednesday",
        media: "Live Class",
        instructor: "Cameron Williamson",
        date: "10 Nov, 2025",
        time: "11:00AM - 11:40AM",
        status: "Absent",
      },
      {
        weekDay: "Friday",
        media: "Live Class",
        instructor: "Cameron Williamson",
        date: "12 Nov, 2025",
        time: "11:00AM - 11:40AM",
        status: "Late",
      },
    ],
  },
  {
    week: "Week 2 (19/02/2024 - 25/02/2024)",
    subject: "F/Mathematics",
    classes: [
      {
        weekDay: "Monday",
        media: "Live Class",
        instructor: "Cameron Williamson",
        date: "15 Nov, 2025",
        time: "11:00AM - 11:40AM",
        status: "Present",
      },
      {
        weekDay: "Wednesday",
        media: "Recorded",
        instructor: "Cameron Williamson",
        date: "17 Nov, 2025",
        time: "11:00AM - 11:40AM",
        status: "Present",
      },
    ],
  },
];

export const termPaymentData:TermPaymentCardProps[] = [
  {
    term: "First Term",
    grade: "3D",
    amount: 113497,
    dueDate: "2-10-2024",
    status: "Paid",
  },
  {
    term: "Second Term",
    grade: "3D",
    amount: 113497,
    dueDate: "2-10-2024",
    status: "Overdue",
  },
  {
    term: "Third Term",
    grade: "3D",
    amount: 113497,
    dueDate: "2-10-2025",
    status: "Pending",
  },
];

export const paymentHistoryData = [
  {
    grade: "Grade 1",
    firstTerm: "Paid",
    secondTerm: "Paid",
    thirdTerm: "Paid",
  },
  {
    grade: "Grade 2",
    firstTerm: "Paid",
    secondTerm: "Overdue",
    thirdTerm: "Pending",
  },
];





  