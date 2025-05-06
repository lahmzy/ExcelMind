"use client";

import ClassIcon from "@/components/icons/ClassIcon";
import ManageClassesIcon from "@/components/icons/ManageClasses";
import { useClassStructure } from "@/hooks/graphql/queries/admin/useClassStructure";
import { Add } from "iconsax-react";
import { Loader } from "lucide-react";
import Link from "next/link";

const CLASS_STRUCTURE = {
  CRE: "Creche",
  NUR: "Nursery school",
  PRY: "Primary",
  JSS: "Junior secondary school",
  SSS: "Senior secondary school",
  KG: "Kindergarten",
};

const ClassStructure = () => {
  const { data, isLoading } = useClassStructure();

  console.log({ data });

  if (isLoading)
    return (
      <div className="flex items-center justify-center">
        <Loader className="animate-spin" />
      </div>
    );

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
        {data?.length > 0 ? (
          data?.map((item) => (
            <div className="bg-white rounded-lg border overflow-hidden" key={item.id}>
              <div className="flex items-center gap-3 p-4 border-b">
                <ClassIcon />
                <h2 className="font-semibold">{item.structureType && CLASS_STRUCTURE[item.structureType]}</h2>
              </div>

              <div className="bg-[#DBE5F0] grid grid-cols-2 gap-6 px-10 py-3 text-sm font-medium">
                <h3>Class Name</h3>
                <h3>Class Arms</h3>
              </div>

              {item.classLevels.length > 0 ? (
                item.classLevels.map((item) => (
                  <div key={item.id} className="grid grid-cols-2 items-start gap-4 text-sm bg-white p-5 rounded-md w-[95%]">
                    <div className="bg-grey-100 rounded-[5px] p-2 pl-4 border border-grey-100">
                      <span className="font-medium text-sm tracking-[0%] text-[#000]">{item.className.split("_").join(" ")}</span>
                    </div>
                    <div className="bg-grey-100 rounded-[5px] p-2 pl-4 border border-grey-100">
                      {item.classArms.map((arm) => (
                        <div className="py-[10.5px] px-3 border-b last:border-none" key={arm.id}>
                          <span className="font-medium text-sm tracking-[0%] text-[#000]">{arm.classArmName}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 flex flex-col items-center justify-center text-slate-400 space-y-2">
                  <ClassIcon />

                  <p>No class added yet</p>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg border overflow-hidden">
            <div className="flex items-center gap-3 p-4 border-b">
              <ClassIcon />
              <h2 className="font-semibold"></h2>
            </div>

            <div className="bg-[#DBE5F0] grid grid-cols-2 gap-6 px-10 py-3 text-sm font-medium">
              <h3>Class Name</h3>
              <h3>Class Arms</h3>
            </div>

            <div className="p-12 flex flex-col items-center justify-center text-slate-400 space-y-[15px]">
              <div className="space-y-2 flex items-center justify-center flex-col">
                <ClassIcon />
                <p>No class added yet</p>
              </div>
              <Link
                href="/admin/academic/settings/manage-classes"
                className="bg-primary-blue-300 text-white flex items-center justify-center py-[10px] px-4 rounded-[5px] gap-2 font-medium text-sm tracking-[0%]"
              >
                <Add size={16} color="#fff" />
                <span>Add class</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassStructure;
