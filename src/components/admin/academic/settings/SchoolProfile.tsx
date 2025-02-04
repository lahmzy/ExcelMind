import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import React from "react";

const SchoolProfile = () => {
  return (
    <Card className="max-w-2xl">
      <CardContent className="">
        {/* Header with school logo and name */}
        <div className="flex items-center gap-4 mb-8 border-b p-5">
          <div className="w-16 h-16 bg-blue-100 rounded-full"></div>
          <div>
            <h2 className="text-lg font-semibold">Edulyn College</h2>
            <p className="text-sm text-gray-600">Lagos, Nigeria</p>
            <a href="https://www.edulynschool.com" className="text-sm text-blue-600 hover:underline">
              www.edulynschool.com
            </a>
          </div>
        </div>

        {/* School Information */}
        <div className="space-y-6 p-6">
          <div>
            <h3 className="text-sm text-gray-500 mb-1">School Name</h3>
            <p className="font-medium">Edulyn College</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500 mb-1">Academic session</h3>
            <p className="font-medium">2024/2025</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500 mb-1">Term</h3>
            <p className="font-medium">1</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500 mb-1">School Email</h3>
            <p className="font-medium">edulynsupport@gmail.com</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500 mb-1">Sub-domain</h3>
            <a href="https://www.edulynschool.excelmind.com" className="text-blue-600 hover:underline font-medium">
              www.edulynschool.excelmind.com
            </a>
          </div>

          <div>
            <h3 className="text-sm text-gray-500 mb-1">Country</h3>
            <p className="font-medium">Nigeria</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500 mb-1">State</h3>
            <p className="font-medium">Lagos</p>
          </div>

          {/* Security Section */}
          <div className="pt-4 border-t">
            <h3 className="font-semibold mb-4">Security</h3>
            <div>
              <h4 className="text-sm text-gray-500 mb-1">Password</h4>
              <div className="flex items-center justify-between">
                <p className="font-medium">********</p>
                <Link href="/admin/academic/settings/change-password" className="text-blue-600 hover:text-blue-800">
                  Change password
                </Link>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SchoolProfile;
