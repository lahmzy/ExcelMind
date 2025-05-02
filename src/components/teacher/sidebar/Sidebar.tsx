"use client";

import UserSidebar from "@/components/layout/Sidebar";
import { ClassLevel } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useTeacherClassLevels } from "@/hooks/graphql/queries/teacher/useTeacherClassLevels";
import useTeacherClassWithArms from "@/hooks/graphql/queries/teacher/useTeacherClassWithArms";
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
import { useEffect, useMemo, useState } from "react";
import { SIDEBAR_LIST } from "../teacher-constants";

const TeacherSidebar = () => {
  const [list, setList] = useState([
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
  ]);

  const { isLoading, classArms, classTeacherFor } = useTeacherAssignedClass();

  const classesWithArms = useMemo(() => {
    return classArms?.reduce(
      (acc: { title: string; classId: string; armTitle: string; armId: string }[], current: ClassLevel) => {
        const title = current.className;
        const arms = current.classArms.reduce(
          (
            armAcc: { title: string; classId: string; armTitle: string; armId: string }[],
            currentArm: ClassLevel["classArms"][0],
          ) => {
            const armTitle = `${title}  ${currentArm.classArmName}`;
            return [...armAcc, { title, classId: current.id, armTitle, armId: currentArm.id }];
          },
          [],
        );

        return [...acc, ...arms];
      },
      [],
    );
  }, [classArms]);

  useEffect(() => {
    const listCopy = [...list];

    if (classesWithArms) {
      const arms = classesWithArms.map((item) => ({
        title: item.armTitle,
        url: `/teacher/teachings/${item.armId}`,
      }));

      const itemIndex = listCopy?.findIndex((item) => item.title === "Teachings");
      if (itemIndex === -1) return;
      const listItem = listCopy[itemIndex];

      listCopy[itemIndex] = {
        ...listItem,
        isCollapsible: listItem.isCollapsible ?? false,
        items: [{ title: "Overview", url: "/teacher/teachings" }, ...arms],
      };
    }

    setList(listCopy);
  }, [classesWithArms?.length]);

  return <UserSidebar navItems={list} />;
};

export default TeacherSidebar;
