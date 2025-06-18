import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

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

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

function LiveClassSidebar() {
  const pathname = usePathname();
  // const { recordClass } = useVirtualClass();

  // const {
  //   isLiveClass,
  //   selectedAction,
  //   isRecording,
  //   setSelectedAction,
  //   toggleScreenShare,
  //   toggleVideo,
  //   muteAll,
  //   toggleWhiteboardState,
  // } = useLiveClassStore();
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
      title: "Share Screen",
      icon: Share,
      action: "share-screen",
      // fn: toggleScreenShare,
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
      // fn: muteAll,
    },
    {
      title: "Start Video",
      icon: VideoSlash,
      action: "start-video",
      // fn: toggleVideo,
    },
    {
      title: "Record",
      // title: isRecording ? "Stop Recording" : "Record",
      icon: MonitorRecorder,
      action: "record",
      // fn: recordClass,
    },
    {
      title: "Whiteboard",
      icon: Magicpen,
      action: "whiteboard",
      // fn: toggleWhiteboardState,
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
              const isActive = false;
              // const isActive = selectedAction === item.action;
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
                          // if (item.fn) {
                          //   item.fn();
                          // }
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

export default LiveClassSidebar;
