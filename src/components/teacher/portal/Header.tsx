"use client";

import { useSidebar } from "@/components/ui/sidebar";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { Menu, Message, Notification, SearchNormal } from "iconsax-react";
import UserPopover from "./UserPopover";

const Header = () => {
  const { setOpenMobile } = useSidebar();
  const { isLiveClass } = useLiveClassStore();
  
  if (isLiveClass) return null;

  return (
    <header className="px-2 lg:px-10 flex items-center justify-between p-4 border-b border-gray-200 bg-white">
      {/* Search Bar */}
      <div className="flex w-full items-center">
        <Menu
          size={24}
          color="#302F37"
          className="lg:hidden"
          tabIndex={0}
          role="button"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setOpenMobile(true);
            }
          }}
          onClick={() => setOpenMobile(true)}
        />
        <div className="flex flex-1 items-center w-full max-w-sm border border-gray-200 rounded-md px-3 py-2">
          <SearchNormal size={18} color="#8999A9" />
          <input
            type="text"
            placeholder="Search"
            className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        <div className="relative flex items-center justify-center w-10 h-10 border rounded-full cursor-pointer border-grey-200">
          <Notification size={20} color="#000" />
          <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-xs text-white bg-red-500 rounded-full">
            2
          </span>
        </div>
        <div className="relative flex items-center justify-center w-10 h-10 border rounded-full cursor-pointer border-grey-200">
          <Message size={20} color="#000" />
          <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-xs text-white bg-red-500 rounded-full">
            3
          </span>
        </div>
        <UserPopover />
      </div>
    </header>
  );
};

export default Header;
