"use client";

import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "../../ui/sidebar";
import Footer from "./Footer";
import Header from "./Header";
import NavContent from "./NavContent";

const TeacherSidebar = () => {
  return (
    <Sidebar className="bg-white">
      <SidebarHeader className="mb-6">
        <Header />
      </SidebarHeader>
      <SidebarContent>
        <NavContent />
      </SidebarContent>
      <SidebarFooter>
        <Footer />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};

export default TeacherSidebar;
