import { VirtualClassProvider } from "@/provider/VirtualClassProvider";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return <VirtualClassProvider>{children}</VirtualClassProvider>;
};
export default layout;
