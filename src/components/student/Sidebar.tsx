"use client";

import React from "react";
import UserSidebar from "../layout/Sidebar";
import { SIDEBAR_LIST } from "./student-constants";

const StudentSidebar = () => {
  return <UserSidebar navItems={SIDEBAR_LIST} />;
};

export default StudentSidebar;
