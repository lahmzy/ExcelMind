"use client";

import { Icon } from "iconsax-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "../ui/sidebar";
import Footer from "./Footer";
import Header from "./Header";
import NavContent from "./NavContent";

export interface NavItems {
  title: string;
  url?: string;
  icon?: Icon;
  isActive?: boolean;
  isCollapsible?: boolean;
  items?: {
    title: string;
    url: string;
  }[];
}

const UserSidebar = ({ navItems }: { navItems: NavItems[] }) => {
  return (
    <Sidebar className="bg-white">
      <SidebarHeader className="mb-6">
        <Header />
      </SidebarHeader>
      <SidebarContent>
        <NavContent navItems={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <Footer />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};

export default UserSidebar;
