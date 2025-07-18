"use client";

import ManageClassesIcon from "@/components/icons/ManageClasses";
import CustomSelect from "@/components/select/CustomSelect";
import CustomRadio from "@/components/tab-like-radio-button/CustomRadio";
import { Button } from "@/components/ui/button";
import { useClassStructure } from "@/hooks/graphql/queries/admin/useClassStructure";
import { useSchoolFees } from "@/hooks/graphql/queries/admin/useSchoolFees";
import { CLASS_MATCH, moneyFormatter } from "@/lib/utils";
import { ImportCurve, Money3 } from "iconsax-react";
import { Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export default function Fees() {
  const headers = ["Class", "Fee", "Amount", "Due Date", "Category", "Duration", "Installment", "Total Fees"];
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [classValue, setClassValue] = useState("");

  const { data: classStructure } = useClassStructure();
  const { data, loading } = useSchoolFees({ classLevelIds: selectedClass ? [selectedClass] : null });

  const radioData = useMemo(() => {
    return classStructure.map((item) => ({
      label: item.structureType,
      value: item.structureType,
    }));
  }, [classStructure]);

  const selectOptions = useMemo(() => {
    return classStructure.flatMap((item) =>
      item.classLevels.flatMap((clsLevel) => ({ label: CLASS_MATCH[clsLevel.className], value: clsLevel.id })),
    );
  }, [classStructure]);

  useEffect(() => {
    if (radioData.length > 0) {
      setClassValue(radioData?.[0]?.value);
    }
  }, [radioData]);

  const downloadCSV = () => {
    // CSV Headers
    let csvContent = "Class Name,Fee Name,Amount,Due Date,Category,Duration,Installment,Total Fees\n";

    // Add data rows
    data.forEach((classItem) => {
      if (classItem.fees.length === 0) {
        // If no fees, just add the class with total
        csvContent += `${classItem.className},,,,,,,"${moneyFormatter(classItem.totalFees)}"\n`;
      } else {
        // Add each fee as a row
        classItem.fees.forEach((fee, index) => {
          const row = [
            index === 0 ? classItem.className : "", // Only show class name in first row of each class
            fee.name || "",
            moneyFormatter(fee.amount || 0),
            fee.dueDate || "",
            (fee.category || "").toLowerCase(),
            (fee.duration || "").toLowerCase(),
            fee.installment ? "Yes" : "No",
            index === 0 ? moneyFormatter(classItem.totalFees) : "", // Only show total in first row of each class
          ];

          // Escape any commas in the data
          const escapedRow = row.map((field) => {
            // If field contains comma, quote, or newline, wrap in quotes
            if (typeof field === "string" && (field.includes(",") || field.includes('"') || field.includes("\n"))) {
              return `"${field.replace(/"/g, '""')}"`;
            }
            return field;
          });

          csvContent += escapedRow.join(",") + "\n";
        });
      }
    });

    // Create a blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "class_fees.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 pb-10 xl:w-4/5">
      <div className="flex justify-end gap-3 ">
        <Button
          onClick={downloadCSV}
          className="bg-[#20744A] text-white py-3 px-[19px] h-auto text-sm font-medium flex gap-[10px] rounded-[5px]"
        >
          <Image src="/icons/excel-icon.svg" alt="excel" width={16} height={16} />
          Export Data
        </Button>
        <Link
          href="/admin/academic/settings/manage-fees"
          className="inline-flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-md hover:bg-gray-50"
        >
          <ManageClassesIcon />
          <span>Manage Fees</span>
        </Link>
      </div>

      <div className="flex gap-3 flex-wrap">
        <CustomRadio data={radioData || []} value={classValue} setValue={setClassValue} />
        <CustomSelect label="Class" options={selectOptions} onChange={(e) => setSelectedClass(e.target.value)} />
      </div>
      <div className="bg-white border rounded-lg overflow-x-auto">
        {/* Table Header */}
        <div className="bg-[#DBE5F0] grid grid-cols-8 gap-2 text-sm font-medium">
          {headers.map((header, index) => (
            <div key={index} className="px-4 py-3">
              {header}
            </div>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center">
            <Loader className="animate-spin" />
          </div>
        ) : data && data?.length > 0 ? (
          data?.map((item) => (
            <div className="grid grid-cols-8 gap-2 border-b last:border-b-0" key={item.id}>
              <div className="px-4 py-3 border-r font-bold text-sm tracking-[0%] text-black">{item.className}</div>
              <div className="col-span-6 ">
                {item?.fees?.map((fee) => (
                  <div
                    className="  grid grid-cols-6 font-medium text-sm tracking-[0%] text-black border-b last:border-b-0"
                    key={fee.id}
                  >
                    <div className="text-start px-4 py-3">{fee.name || ""}</div>
                    <div className="text-start px-4 py-3">{moneyFormatter(fee.amount || 0)}</div>
                    <div className="text-start px-4 py-3">{fee.dueDate || ""}</div>
                    <div className="text-start px-4 py-3 capitalize">{fee.category?.toLowerCase() || ""}</div>
                    <div className="text-start px-4 py-3 capitalize">{fee.duration?.toLowerCase() || ""}</div>
                    <div className="text-start px-4 py-3">{fee.installment ? "Yes" : "No"}</div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-3 border-l font-bold text-sm tracking-[0%] text-black">
                {moneyFormatter(item?.totalFees)}
              </div>
            </div>
          ))
        ) : (
          // {/* Empty State */}
          <div className="flex flex-col border items-center justify-center py-16 text-slate-400 space-y-2">
            <Money3 size={24} color="#8999A9" />
            <p className="text-sm">No fees added yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
