import BuildingIcon from "@/components/icons/BuildingIcon";
import { Bell, ChevronRight, Menu, Search } from "lucide-react";
import Image from "next/image";
import React from "react";
import SchoolLogo from "../../SchoolLogo";

export default function Header() {
  return (
    <header className="bg-white flex justify-between py-3 items-center px-3 lg:px-8 border-b-1 lg:border-b-2 border-gray-200">
      <div className="flex text-sm items-center gap-1 lg:gap-2 text-gray-400 font-medium">
        <BuildingIcon />
        <ChevronRight className="h-5 w-4 font-bold" />
        <h1>School Setup</h1>
        <ChevronRight className="h-5 w-4 font-bold" />
        <h1 className="text-black">Complete School profile</h1>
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
          <SchoolLogo MAX_WIDTH={50} MAX_HEIGHT={50} />
          {/* <Image
            src="/icons/dummy_logo.svg"
            alt="Profile"
            className="w-full h-full object-cover rounded-full"
            width={50}
            height={50}
          /> */}
        </div>
      </div>

      <div className="lg:hidden">
        <Menu />
      </div>
    </header>
  );
}
