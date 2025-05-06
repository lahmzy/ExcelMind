"use client";

import BuildingIcon from "@/components/icons/BuildingIcon";
import { Bell, ChevronRight, Menu, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { AlertDialog } from "../../ui/alert-dialog";
import HeaderNotification from "@/components/student/portal/HeaderNotification";
import ProfilePopover from "@/components/student/portal/ProfilePopover";
import { Message } from "iconsax-react";

type BreadcrumbItem = {
  label: string;
  path: string;
  isActive?: boolean;
};

interface AltHeaderProps {
  breadcrumbs?: BreadcrumbItem[];
}

export default function AltStudentHeader() {
  
    const generateBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
        const decoded = decodeURI(pathname);
        const pathParts = decoded
          .split("/")
          .filter((p) => p && p !== "student");
      
        return pathParts.map((raw, index) => {
          const label = raw
            .replace(/-/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
          const path = `/admin/${pathParts
            .slice(0, index + 1)
            .map((seg) => encodeURIComponent(seg))
            .join("/")}`;
          return {
            label,
            path,
            isActive: index === pathParts.length - 1,
          };
        });
      };
      
  const pathname = usePathname();
  const breadcrumbs = generateBreadcrumbs(pathname);

  return (
    <header className="bg-white flex justify-between py-3 items-center px-3 lg:px-16 border-b-1 lg:border-b-2 border-gray-200">
      <div className="flex text-sm items-center gap-1 lg:gap-2 text-gray-400 font-medium">
        <BuildingIcon />
        <ChevronRight className="h-5 w-4 font-bold" />
        {breadcrumbs.map((item) => (
          <React.Fragment key={item.path}>
            {item.isActive ? (
              <h1 className="text-black">{item.label}</h1>
            ) : (
              <>
                <Link href={item.path} className="text-gray-400 hover:text-gray-600">
                  <h1>{item.label}</h1>
                </Link>
                <ChevronRight className="h-5 w-4 font-bold" />
              </>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Right Section */}
       {/* Right Section */}
       <div className="flex items-center space-x-4">
        <HeaderNotification />
        <div className="relative flex items-center justify-center w-10 h-10 border rounded-full cursor-pointer border-grey-200">
          <Message size={20} color="#000" />
          <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-xs text-white bg-red-500 rounded-full">
            3
          </span>
        </div>
        <ProfilePopover />
      </div>
    </header>
  );
}
