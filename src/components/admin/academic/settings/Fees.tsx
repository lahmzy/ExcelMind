"use client";

import ManageClassesIcon from "@/components/icons/ManageClasses";
import { useFeesStructure } from "@/hooks/graphql/queries/admin/useFeesStructure";
import Link from "next/link";
import React from "react";

const EmptyStateIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M25.3333 8H6.66667C5.19391 8 4 9.19391 4 10.6667V21.3333C4 22.8061 5.19391 24 6.66667 24H25.3333C26.8061 24 28 22.8061 28 21.3333V10.6667C28 9.19391 26.8061 8 25.3333 8ZM16 20C13.7909 20 12 18.2091 12 16C12 13.7909 13.7909 12 16 12C18.2091 12 20 13.7909 20 16C20 18.2091 18.2091 20 16 20Z"
      fill="#CBD5E1"
    />
  </svg>
);

export default function Fees() {
  const headers = ["Class", "Fee", "Amount", "Due Date", "Category", "Duration", "Installment", "Total Fees"];
  const { data, loading } = useFeesStructure();

  console.log({ data });
  return (
    <div className="space-y-8 pb-10 w-4/5 ">
      <div className="flex justify-end">
        <Link
          href="/admin/academic/settings/manage-fees"
          className="inline-flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-md hover:bg-gray-50"
        >
          <ManageClassesIcon />
          <span>Manage Fees</span>
        </Link>
      </div>

      <div className="bg-white rounded-lg overflow-hidden">
        {/* Table Header */}
        <div className="bg-[#DBE5F0] grid grid-cols-8 text-sm font-medium">
          {headers.map((header, index) => (
            <div key={index} className="px-4 py-3">
              {header}
            </div>
          ))}
        </div>

        {/* Empty State */}
        <div className="flex flex-col border items-center justify-center py-16 text-slate-400 space-y-2">
          <EmptyStateIcon />
          <p className="text-sm">No fees added yet</p>
        </div>
      </div>
    </div>
  );
}
