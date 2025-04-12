import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { More } from "iconsax-react";
import React from "react";

interface DraftAssignmentCardProps {
  title: string;
  points: number;
  status: string;
}

const DraftAssignmentCard: React.FC<DraftAssignmentCardProps> = ({ title, points, status }) => {
  return (
    <div className="flex gap-2 items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-[#CDDBEA]">
      {/* Left section with icon and title */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-transparent rounded-full flex items-center justify-center border border-[#DB4A35]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M14.4388 6.96033L13.7855 9.747C13.2255 12.1537 12.1188 13.127 10.0388 12.927C9.70548 12.9003 9.34548 12.8403 8.95882 12.747L7.83882 12.4803C5.05882 11.8203 4.19882 10.447 4.85215 7.66033L5.50548 4.867C5.63882 4.30033 5.79882 3.807 5.99882 3.40033C6.77882 1.787 8.10548 1.35366 10.3322 1.88033L11.4455 2.14033C14.2388 2.79366 15.0922 4.17366 14.4388 6.96033Z"
              stroke="#DB4A35"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M10.0402 12.9251C9.62689 13.2051 9.10689 13.4384 8.47356 13.6451L7.42023 13.9918C4.77356 14.8451 3.38023 14.1318 2.52023 11.4851L1.66689 8.85177C0.813561 6.2051 1.52023 4.8051 4.16689 3.95177L5.22023 3.6051C5.49356 3.51844 5.75356 3.4451 6.00023 3.39844C5.80023 3.8051 5.64023 4.29844 5.50689 4.8651L4.85356 7.65844C4.20023 10.4451 5.06023 11.8184 7.84023 12.4784L8.96023 12.7451C9.34689 12.8384 9.70689 12.8984 10.0402 12.9251Z"
              stroke="#DB4A35"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path d="M8.42578 5.6875L11.6591 6.5075" stroke="#DB4A35" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
        <div className="flex flex-col">
          <h3 className="text-gray-900 font-medium">{title}</h3>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">{points} points</span>
            <span className="text-sm text-[#4BB543] font-medium">• {status}</span>
          </div>
        </div>
      </div>

      {/* Right section with assigned count and menu */}
      <div className="flex items-center gap-4">
        <Popover>
          <PopoverTrigger>
            <More className="rotate-90" color="#566676" size={20} />
          </PopoverTrigger>
          <PopoverContent className="sm:w-[300px] space-y-4">
            <Button
              // onClick={() => setOpen(true)}
              className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-grey-500"
            >
              Continue Editing
            </Button>
            <Button
              // onClick={() => setOpen(true)}
              className="py-1.5 px-2 w-full flex justify-start hover:bg-grey-100 text-base bg-transparent text-grey-500"
            >
              Delete
            </Button>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default DraftAssignmentCard;
