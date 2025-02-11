"use client";

import { Bell, Search } from "lucide-react";
import Image from "next/image";
import React from "react";
import { AlertDialog } from "../ui/alert-dialog";
import HeaderProfile from "./HeaderProfile";

const   Header = () => {
  return (
    <header className="px-2 lg:px-10 flex items-center justify-between p-4 border-b border-gray-200 bg-white">
      {/* Search Bar */}
      <div className="flex items-center w-full max-w-sm border border-gray-200 rounded-md px-3 py-2">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search"
          className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        <div className="relative flex items-center justify-center w-10 h-10 border rounded-full cursor-pointer">
          <Bell size={18} className="text-gray-600" />
          <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-xs text-white bg-red-500 rounded-full">
            2
          </span>
        </div>

        <div className="relative flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full cursor-pointer">
          <AlertDialog>
            <HeaderProfile />
          </AlertDialog>
        </div>
      </div>
    </header>
  );
};

export default Header;
