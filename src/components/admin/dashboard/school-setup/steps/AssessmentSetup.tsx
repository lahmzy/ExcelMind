"use client";

import AssessmentForm from "@/components/admin/setup-forms/AssesmentForm";
import useOnboardingSteps from "@/hooks/useOnboardingSteps";
import React from "react";
import StepHeader from "../StepHeader";
import StepTracker from "../StepTracker";

type AssessmentStructureType = {
  step: number;
};

const AssessmentStructure = () => {
  function onSubmit() {
    console.log("Form Values:");
  }
  const { steps } = useOnboardingSteps();

  return (
    <main className="space-y-6 lg:space-y-12">
      <StepHeader formId="assessmentStructureForm" />

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StepTracker steps={steps} />

        <div className="col-span-1 lg:col-span-2 bg-[#DBE5F0] rounded-md shadow-sm p-2 lg:p-6 space-y-6">
          <h1 className="font-semibold opacity-80">Assessment Structure</h1>
          <AssessmentForm onSubmit={onSubmit} />
        </div>
      </section>
    </main>
  );
};

export default AssessmentStructure;
