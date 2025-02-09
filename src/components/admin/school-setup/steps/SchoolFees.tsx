"use client";

import useSchoolSetupStore from "@/store/school-setup-store";
import SchoolFeesForm, { FormType } from "../../setup-forms/SchoolFeesForm";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";

interface SchoolFeesProps {
  step: number;
}

const SchoolFees = ({ step }: SchoolFeesProps) => {
  function onSubmit(val: FormType) {
    console.log("Form Values:", val);
  }

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="schoolFeesForm" />

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker step={step} />

        <div className="lg:col-span-2 bg-[#DBE5F0] rounded-md shadow-sm p-2 lg:p-6 space-y-6">
          <div className="block lg:flex justify-between items-center">
            <h1 className="font-semibold opacity-80">Fees Setup</h1>

            <div className="flex items-center text-sm gap-4 justify-between w-fit bg-white rounded-full shadow-sm border-2 border-white">
              <div className="text-gray-900 text-sm lg:text-base pl-4 pr-2">Current academic session:</div>

              <div className="flex p-2 font-medium rounded-full items-center gap-2 bg-[#FCE8E3]">
                <span className="px-4 py-1 rounded-full text-gray-900">2025/2026</span>
                <span className="text-red-500">•</span>
                <span className="text-gray-900 px-4 py-1 rounded-full">Term 1</span>
              </div>
            </div>
          </div>

          <SchoolFeesForm onSubmit={onSubmit} />
        </div>
      </section>
    </main>
  );
};

export default SchoolFees;
