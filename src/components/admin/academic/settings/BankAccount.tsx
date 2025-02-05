import Link from "next/link";
import React from "react";

const NoteIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M22.6667 4H9.33333C7.86057 4 6.66667 5.19391 6.66667 6.66667V25.3333C6.66667 26.8061 7.86057 28 9.33333 28H22.6667C24.1394 28 25.3333 26.8061 25.3333 25.3333V6.66667C25.3333 5.19391 24.1394 4 22.6667 4Z"
      stroke="#CBD5E1"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 10.6667H20M12 16H20M12 21.3333H16"
      stroke="#CBD5E1"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BankAccount = () => {
  return (
    <div className="bg-white rounded-xl border p-6 max-w-3xl">
      {/* Header */}
      <h2 className="font-semibold border-b text-gray-900 pb-6">Added account</h2>

      {/* Empty State Container */}
      <div className="flex flex-col items-center justify-center py-12 space-y-4">
        <NoteIcon />
        <p className="text-gray-400 text-sm">No account added yet</p>
        <Link
          href="/admin/academic/settings/bank-account"
          className="bg-[#094989] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#073968] transition-colors"
        >
          Add bank account
        </Link>
      </div>
    </div>
  );
};

export default BankAccount;
