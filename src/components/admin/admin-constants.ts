import { Buildings, Category2, Data2, Message, People, Sms } from "iconsax-react";
import { NavItems } from "../layout/Sidebar";

export const SCHOOL_SETUP_STEPS = [
  {
    id: 1,
    title: "Complete Onboarding",
    complete: true,
  },
  {
    id: 2,
    title: "Complete School Profile",
    complete: true,
  },
  {
    id: 3,
    title: "Setup Class Structure",
  },
  {
    id: 4,
    title: "Assessment Setup",
  },
  {
    id: 5,
    title: "Setup School Fees",
  },
];

interface MenuItem {
  title: string;
  link: string;
}

interface Menu {
  icon: React.ElementType;
  title: string;
  link: string;
  items: MenuItem[];
}

export const SIDEBAR_LIST: NavItems[] = [
  {
    icon: Category2,
    title: "Dashboard",
    url: "/admin/dashboard",
    items: [],
  },
  {
    icon: Buildings,
    title: "Academic",
    url: "/academic",
    isCollapsible: true,
    items: [
      // { title: "Admissions", url: "/admin/academic/admissions" },
      { title: "Attendance", url: "/admin/academic/attendance" },
      { title: "School Curriculum", url: "/admin/academic/school-curriculum" },
      { title: "Timetable", url: "/admin/academic/timetable" },
      { title: "Payments", url: "/admin/academic/payments" },
      { title: "Result Management", url: "/admin/academic/result-management" },
      // { title: "Document Center", url: "/admin/academic/document-center" },
      { title: "Settings", url: "/admin/academic/settings" },
    ],
  },
  // {
  //   icon: People,
  //   title: "User Management",
  //   url: "/user-management",
  //   isCollapsible: true,
  //   items: [
  //     { title: "Students", url: "/user-management/students" },
  //     { title: "Staff", url: "/admin/user-management/staff" },
  //     { title: "Parents", url: "/user-management/parents" },
  //   ],
  // },
  {
    icon: Data2,
    title: "HR Administration",
    url: "/hr-administration",
    isCollapsible: true,
    items: [
      { title: "Staff Records", url: "/admin/hr-administration/staff-records" },
      { title: "Staff Attendance", url: "/admin/hr-administration/staff-attendance" },
      // {
      //   title: "Performance Review",
      //   url: "/hr-administration/performance-review",
      // },
      // {
      //   title: "Leave Management",
      //   url: "/hr-administration/leave-management",
      // },
    ],
  },
  {
    icon: Sms,
    title: "Communication",
    url: "/admin/communication",
    isCollapsible: true,
    items: [
      { title: "Announcements", url: "/admin/communication/announcements" },
      { title: "Events", url: "/admin/communication/events" },
    ],
  },
  {
    icon: Message,
    title: "Message",
    url: "/admin/message",
    items: [],
  },
];
