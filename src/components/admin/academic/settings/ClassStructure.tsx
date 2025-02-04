import ClassIcon from "@/components/icons/ClassIcon";
import ManageClassesIcon from "@/components/icons/ManageClasses";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import Link from "next/link";
import React from "react";

const ClassStructure = () => {
  const { classLevels, isLoading, error } = useClassLevels();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  console.log("classLevels", classLevels);

  return (
    <div className="space-y-8 pb-10 max-w-4xl">
      <div className="flex justify-end">
        <Link
          href="/admin/academic/settings/manage-classes"
          className="inline-flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-md hover:bg-gray-50"
        >
          <ManageClassesIcon />
          <span>Add or delete classes</span>
        </Link>
      </div>

      <div className="bg-[#F2F5F8] rounded-2xl shadow-sm p-8 space-y-6">
        {/* Junior Secondary School Section */}
        <div className="bg-white rounded-lg border overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b">
            <ClassIcon />
            <h2 className="font-semibold">Junior Secondary School</h2>
          </div>

          <div className="bg-[#DBE5F0] grid grid-cols-2 gap-6 px-10 py-3 text-sm font-medium">
            <h3>Class Name</h3>
            <h3>Class Arms</h3>
          </div>

          <div className="p-12 flex flex-col items-center justify-center text-slate-400 space-y-2">
            <ClassIcon />

            <p>No class added yet</p>
          </div>
        </div>

        {/* Senior Secondary School Section */}
        <div className="bg-white rounded-lg border overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b">
            <ClassIcon />
            <h2 className="font-semibold">Senior Secondary School</h2>
          </div>

          <div className="bg-[#DBE5F0] grid grid-cols-2 gap-6 px-10 py-3 text-sm font-medium">
            <h3>Class Name</h3>
            <h3>Class Arms</h3>
          </div>

          <div className="p-12 flex flex-col items-center justify-center text-slate-400 space-y-2">
            <ClassIcon />
            <p>No class added yet</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassStructure;
