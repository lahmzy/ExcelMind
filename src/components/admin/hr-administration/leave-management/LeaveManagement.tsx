import { Button } from "@/components/ui/button";
import { Calendar2, Setting2 } from "iconsax-react";
import Link from "next/link";
import LeaveTabs from "./LeaveTabs";

function EmptyState() {
  return (
    <div className="bg-grey-100 mt-[64px] rounded-3xl p-6 h-[60vh] max-h-[469px] grid place-items-center">
      <div className="flex flex-col justify-center items-center space-y-8">
        <div className="space-y-3 flex flex-col items-center justify-center">
          <Calendar2 color="#8999A9" size={60} />
          <p className="text-base text-center font-normal text-black max-w-[781px] mx-auto">
            Set up leave management to track staff time off, automate approvals, and ensure accurate leave processing. Define
            leave types, policies, and workflows to keep records organized and maintain compliance
          </p>
        </div>
        <Link
          href="/admin/hr-administration/leave-management/setup"
          className="py-[11.5px] px-4 text-white rounded-[5px] flex items-center justify-center gap-2 font-medium text-sm bg-primary-blue-300"
        >
          <Setting2 color="#FFF" size={16} />
          Set up Leave Management
        </Link>
      </div>
    </div>
  );
}

const LeaveManagement = () => {
  const isEmpty = false;
  return <div>{isEmpty ? <EmptyState /> : <LeaveTabs />}</div>;
};
export default LeaveManagement;
