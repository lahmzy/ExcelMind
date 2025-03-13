"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import { Edit2 } from "iconsax-react";
import Link from "next/link";
import SchoolProfileHeader from "./SchoolProfileHeader";

const SchoolProfile = () => {
  const { user, isLoading } = useCurrentUser();
  const { academicYear } = useCurrentAcademicSession();
  const { terms } = useTerms();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="">
      <div className="flex justify-end max-w-2xl mb-2">
        <Link
          href="/admin/academic/settings/manage-profile"
          className="flex justify-center items-center px-4 py-[10px] text-custom-blue bg-white rounded-[5px] border border-grey-200 font-medium text-sm tracking-[0%] gap-2"
        >
          <Edit2 size={14} color="#094989" /> Edit School Profile
        </Link>
      </div>
      <Card className="max-w-2xl">
        <CardContent className="px-0">
          <SchoolProfileHeader user={user || null} />

          {/* School Information */}
          <div className="space-y-6">
            <div className="px-6 space-y-6">
              <div className="border-grey-100 pb-3 border-b">
                <h3 className="text-sm text-gray-500 mb-1">School Name</h3>
                <p className="font-medium capitalize">{user?.schoolName || "N/A"}</p>
              </div>

              <div className="border-grey-100 pb-3 border-b">
                <h3 className="text-sm text-gray-500 mb-1">Academic session</h3>
                <p className="font-medium">
                  {academicYear?.sessionYear
                    ? `${academicYear?.sessionYear.slice(0, 4)}/${academicYear?.sessionYear.slice(4)}`
                    : "N/A"}
                </p>
              </div>

              <div className="border-grey-100 pb-3 border-b">
                <h3 className="text-sm text-gray-500 mb-1">Term</h3>
                <p className="font-medium">{terms?.length || "N/A"}</p>
              </div>

              <div className="border-grey-100 pb-3 border-b">
                <h3 className="text-sm text-gray-500 mb-1">School Email</h3>
                <p className="font-medium">{user?.email || "N/A"}</p>
              </div>

              <div className="border-grey-100 pb-3 border-b">
                <h3 className="text-sm text-gray-500 mb-1">Sub-domain</h3>
                <a href={user?.domain ?? ""} className="text-blue-600 hover:underline font-medium">
                  {user?.domain ?? ""}
                </a>
              </div>

              <div className="border-grey-100 pb-3 border-b">
                <h3 className="text-sm text-gray-500 mb-1">Country</h3>
                <p className="font-medium">{user?.country ?? ""}</p>
              </div>

              <div className="">
                <h3 className="text-sm text-gray-500 mb-1">State</h3>
                <p className="font-medium">{user?.state}</p>
              </div>
            </div>

            {/* Security Section */}
            <div className="pt-4 border-t px-6">
              <h3 className="font-semibold mb-4">Security</h3>
              <div>
                <h4 className="text-sm text-gray-500 mb-1">Password</h4>
                <div className="flex items-center justify-between">
                  <p className="font-medium">********</p>
                  <Link
                    href="/admin/academic/settings/change-password"
                    className="text-custom-blue hover:text-custom-blue block font-medium text-sm tracking-[0%] border border-grey-200 rounded-[5px] py-[10px] px-4"
                  >
                    Change password
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SchoolProfile;
