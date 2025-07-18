import LeaveManagement from "@/components/admin/hr-administration/leave-management/LeaveManagement";
import React from "react";

const LeaveManagementPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-black mb-2">Leave Management</h1>
        <p className="text-gray-500">Set up leave policies, track requests, and automate approvals.</p>
      </div>
      <LeaveManagement />
    </div>
  );
};

export default LeaveManagementPage;
