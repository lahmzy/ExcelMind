import {
  Book,
  Buildings,
  Calendar2,
  Category2,
  MedalStar,
  MessageText,
  People,
  Polygon,
  Setting2,
  Teacher,
  VolumeHigh,
} from "iconsax-react";
import { NavItems } from "../layout/Sidebar";

export const SIDEBAR_LIST: NavItems[] = [
  {
    title: "Class Teacher Dashboard",
    url: "/teacher/dashboard",
    icon: Category2,
    isActive: false,
  },
  {
    title: "My Class",
    url: "/teacher/class?tab=students",
    icon: People,
    isActive: false,
  },
  {
    title: "Teachings",
    icon: Buildings,
    isActive: false,
    isCollapsible: true,
    items: [
      { title: "Overview", url: "/teacher/teachings/overview" },
      { title: "Grade 2B", url: "/teacher/teachings/1" },
      { title: "Grade 3B", url: "/teacher/teachings/1" },
      { title: "Grade 5B", url: "/teacher/teachings/1" },
    ],
  },
  {
    title: "Attendance",
    url: "/teacher/attendance",
    icon: Teacher,
    isActive: false,
  },
  {
    title: "Result Management",
    url: "/teacher/results-management",
    icon: MedalStar,
    isActive: false,
  },
  {
    title: "Announcements",
    url: "/teacher/announcements",
    icon: VolumeHigh,
    isActive: false,
  },
  {
    title: "Calendar",
    url: "/teacher/calendar",
    icon: Calendar2,
    isActive: false,
    isCollapsible: true,
    items: [
      { title: "My Calendar", url: "/teacher/calendar" },
      { title: "School Events", url: "/teacher/calendar/events" },
    ],
  },
  {
    title: "Subject",
    icon: Book,
    isActive: false,
    isCollapsible: true,
    url: "/teacher/teachings",
    items: [
      { title: "Overview", url: "/teacher/teachings" },
      { title: "Grade 2B", url: "/teacher/teachings/1" },
      { title: "Grade 3B", url: "/teacher/teachings/1" },
      { title: "Grade 5B", url: "/teacher/teachings/1" },
    ],
  },
  {
    title: "Messages",
    url: "/teacher/messages",
    icon: MessageText,
    isActive: false,
  },
  {
    title: "Voting",
    url: "/teacher/voting",
    icon: Polygon,
    isActive: false,
  },
  {
    title: "Settings",
    url: "/teacher/settings",
    icon: Setting2,
    isActive: false,
  },
];
