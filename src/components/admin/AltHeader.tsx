import BuildingIcon from "@/components/icons/BuildingIcon";
import { Bell, ChevronRight, Menu, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type BreadcrumbItem = {
  label: string;
  path: string;
  isActive?: boolean;
};

interface AltHeaderProps {
  breadcrumbs?: BreadcrumbItem[];
}

export default function AltHeader({ breadcrumbs = [] }: AltHeaderProps) {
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
      <div className="hidden lg:flex items-center space-x-5">
        <div className="relative flex items-center justify-center w-10 h-10 border rounded-full cursor-pointer">
          <Search size={18} className="text-gray-400" />
        </div>

        <div className="relative flex items-center justify-center w-10 h-10 border rounded-full cursor-pointer">
          <Bell size={18} className="text-gray-600" />
          <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-xs text-white bg-red-500 rounded-full">
            2
          </span>
        </div>

        <div className="relative flex items-center justify-center w-10 h-10 border bg-gray-100 rounded-full cursor-pointer">
          <Image
            src="/icons/dummy_logo.svg"
            alt="Profile"
            className="w-full h-full object-cover rounded-full"
            width={50}
            height={50}
          />
        </div>
      </div>

      <div className="lg:hidden">
        <Menu />
      </div>
    </header>
  );
}
