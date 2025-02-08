import ManageClassesIcon from "@/components/icons/ManageClasses";
import Link from "next/link";
import React from "react";

const Grading = () => {
  const EmptyStateIcon = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M25.3333 8H6.66667C5.19391 8 4 9.19391 4 10.6667V21.3333C4 22.8061 5.19391 24 6.66667 24H25.3333C26.8061 24 28 22.8061 28 21.3333V10.6667C28 9.19391 26.8061 8 25.3333 8ZM16 20C13.7909 20 12 18.2091 12 16C12 13.7909 13.7909 12 16 12C18.2091 12 20 13.7909 20 16C20 18.2091 18.2091 20 16 20Z"
        fill="#CBD5E1"
      />
    </svg>
  );

  return (
    <div className="space-y-8 pb-10 w-2/3 ">
      <div className="flex justify-end">
        <Link
          href="/admin/academic/settings/manage-assessment"
          className="inline-flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-md hover:bg-gray-50"
        >
          <ManageClassesIcon />
          <span>Manage Assessment Setup</span>
        </Link>
      </div>

      <div className="bg-[#F2F5F8] rounded-lg p-6 space-y-6">
        <h1 className="font-semibold text-gray-800">Assessment Structure</h1>

        {/* Assessment Type Section */}
        <div className="bg-white rounded-lg overflow-hidden">
          <div className="p-4">
            <h2 className="font-semibold">Assessment Type</h2>
          </div>

          <div className="bg-[#DBE5F0] grid grid-cols-3 gap-6 px-10 py-3 text-sm font-medium">
            <h3>Assessment Type</h3>
            <h3>Total Score (%)</h3>
            <h3>Applicable Classes</h3>
          </div>

          <div className="p-12 flex flex-col items-center justify-center text-slate-400 space-y-2">
            <EmptyStateIcon />
            <p>No assessments added yet</p>
          </div>
        </div>

        {/* Grading Scale Section */}
        <div className="bg-white rounded-lg overflow-hidden">
          <div className="p-4">
            <h2 className="font-semibold">Grading Scale</h2>
          </div>

          <div className="bg-[#DBE5F0] grid grid-cols-3 gap-6 px-10 py-3 text-sm font-medium">
            <h3>Score Range (%)</h3>
            <h3>Grade</h3>
            <h3>Remark</h3>
          </div>

          <div className="p-12 flex flex-col items-center justify-center text-slate-400 space-y-2">
            <EmptyStateIcon />
            <p>No grades added yet</p>
          </div>
        </div>

        {/* Compulsory Subjects Section */}
        <div className="bg-white rounded-lg overflow-hidden">
          <div className="p-4">
            <h2 className="font-semibold">Compulsory Subjects</h2>
          </div>

          <div className="bg-[#DBE5F0] grid grid-cols-3 gap-6 px-10 py-3 text-sm font-medium">
            <h3>Compulsory Subject</h3>
            <h3>Applicable Classes</h3>
            <h3>Pass Mark (%)</h3>
          </div>

          <div className="p-12 flex flex-col items-center justify-center text-slate-400 space-y-2">
            <EmptyStateIcon />
            <p>No compulsory subjects added yet</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Grading;
