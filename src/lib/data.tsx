import { ClipboardList, GraduationCap, Grid, Mail, Users } from "lucide-react";

type BreadcrumbItem = {
  label: string;
  path: string;
  isActive?: boolean;
};

export const ALT_LAYOUT_CONFIG: Record<string, BreadcrumbItem[]> = {
  "change-password": [
    { label: "School Profile", path: "/admin/academic/settings" },
    { label: "Change password", path: "/admin/settings/change-password", isActive: true },
  ],
  "bank-account": [
    { label: "Bank Account", path: "/admin/academic/settings?tab=bank-account" },
    { label: "Add Bank Account", path: "/admin/settings/bank-account", isActive: true },
  ],
  "domain-configuration": [
    { label: "Domain Configuration", path: "/admin/academic/settings?tab=domain" },
    { label: "Change Domain Configuration", path: "/admin/settings/domain-configuration", isActive: true },
  ],
  "manage-fees": [
    { label: "Fees", path: "/admin/academic/settings?tab=fees" },
    { label: "Manage Fees", path: "/admin/settings/manage-fees", isActive: true },
  ],
  "manage-assessment": [
    { label: "Assessment & Grading", path: "/admin/academic/settings?tab=assessments" },
    { label: "Manage Assessment Setup", path: "/admin/settings/manage-assessment", isActive: true },
  ],
  "manage-classes": [
    { label: "Class Structure", path: "/admin/academic/settings?tab=class-structure" },
    { label: "Add or Delete Classes", path: "/admin/settings/manage-classes", isActive: true },
  ],
};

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
];
