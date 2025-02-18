import { ClipboardList, GraduationCap, Grid, Mail, Users, MessageSquareMore } from "lucide-react";
import { Message } from "iconsax-react";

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
  key: string;
  icon: React.ElementType;
  title: string;
  link: string;
  items: MenuItem[];
}

export const adminMenuList: Menu[] = [
  {
    key: "dashboard",
    icon: Grid,
    title: "Dashboard",
    link: "/admin/dashboard",
    items: [],
  },
  {
    key: "academic",
    icon: GraduationCap,
    title: "Academic",
    link: "/academic",
    items: [
      { title: "Admissions", link: "/admin/academic/admissions" },
      { title: "Attendance", link: "/admin/academic/attendance" },
      { title: "Payments", link: "/admin/academic/payments" },
      { title: "Result Management", link: "/admin/academic/result-management" },
      { title: "Document Center", link: "/admin/academic/document-center" },
      { title: "Settings", link: "/admin/academic/settings" },
    ],
  },
  {
    key: "userManagement",
    icon: Users,
    title: "User Management",
    link: "/user-management",
    items: [
      { title: "Students", link: "/user-management/students" },
      { title: "Staff", link: "/admin/user-management/staff" },
      { title: "Parents", link: "/user-management/parents" },
    ],
  },
  {
    key: "hrAdmin",
    icon: ClipboardList,
    title: "HR Administration",
    link: "/hr-administration",
    items: [
      { title: "Staff Records", link: "/hr-administration/staff-records" },
      { title: "Payroll Setup", link: "/hr-administration/payroll-setup" },
      {
        title: "Performance Review",
        link: "/hr-administration/performance-review",
      },
      {
        title: "Leave Management",
        link: "/hr-administration/leave-management",
      },
    ],
  },
  {
    key: "communication",
    icon: Mail,
    title: "Communication",
    link: "/admin/communication",
    items: [
      { title: "Announcements", link: "/admin/communication/announcements" },
      { title: "Events", link: "/admin/communication/events" },
    ],
  },
  {
    key: "message",
    icon: MessageSquareMore,
    title: "Message",
    link: "/admin/message",
    items: [],
  },
];
