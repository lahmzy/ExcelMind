"use client";

import SchoolFeesForm, { FormType } from "@/components/admin/setup-forms/SchoolFeesForm";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";

interface SchoolFeesProps {
  step: number;
}

const SchoolFees = () => {
  const { steps } = useOnboardingSteps();
  function onSubmit(val: FormType) {
    console.log("Form Values:", val);
  }

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="schoolFeesForm" />

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker steps={steps} />

        <div className="lg:col-span-2 bg-[#DBE5F0] rounded-[20px] shadow-sm p-2 lg:p-6 space-y-6">
          <div className="block lg:flex justify-between items-center">
            <h1 className="font-semibold opacity-80">Fees Setup</h1>

            <div className="flex items-center text-sm gap-2 justify-between w-fit bg-white rounded-full shadow-sm border-2 border-white">
              <div className="text-gray-900 text-sm lg:text-base pl-4">Current academic session:</div>

              <div className="flex p-2 font-medium rounded-full space-x-2 items-center bg-[#FCE8E3]">
                <span className="text-sm py-1 rounded-full text-gray-900">2025/2026</span>
                <span className="text-red-500">•</span>
                <span className="text-sm text-gray-900  py-1 rounded-full">Term 1</span>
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
