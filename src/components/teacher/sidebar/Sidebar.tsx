 "use client";

import UserSidebar from "@/components/layout/Sidebar";
import { SIDEBAR_LIST } from "../teacher-constants";

const TeacherSidebar = () => {
  return <UserSidebar navItems={SIDEBAR_LIST} />;
};

export default TeacherSidebar;
