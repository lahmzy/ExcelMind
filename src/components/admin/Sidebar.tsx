"use client";


import UserSidebar from "../layout/Sidebar";
import { SIDEBAR_LIST } from "./admin-constants";

const AdminSidebar = () => {
  return (
    <UserSidebar navItems={SIDEBAR_LIST} />
  );
};

export default AdminSidebar;
