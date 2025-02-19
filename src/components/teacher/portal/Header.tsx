import { ArrowDown2, Message, Notification, SearchNormal } from "iconsax-react";
import Image from "next/image";
import UserPopover from "./UserPopover";

const Header = () => {
  return (
    <header className="px-2 lg:px-10 flex items-center justify-between p-4 border-b border-gray-200 bg-white">
      {/* Search Bar */}
      <div className="flex items-center w-full max-w-sm border border-gray-200 rounded-md px-3 py-2">
        <SearchNormal size={18} color="#8999A9" />
        <input
          type="text"
          placeholder="Search"
          className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none"
        />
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
