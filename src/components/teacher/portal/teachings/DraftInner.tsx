import { SearchNormal } from "iconsax-react";
import React from "react";
import DraftAssignmentCard from "./DraftAssignmentCard";
import PastAssignmentCard from "./PastAssignmentCard";
import UpcomingAssignmentCard from "./UpcomingAssignmentCard";

const DraftInner = () => {
  return (
    <div className="w-full flex flex-col gap-4 py-4">
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-4">
          {/* here */}

          <div className="flex items-center gap-2">
            <div className="flex flex-1 items-center w-full border border-gray-200 rounded-md px-3 py-2">
              <SearchNormal size={18} color="#8999A9" />
              <input
                type="text"
                placeholder="Search"
                className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none"
              />
            </div>
          </div>

          <h2 className="text-lg font-bold ">Today</h2>

          <DraftAssignmentCard title="Matrix - Assignment" points={30} status="OPEN" />
          <DraftAssignmentCard title="Matrix - Assignment" points={30} status="OPEN" />
        </div>
      </div>
    </div>
  );
};

export default DraftInner;
