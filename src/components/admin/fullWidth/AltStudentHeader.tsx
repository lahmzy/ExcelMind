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

export type BreadcrumbItem = {
  label: string;
  path: string;
  isActive?: boolean;
};


interface AltHeaderProps {
  breadcrumbs?: BreadcrumbItem[];
}

export default function AltStudentHeader({ breadcrumbs }: AltHeaderProps) {
  
     const pathname = usePathname();

  const autoCrumbs = React.useMemo<BreadcrumbItem[]>(() => {
    const decoded = decodeURI(pathname);
    const parts = decoded
      .split("/")
      .filter((p) => p && p !== "student");

    return parts.map((raw, i) => {
      const label = raw
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      const path = ["/student", ...parts.slice(0, i + 1)]
        .join("/");
      return {
        label,
        path,
        isActive: i === parts.length - 1,
      };
    });
  }, [pathname]);

  const crumbsToRender = breadcrumbs ?? autoCrumbs;

  return (
    <header className="bg-white flex justify-between py-3 items-center px-3 lg:px-16 border-b border-gray-200">
      <div className="flex text-sm items-center gap-1 lg:gap-2 text-gray-400 font-medium">
        <BuildingIcon />
        <ChevronRight className="h-5 w-4 font-bold" />
        {crumbsToRender.map((item,idx) => (
          <React.Fragment key={`${item.path}::${idx}`}>
            {item.isActive ? (
              <h1 className="text-black">{item.label}</h1>
            ) : (
              <>
                <Link
                  href={item.path}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <h1>{item.label}</h1>
                </Link>
                <ChevronRight className="h-5 w-4 font-bold" />
              </>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="flex items-center space-x-4">
        <HeaderNotification />
        <div className="relative flex items-center justify-center w-10 h-10 border rounded-full cursor-pointer border-gray-200">
          <Bell size={20} />
        </div>
        <ProfilePopover />
      </div>
    </header>
  );
}
