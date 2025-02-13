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

        <SchoolFeesForm onSubmit={onSubmit} />
      </section>
    </main>
  );
};

export default SchoolFees;
