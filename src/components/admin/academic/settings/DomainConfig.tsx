"use client";

import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

const GlobeIcon = ({ isCustom }: { isCustom: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
      fill="#E2E8F0"
      stroke={isCustom ? "#EB6449" : "#298ECE"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M2 12H22" stroke={isCustom ? "#EB6449" : "#298ECE"} />
    <path
      d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z"
      stroke={isCustom ? "#EB6449" : "#298ECE"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DomainConfig = () => {
  const { user, isLoading } = useCurrentUser();
  if (isLoading) return <p>Loading...</p>;
  return (
    <div className="space-y-8 pb-10 w-1/2">
      <div className="max-w-xl border rounded-[20px]">
        <div className="bg-white rounded-[20px] p-6 space-y-4">
          <h2 className="font-bold text-black text-sm tracking-[0%]">Your Current Domain</h2>

          <div className="space-y-3">
            {/* Domain Name Section */}
            <div className="flex justify-between">
              <div className="flex items-center gap-3">
                <div className={cn("bg-blue-50 p-2 rounded-lg", !user?.domain?.includes("avancier") && "bg-accent-orange-100")}>
                  <GlobeIcon isCustom={!user?.domain?.includes("avancier")} />
                </div>
                <span className="font-medium text-black text-base tracking-[0%]">ExcelMind&apos; Domain</span>
              </div>

              <Link
                href="/admin/academic/settings/domain-configuration"
                className=" px-3 py-2 text-sm border border-gray-200 rounded-md hover:bg-gray-50"
              >
                <span>Change</span>
              </Link>
            </div>

            {/* URL Section */}
            <div className="bg-grey-100 p-4 rounded-lg space-y-2">
              <p className="text-gray-600 text-sm">Your school URL:</p>
              <p className="text-gray-900 font-medium">{user?.domain ? "https://" + user?.domain : ""}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DomainConfig;
