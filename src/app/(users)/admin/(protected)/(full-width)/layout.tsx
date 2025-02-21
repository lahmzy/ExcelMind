import AlternativeHeader from "@/components/admin/fullWidth/AlternativeHeader";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AlternativeHeader />
      <div className="py-8 flex-1 bg-[#FBFDFE] h-full">{children}</div>
    </div>
  );
};

export default Layout;
