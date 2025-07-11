"use client";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import UserSidebar from "@/components/layout/Sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { ClassLevel } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useVirtualClass } from "@/provider/VirtualClassProvider";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import {
  Book,
  Buildings,
  Calendar2,
  Category2,
  FolderOpen,
  Magicpen,
  MedalStar,
  Messages2,
  MessageText,
  MicrophoneSlash,
  MonitorRecorder,
  People,
  Polygon,
  Setting2,
  Share,
  Teacher,
  Video,
  VideoSlash,
  VolumeHigh,
} from "iconsax-react";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";

function TeacherSidebar() {
  const { isVirtualClass } = useLiveClassStore();

  if (isVirtualClass) {
    return <LiveClassSidebar />;
  }
  return <DashboardSidebar />;
}

const DashboardSidebar = () => {
  // const { isLiveClass } = useLiveClassStore();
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
        { title: "Curriculum", url: "/teacher/teachings/curriculum" },
        { title: "Grade 2B", url: "/teacher/teachings/1" },
        { title: "Grade 3B", url: "/teacher/teachings/1" },
        { title: "Grade 5B", url: "/teacher/teachings/1" },
      ],
    },
    {
      title: "E-Library",
      url: "/teacher/e-library",
      icon: FolderOpen,
      isActive: false,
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
        items: [
          { title: "Overview", url: "/teacher/teachings" },
          { title: "Curriculum", url: "/teacher/teachings/curriculum" },
          ...arms,
        ],
      };
    }

    setList(listCopy);
  }, [classesWithArms?.length]);

  return <UserSidebar navItems={list} />;
};

function LiveClassSidebar() {
  const pathname = usePathname();
  const { recordClass, client } = useVirtualClass();

  const {
    isLiveClass,
    selectedAction,
    isRecording,
    isScreenShare,
    setSelectedAction,
    toggleScreenShare,
    toggleVideo,
    muteAll,
    toggleWhiteboardState,
  } = useLiveClassStore();
  // get live-class state

  const navItems = [
    {
      title: "Live Class",
      action: "live-class",
      icon: Video,
    },
    {
      isCollapsible: true,
      title: "Display Class Content",
      icon: Teacher,
      items: [
        { title: "Overview", url: "/teacher/teachings" },
        { title: "Grade 2B", url: "/teacher/teachings/1" },
        { title: "Grade 3B", url: "/teacher/teachings/1" },
        { title: "Grade 5B", url: "/teacher/teachings/1" },
      ],
    },
    {
      title: isScreenShare ? "Stop Screen Share" : "Share Screen",
      icon: Share,
      action: "share-screen",
      fn: () => toggleScreenShare(client),
    },
    {
      title: "Quiz",
      icon: Messages2,
      action: "quiz",
    },
    {
      title: "Mute All",
      icon: MicrophoneSlash,
      action: "mute-all",
      fn: muteAll,
    },
    // {
    //   title: "Start Video",
    //   icon: VideoSlash,
    //   action: "start-video",
    //   fn: toggleVideo,
    // },
    {
      // title: "Record",
      title: isRecording ? "Stop Recording" : "Record",
      icon: MonitorRecorder,
      action: "record",
      fn: recordClass,
    },
    {
      title: "Whiteboard",
      icon: Magicpen,
      action: "whiteboard",
      fn: toggleWhiteboardState,
    },
  ];

  return (
    <Sidebar className="bg-white">
      <SidebarHeader className="mb-6">
        <Header />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu className="space-y-4">
            {navItems.map((item, index) => {
              // const isActive = false;
              const isActive = selectedAction === item.action;
              return (
                <React.Fragment key={index}>
                  {item.isCollapsible ? (
                    <Collapsible asChild defaultOpen={isActive} className="group/collapsible">
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton tooltip={item.title} className="text-grey-500 font-medium rounded-lg">
                            {item.icon && <item.icon size={24} color={isActive ? "#fff" : "#566676"} />}
                            <span className="text-sm">{item.title}</span>
                            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub className="space-y-4">
                            {item.items?.map((subItem, i) => {
                              const isSubActive = pathname.startsWith(subItem.url ?? "");
                              return (
                                <SidebarMenuSubItem key={i}>
                                  <SidebarMenuSubButton
                                    asChild
                                    className="text-grey-500 font-medium rounded-[1000px] data-[active=true]:bg-primary-blue-300 data-[active=true]:text-white"
                                    isActive={isSubActive}
                                  >
                                    <Link href={subItem.url}>
                                      <span className="text-sm">{subItem.title}</span>
                                    </Link>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              );
                            })}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  ) : (
                    <SidebarMenuItem key={index}>
                      <SidebarMenuButton
                        className="text-grey-500 font-medium flex rounded-lg data-[active=true]:bg-primary-blue-300 data-[active=true]:text-white"
                        isActive={isActive}
                        onClick={() => {
                          // setSelectedAction(item.action || "live-class");
                          if (item.fn) {
                            item.fn();
                          }
                        }}
                      >
                        {item.icon && <item.icon size={24} color={isActive ? "#fff" : "#566676"} />}
                        <span className="text-sm">{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )}
                </React.Fragment>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <Footer />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
export default TeacherSidebar;
