import { Search } from "lucide-react";
import React from "react";

const MessageSearch = () => {
  return (
    <div className="flex items-center w-full max-w-sm border border-gray-200 rounded-full px-3 py-2">
      <Search size={18} className="text-gray-400" />
      <input
        type="text"
        placeholder="Search"
        className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none"
      />
    </div>
  );
};

export default MessageSearch;
