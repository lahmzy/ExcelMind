"use client";

import LeaveRequestForm from "@/components/admin/hr-administration/leave-management/LeaveRequestForm";
import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const LeaveRequest = () => {
  const router = useRouter();
  return (
    <section className="w-full mt-8 px-[54px]">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b mb-5 border-gray-200">
        <div className="flex items-center gap-5">
          <button
            onClick={() => router.back()}
            type="button"
            className="bg-white rounded-[50%] h-10 lg:h-12 w-10 lg:w-12 flex-center border border-gray-200"
          >
            <ArrowLeftIcon className="w-4 lg:w-6" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Staff Details</h1>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Cancel
          </Button>
          <Button
            form="createLeaveManagementSetup"
            className="px-6 py-2 bg-[#094989] text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Add leave request
          </Button>
        </div>
      </div>
      <LeaveRequestForm />
    </section>
  );
};
export default LeaveRequest;
