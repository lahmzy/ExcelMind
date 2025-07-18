import {
  Book,
  Buildings,
  Calendar2,
  Category2,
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
    title: "Dashboard",
    url: "/student/dashboard",
    icon: Category2,
    isActive: false,
  },
  {
    title: "Classes",
    url: "/student/classes",
    icon: People,
    isActive: false,
  },
  {
    title: "Test",
    url: "/student/test",
    icon: Teacher,
    isActive: false,
  },
  {
    title: "Assignment",
    url: "/student/assignment",
    icon: VolumeHigh,
    isActive: false,
  },
  {
    title: "Quiz",
    url: "/student/quiz",
    icon: VolumeHigh,
    isActive: false,
  },
   {
    title: "Exam",
    url: "/student/exam",
    icon: VolumeHigh,
    isActive: false,
  },
  {
    title: "E-Library",
    url: "/student/e-library",
    icon: Calendar2,
    isActive: false,
  },
  {
    title: "Curriculum",
    url: "/student/curriculum",
    icon: Calendar2,
    isActive: false,
  },
  {
    title: "Messages",
    url: "/student/messages",
    icon: MessageText,
    isActive: false,
  },
];
